import { useNavigate, useParams } from 'react-router-dom'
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
    useToast,
} from '@chakra-ui/react'
import { useAuthToken } from '../../../hooks/useAuthToken'
import { deleteRequest, getRequest } from '../../../api/api'

export const EventsMembers = () => {
    const params = useParams()
    const toast = useToast()
    const navigate = useNavigate()
    const { authToken } = useAuthToken()
    const [members, setMembers] = useState([])

    const load = async () => {
        try {
            const response = await getRequest(`/admin/event-members?event=${parseInt(params.id)}`)

            const data = response.data

            if (Array.isArray(data)) {
                setMembers(data)
            } else {
                console.warn('Unexpected response format:', data)
            }
        } catch (error) {
            console.error('Error loading data:', error)
        }
    }

    const del = async (id) => {
        try {
            await deleteRequest(`admin/event-members/${id}`)
            await load()
            toast({
                title: 'Success',
                description: 'Item deleted successfully.',
                status: 'success',
                duration: 3000,
                isClosable: true,
            })
        } catch (error) {
            console.error('Error deleting item:', error)
            toast({
                title: 'Error',
                description: 'Failed to delete item. Please try again.',
                status: 'error',
                duration: 3000,
                isClosable: true,
            })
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
                <Button
                    onClick={() => navigate(`/admin/event/${parseInt(params.id)}/members/create`)}
                    colorScheme="teal"
                    size="sm"
                >
                    Create members
                </Button>
            </Box>

            <TableContainer bg={useColorModeValue('white', 'gray.900')}>
                <Table>
                    <Thead>
                        <Tr>
                            <Th>Id</Th>
                            <Th>Cover</Th>
                            <Th>Name</Th>
                            <Th>Position</Th>
                        </Tr>
                    </Thead>
                    <Tbody>
                        {members.map(({ avatar, id, name, position }) => (
                            <Tr key={id}>
                                <Td>{id}</Td>
                                <Td>
                                    {avatar ? (
                                        <Image
                                            src={avatar}
                                            height={'50px'}
                                            width={'50px'}
                                            background={'gray.300'}
                                            borderRadius={50}
                                        />
                                    ) : (
                                        'no img'
                                    )}
                                </Td>
                                <Td>{name}</Td>
                                <Td>{position}</Td>
                                <Td>
                                    <Button
                                        onClick={() =>
                                            navigate(`/admin/event/${parseInt(params.id)}/members/edit/${id}`)
                                        }
                                        colorScheme="teal"
                                        size="sm"
                                        mr={2}
                                    >
                                        Edit
                                    </Button>
                                    <Button ml={2} onClick={() => del(id)} colorScheme="red" size="sm">
                                        Delete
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
