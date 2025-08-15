import { useNavigate, useParams } from 'react-router-dom'

import axios from 'axios'

import { useCallback, useEffect, useState } from 'react'

import { Button, Card, CardBody, Flex, FormControl, FormLabel, Input, Spinner, useToast } from '@chakra-ui/react'
import { FileUpload } from '../../components/FileUpload/FileUpload'
import { useAuthToken } from '../../hooks/useAuthToken'

const HomeCuratorsForm = () => {
    const navigate = useNavigate()
    const toast = useToast()
    const params = useParams()
    const id = params.id

    const { authToken } = useAuthToken()
    const [formData, setFormData] = useState({
        sold: '',
        editions: '',
        type: '',
        price: '',
        name: '',
    })
    const [loading, setLoading] = useState(false)
    const handleSubmit = (e) => {
        e.preventDefault()
        setLoading(true)
        axios
            .post(
                id ? '/api/admin/main-hero/edit' : '/api/admin/main-hero/create',
                id
                    ? {
                          id: parseInt(id),
                          ...formData,
                      }
                    : {
                          ...formData,
                      },
                { headers: { Authorization: `bearer ${authToken}` } },
            )
            .then((res) => {
                if (!res.data.id) {
                    navigate('/admin/heroSlider')
                } else {
                    navigate('/admin/heroSlider/edit/' + res.data.id)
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
        const response = await axios.post(`/api/main-hero`, {
            id: parseInt(id),
        })
        setFormData(response.data)
    }, [id])

    useEffect(() => {
        if (authToken) {
            void load()
        }
    }, [authToken, id, load])

    const names = {
        sold: 'sold',
        editions: 'editions',
        type: 'type',
        price: 'price',
        name: 'name',
    }

    return (
        <Flex flexDirection={'column'} maxWidth={'600px'} rowGap={2} m={2}>
            <Card>
                <CardBody>
                    <form onSubmit={handleSubmit}>
                        {!id && (
                            <>
                                {['sold', 'editions', 'type', 'price', 'name'].map((key) => {
                                    return (
                                        <FormControl onChange={(e) => onFormFieldChange(e, key)}>
                                            <FormLabel>{names[key]}:</FormLabel>
                                            <Input defaultValue={formData[key]} required />
                                        </FormControl>
                                    )
                                })}
                                <Button mt={1} type="submit">
                                    {loading ? <Spinner /> : 'Save'}
                                </Button>
                            </>
                        )}

                        {id && (
                            <>
                                {['sold', 'editions', 'type', 'price', 'name'].map((key) => {
                                    return (
                                        <FormControl onChange={(e) => onFormFieldChange(e, key)}>
                                            <FormLabel>{names[key]}:</FormLabel>
                                            <Input defaultValue={formData[key]} required />
                                        </FormControl>
                                    )
                                })}

                                <FileUpload
                                    title={'Image'}
                                    url={'/api/admin/main-hero/upload/image'}
                                    fileUrl={formData?.previewImg}
                                    onUpload={load}
                                    id={params?.id}
                                />
                                <FileUpload
                                    title={'Video'}
                                    url={'/api/admin/main-hero/upload/video'}
                                    fileUrl={formData?.previewVideo}
                                    onUpload={load}
                                    id={params?.id}
                                    isVideo
                                />
                                <Button mt={1} type="submit">
                                    {loading ? <Spinner /> : 'Save'}
                                </Button>
                            </>
                        )}
                    </form>
                </CardBody>
            </Card>
        </Flex>
    )
}

export default HomeCuratorsForm
