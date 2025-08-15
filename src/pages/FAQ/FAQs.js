import { useNavigate } from 'react-router-dom'

import axios from 'axios'

import { useEffect, useState } from 'react'
import { Box, Button, Table, TableContainer, Tbody, Td, Th, Thead, Tr, useColorModeValue } from '@chakra-ui/react'
import { useAuthToken } from '../../hooks/useAuthToken'

export const FAQs = () => {
    const navigate = useNavigate()
    const { authToken } = useAuthToken()
    const [items, setItems] = useState([])

    async function load() {
        const response = await axios.get(`/api/faq`)
        setItems(response.data)
    }

    useEffect(() => {
        if (authToken) {
            void load()
        }
    }, [authToken])

    return (
        <div className="Drops">
            <Box m={2}>
                <Button onClick={() => navigate(`/admin/faq/create`)} colorScheme="teal" size="sm">
                    Create question
                </Button>
            </Box>

            <TableContainer bg={useColorModeValue('white', 'gray.900')}>
                <Table>
                    <Thead>
                        <Tr>
                            <Th>Id</Th>
                            <Th>Question</Th>
                            <Th>Answer</Th>
                            <Th w={'200px'}></Th>
                        </Tr>
                    </Thead>
                    <Tbody>
                        {items.map(({ id, title, text }) => (
                            <Tr key={id}>
                                <Td>{id}</Td>
                                <Th>{title}</Th>
                                <Th>
                                    <Box
                                        maxW={'300px'}
                                        overflow={'hidden'}
                                        whiteSpace={'nowrap'}
                                        textOverflow={'ellipsis'}
                                    >
                                        {text}
                                    </Box>
                                </Th>
                                <Td>
                                    <Button
                                        onClick={() => navigate(`/admin/faq/edit/${id}`)}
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
