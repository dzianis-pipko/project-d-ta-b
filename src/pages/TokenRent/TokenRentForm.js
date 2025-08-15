import axios from 'axios'
import { useEffect, useState } from 'react'
import { useAuthToken } from '../../hooks/useAuthToken'
import { Box, Button, Card, CardBody, FormControl, FormLabel, Input, Select, useToast } from '@chakra-ui/react'
import { useNavigate } from 'react-router-dom'
import { ethers } from 'ethers'

export const TokenRentForm = () => {
    const [formData, setFormData] = useState({
        price: 0,
    })
    const toast = useToast()
    const navigate = useNavigate()
    const [tokens, setTokens] = useState([])
    const { authToken } = useAuthToken()

    // load artists
    const loadArtists = async () => {
        const response = await axios.get(`/api/admin/artists`, { headers: { Authorization: `bearer ${authToken}` } })
        const filteredArtistsIds = response.data.filter((artist) => !!artist.address721Rent).map((a) => a.id)
        const tokensResponse = await axios.get(`/api/admin/tokens`, {
            headers: { Authorization: `bearer ${authToken}` },
        })
        // filter tokensResponse data where artist id in filteredArtists
        const filteredTokens = tokensResponse.data.filter(
            (token) => token.artist && filteredArtistsIds.includes(token.artist.id),
        )
        setTokens(filteredTokens)
    }

    useEffect(() => {
        if (authToken) {
            void loadArtists()
        }
    }, [authToken])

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
                navigate(`/admin/tokenRent/edit/${res.data.id}`)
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

    return (
        <div>
            <Card m={4} maxWidth={'600px'}>
                <CardBody>
                    <form onSubmit={onSubmit}>
                        <FormControl
                            onChange={(e) =>
                                onFormFieldChange({ target: { value: e.target.value ? e.target.value : '' } }, 'price')
                            }
                        >
                            <FormLabel>Price per day:</FormLabel>
                            <Input value={formData.price ? formData.price : ''} type="text" required />
                        </FormControl>

                        <Box>
                            Per 30 days: {formData.price && formData.price * 30}
                            <br />
                            Per 360 days: {formData.price && formData.price * 360}
                        </Box>

                        <FormControl onChange={(e) => onFormFieldChange(e, 'tokenID')}>
                            <FormLabel>Token:</FormLabel>
                            <Select value={formData.tokenID}>
                                <option value="">None</option>

                                {tokens.map(({ name, id }, index) => (
                                    <option key={index} value={id}>
                                        {name}
                                    </option>
                                ))}
                            </Select>
                        </FormControl>

                        <Button type="submit" mt={2} isDisabled={!formData.price || !formData.tokenID}>
                            Submit
                        </Button>
                    </form>
                </CardBody>
            </Card>
        </div>
    )
}
