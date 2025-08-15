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
import { Dialog } from '../../components/AlertDialog/AlertDialog'
import { useAuthToken } from '../../hooks/useAuthToken'

export const FeatureTokens = () => {
    const navigate = useNavigate()
    const { authToken } = useAuthToken()
    const [press, setPress] = useState([])
    const [dialogAction, setDialogAction] = useState(null)

    async function load() {
        const response = await axios.get(`/api/feature-tokens`)
        setPress(response.data)
    }

    useEffect(() => {
        if (authToken) {
            void load()
        }
    }, [authToken])

    const deleteToken = async (id) => {
        await axios.delete(`/api/feature-token`, { data: { id } })
        void load()
        setDialogAction(null)
    }

    return (
        <div className="Drops">
            <Box m={2}>
                <Button onClick={() => navigate(`/admin/featureTokens/create`)} colorScheme="teal" size="sm">
                    Create main token
                </Button>
            </Box>

            <TableContainer bg={useColorModeValue('white', 'gray.900')}>
                <Table>
                    <Thead>
                        <Tr>
                            <Th>Id</Th>
                            <Th>Image</Th>
                        </Tr>
                    </Thead>
                    <Tbody>
                        {press.map(({ previewImg, id }) => (
                            <Tr key={id}>
                                <Td>{id}</Td>
                                <Td>{previewImg ? <Image src={previewImg} height={'50px'} /> : 'no preview img'}</Td>
                                <Td>
                                    <Button
                                        onClick={() => navigate(`/admin/featureTokens/edit/${id}`)}
                                        colorScheme="teal"
                                        size="sm"
                                    >
                                        Edit
                                    </Button>

                                    <Button
                                        ml={2}
                                        onClick={() => setDialogAction(() => () => deleteToken(id))}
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
                <Dialog
                    action={dialogAction}
                    title={'Delete featured token'}
                    cancelAction={() => setDialogAction(null)}
                />
            )}
        </div>
    )
}
