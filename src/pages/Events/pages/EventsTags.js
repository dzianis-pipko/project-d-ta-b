import { useNavigate } from 'react-router-dom'

import axios from 'axios'

import { useEffect, useState } from 'react'
import { Box, Button, Table, TableContainer, Tbody, Td, Th, Thead, Tr, useColorModeValue } from '@chakra-ui/react'
import { useAuthToken } from '../../../hooks/useAuthToken'
import { getRequest } from '../../../api/api'

export const EventsTags = () => {
    const navigate = useNavigate()
    const { authToken } = useAuthToken()
    const [eventsTags, setEventsTags] = useState([])

    const load = async () => {
        try {
            const response = await getRequest('/admin/event-tags')

            const data = response.data

            if (Array.isArray(data)) {
                setEventsTags(data)
            } else {
                console.warn('Unexpected response format:', data)
            }
        } catch (error) {
            console.error('Error loading data:', error)
        }
    }

    useEffect(() => {
        if (authToken) {
            load()
        }
    }, [authToken])

    return (
        <div>
            <Box m={2}>
                <Button onClick={() => navigate(`/admin/events/tags/create`)} colorScheme="teal" size="sm">
                    Create event tag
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
                        {eventsTags.map(({ en, id }) => (
                            <Tr key={id}>
                                <Td>{id}</Td>
                                <Td>{en}</Td>
                                <Td>
                                    <Button
                                        onClick={() => navigate(`/admin/events/tags/edit/${id}`)}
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
