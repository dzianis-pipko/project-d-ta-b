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
    useToast,
    AlertDialog,
    AlertDialogBody,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogContent,
    AlertDialogOverlay,
    useDisclosure,
} from '@chakra-ui/react'
import { useAuthToken } from '../../hooks/useAuthToken'

export const Partners = () => {
    const navigate = useNavigate()
    const { authToken } = useAuthToken()
    const [press, setPress] = useState([])
    const toast = useToast()
    const { isOpen, onOpen, onClose } = useDisclosure()
    const [itemToDelete, setItemToDelete] = useState(null)

    async function load() {
        try {
            const response = await axios.get(`/api/main-presses`)
            setPress(response.data)
        } catch (error) {
            console.error('Error loading data:', error)
            toast({
                title: 'Error',
                description: 'Failed to load data. Please try again.',
                status: 'error',
                duration: 3000,
                isClosable: true,
            })
        }
    }

    useEffect(() => {
        if (authToken) {
            void load()
        }
    }, [authToken])

    const handleDeleteClick = (id) => {
        setItemToDelete(id)
        onOpen()
    }

    const del = async (id) => {
        try {
            await axios.delete(`/api/main-press`, { data: { id } })
            await load()
            toast({
                title: 'Success',
                description: 'Item deleted successfully.',
                status: 'success',
                duration: 3000,
                isClosable: true,
            })
            onClose()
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

    return (
        <div className="Drops">
            <Box m={2}>
                <Button onClick={() => navigate(`/admin/partners/create`)} colorScheme="teal" size="sm">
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
                                        onClick={() => navigate(`/admin/partners/edit/${id}`)}
                                        colorScheme="teal"
                                        size="sm"
                                    >
                                        Edit
                                    </Button>

                                    <Button ml={2} onClick={() => handleDeleteClick(id)} colorScheme="red" size="sm">
                                        Delete
                                    </Button>
                                </Td>
                            </Tr>
                        ))}
                    </Tbody>
                </Table>
            </TableContainer>

            <AlertDialog isOpen={isOpen} onClose={onClose}>
                <AlertDialogOverlay>
                    <AlertDialogContent>
                        <AlertDialogHeader fontSize='lg' fontWeight='bold'>
                            Delete Item
                        </AlertDialogHeader>

                        <AlertDialogBody>
                            Are you sure you want to delete this item? This action cannot be undone.
                        </AlertDialogBody>

                        <AlertDialogFooter>
                            <Button onClick={onClose}>
                                Cancel
                            </Button>
                            <Button colorScheme='red' onClick={() => del(itemToDelete)} ml={3}>
                                Delete
                            </Button>
                        </AlertDialogFooter>
                    </AlertDialogContent>
                </AlertDialogOverlay>
            </AlertDialog>
        </div>
    )
}
