import React, { useState, useRef, useEffect } from 'react';
import {
    Button,
    Card,
    CardBody,
    FormControl,
    FormLabel,
    Stack,
    useToast,
} from '@chakra-ui/react';
import { useAuthToken } from '../../hooks/useAuthToken';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import DatePicker from 'react-datepicker'
import BundledMultiEditor from '../../components/BundledMultiEditor/BundledEditor';

export const TermsOfServicesForm = () => {
    const { authToken } = useAuthToken()
    const params = useParams()
    const navigate = useNavigate()
    const toast = useToast()
    const [formData, setFormData] = useState({
        terms_of_services_text: '',
        date_updated: '',
    })
    const editorRef = useRef(null)

    const onFormFieldChange = (e, key) => {
        setFormData((prev) => ({ ...prev, [key]: e.target.value }))
    }

    useEffect(() => {
        if (params.id) {
            load()
        }
    }, [params.id])

    async function load() {
        try {
            const response = await axios.get(`/api/news-items/${params.id}`, {
                headers: { Authorization: `bearer ${authToken}` },
            })
            setFormData({
                ...response.data,
                date_updated: response.data.date_updated || '0001-01-01T00:00:00Z',
            })
        } catch (error) {
            console.error('Error loading news item:', error)
            toast({
                title: 'Error',
                description: 'Failed to load news item',
                status: 'error',
                duration: 3000,
                isClosable: true,
            })
        }
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        const url = params.id ? `/api/admin/news-items/${params.id}` : '/api/admin/news-items'
        const method = params.id ? 'PUT' : 'POST'

        try {
            const response = await axios.request({
                method: method,
                url: url,
                data: {
                    ...formData,
                    terms_of_services_text: editorRef.current.getContent(),
                },
                headers: { Authorization: `bearer ${authToken}` },
            })

            toast({
                title: 'Success',
                description: 'Saved',
                status: 'success',
                duration: 3000,
                isClosable: true,
            })

            if (params.id) {
                await load()
            } else {
                navigate(`/admin/news/edit/${response.data.id}`)
            }
        } catch (err) {
            console.error('Error submitting form:', err)
            toast({
                title: 'Error',
                description: err.response?.data || 'Create Error',
                status: 'error',
                duration: 3000,
                isClosable: true,
            })
        }
    }


    const tinyPlugins = [
        'advlist',
        'anchor',
        'autolink',
        'help',
        'image',
        'link',
        'lists',
        'searchreplace',
        'table',
        'wordcount',
        'media',
        'mediaembed',
        'codesample',
        'footnotes',
        'quickbars',
        'textarea',
    ]

    const tinyToolbar =
        'undo redo | bold | h1 | h2 | h3 | h4 | bullist numlist'

    const handleEditorInit = (evt, editor) => {
        editor.current = editor
    }

    return (
        <form onSubmit={handleSubmit}>
            <Card>
                <CardBody>
                    <Stack spacing={4}>
                        {authToken && (
                            <>
                                <FormControl>
                                    <FormLabel>Terms of services text:</FormLabel>
                                    <BundledMultiEditor
                                        onInit={handleEditorInit}
                                        initialValue={formData.terms_of_services_text}
                                        init={{
                                            height: 500,
                                            menubar: false,
                                            plugins: tinyPlugins,
                                            toolbar: tinyToolbar,
                                            content_style:
                                                'body { font-family:Helvetica,Arial,sans-serif; font-size:14px } .interactive-block { background-color: #f0f0f0; padding: 10px; margin: 10px 0; } ',
                                            noneditable_noneditable_class: 'interactive-block custom-span',
                                            extended_valid_elements: 'div[class]',
                                        }}
                                        authToken={authToken}
                                    />
                                </FormControl>
                            </>
                        )}
                        <FormControl>
                            <FormLabel>Last Updated:</FormLabel>
                            <DatePicker
                                selected={
                                    formData.date_updated !== '0001-01-01T00:00:00Z' && formData.date_updated
                                        ? new Date(formData.date_updated)
                                        : null
                                }
                                onChange={(newValue) => {
                                    if (newValue && !isNaN(newValue.getTime())) {
                                        newValue.setSeconds(0)
                                        const isoString = newValue.toISOString()
                                        onFormFieldChange(
                                            {
                                                target: {
                                                    value: isoString,
                                                },
                                            },
                                            'date_updated',
                                        )
                                    }
                                }}
                                showTimeSelect
                                dateFormat={'dd/MM/yyyy HH:mm'}
                                timeIntervals={1}
                                timeFormat={'HH:mm'}
                                required
                            />
                        </FormControl>

                        <Button type="submit" colorScheme="green">
                            Submit
                        </Button>
                    </Stack>
                </CardBody>
            </Card>
        </form>
    )
}