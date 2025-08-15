import { useParams } from 'react-router-dom'

import axios from 'axios'

import { useCallback, useEffect, useState } from 'react'

import {
    Box,
    Button,
    Card,
    CardBody,
    Flex,
    FormControl,
    FormLabel,
    Input,
    Text,
    Textarea,
    useToast,
} from '@chakra-ui/react'

import { ethers } from 'ethers'
import { FileUpload } from '../../../components/FileUpload/FileUpload'
import { MetaFormCard } from '../../../components/MetaFormCard/MetaFormCard'
import { useAuthToken } from '../../../hooks/useAuthToken'
import { getRequest, getRequestById, patchRequest, postRequest, putRequest } from '../../../api/api'
import { ItemsSelect } from '../../../components/ItemsSelect/ItemsSelect'

function Token() {
    const toast = useToast()
    const params = useParams()
    const { authToken } = useAuthToken()
    const [token, setToken] = useState(null)
    const [contractDetails, setContractDetails] = useState(null)
    const [meta, setMeta] = useState(null)
    const [cid, setCid] = useState('')

    const [price, setPrice] = useState('')
    const [ethPrice, setEthPrice] = useState('')
    const [loading, setLoading] = useState(false)

    const [formData, setFormData] = useState({
        name: '',
        nameZh: '',
        note: '',
        noteZh: '',
        details: '',
        detailsZh: '',
        siteURL: '',
        status: '',
        attributes: [],
        genres: [],
        media_tags: [],
    })

    const [status, seStatus] = useState('')

    const onFormFieldChange = (e, key) => {
        setFormData((prev) => ({ ...prev, [key]: e.target.value }))
    }

    const load = useCallback(async () => {
        try {
            const response = await getRequest(`/tokens/${parseInt(params.tokenId)}`)
            setPrice(response.data.price)
            setFormData({
                ...response.data,
                attributes: response.data.attributes ? response.data.attributes.map((i) => i.id) : [],
                genres: response.data.genres ? response.data.genres.map((i) => i.id) : [],
                media_tags: response.data.media_tags ? response.data.media_tags.map((i) => i.id) : [],
            })
            seStatus(response.data.status)

            const { data } = await getRequestById(`/artists/${parseInt(response.data.artist.id)}`)

            if (data) {
                setToken({
                    ...response.data,
                    artist: {
                        ...response.data.artist,
                        address721: data.address721,
                    },
                })

                const contract = data.address721.find((contract) => contract.address === response.data.address)
                if (contract) {
                    setContractDetails(contract)
                }
            }
        } catch (error) {
            console.error('Error loading token data:', error)
        }
    }, [params.tokenId])

    useEffect(() => {
        if (authToken) {
            void load()
        }
    }, [authToken, load])

    const loadBuy = async () => {
        try {
            const response = await postRequest(
                `/token/buy`,
                { id: parseInt(params.tokenId) })
            setCid(response.data.uri)
        } catch (error) {
            console.error('Error fetching token data:', error)
        }
    }

    useEffect(() => {
        if (meta !== null) {
            void loadBuy()
        }
    }, [meta, authToken, params.tokenId])

    useEffect(() => {
        if (price !== '') {
            setEthPrice(ethers.utils.formatEther(price))
        }
    }, [price])

    const handleSubmit = async (e) => {
        e.preventDefault()

        try {
            await putRequest(`/admin/tokens/${parseInt(params.tokenId)}`, {
                price: price,
                ...formData,
            })

            toast({
                title: 'Success',
                description: 'Saved',
                status: 'success',
                duration: 2000,
                isClosable: true,
            })

            setTimeout(() => {
                window.location.reload()
            }, 3000)
        } catch (err) {
            toast({
                title: 'Error',
                description: err.response?.data.error || err.response?.data || 'Update Error',
                status: 'error',
                duration: 3000,
                isClosable: true,
            })
        }
    }

    const handleChangePrice = (e) => {
        let p = ethers.utils.parseEther(e.target.value)
        setPrice(p.toString())
    }

    const handleDeploy = async () => {
        try {
            await putRequest(`/admin/tokens/${parseInt(params.tokenId)}/release`, {})

            toast({
                title: 'Success',
                description: 'Saved',
                status: 'success',
                duration: 2000,
                isClosable: true,
            })

            setTimeout(() => {
                window.location.reload()
            }, 3000)
        } catch (err) {
            toast({
                title: 'Error',
                description: err.response?.data.error || err.response?.data || 'Update Error',
                status: 'error',
                duration: 3000,
                isClosable: true,
            })
        }
    }

    return (
        <Box p={2} className="Token">
            {token ? (
                <Flex py={2} gap={4} flexDirection={'row-reverse'} justifyContent={'flex-end'}>
                    <Flex rowGap={4} flexDirection={'column'} maxWidth={'600px'}>
                        {contractDetails && (
                            <Card>
                                <CardBody>
                                    <Flex flexDirection={'column'} py={2} rowGap={2}>
                                        {/* <Text>Token id: {token.id}</Text> */}

                                        {/* <Text>Address: {token.address}</Text> */}
                                        <Text fontWeight={600}>Contract details</Text>
                                        <Text>Type: {token.type}</Text>
                                        <Text>Name: {contractDetails.contract_name}</Text>
                                        <Text>Address: {contractDetails.address}</Text>
                                        <Text>Symbol: {contractDetails.symbol}</Text>
                                        <Text>Primary sale fee: {contractDetails.commission}</Text>
                                        {/*  <a href={`https://taex.mypinata.cloud/ipfs/${cid}`} target="blank">
                                        CID: {cid}
                                    </a> */}

                                        {/* <a href={`https://taex.mypinata.cloud/ipfs/${token.metaCid}`} target="blank">
                                        Meta CID: {token.metaCid}
                                    </a> */}
                                    </Flex>
                                </CardBody>
                            </Card>
                        )}

                        <Card
                            width={'100%'}
                            maxWidth={'800px'}
                            minWidth={'600px'}
                            padding={'20px'}
                            gap={5}
                            backgroundColor={'rgba(0,0,0, .1)'}
                        >
                            <FileUpload
                                title={'Preview image'}
                                url={`/api/admin/tokens/${parseInt(params.tokenId)}/image`}
                                fileUrl={token.previewImg}
                                onUpload={load}
                                id={params.tokenId}
                                isToken
                            />

                            <FileUpload
                                title={'Preview video'}
                                url={`/api/admin/tokens/${parseInt(params.tokenId)}/video`}
                                fileUrl={token.previewVideo}
                                onUpload={load}
                                id={params.tokenId}
                                isVideo
                                isToken
                            />
                        </Card>

                        <Card
                            width={'100%'}
                            maxWidth={'800px'}
                            minWidth={'600px'}
                            padding={'20px'}
                            gap={5}
                            backgroundColor={'rgba(0,0,0, .1)'}
                        >
                            <FileUpload
                                title={'Original image'}
                                url={`/api/admin/tokens/${parseInt(params.tokenId)}/orig/image`}
                                fileUrl={token.imgCid ? `https://taex.mypinata.cloud/ipfs/${token.imgCid}` : ''}
                                onUpload={load}
                                id={params.tokenId}
                                isToken
                            />

                            <FileUpload
                                title={'Original video'}
                                url={`/api/admin/tokens/${parseInt(params.tokenId)}/orig/video`}
                                fileUrl={token.videoCid ? `https://taex.mypinata.cloud/ipfs/${token.videoCid}` : ''}
                                onUpload={load}
                                id={params.tokenId}
                                isVideo
                                isToken
                            />
                        </Card>

                        <FileUpload
                            title={'Upload archive'}
                            url={`/api/admin/tokens/${parseInt(params.tokenId)}/orig/archive`}
                            fileUrl={token.archiveCid ? `https://taex.mypinata.cloud/ipfs/${token.archiveCid}` : ''}
                            onUpload={load}
                            id={params.tokenId}
                            type={'archive'}
                            isToken
                        >
                            {token.archiveCid ? <div>Cid:&nbsp;{token.archiveCid}</div> : null}
                        </FileUpload>

                        <Card width={'100%'} maxWidth={'800px'} minWidth={'600px'} padding={'20px'} gap={5}>
                            <FormControl onChange={(e) => onFormFieldChange(e, 'status')}>
                                <FormLabel>Status:</FormLabel>
                                <Input defaultValue={formData.status} type="text" readOnly />
                            </FormControl>
                            {status !== 'Available' && (
                                <Button
                                    onClick={() => handleDeploy()}
                                    isLoading={loading}
                                    disabled={loading}
                                    loadingText="Deploying..."
                                    size="lg"
                                    width="100%"
                                    colorScheme="blue"
                                >
                                    Deploy status
                                </Button>
                            )}
                        </Card>
                    </Flex>

                    <Flex className="NewToken" rowGap={4} flexDirection={'column'} w={'100%'} maxWidth={'600px'}>
                        <form onSubmit={handleSubmit} className="NewTokenForm">
                            <Card w={'100%'} maxWidth={'600px'} mb={2}>
                                <CardBody>
                                    <Flex rowGap={2} flexDirection={'column'}>
                                        <FormControl onChange={(e) => onFormFieldChange(e, 'name')}>
                                            <FormLabel>Name:</FormLabel>
                                            <Input defaultValue={formData.name} type="text" required />
                                        </FormControl>
                                        <FormControl onChange={(e) => onFormFieldChange(e, 'nameZh')}>
                                            <FormLabel>Name Zh:</FormLabel>
                                            <Input defaultValue={formData.nameZh} type="text" />
                                        </FormControl>
                                        <FormControl onChange={(e) => onFormFieldChange(e, 'note')}>
                                            <FormLabel>Note:</FormLabel>
                                            <Textarea defaultValue={formData.note} required />
                                        </FormControl>
                                        <FormControl onChange={(e) => onFormFieldChange(e, 'noteZh')}>
                                            <FormLabel>Note Zh:</FormLabel>
                                            <Textarea defaultValue={formData.noteZh} />
                                        </FormControl>
                                        <FormControl onChange={handleChangePrice}>
                                            <FormLabel>Price:</FormLabel>
                                            <Input defaultValue={ethPrice} type="text" required />
                                        </FormControl>

                                        <ItemsSelect
                                            selected={formData.attributes}
                                            fieldName={'attributes'}
                                            title={'Attributes'}
                                            onChange={onFormFieldChange}
                                            url={`/admin/tokens/attributes/${parseInt(params.tokenId)}/values`}
                                            isMulti
                                            labelFormatter={(item) =>
                                                `Type: ${item.attribute_type.trait_type} - Value: ${item.value}`
                                            }
                                            isToken
                                            isAttribute
                                        />
                                        <ItemsSelect
                                            selected={formData.genres}
                                            fieldName={'genres'}
                                            title={'Genres'}
                                            onChange={onFormFieldChange}
                                            url={'/admin/tokens/genres'}
                                            isMulti
                                            labelFormatter={(item) => item.name}
                                            isToken
                                        />
                                        <ItemsSelect
                                            selected={formData.media_tags}
                                            fieldName={'media_tags'}
                                            title={'Media tags'}
                                            onChange={onFormFieldChange}
                                            url={'/admin/tokens/media-tags'}
                                            isMulti
                                            labelFormatter={(item) => item.name}
                                            isToken
                                        />
                                        <FormControl onChange={(e) => onFormFieldChange(e, 'details')}>
                                            <FormLabel>Details:</FormLabel>
                                            <Textarea defaultValue={formData.details} required />
                                        </FormControl>
                                        <FormControl onChange={(e) => onFormFieldChange(e, 'detailsZh')}>
                                            <FormLabel>Details Zh:</FormLabel>
                                            <Textarea defaultValue={formData.detailsZh} />
                                        </FormControl>
                                        <FormControl onChange={(e) => onFormFieldChange(e, 'siteURL')}>
                                            <FormLabel>IFrame url:</FormLabel>
                                            <Input defaultValue={formData.siteURL} />
                                        </FormControl>
                                        <Button type={'submit'}>Submit</Button>
                                    </Flex>
                                </CardBody>
                            </Card>

                            <MetaFormCard
                                formData={formData}
                                onFormFieldChange={onFormFieldChange}
                                ogImageUploadUrl={'/api/admin/token/upload/og/image'}
                                // ogImageUploadUrl={`/api/admin/tokens/${parseInt(params.tokenId)}/og/image`}
                                load={load}
                            />
                        </form>
                    </Flex>
                </Flex>
            ) : (
                <Text>Token not found</Text>
            )}
        </Box>
    )
}

export default Token
