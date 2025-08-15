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
import { getRequest } from '../../../api/api'

export const Video = () => {
    const navigate = useNavigate()
    const { authToken } = useAuthToken()
    const [videoData, setVideoData] = useState({})
    const [dialogAction, setDialogAction] = useState(null)

    const load = async () => {
        try {
            const response = await getRequest('/admin/about/video')
            const data = response.data

            if (data && typeof data === 'object' && !Array.isArray(data)) {
                setVideoData(data)
            } else {
                console.warn('Unexpected response format:', data)
            }
        } catch (error) {
            console.error('Error loading video data:', error)
        }
    }

    useEffect(() => {
        if (authToken) {
            void load()
        }
    }, [authToken])

    // const deleteDrop = async id => {
    // 	await axios.delete(`/api/feature-drop`, { data: { id } })
    // 	void load()
    // 	setDialogAction(null)
    // }

    return (
        <div className="Drops">
            <Box m={2}>
                <Button onClick={() => navigate(`/admin/about/video/create`)} colorScheme="teal" size="sm">
                    Create video secton
                </Button>
            </Box>
            <TableContainer bg={useColorModeValue('white', 'gray.900')}>
                <Table>
                    <Thead>
                        <Tr>
                            <Th>Id</Th>
                            <Th>Video preview</Th>
                            <Th>Video title</Th>
                        </Tr>
                    </Thead>
                    <Tbody>
                        {videoData && (
                            <Tr>
                                <Td>{videoData.id}</Td>
                                <Td>
                                    {videoData.previewImg ? (
                                        <Image src={videoData.previewImg} height={'50px'} />
                                    ) : (
                                        'no preview img'
                                    )}
                                </Td>
                                <Td>{videoData.name}</Td>
                                <Td>
                                    <Button
                                        onClick={() => navigate(`/admin/about/video/edit/${videoData.id}`)}
                                        colorScheme="teal"
                                        size="sm"
                                    >
                                        Edit
                                    </Button>
                                    {/* <Button
										ml={2}
										onClick={() => setDialogAction(() => () => deleteDrop(id))}
										colorScheme='red'
										size='sm'
									>
										Delete
									</Button> */}
                                </Td>
                            </Tr>
                        )}
                    </Tbody>
                </Table>
            </TableContainer>
            {!!dialogAction && (
                <Dialog action={dialogAction} title={'Delete video'} cancelAction={() => setDialogAction(null)} />
            )}
        </div>
    )
}
