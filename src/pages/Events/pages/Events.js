import { useNavigate } from 'react-router-dom'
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
import { getRequest } from '../../../api/api'

export const Events = () => {
    const navigate = useNavigate()
    const { authToken } = useAuthToken()
    const [events, setEvents] = useState([])

    const load = async () => {
        try {
            const response = await getRequest('/admin/events')

            const data = response.data

            if (Array.isArray(data)) {
                setEvents(data)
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
                <Button onClick={() => navigate(`/admin/events/create`)} colorScheme="teal" size="sm">
                    Create events
                </Button>
            </Box>

            <TableContainer bg={useColorModeValue('white', 'gray.900')}>
                <Table>
                    <Thead>
                        <Tr>
                            <Th>Id</Th>
                            <Th>Title</Th>
                            <Th>Cover</Th>
                            <Th>Author</Th>
                        </Tr>
                    </Thead>
                    <Tbody>
                        {events.map(({ title, author, cover, id }) => (
                            <Tr key={id}>
                                <Td>{id}</Td>
                                <Td>{title}</Td>
                                <Td>
                                    {cover ? (
                                        <Image src={cover} height={'50px'} width={'50px'} background={'gray.300'} />
                                    ) : (
                                        'no img'
                                    )}
                                </Td>
                                <Td>{author}</Td>
                                <Td>
                                    <Button
                                        onClick={() => navigate(`/admin/events/edit/${id}`)}
                                        colorScheme="teal"
                                        size="sm"
                                        mr={2}
                                    >
                                        Edit
                                    </Button>
                                    <Button
                                        onClick={() => navigate(`/admin/event/${id}/members`)}
                                        colorScheme="telegram"
                                        size="sm"
                                    >
                                        Open event members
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
