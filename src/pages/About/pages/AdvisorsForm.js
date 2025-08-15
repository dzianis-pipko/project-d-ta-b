import { useNavigate, useParams } from 'react-router-dom'

import { useEffect, useState } from 'react'
import {
    Button,
    Card,
    CardBody,
    Flex,
    FormControl,
    FormLabel,
    Input,
    Spinner,
    Text,
    Textarea,
    useToast,
} from '@chakra-ui/react'
import { useAuthToken } from '../../../hooks/useAuthToken'
import { FileUpload } from '../../../components/FileUpload/FileUpload'
import { getRequestById, postRequest, putRequest } from '../../../api/api'

export const AdvisorsForm = () => {
    const navigate = useNavigate()
    const toast = useToast()
    const params = useParams()
    const id = params.id
    const { authToken } = useAuthToken()
    const [formData, setFormData] = useState({
        title: '',
        speciality: '',
        description: '',
    })
    const [loading, setLoading] = useState(false)
    const onFormFieldChange = (e, key) => {
        setFormData((prev) => ({ ...prev, [key]: e.target.value }))
    }

    const load = async () => {
        if (!id) return

        try {
            const response = await getRequestById(`/admin/advisors/${id}`)

            const data = response.data

            if (data && typeof data === 'object' && !Array.isArray(data)) {
                setFormData(data)
            } else {
                console.warn('Unexpected response format:', data)
            }
        } catch (error) {
            console.error('Error loading advisor data:', error)
        }
    }

    useEffect(() => {
        if (authToken) {
            load()
        }
    }, [authToken, id])

    const handleSubmit = async (e) => {
        e.preventDefault()

        setLoading(true)
        try {
            let response
            if (id) {
                response = await putRequest(`/admin/advisors/${id}`, formData)
            } else {
                response = await postRequest('/admin/advisors', formData)
            }

            if (id) {
                load()
            } else {
                navigate(`/admin/about/advisors/edit/${response.data.id}`)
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
                                <FormControl onChange={(e) => onFormFieldChange(e, 'title')}>
                                    <FormLabel>Title:</FormLabel>
                                    <Input defaultValue={formData.title} type="text" required={true} />
                                </FormControl>

                                <FormControl onChange={(e) => onFormFieldChange(e, 'speciality')}>
                                    <FormLabel>Speciality:</FormLabel>
                                    <Input defaultValue={formData.speciality} type="text" required />
                                </FormControl>

                                <FormControl onChange={(e) => onFormFieldChange(e, 'description')}>
                                    <FormLabel>description:</FormLabel>
                                    <Textarea defaultValue={formData.description} type="text" required />
                                </FormControl>

                                <Button mt={1} type="submit" isDisabled={!formData.title}>
                                    {loading ? <Spinner /> : 'Save'}
                                </Button>

                                {id && (
                                    <>
                                        <Text>ID: {formData?.id}</Text>

                                        <FileUpload
                                            title={'Image'}
                                            url={`/api/admin/advisors/${id}/image`}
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
