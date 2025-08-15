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

function FutureDrops() {
    const navigate = useNavigate()
    const { authToken } = useAuthToken()
    const [drops, setDrops] = useState([])

    useEffect(() => {
        async function load() {
            const response = await axios.get(`/api/future-drops`)
            setDrops(response.data)
        }

        if (authToken) {
            void load()
        }
    }, [authToken])

    return (
        <div className="Drops">
            <Box m={2}>
                <Button onClick={() => navigate(`/admin/create/futureDrop/`)} colorScheme="teal" size="sm">
                    Create upcoming drop
                </Button>
            </Box>

            <TableContainer bg={useColorModeValue('white', 'gray.900')}>
                <Table>
                    <Thead>
                        <Tr>
                            <Th>Id</Th>
                            <Th>Preview</Th>
                            <Th>Artists</Th>
                            <Th>Name</Th>
                            <Th>Starts At</Th>
                            <Th></Th>
                        </Tr>
                    </Thead>
                    <Tbody>
                        {drops.map(({ name, artists, previewImg, id, startAt }) => (
                            <Tr key={id}>
                                <Td>{id}</Td>
                                <Td>{previewImg ? <Image src={previewImg} height={'50px'} /> : 'no preview img'}</Td>
                                <Td maxWidth={'250px'}>
                                    <Box maxWidth={'250px'} whiteSpace={'break-spaces'}>
                                        {artists?.map(({ name }) => name).join(', ')}
                                    </Box>
                                </Td>
                                <Td>
                                    <Box maxWidth={'300px'} whiteSpace={'break-spaces'}>
                                        {name}
                                    </Box>
                                </Td>
                                <Td>{new Date(startAt * 1000).toLocaleString()}</Td>
                                <Td>
                                    <Button
                                        onClick={() => navigate(`/admin/futureDrop/${id}`)}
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

export default FutureDrops
