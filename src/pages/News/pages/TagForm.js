import { useAuthToken } from '../../../hooks/useAuthToken'
import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Button, Card, CardBody, Flex, FormControl, FormLabel, HStack, Input, useToast } from '@chakra-ui/react'
import axios from 'axios'

export const TagForm = () => {
    const params = useParams()
    const navigate = useNavigate()
    const { authToken } = useAuthToken()
    const toast = useToast()
    const [formData, setFormData] = useState({
        en: '',
    })

    async function load() {
        try {
            const response = await axios.get(`/api/news-tags/${parseInt(params.id)}`)
            setFormData({
                ...response.data,
            })
        } catch (error) {
            console.error('Error loading tag data:', error)
            toast({
                title: 'Error',
                description: 'Failed to load tag data. Please try again.',
                status: 'error',
                duration: 3000,
                isClosable: true,
            })
        }
    }

    useEffect(() => {
        if (authToken && params.id) {
            void load()
        }
    }, [authToken, params.id])

    const handleSubmit = (e) => {
        e.preventDefault()
        const isEditing = !!params.id
        const url = isEditing ? `/api/admin/news-tags/${params.id}` : '/api/admin/news-tags'
        const method = isEditing ? axios.put : axios.post

        method(
            url,
            {
                ...formData,
            },
            { headers: { Authorization: `bearer ${authToken}` } },
        )
            .then((res) => {
                navigate(`/admin/tags`)
                toast({
                    title: 'Success',
                    description: isEditing ? 'Tag updated successfully' : 'Tag created successfully',
                    status: 'success',
                    duration: 3000,
                    isClosable: true,
                })
            })
            .catch((err) =>
                toast({
                    title: 'Error',
                    description:
                        err.response?.data.error || err.response?.data || (isEditing ? 'Update Error' : 'Create Error'),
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
                                <FormLabel>English:</FormLabel>
                                <Input defaultValue={formData.en} type="text" required />
                            </FormControl>

                            <Button type="submit">Submit</Button>
                        </Flex>
                    </CardBody>
                </Card>
            </form>
        </HStack>
    )
}
