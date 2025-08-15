import { useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { Box, Button, Table, TableContainer, Tbody, Td, Th, Thead, Tr, useColorModeValue } from '@chakra-ui/react'
import { useAuthToken } from '../../hooks/useAuthToken'

const mockData = [
    { id: 1, title: 'How to buy NFTs', category: 'Purchasing' },
    { id: 2, title: 'Understanding gas fees', category: 'Blockchain' },
    { id: 3, title: 'Creating a wallet', category: 'Getting Started' },
]

export const HelpCenter = () => {
    const navigate = useNavigate()
    const { authToken } = useAuthToken()
    const [helpItems, setHelpItems] = useState(mockData)

    useEffect(() => {
        // In the future, replace this with actual API call
        // async function load() {
        //     try {
        //         const response = await axios.get(`/api/admin/help-center-items`, {
        //             headers: { Authorization: `bearer ${authToken}` },
        //         })
        //         setHelpItems(response.data)
        //     } catch (error) {
        //         console.error('Error loading help center items:', error)
        //     }
        // }
        // if (authToken) {
        //     load()
        // }
    }, [authToken])

    const handleDelete = (id) => {}

    return (
        <div>
            <Box m={2}>
                <Button onClick={() => navigate(`/admin/help-center/create`)} colorScheme="teal" size="sm">
                    Create
                </Button>
            </Box>

            <TableContainer bg={useColorModeValue('white', 'gray.900')}>
                <Table>
                    <Thead>
                        <Tr>
                            <Th>Id</Th>
                            <Th>Title</Th>
                            {/* <Th>Category</Th> */}
                            <Th>Action</Th>
                        </Tr>
                    </Thead>
                    <Tbody>
                        {helpItems.map(({ id, title }) => (
                            <Tr key={id}>
                                <Td>{id}</Td>
                                <Td>{title}</Td>
                                {/* <Td>{category}</Td> */}
                                <Td>
                                    <Button
                                        onClick={() => navigate(`/admin/help-center/edit/${id}`)}
                                        colorScheme="teal"
                                        size="sm"
                                        marginRight={4}
                                    >
                                        Edit
                                    </Button>
                                    <Button onClick={() => handleDelete(id)} colorScheme="red" size="sm">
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
