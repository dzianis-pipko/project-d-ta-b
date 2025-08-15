import { useParams } from 'react-router-dom'

import { useCallback, useEffect, useState } from 'react'

import {
    Button,
    Card,
    CardBody,
    CardFooter,
    CardHeader,
    Flex,
    FormControl,
    FormLabel,
    HStack,
    Input,
    Stack,
    Textarea,
    useToast,
} from '@chakra-ui/react'
import { useAuthToken } from '../../hooks/useAuthToken'
import { FileUpload } from '../../components/FileUpload/FileUpload'
import { MetaFormCard } from '../../components/MetaFormCard/MetaFormCard'
import { getRequestById, putRequest } from '../../api/api'
import { useForm } from 'react-hook-form'
import DeployContract from './components/DeployContracts'
import DeployedContractsList from './components/DeployedContractsList'


function Artist() {
    const toast = useToast()
    const params = useParams()
    const id = params.id
    const { authToken } = useAuthToken()

    const [formData, setFormData] = useState({
        name: '',
        nameZh: '',
        description: '',
        descriptionZh: '',
        wallet: '',
        bio: '',
        bioZh: '',
        symbol: '',
        address721: '',
        address1155: '',
        address721Rent: '',
        solo: '',
        group: '',
        artResidencies: '',
        award: '',
        publications: '',
        collaborations: '',
        fellowship: '',
        pressAndNewsicon: '',
        pressAndNewsTitle: '',
        exhibitionsAffiliations: '',
        exhibitionsArtFairs: '',
        position: 'Artist',
    })

    const [artist, setArtist] = useState(null)
    const {
        register,
        handleSubmit,
        setValue,
        formState: { errors },
    } = useForm()

    const onFormFieldChange = (e, key) => {
        setValue(key, e.target.value)
        setFormData((prev) => ({ ...prev, [key]: e.target.value }))
    }

    const load = useCallback(async () => {
        if (!parseInt(params.artistId)) return

        try {
            const {data} = await getRequestById(`/artists/${parseInt(params.artistId)}`)
            // Set existing contracts in the store
            if (data) {
                setArtist(data)
            }

            if (data && typeof data === 'object' && !Array.isArray(data)) {
                setFormData(data)
                for (const key in data) {
                    setValue(key, data[key])
                }
            } else {
                console.warn('Unexpected response format:', data)
            }
        } catch (error) {
            console.error('Error loading artist data:', error)
        }
    }, [params.artistId, setValue]);

    const onSubmit = async (data) => {
        try {
            await putRequest(`/admin/artists/${parseInt(params.artistId)}`, data)
            toast({
                title: 'Success',
                description: 'Artist updated successfully',
                status: 'success',
                duration: 3000,
                isClosable: true,
            })
        } catch (err) {
            toast({
                title: 'Error',
                description: err.response?.data || 'Update Error',
                status: 'error',
                duration: 3000,
                isClosable: true,
            })
        }
    }

    useEffect(() => {
        if (authToken) {
            void load()
        }
    }, [authToken, id, load])

    // async function deploy721() {
    //     if (comission721 === '' || comission721 < 0 || comission721 > 100) {
    //         toast({
    //             title: 'Error',
    //             description: 'Comission should be between 0 and 100',
    //             status: 'error',
    //             duration: 3000,
    //             isClosable: true,
    //         })
    //         return
    //     }
    //     setLoading721(true)
    //
    //     try {
    //         const price = ethers.utils.formatUnits(await ethProv.getGasPrice(), 'gwei')
    //         const options = {
    //             gasLimit: 750000,
    //             gasPrice: ethers.utils.parseUnits(price, 'gwei'),
    //         }
    //
    //         const factory = new ethers.ContractFactory(TAEXProxy.abi, TAEXProxy.bytecode, ethProv.getSigner())
    //
    //         let iface = new ethers.utils.Interface(MintableERC721.abi)
    //         const encodedFunctionCall1 = iface.encodeFunctionData('initialize', [
    //             formData.contractName721,
    //             formData.symbol,
    //             formData.wallet,
    //             address,
    //             formData.signer,
    //             formData.operator,
    //             100 - comission721,
    //         ])
    //
    //         const contract1 = await factory.deploy(
    //             MintableERC721.networks[targetChain].address,
    //             encodedFunctionCall1,
    //             options,
    //         )
    //         await contract1.deployed()
    //
    //         saveFormData({ ...formData, address721: contract1.address })
    //         setFormData((prev) => ({ ...prev, address721: contract1.address }))
    //     } catch (err) {
    //         console.error(err)
    //         toast({
    //             title: 'Error',
    //             description: 'Deploy Error',
    //             status: 'error',
    //             duration: 3000,
    //             isClosable: true,
    //         })
    //     }
    //
    //     setLoading721(false)
    // }

    // async function deploy1155() {
    //     if (comission1155 === '' || comission1155 < 0 || comission1155 > 100) {
    //         toast({
    //             title: 'Error',
    //             description: 'Comission should be between 0 and 100',
    //             status: 'error',
    //             duration: 3000,
    //             isClosable: true,
    //         })
    //         return
    //     }
    //     setLoading1155(true)
    //
    //     try {
    //         const price = ethers.utils.formatUnits(await ethProv.getGasPrice(), 'gwei')
    //         const options = {
    //             gasLimit: 750000,
    //             gasPrice: ethers.utils.parseUnits(price, 'gwei'),
    //         }
    //
    //         const factory = new ethers.ContractFactory(TAEXProxy.abi, TAEXProxy.bytecode, ethProv.getSigner())
    //
    //         let iface = new ethers.utils.Interface(MintableERC1155.abi)
    //         const encodedFunctionCall1 = iface.encodeFunctionData('initialize', [
    //             formData.contractName1155,
    //             formData.symbol,
    //             formData.wallet,
    //             address,
    //             formData.signer,
    //             formData.operator,
    //             100 - comission1155,
    //         ])
    //
    //         const contract1 = await factory.deploy(
    //             MintableERC1155.networks[targetChain].address,
    //             encodedFunctionCall1,
    //             options,
    //         )
    //         await contract1.deployed()
    //         saveFormData({ ...formData, address1155: contract1.address })
    //         setFormData((prev) => ({ ...prev, address1155: contract1.address }))
    //     } catch (err) {
    //         console.error(err)
    //         toast({
    //             title: 'Error',
    //             description: 'Deploy Error',
    //             status: 'error',
    //             duration: 3000,
    //             isClosable: true,
    //         })
    //     }
    //
    //     setLoading1155(false)
    // }

    // async function deploy721Rent() {
    //     setLoading721Rent(true)
    //
    //     try {
    //         const price = ethers.utils.formatUnits(await ethProv.getGasPrice(), 'gwei')
    //         const options = {
    //             gasLimit: 650000,
    //             gasPrice: ethers.utils.parseUnits(price, 'gwei'),
    //         }
    //
    //         const factory = new ethers.ContractFactory(TAEXProxy.abi, TAEXProxy.bytecode, ethProv.getSigner())
    //
    //         let iface = new ethers.utils.Interface(RentableERC1155.abi)
    //         const encodedFunctionCall1 = iface.encodeFunctionData('initialize', [
    //             formData.contractName721Rent,
    //             'taex.com',
    //             formData.wallet,
    //             address,
    //             formData.signer,
    //             formData.operator,
    //         ])
    //
    //         const contract1 = await factory.deploy(
    //             RentableERC1155.networks[targetChain].address,
    //             encodedFunctionCall1,
    //             options,
    //         )
    //         await contract1.deployed()
    //         saveFormData({ ...formData, address721Rent: contract1.address })
    //         setFormData((prev) => ({
    //             ...prev,
    //             address721Rent: contract1.address,
    //         }))
    //     } catch (err) {
    //         console.error(err)
    //         toast({
    //             title: 'Error',
    //             description: 'Deploy Error',
    //             status: 'error',
    //             duration: 3000,
    //             isClosable: true,
    //         })
    //     }
    //
    //     setLoading721Rent(false)
    // }

    return (
        <div className="Artist">
            <form onSubmit={handleSubmit(onSubmit)}>
                <HStack p={4} alignItems={'flex-start'}>
                    <Card width={'100%'} maxWidth={'600px'}>
                        <CardBody>
                            <Flex gap={'8px'} flexDirection="column">
                                <FormControl isInvalid={errors.name}>
                                    <FormLabel>Name:</FormLabel>
                                    <Input
                                        {...register('name', {
                                            required: 'Name is required',
                                        })}
                                        defaultValue={formData.name}
                                    />
                                    {errors.name && <p style={{ color: 'red' }}>{errors.name.message}</p>}
                                </FormControl>

                                <FormControl onChange={(e) => onFormFieldChange(e, 'bio')}>
                                    <FormLabel>Description:</FormLabel>
                                    <Textarea {...register('bio')} type="text" />
                                </FormControl>

                                <FormControl onChange={(e) => onFormFieldChange(e, 'surname')}>
                                    <FormLabel>Surname:</FormLabel>
                                    <Input {...register('surname')} type="text" />
                                </FormControl>

                                <FormControl isInvalid={errors.position}>
                                    <FormLabel>Position:</FormLabel>
                                    <Input
                                        {...register('position', {
                                            required: 'Position is required',
                                        })}
                                        type="text"
                                    />
                                    {errors.position && <p style={{ color: 'red' }}>{errors.position.message}</p>}
                                </FormControl>

                                <FormControl isInvalid={errors.wallet}>
                                    <FormLabel>Wallet *:</FormLabel>
                                    <Input
                                        {...register('wallet', {
                                            required: 'Wallet is required',
                                            // validate: value =>
                                            // 	/^0x[a-fA-F0-9]{40}$/.test(value) ||
                                            // 	'Invalid wallet address',
                                        })}
                                    />
                                    {errors.wallet && <p style={{ color: 'red' }}>{errors.wallet.message}</p>}
                                </FormControl>

                                <Button type={'submit'} isDisabled={!formData.name}>
                                    Save
                                </Button>
                            </Flex>
                        </CardBody>

                        <CardFooter>
                            <Flex
                                rowGap={
                                    (!formData.address721 || !formData.address1155 || !formData.address721Rent) &&
                                    '16px'
                                }
                                flexDirection={'column'}
                                width={'100%'}
                            >
                                <Card mb={10}>
                                    <CardHeader>
                                        <h3>Exhibitions</h3>
                                    </CardHeader>
                                    <CardBody>
                                        <Flex gap={'8px'} flexDirection={'column'}>
                                            <FormControl>
                                                <FormLabel>Solo content:</FormLabel>
                                                <Textarea {...register('exhibitionsSolo')} type="text" />
                                            </FormControl>
                                            <FormControl>
                                                <FormLabel>group content:</FormLabel>
                                                <Textarea {...register('exhibitionsGroup')} type="text" />
                                            </FormControl>
                                            <FormControl>
                                                <FormLabel>Art residencies content:</FormLabel>
                                                <Textarea {...register('exhibitionsArtResidencies')} type="text" />
                                            </FormControl>
                                            <FormControl>
                                                <FormLabel>Affiliations content:</FormLabel>
                                                <Textarea {...register('exhibitionsAffiliations')} type="text" />
                                            </FormControl>
                                            <FormControl>
                                                <FormLabel>Art Fairs & Biennales content:</FormLabel>
                                                <Textarea {...register('exhibitionsArtFairs')} type="text" />
                                            </FormControl>
                                            {/* === */}
                                        </Flex>
                                    </CardBody>
                                </Card>
                                {/* ==== */}
                                <Card mb={10}>
                                    <CardHeader>
                                        <h3>Award and Prizes Affiliations</h3>
                                    </CardHeader>
                                    <CardBody>
                                        <Flex gap={'8px'} flexDirection={'column'}>
                                            <FormControl>
                                                <FormLabel>Award :</FormLabel>
                                                <Textarea {...register('exhibitionsAwards')} type="text" />
                                            </FormControl>
                                            {/* === */}
                                        </Flex>
                                    </CardBody>
                                </Card>
                                {/* ==== */}
                                <Card mb={10}>
                                    <CardHeader>
                                        <h3>Publications</h3>
                                    </CardHeader>
                                    <CardBody>
                                        <Flex gap={'8px'} flexDirection={'column'}>
                                            <FormControl>
                                                <FormLabel>Publications :</FormLabel>
                                                <Textarea {...register('exhibitionsPublications')} type="text" />
                                            </FormControl>
                                            {/* === */}
                                        </Flex>
                                    </CardBody>
                                </Card>
                                {/* ==== */}
                                <Card mb={10}>
                                    <CardHeader>
                                        <h3>Collaborations</h3>
                                    </CardHeader>
                                    <CardBody>
                                        <Flex gap={'8px'} flexDirection={'column'}>
                                            <FormControl>
                                                <FormLabel>Collaborations :</FormLabel>
                                                <Textarea {...register('exhibitionsCollaborations')} type="text" />
                                            </FormControl>
                                            {/* === */}
                                        </Flex>
                                    </CardBody>
                                </Card>
                                {/* ==== */}
                                <Card mb={10}>
                                    <CardHeader>
                                        <h3>Fellowship</h3>
                                    </CardHeader>
                                    <CardBody>
                                        <Flex gap={'8px'} flexDirection={'column'}>
                                            <FormControl>
                                                <FormLabel>Fellowship :</FormLabel>
                                                <Textarea {...register('exhibitionsFellowship')} type="text" />
                                            </FormControl>
                                            {/* === */}
                                        </Flex>
                                    </CardBody>
                                </Card>
                                {/* ==== */}
                            </Flex>
                        </CardFooter>
                    </Card>
                    <div>
                        <Stack w={'100%'} maxWidth={600}>
                            <FileUpload
                                title={'Avatar'}
                                url={`/api/admin/artists/${parseInt(params.artistId)}/image`}
                                fileUrl={formData.avatar}
                                onUpload={load}
                                id={params.artistId}
                            />
                        </Stack>
                        {artist && (
                            <>
                                <DeployContract {...{ artist, setArtist }} />
                                <DeployedContractsList {...{ artist }} />
                            </>
                        )}
                    </div>
                    <MetaFormCard
                        formData={formData}
                        onFormFieldChange={onFormFieldChange}
                        ogImageUploadUrl={'/api/admin/artist/upload/og/image'}
                        load={load}
                    />
                </HStack>
            </form>
        </div>
    )
}

export default Artist
