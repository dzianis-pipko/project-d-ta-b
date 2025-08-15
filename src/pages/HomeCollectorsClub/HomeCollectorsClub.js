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
import { useAuthToken } from '../../hooks/useAuthToken'

export const HomeCollectorsClub = () => {
    const navigate = useNavigate()
    const { authToken } = useAuthToken()
    const [press, setPress] = useState([])

    async function load() {
        try {
            const response = await axios.get(`/api/admin/main/collectors-club`)
            let data = response.data
            setPress(data)
        } catch (error) {
            console.error('Error loading:', error)
        }
    }

    useEffect(() => {
        if (authToken) {
            void load()
        }
    }, [authToken])

    const del = async (id) => {
        try {
            await axios.delete(`/api/admin/main/collectors-club/${id}`)
            void load()
        } catch (error) {
            console.error('Error deleting:', error)
        }
    }

    return (
        <div className="Drops">
            <Box m={2}>
                <Button
                    onClick={() => navigate(`/admin/home-collectors-club-form`)}
                    colorScheme="teal"
                    size="sm"
                    isDisabled={press.length >= 30}
                >
                    Create
                </Button>
            </Box>

            <TableContainer bg={useColorModeValue('white', 'gray.900')}>
                <Table>
                    <Thead>
                        <Tr>
                            <Th>Id</Th>
                            <Th>Title</Th>
                            <Th>Price</Th>
                        </Tr>
                    </Thead>
                    <Tbody>
                        {press.map(({ id, main_title, place }) => (
                            <Tr key={id}>
                                <Td>{id}</Td>
                                <Td>{main_title}</Td>
                                <Th>{place}</Th>
                                <Td>
                                    <Button
                                        onClick={() => navigate(`/admin/home-collectors-club-form/edit/${id}`)}
                                        colorScheme="teal"
                                        size="sm"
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
