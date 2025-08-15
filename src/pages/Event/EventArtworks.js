import { useNavigate } from 'react-router-dom'

import axios from 'axios'

import React, { useEffect, useState } from 'react'
import { Box, Button, Checkbox, Image, Flex, Center } from '@chakra-ui/react'
import { useAuthToken } from '../../hooks/useAuthToken'
import { CustomTable, fuzzySort } from '../../components/CustomTable/CustomTable'

function EventArtworks() {
    const navigate = useNavigate()
    const { authToken } = useAuthToken()
    const [tokens, setTokens] = useState([])
    const [loading, setLoading] = useState(false)

    const fetchData = async (url, config = {}) => {
        try {
            const response = await axios.get(url, config)
            return { data: response.data, error: null }
        } catch (error) {
            console.error(`Error fetching data from ${url}:`, error)
            return { data: null, error }
        }
    }

    useEffect(() => {
        const loadTokens = async () => {
            setLoading(true)
            try {
                const { data, error } = await fetchData(`/api/admin/tokens`, {
                    headers: { Authorization: `bearer ${authToken}` },
                })

                if (data) {
                    setTokens(data)
                } else {
                    console.log(error)
                }
            } catch (networkError) {
                console.log(networkError)
            } finally {
                setLoading(false)
            }
        }

        if (authToken) {
            loadTokens()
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

export default EventArtworks
