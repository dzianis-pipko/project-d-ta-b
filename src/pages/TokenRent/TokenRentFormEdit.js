import axios from 'axios'
import { useEffect, useState } from 'react'
import { useAuthToken } from '../../hooks/useAuthToken'
import { Box, Button, Card, CardBody, Flex, FormControl, FormLabel, Input, Link, useToast } from '@chakra-ui/react'
import { useNavigate, useParams } from 'react-router-dom'
import { ethers } from 'ethers'
import { useWeb3Signer } from '../../hooks/ethersHooks'

export const TokenRentFormEdit = () => {
    const { id } = useParams()

    const [formData, setFormData] = useState({})
    const toast = useToast()
    const navigate = useNavigate()
    const { authToken } = useAuthToken()
    const [amount, setAmount] = useState(1)
    const [minting, setMinting] = useState(false)
    const web3 = useWeb3Signer()

    const loadToken = async () => {
        const response = await axios.post(
            `/api/rent-token`,
            { id: parseInt(id) },
            { headers: { Authorization: `bearer ${authToken}` } },
        )
        setFormData({
            ...response.data,
        })
    }

    useEffect(() => {
        void loadToken()
    }, [])

    const onFormFieldChange = (e, key) => {
        setFormData((prev) => ({ ...prev, [key]: e.target.value }))
    }

    const onSubmit = () => {
        axios
            .post(
                '/api/admin/rent-token/create',
                {
                    price: String(parseInt(ethers.utils.parseEther(String(formData.price), 'wei') / 86400)),
                    tokenID: parseInt(formData.tokenID),
                },
                { headers: { Authorization: `bearer ${authToken}` } },
            )
            .then((res) => {
                navigate(`/admin/rent-token/${res.data.id}`)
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
    }

    const formatPrice = (price) => {
        return ethers.utils.formatEther(String(price), 'wei') * 86400
    }

    const mint = async ({ amount }) => {
        setMinting(true)

        const accs = await web3.eth.getAccounts()
        const RentableERC1155 = await import('../../RentableERC1155.json')
        const contract = new web3.eth.Contract(RentableERC1155.abi, formData.token.artist.address721Rent)

        try {
            await contract.methods
                .mint(formData.owner, formData.id, amount, formData.metaCid, formData.price, [])
                .send({ gasLimit: 300000, from: accs[0] })

            toast({
                title: 'Success',
                description: 'Minted',
                status: 'success',
                duration: 3000,
                isClosable: true,
            })
        } catch (e) {
            console.error(e)
            toast({
                title: 'Error',
                description: 'Error',
                status: 'error',
                duration: 3000,
                isClosable: true,
            })
        }

        setMinting(false)
    }

    return (
        <div>
            <Card m={4} maxWidth={'600px'}>
                <CardBody>
                    <form onSubmit={() => mint({ amount })}>
                        <Link href={`/admin/artist/${formData.token?.artist.id}`}>
                            Artist: {formData.token?.artist.name}
                        </Link>
                        <br />
                        <Link href={`/admin/token/${formData.token?.id}`}>Token: {formData.token?.name}</Link>

                        <Box my={2}>
                            Per day: {formData.price && formatPrice(formData.price)}
                            <br />
                            Per 30 days: {formData.price && formatPrice(formData.price) * 30}
                            <br />
                            Per 360 days: {formData.price && formatPrice(formData.price) * 360}
                        </Box>

                        <Box my={2}>Minted: {formData.minted}</Box>

                        <Flex flexDirection={'column'} gap={4} mt={4}>
                            <FormControl onChange={(e) => setAmount(e.target.value)}>
                                <FormLabel>Amount:</FormLabel>
                                <Input defaultValue={amount} type="text" required />
                            </FormControl>

                            <Button
                                type="submit"
                                // onClick={() => mint({ amount })}
                                mt={2}
                                isDisabled={!amount}
                                isLoading={minting}
                            >
                                Mint
                            </Button>
                        </Flex>

                        {/*<FormControl*/}
                        {/*  onChange={(e) => onFormFieldChange(e, 'tokenID')}*/}
                        {/*>*/}
                        {/*  <FormLabel>Token:</FormLabel>*/}
                        {/*  <Select*/}
                        {/*    isDisabled*/}
                        {/*    value={formData.token?.id}*/}
                        {/*  >*/}
                        {/*    <option value="">*/}
                        {/*      None*/}
                        {/*    </option>*/}

                        {/*    {tokens.map(({name, id}, index) => (*/}
                        {/*      <option*/}
                        {/*        key={index}*/}
                        {/*        value={id}*/}
                        {/*      >*/}
                        {/*        {name}*/}
                        {/*      </option>*/}
                        {/*    ))}*/}
                        {/*  </Select>*/}
                        {/*</FormControl>*/}

                        {/*<Button*/}
                        {/*  onClick={onSubmit}*/}
                        {/*  mt={2}*/}
                        {/*  isDisabled={!formData.price || !formData.tokenID}*/}
                        {/*>*/}
                        {/*  Submit*/}
                        {/*</Button>*/}
                    </form>
                </CardBody>
            </Card>
        </div>
    )
}
