import { useAuthToken } from '../../hooks/useAuthToken'
import React, { useEffect, useRef, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import {
    Button,
    Card,
    CardBody,
    Checkbox,
    Flex,
    FormControl,
    FormLabel,
    HStack,
    Input,
    Stack,
    Textarea,
    useToast,
} from '@chakra-ui/react'
import axios from 'axios'
import DatePicker from 'react-datepicker'
import { ItemsSelect } from '../../components/ItemsSelect/ItemsSelect'
import { FileUpload } from '../../components/FileUpload/FileUpload'
import { MetaFormCard } from '../../components/MetaFormCard/MetaFormCard'

export const EventPage = () => {
    const params = useParams()
    const navigate = useNavigate()
    const { authToken } = useAuthToken()
    const toast = useToast()
    const editorRef = useRef(null)
    const editorRef1 = useRef(null)
    const [formData, setFormData] = useState({
        tags: [],
        title: '',
        subtitle: '',
        date: Math.floor(new Date().getTime() / 1000),
        city: '',
        cover: '',
        location: '',
        dateFrom: Math.floor(new Date().getTime() / 1000),
        dateTo: Math.floor(new Date().getTime() / 1000),
        admission: '',
        mainEvent: false,
    })

    async function load() {
        try {
            const response = await axios.post(`/api/news-item`, {
                id: parseInt(params.id),
            })

            setFormData({
                ...response.data,
                tags: response.data.tags.map((i) => i.id),
            })
        } catch (error) {
            console.error('Error:', error)
            setFormData(null)
        }
    }

    useEffect(() => {
        if (authToken && params.id) {
            void load()
        }
    }, [authToken, params.id])

    const handleSubmit = (e) => {
        e.preventDefault()
        const url = params.id ? '/api/admin/news-item/edit' : '/api/admin/news-item/create'
        axios
            .post(
                url,
                {
                    ...formData,
                    text: editorRef.current.getContent(),
                    textZh: editorRef1.current.getContent(),
                },
                { headers: { Authorization: `bearer ${authToken}` } },
            )
            .then((res) => {
                toast({
                    title: 'Success',
                    description: 'Saved',
                    status: 'success',
                    duration: 3000,
                    isClosable: true,
                })
                if (params.id) {
                    void load()
                } else {
                    navigate(`/admin/news/edit/${res.data.id}`)
                }
            })
            .catch((err) =>
                toast({
                    title: 'Error',
                    description: err.response?.data || 'Create Error',
                    status: 'error',
                    duration: 3000,
                    isClosable: true,
                }),
            )
    }

    const onFormFieldChange = (e, key) => {
        setFormData((prev) => ({ ...prev, [key]: e.target.value }))
    }

    return (
        <form onSubmit={handleSubmit} style={{ width: '100%' }}>
            <HStack p={2} alignItems={'flex-start'} width={'100%'}>
                <Card w={'full'}>
                    <CardBody w={'full'}>
                        <Flex rowGap={2} flexDirection={'column'} w={'full'}>
                            <ItemsSelect
                                selected={formData.tags}
                                fieldName={'tag'}
                                title={'Tag'}
                                onChange={onFormFieldChange}
                                url={'/api/news-tags'}
                                isMulti
                                labelFormatter={(item) => item.en + ' ' + item.zh}
                            />
                            <FormControl onChange={(e) => onFormFieldChange(e, 'title')}>
                                <FormLabel>Title:</FormLabel>
                                <Input defaultValue={formData.title} type="text" />
                            </FormControl>
                            <FormControl onChange={(e) => onFormFieldChange(e, 'subtitle')}>
                                <FormLabel>Subtitle:</FormLabel>
                                <Input defaultValue={formData.subtitle} type="text" />
                            </FormControl>
                            <FormControl>
                                <FormLabel>Date:</FormLabel>
                                <DatePicker
                                    selected={formData.date * 1000}
                                    onChange={(newValue) => {
                                        newValue.setSeconds(0)
                                        onFormFieldChange(
                                            {
                                                target: {
                                                    value: Math.floor(new Date(newValue).getTime() / 1000),
                                                },
                                            },
                                            'date',
                                        )
                                    }}
                                    showTimeSelect
                                    dateFormat={'dd/MM/yyyy HH:mm'}
                                    timeIntervals={1}
                                    timeFormat={'HH:mm'}
                                />
                            </FormControl>
                            <FormControl onChange={(e) => onFormFieldChange(e, 'city')}>
                                <FormLabel>City:</FormLabel>
                                <Input defaultValue={formData.city} type="text" />
                            </FormControl>
                            <FormControl onChange={(e) => onFormFieldChange(e, 'cover')}>
                                <FormLabel>Cover:</FormLabel>
                                <Input defaultValue={formData.cover} type="text" />
                            </FormControl>
                            <FormControl onChange={(e) => onFormFieldChange(e, 'location')}>
                                <FormLabel>Location:</FormLabel>
                                <Input defaultValue={formData.location} type="text" />
                            </FormControl>
                            <FormControl>
                                <FormLabel>Opening times:</FormLabel>
                                <DatePicker
                                    selected={formData.dateFrom * 1000}
                                    onChange={(newValue) => {
                                        newValue.setSeconds(0)
                                        onFormFieldChange(
                                            {
                                                target: {
                                                    value: Math.floor(new Date(newValue).getTime() / 1000),
                                                },
                                            },
                                            'dateFrom',
                                        )
                                    }}
                                    showTimeSelect
                                    dateFormat={'dd/MM/yyyy HH:mm'}
                                    timeIntervals={1}
                                    timeFormat={'HH:mm'}
                                />
                            </FormControl>
                            <FormControl>
                                <DatePicker
                                    selected={formData.dateTo * 1000}
                                    onChange={(newValue) => {
                                        newValue.setSeconds(0)
                                        onFormFieldChange(
                                            {
                                                target: {
                                                    value: Math.floor(new Date(newValue).getTime() / 1000),
                                                },
                                            },
                                            'dateTo',
                                        )
                                    }}
                                    showTimeSelect
                                    dateFormat={'dd/MM/yyyy HH:mm'}
                                    timeIntervals={1}
                                    timeFormat={'HH:mm'}
                                />
                            </FormControl>
                            <FormControl onChange={(e) => onFormFieldChange(e, 'admission')}>
                                <FormLabel>Admission:</FormLabel>
                                <Input defaultValue={formData.admission} type="text" />
                            </FormControl>
                            <FormControl display={'flex'} alignItems={'center'}>
                                <FormLabel mb={0}>Main Event:</FormLabel>
                                <Checkbox
                                    isChecked={formData.mainEvent}
                                    onChange={(e) =>
                                        onFormFieldChange({ target: { value: e.target.checked } }, 'mainEvent')
                                    }
                                />
                            </FormControl>
                            <Button type="submit">Submit</Button>
                        </Flex>
                    </CardBody>
                </Card>

                {params.id !== undefined && (
                    <Stack width={'40%'} maxWidth={'600px'} gap={'12px'}>
                        <MetaFormCard
                            formData={formData}
                            onFormFieldChange={onFormFieldChange}
                            ogImageUploadUrl={'/api/admin/news-item/upload/og/image'}
                            load={load}
                        />

                        <FileUpload
                            title={'Image'}
                            url={'/api/admin/news-item/upload/image'}
                            fileUrl={formData.previewImg}
                            onUpload={load}
                            id={params.id}
                        />

                        <Card>
                            <CardBody>
                                <FormControl onChange={(e) => onFormFieldChange(e, 'imageCaption')}>
                                    <FormLabel>Image caption:</FormLabel>
                                    <Input defaultValue={formData.imageCaption} type="text" />
                                </FormControl>

                                <FormControl onChange={(e) => onFormFieldChange(e, 'imageCaptionZh')}>
                                    <FormLabel>Image caption Zh :</FormLabel>
                                    <Input defaultValue={formData.imageCaptionZh} type="text" />
                                </FormControl>
                            </CardBody>
                        </Card>
                    </Stack>
                )}
            </HStack>
        </form>
    )
}
