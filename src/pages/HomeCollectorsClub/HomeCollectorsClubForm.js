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
    Spinner,
    useToast,
    Checkbox,
} from '@chakra-ui/react'
import { FileUpload } from '../../components/FileUpload/FileUpload'
import { useAuthToken } from '../../hooks/useAuthToken'
import { MediaUpload } from '../../components/MediaUpload/MediaUpload'

export const HomeCollectorsClubForm = () => {
    const navigate = useNavigate()
    const toast = useToast()
    const params = useParams()
    const id = params.id

    const { authToken } = useAuthToken()
    const [formData, setFormData] = useState({
        main_slide: false,
        main_title: '',
        place: '',
        text: '',
        main_active: false,
    })
    const [loading, setLoading] = useState(false)

    const handleSubmit = (e) => {
        e.preventDefault()
        setLoading(true)

        const apiCall = id
            ? axios.put(`/api/admin/main/collectors-club/${id}`, {
                  id: parseInt(id),
                  ...formData,
              })
            : axios.post('/api/admin/main/collectors-club', formData)

        apiCall
            .then((res) => {
                if (!res.data.id) {
                    navigate('/admin/home-collectors-club-form')
                } else {
                    navigate('/admin/home-collectors-club-form/edit/' + res.data.id)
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
            .finally(() => setLoading(false))
    }

    const onFormFieldChange = (e, key) => {
        const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value
        setFormData((prev) => ({ ...prev, [key]: value }))
    }
    const load = useCallback(async () => {
        if (!id) return
        try {
            const response = await axios.get(`/api/admin/main/collectors-club/${id}`)
            setFormData(response.data)
        } catch (error) {
            console.error('Error loading:', error)
            toast({
                title: 'Error',
                description: 'Failed to load',
                status: 'error',
                duration: 3000,
                isClosable: true,
            })
        }
    }, [id])

    useEffect(() => {
        if (authToken) {
            void load()
        }
    }, [authToken, id, load])

    const names = {
        main_title: 'Subtitle',
        text: 'Text',
        place: 'Place',
        main_slide: 'Main Slide',
        main_active: 'Main Slide Active',
    }

    return (
        <Flex flexDirection={'column'} maxWidth={'600px'} rowGap={2} m={2}>
            <Card>
                <CardBody>
                    <form onSubmit={handleSubmit}>
                        {['main_title', 'text', 'place'].map((key) => (
                            <FormControl key={key}>
                                <FormLabel>{names[key]}:</FormLabel>
                                <Input value={formData[key]} onChange={(e) => onFormFieldChange(e, key)} required />
                            </FormControl>
                        ))}
                        <FormControl display={'flex'} alignItems={'center'}>
                            <FormLabel marginBottom={0}>{names.main_slide}:</FormLabel>
                            <Checkbox
                                isChecked={formData.main_slide}
                                onChange={(e) => onFormFieldChange(e, 'main_slide')}
                            />
                        </FormControl>
                        <FormControl display={'flex'} alignItems={'center'}>
                            <FormLabel marginBottom={0}>{names.main_active}:</FormLabel>
                            <Checkbox
                                isChecked={formData.main_active}
                                onChange={(e) => onFormFieldChange(e, 'main_active')}
                            />
                        </FormControl>
                        {id && (
                            <>
                                <MediaUpload
                                    title={'Media'}
                                    url={`/api/admin/main/collectors-club/${id}/media`}
                                    fileUrl={formData?.media}
                                    onUpload={load}
                                    id={params?.id}
                                />
                            </>
                        )}
                        <Button mt={1} type="submit">
                            {loading ? <Spinner /> : 'Save'}
                        </Button>
                    </form>
                </CardBody>
            </Card>
        </Flex>
    )
}
