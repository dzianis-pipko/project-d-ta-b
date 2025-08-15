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

export const FutureTokens = () => {
    const navigate = useNavigate()
    const { authToken } = useAuthToken()
    const [press, setPress] = useState([])

    useEffect(() => {
        async function load() {
            const response = await axios.get(`/api/future-tokens`)
            setPress(response.data)
        }

        if (authToken) {
            void load()
        }
    }, [authToken])

    return (
        <div className="Drops">
            <Box m={2}>
                <Button onClick={() => navigate(`/admin/futureTokens/create`)} colorScheme="teal" size="sm">
                    Create upcoming token
                </Button>
            </Box>

            <TableContainer bg={useColorModeValue('white', 'gray.900')}>
                <Table>
                    <Thead>
                        <Tr>
                            <Th>Id</Th>
                            <Th>Image</Th>
                            <Th>Name</Th>
                        </Tr>
                    </Thead>
                    <Tbody>
                        {press.map(({ previewImg, id, name }) => (
                            <Tr key={id}>
                                <Td>{id}</Td>
                                <Td>{previewImg ? <Image src={previewImg} height={'50px'} /> : 'no preview img'}</Td>
                                <Td>{name}</Td>
                                <Td>
                                    <Button
                                        onClick={() => navigate(`/admin/futureTokens/edit/${id}`)}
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
