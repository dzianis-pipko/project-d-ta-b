import {useAuthToken} from '../../../hooks/useAuthToken'
import {useEffect, useState} from 'react'
import {useNavigate, useParams} from 'react-router-dom'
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
import {getRequestById, postRequest, putRequest} from '../../../api/api'

export const AttributesForm = () => {
    const params = useParams()
    const navigate = useNavigate()
    const { authToken } = useAuthToken()
    const toast = useToast()
    const [loading, setLoading] = useState(false)
    const [formData, setFormData] = useState({
        trait_type: '',
    })

    const onFormFieldChange = (e, key) => {
        setFormData((prev) => ({ ...prev, [key]: e.target.value }))
    }

    const load = async () => {
        if (!parseInt(params.id)) return

        try {
            const response = await getRequestById(`/admin/tokens/attributes/${parseInt(params.id)}`)

            const data = response.data.data

            if (data && typeof data === 'object' && !Array.isArray(data)) {
                setFormData({
                    ...data,
                })
            } else {
                console.warn('Unexpected response format:', data)
            }
        } catch (error) {
            console.error('Error loading event data:', error)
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
            const url = params.id ? `admin/tokens/attributes/${parseInt(params.id)}` : 'admin/tokens/attributes'

            let response

            if (params.id) {
                response = await putRequest(url, {
                    ...formData,
                })
            } else {
                response = await postRequest(url, {
                    ...formData,
                })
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
                navigate(`/admin/tokens-attributes`)
            } else {
                navigate(`/admin/tokens-attributes`) //edit/${response.data.id}
            }
        } catch (err) {
            console.error('err ', err)
            toast({
                title: 'Error',
                description: err.response?.data.error || err.response?.data || 'Update Error',
                status: 'error',
                duration: 3000,
                isClosable: true,
            })
        } finally {
            setLoading(false)
        }
    }

    return (
        <form onSubmit={handleSubmit} style={{ width: '100%' }}>
            <HStack p={2} alignItems={'flex-start'} width={'100%'}>
                <Card style={{ width: '50%' }}>
                    <CardBody>
                        <Flex rowGap={2} flexDirection={'column'}>
                            <FormControl onChange={(e) => onFormFieldChange(e, 'trait_type')}>
                                <FormLabel>Type:</FormLabel>
                                <Input defaultValue={formData.trait_type} type="text" required />
                            </FormControl>

                            <Button type="submit">{loading ? <Spinner /> : 'Submit'}</Button>
                        </Flex>
                    </CardBody>
                </Card>
            </HStack>
        </form>
    )
}
