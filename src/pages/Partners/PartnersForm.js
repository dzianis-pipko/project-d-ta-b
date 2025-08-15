import { useNavigate, useParams } from 'react-router-dom'

import axios from 'axios'

import { useCallback, useEffect, useState } from 'react'

import { Button, Card, CardBody, Flex, FormControl, FormLabel, Input, Spinner, Text, useToast } from '@chakra-ui/react'
import { FileUpload } from '../../components/FileUpload/FileUpload'
import { useAuthToken } from '../../hooks/useAuthToken'

export const PartnersForm = () => {
    const navigate = useNavigate()
    const toast = useToast()
    const params = useParams()
    const id = params.id

    const { authToken } = useAuthToken()
    const [formData, setFormData] = useState({
        link: '',
        text: '',
        textZh: '',
        previewImg: '',
    })
    const [loading, setLoading] = useState(false)
    const handleSubmit = (e) => {
        e.preventDefault()
        setLoading(true)
        axios
            .post(
                '/api/admin/main-press/create',
                {
                    ...formData,
                },
                { headers: { Authorization: `bearer ${authToken}` } },
            )
            .then((res) => {
                if (!res.data.id) {
                    navigate('/admin/partners')
                } else {
                    navigate('/admin/partners/edit/' + res.data.id)
                }
                toast({
                    title: 'Success',
                    description: res.response?.data || 'Saved',
                    status: 'success',
                    duration: 3000,
                    isClosable: true,
                })
            })
            .catch((err) =>
                toast({
                    title: 'Error',
                    description: err.response?.data.error || err.response?.data || JSON.stringify(err),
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

    const load = useCallback(async () => {
        if (!id) return
        const response = await axios.post(`/api/main-press`, {
            id: parseInt(id),
        })
        setFormData(response.data)
    }, [id])

    useEffect(() => {
        if (authToken) {
            void load()
        }
    }, [authToken, id, load])

    return (
        <Flex flexDirection={'column'} maxWidth={'600px'} rowGap={2} m={2}>
            <Card>
                <CardBody>
                    <form onSubmit={handleSubmit}>
                        {!id && (
                            <>
                                <FormControl onChange={(e) => onFormFieldChange(e, 'link')}>
                                    <FormLabel>Link:</FormLabel>
                                    <Input defaultValue={formData.link} required />
                                </FormControl>
                                <Button mt={1} type="submit">
                                    {loading ? <Spinner /> : 'Save'}
                                </Button>
                            </>
                        )}

                        {id && (
                            <>
                                <Text>ID: {formData?.id}</Text>
                                <Text>link: {formData?.link}</Text>
                                <FileUpload
                                    title={'Press image'}
                                    url={'/api/admin/main-press/upload/image'}
                                    fileUrl={formData?.previewImg}
                                    onUpload={load}
                                    id={params?.id}
                                />
                            </>
                        )}
                    </form>
                </CardBody>
            </Card>
        </Flex>
    )
}
