import { useNavigate, useParams } from 'react-router-dom'

import axios from 'axios'

import { useEffect, useState } from 'react'

import { Button, Card, CardBody, Flex, FormControl, FormLabel, Input, Spinner, Text, useToast } from '@chakra-ui/react'
import { FileUpload } from '../../components/FileUpload/FileUpload'
import { useAuthToken } from '../../hooks/useAuthToken'

export const FutureTokenForm = () => {
    const navigate = useNavigate()
    const toast = useToast()
    const params = useParams()
    const id = params.id
    const { authToken } = useAuthToken()
    const [formData, setFormData] = useState({})
    const [loading, setLoading] = useState(false)
    const onFormFieldChange = (e, key) => {
        setFormData((prev) => ({ ...prev, [key]: e.target.value }))
    }

    async function load() {
        if (!id) return
        const response = await axios.post(`/api/future-token`, { id: parseInt(id) })
        setFormData(response.data)
    }

    // const submitImgPreview = async (e) => {
    //   e.preventDefault();
    //   const formData = new FormData();
    //   formData.append('id', parseInt(id));
    //   formData.append('file', previewImg);
    //
    //   setLoading(true);
    //   await axios
    //     .post('/api/admin/future-token/upload/image', formData, {headers: {'Authorization': `bearer ${atoken}`}})
    //     .then((res) => {
    //       void load();
    //       setPreviewImg(null);
    //     })
    //     .catch((err) => toast({
    //       title: 'Error',
    //       description: err.response?.data || 'File Upload Error',
    //       status: 'error',
    //       duration: 3000,
    //       isClosable: true,
    //     }));
    //   setLoading(false);
    // };

    useEffect(() => {
        if (authToken) {
            load()
        }
    }, [authToken, id])

    const handleSubmit = async () => {
        setLoading(true)
        await axios
            .post(
                id ? '/api/admin/future-token/edit' : '/api/admin/future-token/create',
                {
                    id: id,
                    ...formData,
                },
                { headers: { Authorization: `bearer ${authToken}` } },
            )
            .then((res) => {
                if (id) {
                    load()
                } else {
                    navigate(`/admin/futureTokens/edit/${res.data.id}`)
                }
            })
            .catch((err) =>
                toast({
                    title: 'Error',
                    description: err.response?.data.error || err.response?.data || 'Update Error',
                    status: 'error',
                    duration: 3000,
                    isClosable: true,
                }),
            )
        setLoading(false)
    }

    return (
        <div>
            <Flex flexDirection={'column'} maxWidth={'600px'} rowGap={2} m={2}>
                <Card>
                    <CardBody>
                        <form onSubmit={handleSubmit}>
                            <Flex gap={'16px'} flexDirection={'column'}>
                                <FormControl onChange={(e) => onFormFieldChange(e, 'name')} isDisabled={!!id}>
                                    <FormLabel>Name:</FormLabel>
                                    <Input defaultValue={formData.name} type="text" required />
                                </FormControl>

                                <FormControl onChange={(e) => onFormFieldChange(e, 'nameZh')} isDisabled={!!id}>
                                    <FormLabel>Name Zh:</FormLabel>
                                    <Input defaultValue={formData.nameZh} type="text" />
                                </FormControl>

                                <Button mt={1} type="submit" isDisabled={!formData.name}>
                                    {loading ? <Spinner /> : 'Save'}
                                </Button>

                                {id && (
                                    <>
                                        <Text>ID: {formData?.id}</Text>

                                        <FileUpload
                                            title={'Video'}
                                            url={'/api/admin/future-token/upload/video'}
                                            fileUrl={formData.previewVideo}
                                            onUpload={load}
                                            id={params.id}
                                            isVideo
                                        />

                                        <FileUpload
                                            title={'Image'}
                                            url={'/api/admin/future-token/upload/image'}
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
