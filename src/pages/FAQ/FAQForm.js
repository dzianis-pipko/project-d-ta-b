import { useNavigate, useParams } from 'react-router-dom'

import axios from 'axios'

import { useEffect, useState } from 'react'

import { Button, Card, CardBody, Flex, FormControl, FormLabel, Input, Spinner, useToast } from '@chakra-ui/react'
import { useAuthToken } from '../../hooks/useAuthToken'

export const FAQForm = () => {
    const navigate = useNavigate()
    const toast = useToast()
    const params = useParams()
    const id = params.id

    const { authToken } = useAuthToken()
    const [formData, setFormData] = useState({
        title: '',
        titleZh: '',
        text: '',
        textZh: '',
    })
    const [loading, setLoading] = useState(false)
    const handleSubmit = (e) => {
        e.preventDefault()
        setLoading(true)
        axios
            .post(
                id ? '/api/admin/faq/edit' : '/api/admin/faq/create',
                {
                    ...formData,
                },
                { headers: { Authorization: `bearer ${authToken}` } },
            )
            .then((res) => {
                navigate('/admin/faq')
            })
            .catch((err) =>
                toast({
                    title: 'Error',
                    description: err.response?.data || JSON.stringify(err),
                    status: 'error',
                    duration: 3000,
                    isClosable: true,
                }),
            )
        setLoading(false)
    }
    const onFormFieldChange = (e, key) => {
        setFormData((prev) => ({ ...prev, [key]: e.target.value }))
    }

    async function load() {
        if (!id) return
        const response = await axios.post(`/api/faq`, { id: parseInt(id) })
        setFormData(response.data)
    }

    useEffect(() => {
        if (authToken) {
            void load()
        }
    }, [authToken, id])

    return (
        <Flex flexDirection={'column'} maxWidth={'600px'} rowGap={2} m={2}>
            <Card>
                <CardBody>
                    <form onSubmit={handleSubmit}>
                        <FormControl onChange={(e) => onFormFieldChange(e, 'title')}>
                            <FormLabel>Question:</FormLabel>
                            <Input defaultValue={formData.title} required />
                        </FormControl>

                        <FormControl onChange={(e) => onFormFieldChange(e, 'titleZh')}>
                            <FormLabel>Question Zh:</FormLabel>
                            <Input defaultValue={formData.titleZh} />
                        </FormControl>

                        <FormControl onChange={(e) => onFormFieldChange(e, 'text')}>
                            <FormLabel>Text:</FormLabel>
                            <Input defaultValue={formData.text} required />
                        </FormControl>

                        <FormControl onChange={(e) => onFormFieldChange(e, 'textZh')}>
                            <FormLabel>Text Zh:</FormLabel>
                            <Input defaultValue={formData.textZh} />
                        </FormControl>

                        <Button mt={1} type="submit" isDisabled={!formData.title || !formData.text}>
                            {loading ? <Spinner /> : 'Save'}
                        </Button>
                    </form>
                </CardBody>
            </Card>
        </Flex>
    )
}
