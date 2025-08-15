import { useNavigate } from 'react-router-dom'
import { Box, Button, Checkbox, Image, Table, TableContainer, Tbody, Td, Th, Thead, Tr } from '@chakra-ui/react'
import axios from 'axios'
import { useEffect, useState } from 'react'
import { useAuthToken } from '../../hooks/useAuthToken'

export function EventTeam() {
    const [members, setMembers] = useState([])
    const navigate = useNavigate()
    const { authToken } = useAuthToken()

    useEffect(() => {
        async function load() {
            try {
                const [artistsResult, curatorsResult] = await Promise.allSettled([
                    axios.get(`/api/admin/artists`, {
                        headers: { Authorization: `bearer ${authToken}` },
                    }),
                    axios.get(`/api/admin/curators`, {
                        headers: { Authorization: `bearer ${authToken}` },
                    }),
                ])

                const artists = artistsResult.status === 'fulfilled' ? artistsResult.value.data : []
                const curators = curatorsResult.status === 'fulfilled' ? curatorsResult.value.data : []

                const combinedMembers = [
                    ...artists.map((member) => ({
                        ...member,
                        role: 'artist',
                    })),
                    ...curators.map((member) => ({
                        ...member,
                        role: 'curator',
                    })),
                ]

                setMembers(combinedMembers)

                if (artistsResult.status === 'rejected') {
                    console.error('Failed:', artistsResult.reason)
                }
                if (curatorsResult.status === 'rejected') {
                    console.error('Failed:', curatorsResult.reason)
                }
            } catch (error) {
                console.error('Failed:', error)
            }
        }

        if (authToken) {
            void load()
        }
    }, [authToken])

    return (
        <div className="Team">
            <Box m={2}>
                <Button onClick={() => navigate(`/admin/eventTeamForm`)} colorScheme="teal" size="sm" mr={2}>
                    Create
                </Button>
            </Box>

            <TableContainer>
                <Table>
                    <Thead>
                        <Tr>
                            <Th>Id</Th>
                            <Th>Avatar</Th>
                            <Th>Avatar Big</Th>
                            <Th>Name</Th>
                            <Th>Description</Th>
                            <Th>Wallet</Th>
                            <Th>Role</Th>
                            <Th></Th>
                        </Tr>
                    </Thead>
                    <Tbody>
                        {members.map(({ avatar, avatarBig, name, wallet, id, surname, role }) => (
                            <Tr key={id}>
                                <Td>{id}</Td>
                                <Td>{avatar && <Image src={avatar} height={'25px'} borderRadius={'50%'} />}</Td>
                                <Td>{avatarBig && <Image src={avatarBig} height={'25px'} />}</Td>
                                <Td>
                                    {name} {surname}
                                </Td>
                                <Td>Description</Td>
                                <Td>{wallet}</Td>
                                <Td>{role}</Td>
                                <Td>
                                    <Checkbox />
                                </Td>
                            </Tr>
                        ))}
                    </Tbody>
                </Table>
            </TableContainer>
        </div>
    )
}
