import { useNavigate } from 'react-router-dom'
import React, { useEffect, useState } from 'react'
import { Box, Button, Image } from '@chakra-ui/react'
import { useAuthToken } from '../../../hooks/useAuthToken'
import { CustomTable, fuzzySort } from '../../../components/CustomTable/CustomTable'
import { getRequest } from '../../../api/api'

function Tokens() {
    const navigate = useNavigate()
    const { authToken } = useAuthToken()
    const [tokens, setTokens] = useState([])

    const load = async () => {
        try {
            const response = await getRequest(`/admin/tokens`)
            setTokens(response.data.data)
        } catch (error) {
            console.error('Error loading tokens:', error)
        } 
    }
    useEffect(() => {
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
                        <>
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
                        </>
                    )
                },
            },
        ],
        [],
    )

    return (
        <div className="Tokens">
            <Box m={2}>
                <Button onClick={() => navigate(`/admin/create/token/`)} colorScheme="teal" size="sm">
                    Create token
                </Button>
            </Box>

            <CustomTable columns={columns} data={tokens} />
        </div>
    )
}

export default Tokens
