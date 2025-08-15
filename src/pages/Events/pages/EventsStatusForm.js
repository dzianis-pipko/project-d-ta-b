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
import axios from 'axios'
import { getRequest, postRequest } from '../../../api/api'

export const EventsStatusForm = () => {
    const params = useParams()
    const navigate = useNavigate()
    const { authToken } = useAuthToken()
    const toast = useToast()
    const [loading, setLoading] = useState(false)
    const [formData, setFormData] = useState({
        status: '',
    })

    const load = async () => {
        try {
            const response = await getRequest('/admin/events/statuses')

            const result = response.data.results[parseInt(params.id)]

            if (typeof result === 'string') {
                setFormData({
                    status: result,
                })
            } else {
                console.warn('Unexpected response format:', result)
            }
        } catch (error) {
            console.error('Error loading data:', error)
        }
    }

    useEffect(() => {
        if (authToken && params.id) {
            void load()
        }
    }, [authToken, params.id])

    const handleSubmit = async () => {
        setLoading(true)
        try {
            const url = params.id ? `/admin/events/${params.id}` : '/api/admin/events'

            const response = await postRequest(url, {
                ...formData,
            })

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
                navigate(`/admin/events/${params.id}`)
            }
        } catch (err) {
            toast({
                title: 'Error',
                description: err.response?.data || 'Create Error',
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
                            <FormControl onChange={(e) => onFormFieldChange(e, 'status')}>
                                <FormLabel>Status:</FormLabel>
                                <Input defaultValue={formData.status} type="text" required />
                            </FormControl>

                            <Button type="submit">{loading ? <Spinner /> : 'Submit'}</Button>
                        </Flex>
                    </CardBody>
                </Card>
            </form>
        </HStack>
    )
}
