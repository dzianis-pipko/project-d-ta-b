import { useNavigate } from 'react-router-dom'
import { Box, Button, Image, Table, TableContainer, Tbody, Td, Th, Thead, Tr } from '@chakra-ui/react'
import { useEffect, useState } from 'react'
import { useAuthToken } from '../../hooks/useAuthToken'
import { getRequest } from '../../api/api'

function Artists() {
    const [artists, setArtists] = useState([])
    const navigate = useNavigate()
    const { authToken } = useAuthToken()

    const load = async () => {
        try {
            const response = await getRequest('/admin/artists')

            const data = response.data

            if (Array.isArray(data)) {
                setArtists(data)
            } else {
                console.warn('Unexpected response format:', data)
            }
        } catch (error) {
            console.error('Error loading artists data:', error)
        }
    }

    useEffect(() => {
        if (authToken) {
            void load()
        }
    }, [authToken])

    return (
        <div className="Artists">
            <Box m={2}>
                <Button onClick={() => navigate(`/admin/create/artist/`)} colorScheme="teal" size="sm">
                    Create artist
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
                            <Th>Wallet</Th>
                            <Th></Th>
                        </Tr>
                    </Thead>
                    <Tbody>
                        {artists.map(({ avatar, name, id, surname, bio, wallet }) => (
                            <Tr key={id}>
                                <Td>{id}</Td>
                                <Td>
                                    {avatar && <Image src={avatar} height={'25px'} width={25} borderRadius={'50%'} />}
                                </Td>
                                <Td>
                                    {name} {surname}
                                </Td>
                                <Td
                                    width={400}
                                    maxWidth={400}
                                    whiteSpace={'nowrap'}
                                    overflow={'hidden'}
                                    textOverflow={'ellipsis'}
                                >
                                    {bio}
                                </Td>
                                <Td>{wallet}</Td>
                                <Td>
                                    <Button
                                        onClick={() => navigate(`/admin/artist/${id}`)}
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

export default Artists
