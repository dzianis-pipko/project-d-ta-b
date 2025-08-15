import { useNavigate } from 'react-router-dom'

import axios from 'axios'

import { useEffect, useState } from 'react'
import {
    Box,
    Button,
    Image,
    Table,
    TableContainer,
    Tbody,
    Td,
    Th,
    Thead,
    Tr,
    useColorModeValue,
} from '@chakra-ui/react'
import { useAuthToken } from '../../../hooks/useAuthToken'

export const News = () => {
    const navigate = useNavigate()
    const { authToken } = useAuthToken()
    const [news, setNews] = useState([])

    useEffect(() => {
        async function load() {
            try {
                const response = await axios.get(`/api/admin/news-items`, {
                    headers: { Authorization: `bearer ${authToken}` },
                })
                setNews(response.data)
            } catch (error) {
                console.error('Error loading news items:', error)
            }
        }

        if (authToken) {
            load()
        }
    }, [authToken])

    return (
        <div>
            <Box m={2}>
                <Button onClick={() => navigate(`/admin/news/create`)} colorScheme="teal" size="sm">
                    Create news
                </Button>
            </Box>

            <TableContainer bg={useColorModeValue('white', 'gray.900')}>
                <Table>
                    <Thead>
                        <Tr>
                            <Th>Id</Th>
                            <Th>Title</Th>
                            <Th>Image</Th>
                            <Th>Author</Th>
                        </Tr>
                    </Thead>
                    <Tbody>
                        {news.map(({ author, cover_image, id, title }) => (
                            <Tr key={id}>
                                <Td>{id}</Td>
                                <Td>{title}</Td>
                                <Td>
                                    {cover_image ? (
                                        <Image src={cover_image} height={'50px'} background={'gray.300'} />
                                    ) : (
                                        'no img'
                                    )}
                                </Td>
                                <Td>{author}</Td>
                                <Td>
                                    <Button
                                        onClick={() => navigate(`/admin/news/edit/${id}`)}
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
