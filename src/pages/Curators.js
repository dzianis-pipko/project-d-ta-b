import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Box, Button, Image, Table, TableContainer, Tbody, Td, Th, Thead, Tr } from '@chakra-ui/react'
import { useAuthToken } from '../hooks/useAuthToken'
import { getRequest } from '../api/api'

function Curators() {
    const navigate = useNavigate()
    const { authToken } = useAuthToken()
    const [curators, setCurators] = useState([])

    const load = async () => {
        try {
            const response = await getRequest('/admin/curators')

            const data = response.data

            if (Array.isArray(data)) {
                setCurators(data)
            } else {
                console.warn('Unexpected response format:', data)
            }
        } catch (error) {
            console.error('Error loading curators data:', error)
        }
    }

    useEffect(() => {
        if (authToken) {
            void load()
        }
    }, [authToken])

    return (
        <div className="Curators">
            <Box m={2}>
                <Button onClick={() => navigate(`/admin/create/curator/`)} colorScheme="teal" size="sm">
                    Create curator
                </Button>
            </Box>

            <TableContainer>
                <Table>
                    <Thead>
                        <Tr>
                            <Th>Id</Th>
                            <Th>Avatar</Th>
                            <Th>Name</Th>
                            <Th>Description</Th>
                            <Th></Th>
                        </Tr>
                    </Thead>
                    <Tbody>
                        {curators.map(({ name, avatar, bio, avatarBig, id }) => (
                            <Tr key={id}>
                                <Td>{id}</Td>
                                <Td>
                                    {avatar && <Image src={avatar} height={'25px'} width={25} borderRadius={'50%'} />}
                                </Td>
                                <Td>{name}</Td>
                                <Td
                                    width={400}
                                    maxWidth={400}
                                    whiteSpace={'nowrap'}
                                    overflow={'hidden'}
                                    textOverflow={'ellipsis'}
                                >
                                    {bio}
                                </Td>
                                <Td>
                                    <Button
                                        onClick={() => navigate(`/admin/curator/${id}`)}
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

export default Curators
