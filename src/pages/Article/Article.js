import { useNavigate } from 'react-router-dom'

import axios from 'axios'

import React, { useEffect, useState } from 'react'
import { Box, Button, Checkbox, Image, Flex, Center } from '@chakra-ui/react'
import { useAuthToken } from '../../hooks/useAuthToken'
import { CustomTable, fuzzySort } from '../../components/CustomTable/CustomTable'

export function Article() {
    const navigate = useNavigate()
    const { authToken } = useAuthToken()
    const [tokens, setTokens] = useState([])

    useEffect(() => {
        async function load() {
            try {
                const response = await axios.get(`/api/admin/tokens`, {
                    headers: { Authorization: `bearer ${authToken}` },
                })

                const tokens = response.data
                if (Array.isArray(tokens)) {
                    setTokens(tokens)
                } else {
                    console.warn('Unexpected response format:', tokens)
                }
            } catch (error) {
                console.error('Error fetching tokens:', error)
            }
        }

        if (authToken) {
            void load()
        }
    }, [authToken])

    // <Th>Id</Th>
    // <Th>Preview</Th>
    // <Th>Artist</Th>
    // <Th>Name</Th>
    // <Th></Th>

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
                                onClick={() => navigate(`/admin/article/edit/${info.row.original.id}`)}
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
                            <Flex ml={20}>
                                <Checkbox />
                            </Flex>
                        </Flex>
                    )
                },
            },
        ],
        [],
    )

    return (
        <div className="Tokens" style={{ background: 'white' }}>
            <CustomTable columns={columns} data={tokens} />
        </div>
    )
}
