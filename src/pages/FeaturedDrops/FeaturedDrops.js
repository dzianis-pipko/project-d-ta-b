import { useAuthToken } from '../../hooks/useAuthToken'
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
    Box,
    Button,
    Image,
    Stack,
    Table,
    TableContainer,
    Tbody,
    Td,
    Th,
    Thead,
    Tr,
    useColorModeValue,
} from '@chakra-ui/react'
import axios from 'axios'
import { CheckIcon } from '@chakra-ui/icons'
import { Dialog } from '../../components/AlertDialog/AlertDialog'

export const FeaturedDrops = () => {
    const navigate = useNavigate()
    const { authToken } = useAuthToken()
    const [featuredDrops, setFeaturedDrops] = useState([])
    const [dialogAction, setDialogAction] = useState(null)

    async function load() {
        const response = await axios.get(`/api/feature-drops`)
        setFeaturedDrops(response.data.sort((a, b) => b.startAt - a.startAt))
    }

    useEffect(() => {
        if (authToken) {
            void load()
        }
    }, [authToken])

    const deleteDrop = async (id) => {
        await axios.delete(`/api/feature-drop`, { data: { id } })
        void load()
        setDialogAction(null)
    }

    return (
        <Stack>
            <Box m={2}>
                <Button onClick={() => navigate(`/admin/featuredDrops/create`)} colorScheme="teal" size="sm">
                    Create main drop
                </Button>
            </Box>

            <TableContainer bg={useColorModeValue('white', 'gray.900')}>
                <Table>
                    <Thead>
                        <Tr>
                            <Th>Id</Th>
                            <Th>Selected</Th>
                            <Th>Preview</Th>
                            <Th>Artists</Th>
                            <Th>Name</Th>
                            <Th>Starts At</Th>
                            <Th></Th>
                        </Tr>
                    </Thead>
                    <Tbody>
                        {featuredDrops.map(({ name, artists, previewImg, id, startAt, selected }) => (
                            <Tr key={id}>
                                <Td>{id}</Td>
                                <Td>{selected ? <CheckIcon /> : ''}</Td>
                                <Td>{previewImg ? <Image src={previewImg} height={'50px'} /> : 'no preview img'}</Td>
                                <Td>{artists?.map(({ name, surname }) => name + ' ' + surname).join(', ')}</Td>
                                <Td>{name}</Td>
                                <Td>{new Date(startAt * 1000).toLocaleString()}</Td>
                                <Td>
                                    <Button
                                        onClick={() => navigate(`/admin/featuredDrops/edit/${id}`)}
                                        colorScheme="teal"
                                        size="sm"
                                    >
                                        Edit
                                    </Button>

                                    {!selected && (
                                        <Button
                                            ml={2}
                                            onClick={() => setDialogAction(() => () => deleteDrop(id))}
                                            colorScheme="red"
                                            size="sm"
                                        >
                                            Delete
                                        </Button>
                                    )}
                                </Td>
                            </Tr>
                        ))}
                    </Tbody>
                </Table>
            </TableContainer>

            {!!dialogAction && (
                <Dialog action={dialogAction} title={'Delete main drop'} cancelAction={() => setDialogAction(null)} />
            )}
        </Stack>
    )
}
