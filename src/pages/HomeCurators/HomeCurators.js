import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import React, { useEffect, useState, useCallback } from 'react'
import { Box, Button, Checkbox, Image, Flex, useToast } from '@chakra-ui/react'
import { useAuthToken } from '../../hooks/useAuthToken'
import { CustomTable, fuzzySort } from '../../components/CustomTable/CustomTable'

function HomeCurators() {
    const navigate = useNavigate()
    const { authToken } = useAuthToken()
    const [tokens, setTokens] = useState([])
    const toast = useToast()

    async function load() {
        try {
            const response = await axios.get(`/api/admin/tokens`, {
                headers: { Authorization: `bearer ${authToken}` },
            })
            setTokens(response.data)
        } catch (error) {
            console.error('Error loading tokens:', error)
            toast({
                title: 'Error loading tokens',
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

    const toggleInCuratorSection = useCallback(
        async (id, currentValue) => {
            const selectedCount = tokens.filter((token) => token.inCuratorSection).length

            if (!currentValue && selectedCount >= 8) {
                toast({
                    title: 'Maximum selection reached',
                    description: "You can't select more than 8 tokens",
                    status: 'warning',
                    duration: 3000,
                    isClosable: true,
                })
                return
            }

            if (currentValue && selectedCount <= 4) {
                toast({
                    title: 'Minimum selection required',
                    description: 'You must select at least 4 tokens',
                    status: 'warning',
                    duration: 3000,
                    isClosable: true,
                })
                return
            }

            try {
                await axios.post(
                    `/api/admin/token/${id}/in-curator-section`,
                    {
                        inCuratorSection: !currentValue,
                    },
                    {
                        headers: { Authorization: `bearer ${authToken}` },
                    },
                )
                void load()
                toast({
                    title: 'Token updated',
                    status: 'success',
                    duration: 2000,
                    isClosable: true,
                })
            } catch (error) {
                console.error('Error updating token:', error)
                toast({
                    title: 'Error updating token',
                    status: 'error',
                    duration: 3000,
                    isClosable: true,
                })
            }
        },
        [tokens, toast, authToken],
    )

    const columns = React.useMemo(
        () => [
            {
                accessorKey: 'id',
                cell: (info) => (
                    <a href={'/token/' + info.getValue()} target={'_blank'}>
                        {info.getValue()}
                    </a>
                ),
                footer: (props) => props.column.id,
            },
            {
                header: 'Preview',
                id: 'previewImg',
                accessorKey: 'previewImg',
                cell: (info) => (info.getValue() ? <Image src={info.getValue()} height={'50px'} /> : 'no preview img'),
            },
            {
                accessorFn: (row) => row.artist.name + ' ' + row.artist.surname,
                id: 'artist',
                cell: (info) => info.getValue(),
                header: () => <span>Artist</span>,
                footer: (props) => props.column.id,
                filterFn: 'fuzzy',
                sortingFn: fuzzySort,
            },
            {
                accessorFn: (row) => row.name,
                id: 'name',
                header: 'Name',
                cell: (info) => info.getValue(),
                footer: (props) => props.column.id,
                filterFn: 'fuzzy',
                sortingFn: fuzzySort,
            },
            {
                id: 'Actions',
                header: 'Actions',
                cell: (info) => {
                    return (
                        <Flex>
                            <Button
                                onClick={() => navigate(`/admin/token/${info.row.original.id}`)}
                                colorScheme="teal"
                                size="sm"
                                mr={2}
                            >
                                Edit
                            </Button>
                            <Button
                                onClick={() =>
                                    window.open(`/token/${info.row.original.id}`, '_blank', 'noopener,noreferrer')
                                }
                                colorScheme="telegram"
                                size="sm"
                            >
                                Open
                            </Button>
                        </Flex>
                    )
                },
            },
            {
                id: 'Display',
                header: 'Display',
                cell: (info) => {
                    return (
                        <Flex>
                            <Checkbox
                                isChecked={info.row.original.inCuratorSection}
                                onChange={() =>
                                    toggleInCuratorSection(info.row.original.id, info.row.original.inCuratorSection)
                                }
                            />
                        </Flex>
                    )
                },
            },
        ],
        [authToken, toggleInCuratorSection],
    )

    return (
        <div className="Tokens" style={{ background: 'white' }}>
            <Box m={2}>
                <Button onClick={() => navigate(`/admin/create/token/`)} colorScheme="teal" size="sm">
                    Create token
                </Button>
            </Box>

            <CustomTable columns={columns} data={tokens} />
        </div>
    )
}

export default HomeCurators
