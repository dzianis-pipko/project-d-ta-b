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

export const FeaturePress = () => {
    const navigate = useNavigate()
    const { authToken } = useAuthToken()
    const [press, setPress] = useState([])

    useEffect(() => {
        async function load() {
            const response = await axios.get(`/api/feature-presses`)
            setPress(response.data)
        }

        if (authToken) {
            void load()
        }
    }, [authToken])

    return (
        <div className="Drops">
            <Box m={2}>
                <Button onClick={() => navigate(`/admin/featurePress/create`)} colorScheme="teal" size="sm">
                    Create press
                </Button>
            </Box>

            <TableContainer bg={useColorModeValue('white', 'gray.900')}>
                <Table>
                    <Thead>
                        <Tr>
                            <Th>Id</Th>
                            <Th>Image</Th>
                            <Th>Text</Th>
                        </Tr>
                    </Thead>
                    <Tbody>
                        {press.map(({ previewImg, id, text }) => (
                            <Tr key={id}>
                                <Td>{id}</Td>
                                <Td>
                                    {previewImg ? (
                                        <Image src={previewImg} height={'50px'} background={'gray.300'} />
                                    ) : (
                                        'no preview img'
                                    )}
                                </Td>
                                <Th>{text}</Th>
                                <Td>
                                    <Button
                                        onClick={() => navigate(`/admin/featurePress/edit/${id}`)}
                                        colorScheme="teal"
                                        size="sm"
                                    >
                                        View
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
