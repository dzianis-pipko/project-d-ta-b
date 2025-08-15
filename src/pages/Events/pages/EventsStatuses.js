import { useNavigate } from 'react-router-dom'

import axios from 'axios'

import { useEffect, useState } from 'react'
import { Box, Button, Table, TableContainer, Tbody, Td, Th, Thead, Tr, useColorModeValue } from '@chakra-ui/react'
import { useAuthToken } from '../../../hooks/useAuthToken'
import { getRequest } from '../../../api/api'

export const EventsStatuses = () => {
    const navigate = useNavigate()
    const { authToken } = useAuthToken()
    const [statuses, setStatuses] = useState([])

    const load = async () => {
        try {
            const response = await getRequest('/admin/events/statuses')

            const results = response.data.results

            if (Array.isArray(results)) {
                setStatuses(results)
            } else {
                console.warn('Unexpected response format:', results)
            }
        } catch (error) {
            console.error('Error loading data:', error)
        }
    }

    useEffect(() => {
        if (authToken) {
            load()
        }
    }, [authToken])

    return (
        <div>
            {/* <Box m={2}>
				<Button
					onClick={() => navigate(`/admin/events/status/create`)}
					colorScheme='teal'
					size='sm'
				>
					Create event status
				</Button>
			</Box> */}

            <TableContainer bg={useColorModeValue('white', 'gray.900')}>
                <Table>
                    <Thead>
                        <Tr>
                            <Th>Index</Th>
                            <Th>Status</Th>
                        </Tr>
                    </Thead>
                    <Tbody>
                        {statuses.map((item, index) => (
                            <Tr key={index}>
                                <Td>{index}</Td>
                                <Td>{item}</Td>
                                {/* <Td>
									<Button
										onClick={() =>
											navigate(`/admin/events/status/edit/${index}`)
										}
										colorScheme='teal'
										size='sm'
									>
										Edit
									</Button>
								</Td> */}
                            </Tr>
                        ))}
                    </Tbody>
                </Table>
            </TableContainer>
        </div>
    )
}
