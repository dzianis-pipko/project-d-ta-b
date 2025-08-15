import { useAuthToken } from '../../../hooks/useAuthToken'
import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import {
    Button,
    Card,
    CardBody,
    Flex,
    FormControl,
    FormLabel,
    HStack,
    Input,
    Spinner,
    useToast,
} from '@chakra-ui/react'
import { getRequestById, postRequest, putRequest } from '../../../api/api'

export const EventsTagsForm = () => {
    const params = useParams()
    const navigate = useNavigate()
    const { authToken } = useAuthToken()
    const toast = useToast()
    const [loading, setLoading] = useState(false)
    const [formData, setFormData] = useState({
        en: '',
    })

    const load = async () => {
        if (!parseInt(params.id)) return

        try {
            const response = await getRequestById(`/admin/event-tags/${parseInt(params.id)}`)

            const data = response.data

            if (data && typeof data === 'object' && !Array.isArray(data)) {
                setFormData(data)
            } else {
                console.warn('Unexpected response format:', data)
            }
        } catch (error) {
            console.error('Error loading event tag data:', error)
        }
    }

    useEffect(() => {
        if (authToken && params.id) {
            void load()
        }
    }, [authToken, params.id])

    const handleSubmit = async (e) => {
        e.preventDefault()
        setLoading(true)
        try {
            const url = params.id ? `/admin/event-tags/${parseInt(params.id)}` : '/admin/event-tags'

            let response

            if (params.id) {
                response = await putRequest(url, formData)
            } else {
                response = await postRequest(url, formData)
            }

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
                navigate(`/admin/events/tags/edit/${response.data.id}`)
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

    const onFormFieldChange = (e, key) => {
        setFormData((prev) => ({ ...prev, [key]: e.target.value }))
    }

    return (
        <HStack p={2} alignItems={'flex-start'} width={'100%'}>
            <form
                onSubmit={handleSubmit}
                style={{
                    width: '50%',
                    maxWidth: '600px',
                }}
            >
                <Card>
                    <CardBody>
                        <Flex rowGap={2} flexDirection={'column'}>
                            <FormControl onChange={(e) => onFormFieldChange(e, 'en')}>
                                <FormLabel>En:</FormLabel>
                                <Input defaultValue={formData.en} type="text" required />
                            </FormControl>

                            <Button type="submit">{loading ? <Spinner /> : 'Submit'}</Button>
                        </Flex>
                    </CardBody>
                </Card>
            </form>
        </HStack>
    )
}
