import { useNavigate, useParams } from 'react-router-dom'

import axios from 'axios'

import React, { useCallback, useEffect, useState } from 'react'

import {
    Button,
    Card,
    CardBody,
    Checkbox,
    Flex,
    FormControl,
    FormLabel,
    Input,
    Spinner,
    useToast,
} from '@chakra-ui/react'
import { FileUpload } from '../../components/FileUpload/FileUpload'
import { useAuthToken } from '../../hooks/useAuthToken'

export const CitySliderForm = () => {
    const navigate = useNavigate()
    const toast = useToast()
    const params = useParams()
    const id = params.id

    const { authToken } = useAuthToken()
    const [formData, setFormData] = useState({
        headline: '',
        subline: '',
        place: '',
        main: false,
        main_active: false,
    })
    const [loading, setLoading] = useState(false)

    const handleSubmit = async (e) => {
        e.preventDefault()
        setLoading(true)

        const url = id ? '/api/admin/main-club/edit' : '/api/admin/main-club/create'
        const data = {
            ...formData,
            place: parseInt(formData.place),
            ...(id && { id: parseInt(id) }),
        }

        try {
            const response = await axios.post(url, data, {
                headers: { Authorization: `bearer ${authToken}` },
            })

            if (!response.data.id) {
                navigate('/admin/citySlider')
            } else {
                navigate('/admin/citySlider/edit/' + response.data.id)
            }

            toast({
                title: 'Success',
                description: response.data.message || 'Saved',
                status: 'success',
                duration: 3000,
                isClosable: true,
            })
        } catch (err) {
            toast({
                title: 'Error',
                description: err.response?.data || JSON.stringify(err),
                status: 'error',
                duration: 3000,
                isClosable: true,
            })
        } finally {
            setLoading(false)
        }
    }

    const onFormFieldChange = (e, key) => {
        setFormData((prev) => ({ ...prev, [key]: e.target.value }))
    }

    const load = useCallback(async () => {
        if (!id) return

        try {
            const response = await axios.post(`/api/main-club`, {
                id: parseInt(id),
            })
            setFormData(response.data)
        } catch (error) {
            console.error('Error loading main club data:', error)
            toast({
                title: 'Error',
                description: 'Failed to load data',
                status: 'error',
                duration: 3000,
                isClosable: true,
            })
        }
    }, [id])

    useEffect(() => {
        if (authToken) {
            void load()
        }
    }, [authToken, id, load])

    const names = {
        headline: 'Subtitle',
        place: 'Place',
        city: 'Text',
    }

    return (
        <Flex flexDirection={'column'} maxWidth={'600px'} rowGap={2} m={2}>
            <Card>
                <CardBody>
                    <form onSubmit={handleSubmit}>
                        {!id && (
                            <>
                                {['headline', 'place', 'city'].map((key) => {
                                    return (
                                        <FormControl onChange={(e) => onFormFieldChange(e, key)}>
                                            <FormLabel>{names[key]}:</FormLabel>
                                            <Input defaultValue={formData[key]} required />
                                        </FormControl>
                                    )
                                })}
                                <Button mt={1} type="submit">
                                    {loading ? <Spinner /> : 'Save'}
                                </Button>
                            </>
                        )}

                        {id && (
                            <>
                                {['headline', 'place', 'city'].map((key) => {
                                    return (
                                        <FormControl onChange={(e) => onFormFieldChange(e, key)}>
                                            <FormLabel>{names[key]}:</FormLabel>
                                            <Input defaultValue={formData[key]} required />
                                        </FormControl>
                                    )
                                })}

                                <FormControl>
                                    <FormLabel>Main:</FormLabel>
                                    <Checkbox
                                        isChecked={formData.main}
                                        onChange={(e) =>
                                            onFormFieldChange({ target: { value: e.target.checked } }, 'main')
                                        }
                                    />
                                </FormControl>
                                <FormControl>
                                    <FormLabel marginBottom={0}>Main Slide Active:</FormLabel>
                                    <Checkbox
                                        isChecked={formData.main_active}
                                        onChange={(e) =>
                                            onFormFieldChange({ target: { value: e.target.checked } }, 'main_active')
                                        }
                                    />
                                </FormControl>

                                <FileUpload
                                    title={'Image'}
                                    url={'/api/admin/main-club/upload/image'}
                                    fileUrl={formData?.previewImg}
                                    onUpload={load}
                                    id={params?.id}
                                />
                                <FileUpload
                                    title={'Video'}
                                    url={'/api/admin/main-club/upload/video'}
                                    fileUrl={formData?.previewVideo}
                                    onUpload={load}
                                    id={params?.id}
                                    isVideo
                                />
                                <Button mt={1} type="submit">
                                    {loading ? <Spinner /> : 'Save'}
                                </Button>
                            </>
                        )}
                    </form>
                </CardBody>
            </Card>
        </Flex>
    )
}
