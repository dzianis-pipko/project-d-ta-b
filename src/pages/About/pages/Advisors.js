import { useNavigate } from 'react-router-dom'

import axios from 'axios'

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
    Stack,
    Image,
} from '@chakra-ui/react'
import { useAuthToken } from '../../../hooks/useAuthToken'
import { Dialog } from '../../../components/AlertDialog/AlertDialog'
import { deleteRequest, getRequest } from '../../../api/api'

export const Advisors = () => {
    const navigate = useNavigate()
    const { authToken } = useAuthToken()
    const [advisors, setAdvisors] = useState([])
    const [dialogAction, setDialogAction] = useState(null)

    const load = async () => {
        try {
            const response = await getRequest('/admin/advisors')

            const data = response.data

            if (Array.isArray(data)) {
                setAdvisors(data)
            } else {
                console.warn('Unexpected response format:', data)
            }
        } catch (error) {
            console.error('Error loading advisors data:', error)
        }
    }

    useEffect(() => {
        if (authToken) {
            void load()
        }
    }, [authToken])

    const deleteDrop = async (id) => {
        try {
            await deleteRequest(`/admin/advisors/${id}`)
            void load()
            setDialogAction(null)
        } catch (error) {
            console.error(`Error deleting advisor with id ${id}:`, error)
            console.warn(`Error deleting advisor with id ${id}:`, error)
        }
    }

    return (
        <div className="Drops">
            <Box m={2}>
                <Button onClick={() => navigate(`/admin/about/advisors/create`)} colorScheme="teal" size="sm">
                    Create advisor
                </Button>
            </Box>
            <TableContainer bg={useColorModeValue('white', 'gray.900')}>
                <Table>
                    <Thead>
                        <Tr>
                            <Th>Id</Th>
                            <Th>Image</Th>
                            <Th>Title</Th>
                            <Th>Speciality</Th>
                            <Th>Description</Th>
                        </Tr>
                    </Thead>
                    <Tbody>
                        {advisors.map(({ previewImg, id, title, speciality, description }) => (
                            <Tr key={id}>
                                <Td>{id}</Td>
                                <Td>{previewImg ? <Image src={previewImg} height={'50px'} /> : 'no preview img'}</Td>
                                <Td>{title}</Td>
                                <Td>{speciality}</Td>
                                <Td overflow={'hidden'} maxW={300}>
                                    {description}
                                </Td>
                                <Td>
                                    <Button
                                        onClick={() => navigate(`/admin/about/advisors/edit/${id}`)}
                                        colorScheme="teal"
                                        size="sm"
                                    >
                                        Edit
                                    </Button>
                                    <Button
                                        ml={2}
                                        onClick={() => setDialogAction(() => () => deleteDrop(id))}
                                        colorScheme="red"
                                        size="sm"
                                    >
                                        Delete
                                    </Button>
                                </Td>
                            </Tr>
                        ))}
                    </Tbody>
                </Table>
            </TableContainer>
            {!!dialogAction && (
                <Dialog action={dialogAction} title={'Delete advisor'} cancelAction={() => setDialogAction(null)} />
            )}
        </div>
    )
}
