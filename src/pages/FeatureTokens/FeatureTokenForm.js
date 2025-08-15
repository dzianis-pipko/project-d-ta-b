import { useNavigate, useParams } from 'react-router-dom'

import axios from 'axios'

import { useEffect, useState } from 'react'

import {
    Button,
    Card,
    CardBody,
    Flex,
    FormControl,
    FormLabel,
    Image,
    Input,
    Spinner,
    Text,
    useToast,
} from '@chakra-ui/react'
import { Select as MultiSelect } from 'chakra-react-select'
import { useAuthToken } from '../../hooks/useAuthToken'

export const FeatureTokenForm = () => {
    const navigate = useNavigate()
    const toast = useToast()
    const params = useParams()
    const id = params.id
    const { authToken } = useAuthToken()
    const [futureToken, setFutureToken] = useState(null)
    const [previewImg, setPreviewImg] = useState(null)
    const [tokens, setTokens] = useState([])
    const [tokenID, setTokenID] = useState()
    const [loading, setLoading] = useState(false)

    useEffect(() => {
        async function load() {
            const response = await axios.get(`/api/admin/tokens`, { headers: { Authorization: `bearer ${authToken}` } })
            setTokens(response.data)
        }

        if (authToken) {
            load()
        }
    }, [authToken])

    async function load() {
        if (!id) return
        const response = await axios.post(`/api/feature-token`, { id: parseInt(id) })
        setFutureToken(response.data)
        setTokenID(response.data.tokenID)
    }

    const submitImgPreview = async (e) => {
        e.preventDefault()
        const formData = new FormData()
        formData.append('id', parseInt(id))
        formData.append('file', previewImg)

        setLoading(true)
        await axios
            .post('/api/admin/feature-token/upload/image', formData, {
                headers: { Authorization: `bearer ${authToken}` },
            })
            .then((res) => {
                void load()
                setPreviewImg(null)
            })
            .catch((err) =>
                toast({
                    title: 'Error',
                    description: err.response?.data || 'File Upload Error',
                    status: 'error',
                    duration: 3000,
                    isClosable: true,
                }),
            )
        setLoading(false)
    }

    useEffect(() => {
        if (authToken) {
            void load()
        }
    }, [authToken, id])

    const handleChangeTokens = (val) => {
        setTokenID(val.value)
    }

    const handleSubmit = (e) => {
        e.preventDefault()

        axios
            .post(
                '/api/admin/feature-token/create',
                {
                    tokenID,
                },
                { headers: { Authorization: `bearer ${authToken}` } },
            )
            .then((res) => {
                navigate(`/admin/featureTokens/edit/${res.data.id}`)
            })
            .catch((err) =>
                toast({
                    title: 'Error',
                    description: err.response?.data || 'Update Error',
                    status: 'error',
                    duration: 3000,
                    isClosable: true,
                }),
            )
    }

    const tokenOptions = tokens.map(({ id, name }) => ({ value: id, label: name }))
    const selectedToken = tokenID ? tokenOptions.find((token) => token.value === tokenID) : null

    return (
        <div>
            <Flex flexDirection={'column'} maxWidth={'600px'} rowGap={2} m={2}>
                <Card>
                    <CardBody>
                        {futureToken?.previewImg && (
                            <Image height={'auto'} src={futureToken?.previewImg} background={'gray.300'} />
                        )}

                        {!id ? (
                            <form onSubmit={handleSubmit}>
                                <FormControl>
                                    <FormLabel>Token:</FormLabel>
                                    <MultiSelect
                                        value={selectedToken}
                                        onChange={handleChangeTokens}
                                        tagVariant="solid"
                                        options={tokenOptions}
                                        menuPlacement={'top'}
                                    />
                                </FormControl>

                                <Button mt={1} type="submit" isDisabled={!tokenID}>
                                    {loading ? <Spinner /> : 'Create'}
                                </Button>
                            </form>
                        ) : (
                            <>
                                <Text>ID: {futureToken?.id}</Text>

                                <Text>Token: {selectedToken?.label}</Text>

                                <Text>Token ID: {selectedToken?.value}</Text>

                                <form onSubmit={submitImgPreview}>
                                    <FormControl mt={2}>
                                        <FormLabel>Preview image</FormLabel>
                                        <Input
                                            type="file"
                                            onChange={(e) => setPreviewImg(e.target.files[0])}
                                            sx={{
                                                '::file-selector-button': {
                                                    height: 10,
                                                    padding: 0,
                                                    mr: 4,
                                                    background: 'none',
                                                    border: 'none',
                                                    fontWeight: 'bold',
                                                },
                                            }}
                                            required
                                        />
                                    </FormControl>

                                    <Button mt={1} type="submit" isDisabled={!previewImg}>
                                        {loading ? <Spinner /> : 'Upload preview image'}
                                    </Button>
                                </form>
                            </>
                        )}
                    </CardBody>
                </Card>
            </Flex>
        </div>
    )
}
