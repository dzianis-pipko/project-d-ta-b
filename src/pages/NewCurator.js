import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
    Button,
    Card,
    CardBody,
    Flex,
    FormControl,
    FormLabel,
    Input,
    Spinner,
    Textarea,
    useToast,
} from '@chakra-ui/react'
import { postRequest } from '../api/api'

function NewCurator() {
    const toast = useToast()
    const navigate = useNavigate()
    const [loading, setLoading] = useState(false)
    const [formData, setFormData] = useState({
        name: '',
        bio: '',
        position: 'Curator',
    })
    const onFormFieldChange = (e, key) => {
        setFormData((prev) => ({ ...prev, [key]: e.target.value }))
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setLoading(true)
        try {
            let response = await postRequest('/admin/curators', formData)

            navigate(`/admin/curator/${response.data.id}`)
        } catch (err) {
            toast({
                title: 'Error',
                description: err.response?.data || JSON.stringify(err),
                status: 'error',
                duration: 3000,
                isClosable: true,
            })
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="NewCurator">
            <Card m={2} maxWidth={'600px'}>
                <CardBody>
                    <form onSubmit={handleSubmit}>
                        <Flex rowGap={2} flexDirection={'column'}>
                            <FormControl onChange={(e) => onFormFieldChange(e, 'name')}>
                                <FormLabel>Name:</FormLabel>
                                <Input defaultValue={formData.name} type="text" required={true} />
                            </FormControl>

                            <FormControl onChange={(e) => onFormFieldChange(e, 'bio')}>
                                <FormLabel>Description:</FormLabel>
                                <Textarea defaultValue={formData.bio} required={true} />
                            </FormControl>

                            <FormControl onChange={(e) => onFormFieldChange(e, 'position')}>
                                <FormLabel>Position:</FormLabel>
                                <Input defaultValue={formData.position} type="text" required={true} />
                            </FormControl>

                            <Button type={'submit'}>{loading ? <Spinner /> : 'Submit'}</Button>
                        </Flex>
                    </form>
                </CardBody>
            </Card>
        </div>
    )
}

export default NewCurator
