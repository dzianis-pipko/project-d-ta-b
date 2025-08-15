// DeployContract.js
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { ethers, providers } from 'ethers'
import {
    Button,
    FormControl,
    FormLabel,
    Input,
    useToast,
    Stack,
    Text, CardBody, Card,
} from '@chakra-ui/react'
import { useForm } from 'react-hook-form'

import TAEXProxy from '../../../TAEXProxy.json'
import MintableERC721 from '../../../MintableERC721.json'
import axios from 'axios'
import { useAuthToken } from '../../../hooks/useAuthToken'
import { useWeb3Provider, useWeb3Signer } from '../../../hooks/ethersHooks'

const DeployContract = ({  artist, setArtist }) => {
    const [ethProv, setEthProv] = useState(undefined)
    const [targetChain, setTargetChain] = useState(0)
    const [loading, setLoading] = useState(false)
    const [address, setAddress] = useState('')

    const toast = useToast()
    const params = useParams()
    const { authToken } = useAuthToken()

    const web3 = useWeb3Signer()
    const provider = useWeb3Provider()

    const {
        register,
        trigger,
        setError,
        reset,
        formState: { errors },
        getValues
    } = useForm()

    const { address721: contracts } = artist;

    useEffect(() => {
        const loadInfo = async () => {
            if (!parseInt(params.artistId)) return

            try {
                const response = await axios.get(`/api/info`)

                const data = response.data

                setTargetChain(data.networkID)

                const ethersProvider = new providers.Web3Provider(provider)
                setEthProv(ethersProvider)

                const accs = await web3.eth.getAccounts()
                setAddress(accs[0])
            } catch (error) {
                console.error('Error loadInfo data:', error)
            }
        }
        if (provider) {
            void loadInfo()
        }
    }, [params.artistId, provider, web3?.eth])

    async function deploy({ contractName, symbol, wallet, address, signer, operator, fee }) {
        try {
            if (ethProv === undefined) {
                toast({
                    title: 'Error',
                    description: 'Wallet is not connected',
                    status: 'error',
                    duration: 3000,
                    isClosable: true,
                })
                return;
            }
            const price = ethers.utils.formatUnits(await ethProv.getGasPrice(), 'gwei')
            const options = {
                gasLimit: 750000,
                gasPrice: ethers.utils.parseUnits(price, 'gwei'),
            }
            const factory = new ethers.ContractFactory(TAEXProxy.abi, TAEXProxy.bytecode, ethProv.getSigner())

            let iface = new ethers.utils.Interface(MintableERC721.abi)
            const encodedFunctionCall1 = iface.encodeFunctionData('initialize', [
                contractName,
                symbol,
                wallet,
                address,
                signer,
                operator,
                100 - fee,
            ])

            const contract1 = await factory.deploy(
                MintableERC721.networks[targetChain].address,
                encodedFunctionCall1,
                options,
            )
            return await contract1.deployed()
        } catch (err) {
            throw err;
        }
    }

    const handleDeploy = async () => {
        try {
            setLoading(true);
            // Validate only specific fields
            const isValid = await trigger(['contractType', 'contractName', 'primarySaleFee', 'symbol'])
            if (!isValid) {
                return
            }
            const { contractName, primarySaleFee, symbol } = getValues()

            if (contracts.find(el => el.contract_name === contractName)) {
                setError('contractName', {
                    type: 'custom',
                    message: 'Contract name must be unique',
                })
                return;
            }

            if (contracts.find(el => el.symbol === symbol)) {
                setError('symbol', {
                    type: 'custom',
                    message: 'Symbol must be unique',
                })
                return;
            }

            const contractData = {
                contractName,
                symbol,
                wallet: artist.wallet,
                address,
                signer: artist.signer,
                operator: artist.operator,
                fee: primarySaleFee
            };

            const deployResponse = await deploy(contractData);

            const deployRequest = await axios.post(
                `/api/admin/artists/${parseInt(params.artistId)}/contract721`,
                {
                    address: deployResponse.address,
                    contract_name: contractName,
                    symbol: symbol,
                    commission: parseFloat(primarySaleFee),
                },
                { headers: { Authorization: `bearer ${authToken}` } },
            )
            if (deployRequest.status === 200) {
                setArtist(deployRequest.data)
                reset({
                    contractType: 721,
                    contractName: '',
                    primarySaleFee: '',
                    symbol: '',
                })
            }
        } catch (err) {
            let errorMessage = 'Deploy Error';
            if (err) {
                errorMessage = err.toString();
                if (errorMessage.length > 100) {
                    errorMessage = `${errorMessage.slice(0, 100)}...`
                }
            }
            toast({
                title: 'Error',
                description: errorMessage,
                status: 'error',
                duration: 3000,
                isClosable: true,
            })
        } finally {
            setLoading(false);
        }
    }

    function isArtistHaveContracts(artist) {
        return artist.address721.length > 0;
    }

    const getContractName = (artist) => {
        if (isArtistHaveContracts(artist)) {
            return '';
        }

        let contractName = artist.name
        if (artist.surname) {
            contractName += ` ${artist.surname}`;

        }
        contractName += ` & TAEX Unique Edition`;

        return contractName;
    }

    return (
        <Card width={'100%'} maxWidth={'600px'} marginTop={'10px'}>
            <CardBody>
                <Text fontWeight={600} mb={4}>
                    Deploy contracts
                </Text>
                <Stack spacing={6}>
                    <Stack spacing={4} pb={4} borderBottom="1px solid #E2E8F0" position="relative">
                        <FormControl isInvalid={errors.contractType}>
                            <FormLabel>Contract Type:</FormLabel>
                            <select
                                {...register('contractType', {
                                    required: 'Contract type is required',
                                })}
                                style={{
                                    width: '100%',
                                    padding: '8px',
                                    borderRadius: '6px',
                                    border: '1px solid #E2E8F0',
                                }}
                            >
                                <option value="721">ERC721</option>
                                <option value="1155" disabled>
                                    ERC1155
                                </option>
                                <option value="721Rent" disabled>
                                    ERC721 Rent
                                </option>
                            </select>
                            {errors.contractType &&
                                <p style={{ color: 'red', fontSize: '0.875em' }}>{errors.contractType.message}</p>}
                        </FormControl>

                        <FormControl isInvalid={errors.contractName}>
                            <FormLabel>Contract name:</FormLabel>
                            <Input
                                {...register('contractName', { required: 'Contract name is required' })}
                                placeholder="Enter contract name"
                                defaultValue={getContractName(artist)}
                            />
                            {errors.contractName &&
                                <p style={{ color: 'red', fontSize: '0.875em' }}>{errors.contractName.message}</p>}
                        </FormControl>

                        <FormControl isInvalid={errors.primarySaleFee}>
                            <FormLabel>Primary sale fee (%):</FormLabel>
                            <Input
                                {...register('primarySaleFee', {
                                    required: 'Primary sale fee is required',
                                    min: { value: 0, message: 'Fee must be at least 0' },
                                    max: { value: 100, message: 'Fee cannot exceed 100' },
                                })}
                                type="number"
                                step={0.01}
                                // onChange={(e) => setComission721(e.target.value)}
                                placeholder="Enter fee percentage"
                            />
                            {errors.primarySaleFee &&
                                <p style={{ color: 'red', fontSize: '0.875em' }}>{errors.primarySaleFee.message}</p>}
                        </FormControl>

                        <FormControl isInvalid={errors.symbol}>
                            <FormLabel>Symbol:</FormLabel>
                            <Input
                                {...register('symbol', { required: 'Symbol is required' })}
                                placeholder="Enter contract symbol"
                            />
                            {errors.symbol && <p style={{ color: 'red', fontSize: '0.875em' }}>{errors.symbol.message}</p>}
                        </FormControl>

                        <Button
                            onClick={() => handleDeploy()}
                            isLoading={loading}
                            disabled={loading}
                            loadingText="Deploying..."
                            size="lg"
                            width="100%"
                            colorScheme="blue"
                        >
                            Deploy Contract
                        </Button>
                    </Stack>
                </Stack>
            </CardBody>
        </Card>
    )
}

export default DeployContract
