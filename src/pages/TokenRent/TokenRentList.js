import axios from 'axios'
import { useAuthToken } from '../../hooks/useAuthToken'
import { useEffect, useState } from 'react'
import { Box, Button, Table, Tbody, Td, Th, Thead, Tr } from '@chakra-ui/react'
import { useNavigate } from 'react-router-dom'
import { ethers } from 'ethers'

export const TokenRentList = () => {
    const [tokens, setTokens] = useState([])
    const { authToken } = useAuthToken()
    const navigate = useNavigate()

    async function load() {
        const response = await axios.get(`/api/admin/rent-tokens`, {
            headers: { Authorization: `bearer ${authToken}` },
        })
        setTokens(response.data)
    }

    useEffect(() => {
        if (authToken) {
            void load()
        }
    }, [authToken])

    return (
        <Box m={2}>
            <Box m={2}>
                <Button onClick={() => navigate('/admin/tokenRent/create')}>Create</Button>
            </Box>

            <Table>
                <Thead>
                    <Tr>
                        <Th>name</Th>
                        <Th>Price per day</Th>
                        <Th>Artist</Th>
                        <Th>Actions</Th>
                    </Tr>
                </Thead>

                <Tbody>
                    {tokens.map((token, index) => (
                        <Tr key={index}>
                            <Td>{token.token.name}</Td>
                            <Td>{ethers.utils.formatEther(String(token.price), 'wei') * 86400}</Td>
                            <Td>{token.token.artist.name}</Td>
                            <Td>
                                <Button onClick={() => navigate('/admin/tokenRent/edit/' + token.id)}>Edit</Button>
                            </Td>
                        </Tr>
                    ))}
                </Tbody>
            </Table>
        </Box>
    )
}
