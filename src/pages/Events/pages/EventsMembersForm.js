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
    Stack,
    useToast,
} from '@chakra-ui/react'
import { MetaFormCard } from '../../../components/MetaFormCard/MetaFormCard'
import { getRequestById, postRequest, putRequest } from '../../../api/api'
import { MediaUpload } from '../../../components/MediaUpload/MediaUpload'

export const EventsMembersForm = () => {
    const params = useParams()
    const navigate = useNavigate()
    const { authToken } = useAuthToken()
    const toast = useToast()
    const [loading, setLoading] = useState(false)
    const [formData, setFormData] = useState({
        name: '',
        position: '',
        avatar: '',
    })
    const onFormFieldChange = (e, key) => {
        setFormData((prev) => ({ ...prev, [key]: e.target.value }))
    }

    const load = async () => {
        if (!parseInt(params.idEdit)) return

        try {
            const response = await getRequestById(`admin/event-members/${parseInt(params.idEdit)}`)

            const data = response.data

            if (data && typeof data === 'object' && !Array.isArray(data)) {
                setFormData(data)
            } else {
                console.warn('Unexpected response format:', data)
            }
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
                ? `/admin/event-members/${parseInt(params.idEdit)}`
                : `/admin/event-members?event=${parseInt(params.id)}`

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
            } else {
                navigate(`/admin/event/${parseInt(params.id)}/members/edit/${response.data.id}`)
            }
        } catch (err) {
            toast({
                title: 'Error',
                description: err.response?.data || 'Update Error',
                status: 'error',
                duration: 3000,
                isClosable: true,
            })
        } finally {
            setLoading(false)
        }
    }

    const avatarUrl =
        typeof formData.avatar === 'string' ? formData.avatar : (formData.avatar && formData.avatar.url) || ''

    return (
        <form onSubmit={handleSubmit} style={{ width: '100%' }}>
            <HStack p={2} alignItems={'flex-start'} width={'100%'}>
                <Card>
                    <CardBody width={'600px'}>
                        <Flex rowGap={2} flexDirection={'column'}>
                            <FormControl onChange={(e) => onFormFieldChange(e, 'name')}>
                                <FormLabel>Name:</FormLabel>
                                <Input defaultValue={formData.name} type="text" required />
                            </FormControl>

                            <FormControl onChange={(e) => onFormFieldChange(e, 'position')}>
                                <FormLabel>Position:</FormLabel>
                                <Input defaultValue={formData.position} type="text" required />
                            </FormControl>

                            <Button type="submit">{loading ? <Spinner /> : 'Submit'}</Button>
                        </Flex>
                    </CardBody>
                </Card>

                {params.idEdit !== undefined && (
                    <Stack width={'40%'} maxWidth={'600px'} gap={'12px'}>
                        <MediaUpload
                            title={'Avatar'}
                            url={`/api/admin/event-members/${parseInt(params.idEdit)}`}
                            fileUrl={avatarUrl}
                            onUpload={load}
                            id={formData.id}
                            isEvents
                        />

                        <MetaFormCard
                            formData={formData}
                            onFormFieldChange={onFormFieldChange}
                            ogImageUploadUrl={'/api/admin/news-item/upload/og/image'}
                            load={load}
                        />
                    </Stack>
                )}
            </HStack>
        </form>
    )
}
