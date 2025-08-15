import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import DatePicker from 'react-datepicker'


import { Box, Button, Card, CardBody, Flex, FormControl, FormLabel, Input, Textarea, useToast } from '@chakra-ui/react'
import { ItemsSelect } from '../../components/ItemsSelect/ItemsSelect'
import { MediaUpload } from '../../components/MediaUpload/MediaUpload'

import { getRequestById, putRequest } from '../../api/api'
import { useAuthToken } from '../../hooks/useAuthToken'

import 'react-datepicker/dist/react-datepicker.css'
import '../../assets/styles/datepicker.css'


function Collection() {
    const toast = useToast()
    const params = useParams()
    const { authToken } = useAuthToken()

    const [collection, setCollection] = useState(null)
    const [formData, setFormData] = useState({
        release_date: '',
        image: '',
        video: '',
        title: '',
        about: '',
        statement: '',
        // blockchain_address: '',
        artists: [],
        curators: [],
        tokens: [],
        news: [],
        status: '',
    })

    async function load() {
        const response = await getRequestById(`/collections/${params.collectionId}`)
        setCollection(response.data)

        setFormData({
            release_date: response.data.release_date,
            image: response.data.image,
            video: response.data.video,
            title: response.data.title,
            about: response.data.about,
            statement: response.data.statement,
            // blockchain_address: response.data.blockchain_address,
            artists: response.data.artists.map((artist) => artist.id),
            curators: response.data.curators.map((curator) => curator.id),
            tokens: response.data.tokens.map((token) => token.id),
            news: response.data.news.map((news) => news.id),
            status: response.data.status,
        })
    }

    useEffect(() => {
        if (authToken) {
            void load()
        }
    }, [authToken])


    const handleSubmit = (e) => {
        e.preventDefault()

        const fieldMessages = {
            // curators: 'Please select at least one curator.',
            artists: 'Please select at least one artist.',
            tokens: 'Please select at least one artwork.',
            // news: 'Please select at least one article.',
        }

        const missingFields = Object.keys(fieldMessages).filter((key) => {
            const value = formData[key]
            return Array.isArray(value) && value.length === 0
        })

        if (missingFields.length > 0) {
            missingFields.forEach((field) => {
                toast({
                    title: 'Error',
                    description: fieldMessages[field],
                    status: 'error',
                    duration: 3000,
                    isClosable: true,
                })
            })
            return
        }


        putRequest(
            `/admin/collections/${params.collectionId}`,
            {
                ...formData,
            },
        )
            .then((res) => {
                window.location.reload()
            })
            .catch((err) =>
                toast({
                    title: 'Error',
                    description: err.response?.data.error || err.response?.data || 'Update Error',
                    status: 'error',
                    duration: 3000,
                    isClosable: true,
                }),
            )
    }

    const onFormFieldChange = (e, key) => {
        setFormData((prev) => ({ ...prev, [key]: e.target.value }))
    }

    const changeRelease = async () => {
        toast({
            position: 'top',
            duration: null,
            render: () => (
                <div
                    style={{
                        background: 'white',
                        padding: '16px',
                        borderRadius: '8px',
                        boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
                        border: '1px solid rgba(0, 0, 0, 0.5)',
                        textAlign: 'center',
                    }}
                >
                    <p style={{ fontWeight: 'bold', marginBottom: '8px' }}>
                        Are you sure you want to release this collection?
                    </p>
                    <p style={{ color: 'red', fontSize: '14px', marginBottom: '16px' }}>
                        This action cannot be undone.
                    </p>
                    <div
                        style={{
                            display: 'flex',
                            justifyContent: 'center',
                            gap: '10px',
                            marginTop: '10px',
                        }}
                    >
                        <button
                            style={{
                                padding: '8px 16px',
                                background: 'green',
                                color: 'white',
                                borderRadius: '4px',
                                border: 'none',
                                cursor: 'pointer',
                            }}
                            onClick={async () => {
                                const result = await putRequest(`/admin/collections/${params.collectionId}/release`)

                                console.log(result)
                                toast.closeAll()
                            }}
                        >
                            Yes
                        </button>
                        <button
                            style={{
                                padding: '8px 16px',
                                background: 'red',
                                color: 'white',
                                borderRadius: '4px',
                                border: 'none',
                                cursor: 'pointer',
                            }}
                            onClick={() => {
                                toast.closeAll()
                            }}
                        >
                            No
                        </button>
                    </div>
                </div>
            ),
        })
    }

    return (
        <Box p={2} className="Drop">
            {collection ? (
                <form onSubmit={handleSubmit} className="NewDropForm">
                    <Card m={2} maxWidth={'600px'}>
                        <CardBody>
                            <Flex rowGap={2} flexDirection={'column'}>
                                <FormLabel>Image:</FormLabel>
                                <MediaUpload
                                    title={''}
                                    url={`/api/admin/collections/${params.collectionId}/image`}
                                    fileUrl={formData?.image}
                                    onUpload={load}
                                    isEvents
                                    id={params?.collectionId}

                                />
                                <FormLabel>Video:</FormLabel>
                                <MediaUpload
                                    title={''}
                                    url={`/api/admin/collections/${params.collectionId}/video`}
                                    fileUrl={formData?.video}
                                    onUpload={load}
                                    isVideo
                                    isEvents
                                    id={params?.collectionId}
                                />
                                <FormControl>
                                    <FormLabel>Release Date:</FormLabel>
                                    <DatePicker
                                        selected={formData.release_date !== '0001-01-01T00:00:00Z' && formData.release_date
                                            ? new Date(formData.release_date)
                                            : null}
                                        onChange={(newValue) => {
                                            newValue.setSeconds(0)
                                            const isoString = newValue.toISOString()
                                            onFormFieldChange(
                                                {
                                                    target: {
                                                        value: isoString,
                                                    },
                                                },
                                                'release_date',
                                            )
                                        }}
                                        required
                                        showTimeSelect
                                        dateFormat={'dd/MM/yyyy HH:mm'}
                                        timeIntervals={1}
                                        timeFormat={'HH:mm'}
                                        minDate={collection.release_date}
                                    />
                                </FormControl>
                                <FormControl>
                                    <FormLabel>Title:</FormLabel>
                                    <Input type="text"
                                           name="title"
                                           value={formData.title}
                                           onChange={(e) => onFormFieldChange(e, 'title')}
                                           required
                                    />
                                </FormControl>
                                <FormControl>
                                    <FormLabel>About the Collection:</FormLabel>
                                    <Textarea
                                        name="about"
                                        value={formData.about}
                                        onChange={(e) => onFormFieldChange(e, 'about')}
                                        type="text"
                                        required
                                    />
                                </FormControl>
                                <FormControl>
                                    <FormLabel>Curatorial Statement:</FormLabel>
                                    <Textarea type="text"
                                              name="statement"
                                              value={formData.statement}
                                              onChange={(e) => onFormFieldChange(e, 'statement')}
                                              required

                                    />
                                </FormControl>
                                {/*<FormControl>*/}
                                {/*    <FormLabel>Blockchain Address:</FormLabel>*/}
                                {/*    <Input*/}
                                {/*        name="blockchain_address"*/}
                                {/*        value={formData.blockchain_address}*/}
                                {/*        onChange={(e) => onFormFieldChange(e, 'blockchain_address')}*/}
                                {/*        type="text"*/}
                                {/*        required*/}
                                {/*    />*/}
                                {/*</FormControl>*/}

                                <ItemsSelect
                                    selected={formData.curators}
                                    fieldName={'curators'}
                                    title={'Curators'}
                                    onChange={onFormFieldChange}
                                    url={'/admin/curators'}
                                    isMulti
                                    labelFormatter={(item) => item.name}

                                />
                                <ItemsSelect
                                    selected={formData.artists}
                                    fieldName={'artists'}
                                    title={'Artists'}
                                    onChange={onFormFieldChange}
                                    url={'/admin/artists'}
                                    isMulti
                                    labelFormatter={(item) => item.name}
                                />
                                <ItemsSelect
                                    selected={formData.tokens}
                                    fieldName={'tokens'}
                                    title={'Artworks'}
                                    onChange={onFormFieldChange}
                                    url={'/admin/tokens?page_size=10000'}
                                    isMulti
                                    labelFormatter={(item) => item.name}
                                />
                                <ItemsSelect
                                    selected={formData.news}
                                    fieldName={'news'}
                                    title={'Articles'}
                                    onChange={onFormFieldChange}
                                    url={'/admin/news-items'}
                                    isMulti
                                    labelFormatter={(item) => item.title}
                                />
                                <div style={{
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: '10px',
                                    marginBottom: '40px',
                                }}>
                                    <FormControl onChange={(e) => onFormFieldChange(e, 'status')}>
                                        <FormLabel>Status:</FormLabel>
                                        <Input defaultValue={formData.status} type="text" readOnly
                                               pointerEvents={'none'} />
                                    </FormControl>
                                    <Button type={'button'} onClick={changeRelease}
                                            disabled={formData.status !== 'upcoming'}>Release
                                        now</Button>
                                </div>


                                <Button type="submit">Submit</Button>
                            </Flex>
                        </CardBody>
                    </Card>
                </form>
            ) : null}
        </Box>
    )
}

export default Collection
