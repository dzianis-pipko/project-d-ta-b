import { useForm } from 'react-hook-form'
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
    FormErrorMessage,
} from '@chakra-ui/react'
import { postRequest } from '../../api/api'

function NewArtist() {
    const navigate = useNavigate()
    const toast = useToast()
    const {
        handleSubmit,
        register,
        formState: { errors, isSubmitting },
    } = useForm()

    const onSubmit = async (formData) => {
        try {
            let response = await postRequest('/admin/artists', formData)
            navigate(`/admin/artist/${parseInt(response.data.id)}`)
        } catch (err) {
            toast({
                title: 'Error',
                description: err.response?.data.error || err.response?.data || JSON.stringify(err),
                status: 'error',
                duration: 3000,
                isClosable: true,
            })
        }
    }

    return (
        <div className="NewArtist">
            <Card m={4} maxWidth={'600px'}>
                <CardBody>
                    <form onSubmit={handleSubmit(onSubmit)}>
                        <Flex gap={'8px'} flexDirection={'column'}>
                            <FormControl isInvalid={errors.name}>
                                <FormLabel>Name:</FormLabel>
                                <Input {...register('name', { required: 'Name is required' })} />
                                <FormErrorMessage>{errors.name && errors.name.message}</FormErrorMessage>
                            </FormControl>

                            <FormControl>
                                <FormLabel>Surname:</FormLabel>
                                <Input {...register('surname')} />
                            </FormControl>

                            <FormControl isInvalid={errors.position}>
                                <FormLabel>Position:</FormLabel>
                                <Input
                                    {...register('position', {
                                        required: 'Position is required',
                                    })}
                                    defaultValue={'Artist'}
                                />
                                <FormErrorMessage>{errors.position && errors.position.message}</FormErrorMessage>
                            </FormControl>

                            <FormControl isInvalid={errors.wallet}>
                                <FormLabel>Wallet:</FormLabel>
                                <Input {...register('wallet', { required: 'Wallet is required' })} />
                                <FormErrorMessage>{errors.wallet && errors.wallet.message}</FormErrorMessage>
                            </FormControl>

                            <FormControl>
                                <FormLabel>Description:</FormLabel>
                                <Textarea {...register('bio')} />
                            </FormControl>


                            <Button type={'submit'} isLoading={isSubmitting}>
                                {isSubmitting ? <Spinner /> : 'Submit'}
                            </Button>
                        </Flex>
                    </form>
                </CardBody>
            </Card>
        </div>
    )
}

export default NewArtist
