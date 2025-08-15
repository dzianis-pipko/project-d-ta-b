import { useNavigate, useParams } from 'react-router-dom'
import axios from 'axios'
import { useCallback, useEffect, useState } from 'react'
import {
    Button,
    Card,
    CardBody,
    Flex,
    FormControl,
    FormLabel,
    Input,
    NumberInput,
    NumberInputField,
    Spinner,
    useToast,
} from '@chakra-ui/react'
import { useAuthToken } from '../../hooks/useAuthToken'

export const CollectorsClubMainSliderForm = () => {
    const navigate = useNavigate()
    const toast = useToast()
    const params = useParams()
    const id = params.id

    const { authToken } = useAuthToken()
    const [formData, setFormData] = useState({
        main_title: '',
        sub_title: '',
        interval: 0,
    })
    const [loading, setLoading] = useState(false)

    const handleSubmit = async (e) => {
        e.preventDefault()
        setLoading(true)
        try {
            let response
            if (id) {
                response = await axios.put(`/api/admin/collectors-club/sliders/${id}`, formData, {
                    headers: { Authorization: `bearer ${authToken}` },
                })
            } else {
                response = await axios.post('/api/admin/collectors-club/sliders', formData, {
                    headers: { Authorization: `bearer ${authToken}` },
                })
            }
            navigate('/admin/collectors-club/main-slider')
            toast({
                title: 'Success',
                description: 'Saved successfully',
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
        }
        setLoading(false)
    }

    const onFormFieldChange = (e, key) => {
        setFormData((prev) => ({ ...prev, [key]: e.target.value }))
    }

    const load = useCallback(async () => {
        if (!id) return
        try {
            const response = await axios.get(`/api/admin/collectors-club/sliders/${id}`, {
                headers: { Authorization: `bearer ${authToken}` },
            })
            setFormData(response.data)
        } catch (error) {
            console.error('Error loading slider data:', error)
        }
    }, [id, authToken])

    useEffect(() => {
        if (authToken) {
            void load()
        }
    }, [authToken, id, load])

    const handleDelete = async () => {
        if (!id) return
        try {
            await axios.delete(`/api/admin/collectors-club/sliders/${id}`, {
                headers: { Authorization: `bearer ${authToken}` },
            })
            navigate('/admin/collectors-club/main-slider')
            toast({
                title: 'Success',
                description: 'Deleted successfully',
                status: 'success',
                duration: 3000,
                isClosable: true,
            })
        } catch (error) {
            toast({
                title: 'Error',
                description: 'Failed to delete',
                status: 'error',
                duration: 3000,
                isClosable: true,
            })
        }
    }

    const names = {
        main_title: 'Main Title',
        sub_title: 'Sub Title',
    }

    return (
        <Flex flexDirection={'column'} maxWidth={'600px'} rowGap={2} m={2}>
            <Card>
                <CardBody>
                    <form onSubmit={handleSubmit}>
                        {['main_title', 'sub_title'].map((key) => (
                            <FormControl key={key} onChange={(e) => onFormFieldChange(e, key)}>
                                <FormLabel>{names[key]}:</FormLabel>
                                <Input value={formData[key] || ''} required />
                            </FormControl>
                        ))}
                        <Button mt={1} type="submit" disabled={loading}>
                            {loading ? <Spinner /> : 'Save'}
                        </Button>
                    </form>
                </CardBody>
            </Card>
        </Flex>
    )
}
