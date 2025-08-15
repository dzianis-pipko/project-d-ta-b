import { useNavigate } from 'react-router-dom'


import React, { useEffect, useState } from 'react'
import { Box, Button, Image } from '@chakra-ui/react'
import { useAuthToken } from '../../hooks/useAuthToken'
import { CustomTable, fuzzySort } from '../../components/CustomTable/CustomTable'
import { getRequest } from '../../api/api'

function Collections() {
    const navigate = useNavigate()
    const { authToken } = useAuthToken()
    const [collections, setCollections] = useState([])

    useEffect(() => {
        async function load() {
            const response = await getRequest(`/admin/collections?sort=id&page_size=10000`)
            setCollections(response.data.data)
        }

        if (authToken) {
            load()
        }
    }, [authToken])
    // TODO Добавит статус и дату релиза

    const columns = React.useMemo(
        () => [
            {
                accessorKey: 'id',
                cell: (info) => info.getValue(),
                footer: (props) => props.column.id,
            },
            {
                header: 'Image',
                id: 'image',
                accessorKey: 'image',
                cell: (info) => (info.getValue() ? <Image src={info.getValue()} height={'50px'} /> : 'no preview img'),
            },
            {
                accessorFn: (row) => row.title,
                id: 'title',
                header: 'title',
                cell: (info) => info.getValue(),
                footer: (props) => props.column.id,
                filterFn: 'fuzzy',
                sortingFn: fuzzySort,
                maxSize: 300,
            },
            {
                accessorFn: (row) => row.artists.map(({ name }) => name).join(', '),
                id: 'artists',
                cell: (info) => info.getValue(),
                header: () => <span>Artists</span>,
                footer: (props) => props.column.id,
                filterFn: 'fuzzy',
                sortingFn: fuzzySort,
            },
            {
                accessorFn: (row) => row.status,
                id: 'status',
                header: 'Status',
                cell: (info) => info.getValue(),
                footer: (props) => props.status,
                filterFn: 'fuzzy',
                sortingFn: fuzzySort,
                maxSize: 300,
            },
            {
                accessorFn: (row) => row.release_date,
                id: 'release_date',
                header: 'Release date',
                cell: (info) => {
                    const isoDate = info.getValue()
                    return new Intl.DateTimeFormat('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: '2-digit',

                    }).format(new Date(isoDate))


                },
                footer: (props) => props.release_date,
                filterFn: 'fuzzy',
                sortingFn: fuzzySort,
                maxSize: 300,
            },
            {
                id: 'Actions',
                header: 'Actions',
                cell: (info) => {
                    return (
                        <Button
                            onClick={() => navigate(`/admin/collection/${info.row.original.id}`)}
                            colorScheme="teal"
                            size="sm"
                        >
                            Edit
                        </Button>
                    )
                },
            },
        ],
        [],
    )

    return (
        <div className="Drops">
            <Box m={2}>
                <Button onClick={() => navigate(`/admin/create/collection`)} colorScheme="teal" size="sm">
                    Create collection
                </Button>
            </Box>

            <CustomTable columns={columns} data={collections} />
        </div>
    )
}

export default Collections
