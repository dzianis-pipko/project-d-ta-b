import { useCallback, useEffect, useState } from 'react'
import axios from 'axios'
import { Button, Card, CardBody, Flex, FormControl, FormLabel, Input, useToast } from '@chakra-ui/react'
import { useAuthToken } from '../../hooks/useAuthToken'
import { MediaUpload } from '../../components/MediaUpload/MediaUpload'

export const CollectorsClubBanner = () => {
    const toast = useToast()
    const { authToken } = useAuthToken()
    const [formData, setFormData] = useState({
        main_title: '',
        sub_title: '',
        media: '',
    })
    const [loading, setLoading] = useState(false)
    const [bannerExists, setBannerExists] = useState(false)

    const handleSubmit = async (e) => {
        e.preventDefault()
        setLoading(true)

        try {
            const endpoint = bannerExists
                ? '/api/admin/collectors-club/banner/update'
                : '/api/admin/collectors-club/banner'
            const method = bannerExists ? 'put' : 'post'
            await axios[method](endpoint, formData, {
                headers: { Authorization: `bearer ${authToken}` },
            })
            toast({
                title: 'Success',
                description: bannerExists ? 'Banner updated successfully' : 'Banner created successfully',
                status: 'success',
                duration: 3000,
                isClosable: true,
            })
            setBannerExists(true)
        } catch (err) {
            toast({
                title: 'Error',
                description: err.response?.data || 'An error occurred',
                status: 'error',
                duration: 3000,
                isClosable: true,
            })
        } finally {
            setLoading(false)
        }
    }

    const onFormFieldChange = (e, key) => {
        setFormData((prev) => ({ ...prev, [key]: e.target.value }))
    }

    const load = useCallback(async () => {
        try {
            const response = await axios.get('/api/admin/collectors-club/banner', {
                headers: { Authorization: `bearer ${authToken}` },
            })
            setFormData(response.data)
            setBannerExists(true)
        } catch (error) {
            console.error('Error loading banner data:', error)
            setBannerExists(false)
        }
    }, [authToken])

    useEffect(() => {
        if (authToken) {
            void load()
        }
    }, [authToken, load])

    return (
        <Flex flexDirection={'column'} maxWidth={'600px'} rowGap={2} m={2}>
            <Card>
                <CardBody>
                    <form onSubmit={handleSubmit}>
                        <FormControl mt={4}>
                            <FormLabel>Headline:</FormLabel>
                            <Input
                                value={formData.main_title}
                                onChange={(e) => onFormFieldChange(e, 'main_title')}
                                required
                            />
                        </FormControl>
                        <FormControl mt={4}>
                            <FormLabel>Subline:</FormLabel>
                            <Input
                                value={formData.sub_title}
                                onChange={(e) => onFormFieldChange(e, 'sub_title')}
                                required
                            />
                        </FormControl>
                        <MediaUpload
                            title="Media"
                            onUpload={load}
                            url="/api/admin/collectors-club/banner/media"
                            fileUrl={formData.media}
                            authToken={authToken}
                        />
                        <Button mt={4} type="submit" isLoading={loading}>
                            {bannerExists ? 'Update Banner' : 'Create Banner'}
                        </Button>
                    </form>
                </CardBody>
            </Card>
        </Flex>
    )
}
