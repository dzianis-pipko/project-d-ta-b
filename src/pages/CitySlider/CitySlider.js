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
    Flex,
    Text,
    AlertDialog,
    AlertDialogBody,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogContent,
    AlertDialogOverlay,
    useDisclosure,
} from '@chakra-ui/react'
import { useAuthToken } from '../../hooks/useAuthToken'

export const CitySlider = () => {
    const navigate = useNavigate()
    const { authToken } = useAuthToken()
    const [press, setPress] = useState([])
    const toast = useToast()
    const { isOpen, onOpen, onClose } = useDisclosure()
    const [itemToDelete, setItemToDelete] = useState(null)

    async function load() {
        try {
            const response = await axios.get(`/api/main-clubs`)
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
            await axios.delete(`/api/main-club`, { data: { id } })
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

    const pressSorted = press.sort((a, b) => a.place - b.place)
    const isCreateDisabled = press.length >= 30

    return (
        <div className="Drops">
            <Box m={2}>
                <Button
                    onClick={() => navigate(`/admin/citySlider/create`)}
                    colorScheme="teal"
                    size="sm"
                    isDisabled={isCreateDisabled}
                >
                    Create
                </Button>
                {isCreateDisabled && (
                    <Text color="red.500" fontSize="sm" mt={1}>
                        Maximum limit of 30 items reached
                    </Text>
                )}
            </Box>

            <TableContainer bg={useColorModeValue('white', 'gray.900')}>
                <Table>
                    <Thead>
                        <Tr>
                            <Th maxW={'25%'}>Id</Th>
                            <Th maxW={'25%'}>Title</Th>
                            <Th maxW={'25%'}>Place</Th>
                        </Tr>
                    </Thead>
                    <Tbody>
                        {pressSorted.map(({ previewImg, id, headline, place, title }) => (
                            <Tr key={id}>
                                <Td>{id}</Td>
                                <Td>{headline}</Td>
                                <Td>{place}</Td>
                                <Td>
                                    <Button
                                        onClick={() => navigate(`/admin/citySlider/edit/${id}`)}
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
