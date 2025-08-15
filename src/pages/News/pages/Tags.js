import { useNavigate } from 'react-router-dom'

import axios from 'axios'

import { useEffect, useState } from 'react'
import { Box, Button, Table, TableContainer, Tbody, Td, Th, Thead, Tr, useColorModeValue } from '@chakra-ui/react'
import { useAuthToken } from '../../../hooks/useAuthToken'

export const Tags = () => {
    const navigate = useNavigate()
    const { authToken } = useAuthToken()
    const [news, setNews] = useState([])
    useEffect(() => {
        async function load() {
            try {
                const response = await axios.get(`/api/admin/news-tags`, {
                    headers: { Authorization: `bearer ${authToken}` },
                })
                setNews(response.data)
            } catch (error) {
                console.error('Error loading news tags:', error)
            }
        }

        if (authToken) {
            load()
        }
    }, [authToken])

    return (
        <div>
            <Box m={2}>
                <Button onClick={() => navigate(`/admin/tags/create`)} colorScheme="teal" size="sm">
                    Create tag
                </Button>
            </Box>

            <TableContainer bg={useColorModeValue('white', 'gray.900')}>
                <Table>
                    <Thead>
                        <Tr>
                            <Th>Id</Th>
                            <Th>EN</Th>
                        </Tr>
                    </Thead>
                    <Tbody>
                        {news.map(({ en, id }) => (
                            <Tr key={id}>
                                <Td>{id}</Td>
                                <Td>{en}</Td>
                                <Td>
                                    <Button
                                        onClick={() => navigate(`/admin/tags/edit/${id}`)}
                                        colorScheme="teal"
                                        size="sm"
                                    >
                                        Edit
                                    </Button>
                                </Td>
                            </Tr>
                        ))}
                    </Tbody>
                </Table>
            </TableContainer>
        </div>
    )
}
