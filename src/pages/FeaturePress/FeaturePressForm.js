import { useNavigate, useParams } from 'react-router-dom'

import axios from 'axios'

import { useEffect, useState } from 'react'

import { Button, Card, CardBody, Flex, FormControl, FormLabel, Input, Spinner, Text, useToast } from '@chakra-ui/react'
import { FileUpload } from '../../components/FileUpload/FileUpload'
import { useAuthToken } from '../../hooks/useAuthToken'

export const FeaturePressForm = () => {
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
                '/api/admin/feature-press/create',
                {
                    ...formData,
                },
                { headers: { Authorization: `bearer ${authToken}` } },
            )
            .then((res) => {
                if (!id) {
                    navigate('/admin/featurePress')
                } else {
                    void load()
                }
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
        const response = await axios.post(`/api/feature-press`, {
            id: parseInt(id),
        })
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
                        {!id && (
                            <>
                                <FormControl onChange={(e) => onFormFieldChange(e, 'link')}>
                                    <FormLabel>Link:</FormLabel>
                                    <Input defaultValue={formData.link} required />
                                </FormControl>

                                <FormControl onChange={(e) => onFormFieldChange(e, 'text')}>
                                    <FormLabel>Text:</FormLabel>
                                    <Input defaultValue={formData.text} required />
                                </FormControl>

                                <FormControl onChange={(e) => onFormFieldChange(e, 'textZh')}>
                                    <FormLabel>Text Zh:</FormLabel>
                                    <Input defaultValue={formData.textZh} />
                                </FormControl>

                                <Button
                                    mt={1}
                                    type="submit"
                                    isDisabled={!formData.link || !formData.text || !formData.textZh}
                                >
                                    {loading ? <Spinner /> : 'Save'}
                                </Button>
                            </>
                        )}

                        {id && (
                            <>
                                <Text>ID: {formData?.id}</Text>
                                <Text>link: {formData?.link}</Text>
                                <Text>text: {formData?.text}</Text>
                                <Text>textZh: {formData?.textZh}</Text>

                                <FileUpload
                                    title={'Press image'}
                                    url={'/api/admin/feature-press/upload/image'}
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
