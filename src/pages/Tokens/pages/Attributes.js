import { useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import {
    Box,
    Button,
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

export const Attributes = () => {
    const navigate = useNavigate()
    const { authToken } = useAuthToken()
    const [attributes, setAttributes] = useState([])

    const load = async () => {
        try {
            const response = await getRequest('/admin/tokens/attributes')

            const data = response.data.data

            if (Array.isArray(data)) {
                setAttributes(data)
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
                <Button onClick={() => navigate(`/admin/tokens-attributes/create`)} colorScheme="teal" size="sm">
                    Create attributes type
                </Button>
            </Box>

            <TableContainer bg={useColorModeValue('white', 'gray.900')}>
                <Table>
                    <Thead>
                        <Tr>
                            <Th>Id</Th>
                            <Th>Type</Th>
                        </Tr>
                    </Thead>
                    <Tbody>
                        {attributes && attributes.map(({ trait_type, value, id }) => (
                            <Tr key={id}>
                                <Td>{id}</Td>
                                <Td>{trait_type}</Td>
                                <Td>
                                    <Button
                                        onClick={() => navigate(`/admin/tokens-attributes/edit/${id}`)}
                                        colorScheme="teal"
                                        size="sm"
                                        mr={2}
                                    >
                                        Edit
                                    </Button>
                                    <Button
                                        onClick={() =>
                                            navigate(`/admin/tokens-attributes/${id}/tokens-attributes-values`)
                                        }
                                        colorScheme="telegram"
                                        size="sm"
                                    >
                                        Open attributes valus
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
