import { useNavigate, useParams } from 'react-router-dom'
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
    // useToast,
} from '@chakra-ui/react'
import { useAuthToken } from '../../../hooks/useAuthToken'
import { 
    // deleteRequest, 
    getRequest 
} from '../../../api/api'

export const AttributesValues = () => {
    const params = useParams()
    // const toast = useToast()
    const navigate = useNavigate()
    const { authToken } = useAuthToken()
    const [attributesValues, setAttributesValues] = useState([])

    const load = async () => {
        try {
            const response = await getRequest(`/admin/tokens/attributes/${parseInt(params.id)}/values`)

            const data = response.data.data
            console.log('data attributes value: ', data)

            if (Array.isArray(data)) {
                setAttributesValues(data)
            } else {
                console.warn('Unexpected response format:', data)
            }
        } catch (error) {
            console.error('Error loading data:', error)
        }
    }

    // const del = async (id) => {
    //     try {
    //         await deleteRequest(`admin/tokens/attributes/${id}/values`)
    //         await load()
    //         toast({
    //             title: 'Success',
    //             description: 'Item deleted successfully.',
    //             status: 'success',
    //             duration: 3000,
    //             isClosable: true,
    //         })
    //     } catch (error) {
    //         console.error('Error deleting item:', error)
    //         toast({
    //             title: 'Error',
    //             description: 'Failed to delete item. Please try again.',
    //             status: 'error',
    //             duration: 3000,
    //             isClosable: true,
    //         })
    //     }
    // }

    useEffect(() => {
        if (authToken) {
            load()
        }
    }, [authToken])

    return (
        <div>
            <Box m={2}>
                <Button
                    onClick={() =>
                        navigate(`/admin/tokens-attributes/${parseInt(params.id)}/tokens-attributes-values/create`)
                    }
                    colorScheme="teal"
                    size="sm"
                >
                    Create attributes value
                </Button>
            </Box>

            <TableContainer bg={useColorModeValue('white', 'gray.900')}>
                <Table>
                    <Thead>
                        <Tr>
                            <Th>Id</Th>
                            <Th>Value</Th>
                        </Tr>
                    </Thead>
                    <Tbody>
                        {attributesValues &&
                            attributesValues.map(({ id, value }) => (
                                <Tr key={id}>
                                    <Td>{id}</Td>
                                    <Td>{value}</Td>
                                    <Td>
                                        <Button
                                            onClick={() =>
                                                navigate(
                                                    `/admin/tokens-attributes/${parseInt(
                                                        params.id,
                                                    )}/tokens-attributes-values/edit/${id}`,
                                                )
                                            }
                                            colorScheme="teal"
                                            size="sm"
                                            mr={2}
                                        >
                                            Edit
                                        </Button>
                                        {/* <Button ml={2} onClick={() => del(id)} colorScheme="red" size="sm">
                                            Delete
                                        </Button> */}
                                    </Td>
                                </Tr>
                            ))}
                    </Tbody>
                </Table>
            </TableContainer>
        </div>
    )
}
