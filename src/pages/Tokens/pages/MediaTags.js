import { useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { Box, Button, Table, TableContainer, Tbody, Td, Th, Thead, Tr, useColorModeValue } from '@chakra-ui/react'
import { useAuthToken } from '../../../hooks/useAuthToken'
import { getRequest } from '../../../api/api'

export const MediaTags = () => {
    const navigate = useNavigate()
    const { authToken } = useAuthToken()
    const [mediaTags, setMediaTags] = useState([])

    const load = async () => {
        try {
            const response = await getRequest(`/admin/tokens/media-tags`)
            setMediaTags(response.data.data)
        } catch (error) {
            console.error('Error loading news tags:', error)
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
                <Button onClick={() => navigate(`/admin/tokens-media-tags/create`)} colorScheme="teal" size="sm">
                    Create media tag
                </Button>
            </Box>

            <TableContainer bg={useColorModeValue('white', 'gray.900')}>
                <Table>
                    <Thead>
                        <Tr>
                            <Th>Id</Th>
                            <Th>Name</Th>
                        </Tr>
                    </Thead>
                    <Tbody>
                        {mediaTags && mediaTags.map(({ name, id }) => (
                            <Tr key={id}>
                                <Td>{id}</Td>
                                <Td>{name}</Td>
                                <Td>
                                    <Button
                                        onClick={() => navigate(`/admin/tokens-media-tags/edit/${id}`)}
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
