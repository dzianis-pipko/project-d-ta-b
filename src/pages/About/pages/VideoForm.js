import { useNavigate, useParams } from 'react-router-dom'

import axios from 'axios'

import { useEffect, useState } from 'react'
import { Button, Card, CardBody, Flex, FormControl, FormLabel, Input, Spinner, Text, useToast } from '@chakra-ui/react'
import { useAuthToken } from '../../../hooks/useAuthToken'
import { FileUpload } from '../../../components/FileUpload/FileUpload'
import { getRequest, postRequest } from '../../../api/api'

export const VideoForm = () => {
    const navigate = useNavigate()
    const toast = useToast()
    const params = useParams()
    const id = params.id
    const { authToken } = useAuthToken()
    const [formData, setFormData] = useState({})
    const [loading, setLoading] = useState(false)
    const onFormFieldChange = (e, key) => {
        setFormData((prev) => ({ ...prev, [key]: e.target.value }))
    }

    const load = async () => {
        if (!id) return

        try {
            const response = await getRequest('/admin/about/video')

            const data = response.data

            if (data && typeof data === 'object' && !Array.isArray(data)) {
                setFormData(data)
            } else {
                console.warn('Unexpected response format:', data)
            }
        } catch (error) {
            console.error('Error loading video data:', error)
        }
    }

    useEffect(() => {
        if (authToken) {
            load()
        }
    }, [authToken, id])

    const handleSubmit = async () => {
        setLoading(true)
        try {
            const url = id ? '/admin/about/video/edit' : '/admin/about/video/create'

            const response = await postRequest(url, {
                id: id,
                ...formData,
            })

            if (id) {
                load()
            } else {
                navigate(`/admin/about/video/edit/${response.data.id}`)
            }
        } catch (err) {
            toast({
                title: 'Error',
                description: err.response?.data || 'Update Error',
                status: 'error',
                duration: 3000,
                isClosable: true,
            })
        } finally {
            setLoading(false)
        }
    }

    return (
        <div>
            <Flex flexDirection={'column'} maxWidth={'600px'} rowGap={2} m={2}>
                <Card>
                    <CardBody>
                        <form onSubmit={handleSubmit}>
                            <Flex gap={'16px'} flexDirection={'column'}>
                                <FormControl onChange={(e) => onFormFieldChange(e, 'name')}>
                                    <FormLabel>Video title:</FormLabel>
                                    <Input defaultValue={formData.name} type="text" required={true} />
                                </FormControl>

                                <Button mt={1} type="submit" isDisabled={!formData.name}>
                                    {loading ? <Spinner /> : 'Save'}
                                </Button>

                                {id && (
                                    <>
                                        <Text>ID: {formData?.id}</Text>

                                        <FileUpload
                                            title={'Video'}
                                            url={'/api/admin/about/video/upload/video'}
                                            fileUrl={formData.previewVideo}
                                            onUpload={load}
                                            id={params.id}
                                            isVideo
                                        />

                                        <FileUpload
                                            title={'Preview'}
                                            url={'/api/admin/about/video/upload/image'}
                                            fileUrl={formData.previewImg}
                                            onUpload={load}
                                            id={params.id}
                                        />
                                    </>
                                )}
                            </Flex>
                        </form>
                    </CardBody>
                </Card>
            </Flex>
        </div>
    )
}
