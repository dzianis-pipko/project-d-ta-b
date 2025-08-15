import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { useEffect, useState } from 'react'
import {
    Box,
    Button,
    Checkbox,
    Image,
    Table,
    TableContainer,
    Tbody,
    Td,
    Th,
    Thead,
    Tr,
    useColorModeValue,
    Tooltip,
} from '@chakra-ui/react'
import { useAuthToken } from '../../hooks/useAuthToken'

export const HeroSlider = () => {
    const navigate = useNavigate()
    const { authToken } = useAuthToken()
    const [press, setPress] = useState([])

    async function load() {
        try {
            const response = await axios.get(`/api/main-heroes`, {
                headers: { Authorization: `bearer ${authToken}` },
            })
            setPress(response.data)
        } catch (error) {
            console.error('Error loading hero data:', error)
        }
    }

    useEffect(() => {
        if (authToken) {
            try {
                void load()
            } catch (error) {
                console.error('Error in useEffect while loading hero data:', error)
            }
        }
    }, [authToken])

    const del = async (id) => {
        try {
            await axios.delete(`/api/main-hero`, {
                data: { id },
                headers: { Authorization: `bearer ${authToken}` },
            })
            void load()
        } catch (error) {
            console.error('Error deleting hero:', error)
        }
    }

    const toggleDisplay = async (id, currentDisplay) => {
        try {
            const displayedCount = press.filter((item) => item.display).length
            if (!currentDisplay && displayedCount >= 4) {
                return
            }
            await axios.patch(
                `/api/admin/main-hero/${id}/display`,
                {
                    display: !currentDisplay,
                },
                {
                    headers: { Authorization: `bearer ${authToken}` },
                },
            )
            void load()
        } catch (error) {
            console.error('Error toggling display:', error)
        }
    }

    return (
        <div className="Drops">
            <Box m={2}>
                <Button onClick={() => navigate(`/admin/heroSlider/create`)} colorScheme="teal" size="sm">
                    Create
                </Button>
            </Box>

            <TableContainer bg={useColorModeValue('white', 'gray.900')}>
                <Table>
                    <Thead>
                        <Tr>
                            <Th>Id</Th>
                            <Th>Image</Th>
                            <Th>Headline</Th>
                            <Th>Actions</Th>
                            <Th>Display</Th>
                        </Tr>
                    </Thead>
                    <Tbody>
                        {press.map(({ previewImg, id, headline, display }) => (
                            <Tr key={id}>
                                <Td>{id}</Td>
                                <Td>
                                    {previewImg ? (
                                        <Image src={previewImg} height={'50px'} background={'gray.300'} />
                                    ) : (
                                        'no preview img'
                                    )}
                                </Td>
                                <Th>{headline}</Th>
                                <Td>
                                    <Button
                                        onClick={() => navigate(`/admin/heroSlider/edit/${id}`)}
                                        colorScheme="teal"
                                        size="sm"
                                    >
                                        Edit
                                    </Button>

                                    <Button ml={2} onClick={() => del(id)} colorScheme="red" size="sm">
                                        Delete
                                    </Button>
                                </Td>
                                <Td>
                                    <Checkbox
                                        isChecked={display}
                                        onChange={() => toggleDisplay(id, display)}
                                        isDisabled={press.filter((item) => item.display).length >= 4 && !display}
                                    />
                                </Td>
                            </Tr>
                        ))}
                    </Tbody>
                </Table>
            </TableContainer>
        </div>
    )
}
