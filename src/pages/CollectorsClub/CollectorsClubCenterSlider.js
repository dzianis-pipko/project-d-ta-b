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

export const CollectorsClubCenterSlider = () => {
    const navigate = useNavigate()
    const { authToken } = useAuthToken()
    const [press, setPress] = useState([])

    async function load() {
        const response = await axios.get(`/api/main-heroes`)
        let data = response.data

        if (data.length < 2) {
            while (data.length < 2) {
                data.push({ id: null, previewImg: null, headline: 'Placeholder' })
            }
        } else if (data.length > 4) {
            data = data.slice(0, 4)
        }

        setPress(data)
    }

    useEffect(() => {
        if (authToken) {
            void load()
        }
    }, [authToken])

    const del = async (id) => {
        await axios.delete(`/api/main-hero`, { data: { id } })
        void load()
    }

    return (
        <div className="Drops">
            <Box m={2}>
                <Button
                    onClick={() => navigate(`/admin/heroSlider/create`)}
                    colorScheme="teal"
                    size="sm"
                    isDisabled={press.length >= 6}
                >
                    Create
                </Button>
            </Box>

            <TableContainer bg={useColorModeValue('white', 'gray.900')}>
                <Table>
                    <Thead>
                        <Tr>
                            <Th>Id</Th>
                            <Th>headline</Th>
                        </Tr>
                    </Thead>
                    <Tbody>
                        {press.map(({ previewImg, id, headline }) => (
                            <Tr key={id}>
                                <Td>{id}</Td>
                                <Th>{headline}</Th>
                                <Td>
                                    <Button
                                        onClick={() => navigate(`/admin/collectors-club/center-slider/edit/${id}`)}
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
