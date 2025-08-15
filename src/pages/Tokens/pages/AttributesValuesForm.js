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

export const AttributesValuesForm = () => {
    const params = useParams()
    const navigate = useNavigate()
    const { authToken } = useAuthToken()
    const toast = useToast()
    const [loading, setLoading] = useState(false)
    const [formData, setFormData] = useState({
        value: '',
    })
    const onFormFieldChange = (e, key) => {
        setFormData((prev) => ({ ...prev, [key]: e.target.value }))
    }
    console.log('params.id: ', params.id)
    console.log('params.idEdit: ', params.idEdit)

    const load = async () => {
        if (!parseInt(params.idEdit)) return

        try {
            const response = await getRequestById(
                `admin/tokens/attributes/${parseInt(params.id)}/values`,
            )

            const data = response.data.data
            const targetObject = data.find((item) => item.id === parseInt(params.idEdit))

            setFormData(targetObject)
        } catch (error) {
            console.error('Error loading event data:', error)
        }
    }

    useEffect(() => {
        if (authToken && params.idEdit) {
            void load()
        }
    }, [authToken, params, params.idEdit])
    
    const handleSubmit = async (e) => {
        e.preventDefault()
        setLoading(true)
        try {
            const url = params.idEdit
                ? `admin/tokens/attributes/${parseInt(params.id)}/values/${parseInt(params.idEdit)}`
                : `admin/tokens/attributes/${parseInt(params.id)}/values`

            let response
            
            if (params.idEdit) {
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
            if (params.idEdit) {
                void load()
                navigate(`/admin/tokens-attributes/${parseInt(params.id)}/tokens-attributes-values`)
            } else {
                navigate(
                    `/admin/tokens-attributes/${parseInt(params.id)}/tokens-attributes-values`,
                )
            }
        } catch (err) {
            toast({
                title: 'Error',
                description: err.response?.data || 'Update Error',
                status: 'error',
                duration: 3000,
                isClosable: true,
            })
            navigate(
                `/admin/tokens-attributes/${parseInt(params.id)}/tokens-attributes-values`,
            )
            
        } finally {
            setLoading(false)
        }
    }

    return (
        <form onSubmit={handleSubmit} style={{ width: '100%' }}>
            <HStack p={2} alignItems={'flex-start'} width={'100%'}>
                <Card>
                    <CardBody width={'600px'}>
                        <Flex rowGap={2} flexDirection={'column'}>
                            <FormControl onChange={(e) => onFormFieldChange(e, 'value')}>
                                <FormLabel>Value:</FormLabel>
                                <Input defaultValue={formData.value} type="text" required />
                            </FormControl>

                            <Button type="submit">{loading ? <Spinner /> : 'Submit'}</Button>
                        </Flex>
                    </CardBody>
                </Card>
            </HStack>
        </form>
    )
}
