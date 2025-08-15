import { useParams } from 'react-router-dom'

import axios from 'axios'

import { useEffect, useState } from 'react'

import {
    Box,
    Button,
    Card,
    CardBody,
    Flex,
    FormControl,
    FormLabel,
    HStack,
    Image,
    Input,
    Select,
    Spinner,
    Text,
    Textarea,
    useToast,
} from '@chakra-ui/react'
import { Select as MultiSelect } from 'chakra-react-select'

import DatePicker from 'react-datepicker'

import 'react-datepicker/dist/react-datepicker.css'
import '../../assets/styles/datepicker.css'
import { SketchPicker } from 'react-color'
import { ItemsSelect } from '../../components/ItemsSelect/ItemsSelect'
import { MetaFormCard } from '../../components/MetaFormCard/MetaFormCard'
import { useAuthToken } from '../../hooks/useAuthToken'

function FutureDrop() {
    const toast = useToast()
    const params = useParams()
    const { authToken } = useAuthToken()
    const [drop, setDrop] = useState(null)

    const [previewImg, setPreviewImg] = useState(null)
    const [previewVideo, setPreviewVideo] = useState(null)

    const [nameZh, setNameZh] = useState('')
    const [name, setName] = useState('')
    const [curatorID, setCuratorID] = useState(0)
    const [artistIDs, setArtistIDs] = useState([])
    const [date, setDate] = useState(Math.floor(new Date().getTime() / 1000))
    const [unix, setUnix] = useState(0)
    const [count, setCount] = useState(0)
    const [formData, setFormData] = useState({
        color: '#000000',
        note: '',
        noteZh: '',
        about: '',
        aboutZh: '',
    })

    const [curators, setCurators] = useState([])
    const [artists, setArtists] = useState([])

    const [loading, setLoading] = useState(false)

    const onFormFieldChange = (value, key) => {
        setFormData((prev) => ({ ...prev, [key]: value }))
    }

    const submitImgPreview = async (e) => {
        e.preventDefault()
        const formData = new FormData()
        formData.append('id', parseInt(params.dropId))
        formData.append('file', previewImg)
        setLoading(true)
        await axios
            .post('/api/admin/future-drop/upload/image', formData, {
                headers: { Authorization: `bearer ${authToken}` },
            })
            .then((res) => {
                window.location.reload()
            })
            .catch((err) =>
                toast({
                    title: 'Error',
                    description: err.response?.data || 'File Upload Error',
                    status: 'error',
                    duration: 3000,
                    isClosable: true,
                }),
            )
        setLoading(false)
    }

    const submitVideoPreview = async (e) => {
        e.preventDefault()
        const formData = new FormData()
        formData.append('id', parseInt(params.dropId))
        formData.append('file', previewVideo)
        setLoading(true)
        await axios
            .post('/api/admin/future-drop/upload/video', formData, {
                headers: { Authorization: `bearer ${authToken}` },
            })
            .then((res) => {
                window.location.reload()
            })
            .catch((err) =>
                toast({
                    title: 'Error',
                    description: err.response?.data || 'File Upload Error',
                    status: 'error',
                    duration: 3000,
                    isClosable: true,
                }),
            )
        setLoading(false)
    }

    useEffect(() => {
        setUnix(date)
    }, [date])

    async function load() {
        const response = await axios.post(`/api/future-drop`, { id: parseInt(params.dropId) })
        setDrop(response.data)
        setPreviewImg(response.data.previewImg)
        setPreviewVideo(response.data.previewVideo)
        setName(response.data.name)
        setNameZh(response.data.nameZh)
        setCuratorID(response.data.curator.id)
        setCount(response.data.count)
        setFormData({
            ...response.data,
            presses: response.data.presses.map((i) => i.id),
            tokens: response.data.tokens.map((i) => i.id),
        })
        let t = []
        {
            response.data.artists.map(({ id }) => t.push(id))
        }
        setArtistIDs(t)
        setUnix(response.data.startAt)
        setDate(response.data.startAt)
    }

    useEffect(() => {
        if (authToken) {
            void load()
        }
    }, [authToken])

    useEffect(() => {
        async function load() {
            const response = await axios.get(`/api/admin/curators`, {
                headers: { Authorization: `bearer ${authToken}` },
            })
            setCurators(response.data)
        }

        if (authToken) {
            void load()
        }
    }, [authToken])

    useEffect(() => {
        async function load() {
            const response = await axios.get(`/api/admin/artists`, {
                headers: { Authorization: `bearer ${authToken}` },
            })
            setArtists(response.data)
        }

        if (authToken) {
            void load()
        }
    }, [authToken])

    const handleSubmit = async (e) => {
        e.preventDefault()
        setLoading(true)

        await axios
            .post(
                '/api/admin/future-drop/edit',
                {
                    ...formData,
                    id: parseInt(params.dropId),
                    curatorID: parseInt(curatorID),
                    name,
                    nameZh,
                    startAt: unix,
                    artists: artistIDs,
                    count: parseInt(count),
                },
                { headers: { Authorization: `bearer ${authToken}` } },
            )
            .then((res) => {
                window.location.reload()
            })
            .catch((err) => {
                console.error(err)

                toast({
                    title: 'Error',
                    description: err.response?.data.error || err.response?.data || 'Update Error',
                    status: 'error',
                    duration: 3000,
                    isClosable: true,
                })
            })
        setLoading(false)
    }

    const handleChangeName = (e) => {
        setName(e.target.value)
    }

    const handleChangeNameZh = (e) => {
        setNameZh(e.target.value)
    }

    const handleChangeCurator = (e) => {
        setCuratorID(e.target.value)
    }

    const handleChangeTokens = (vals) => {
        setArtistIDs(vals.map((val) => val.value))
    }

    const artistsOptions = artists.map(({ id, name, surname }) => ({ value: id, label: name + ' ' + surname }))
    const selectedArtists = artistIDs.map((id) => artistsOptions.find(({ value }) => value === id))

    return (
        <Box p={2} className="Drop">
            {drop ? (
                <HStack alignItems={'flex-start'}>
                    <form onSubmit={handleSubmit} className="NewDropForm">
                        <Card w={'100%'} maxWidth={'600px'} mb={2}>
                            <CardBody>
                                <Flex rowGap={2} flexDirection={'column'}>
                                    <FormControl>
                                        <FormLabel>Date:</FormLabel>
                                        <DatePicker
                                            selected={date * 1000}
                                            onChange={(newValue) => {
                                                newValue.setSeconds(0)
                                                setDate(Math.floor(new Date(newValue).getTime() / 1000))
                                            }}
                                            showTimeSelect
                                            dateFormat={'dd/MM/yyyy HH:mm'}
                                            timeIntervals={1}
                                            timeFormat={'HH:mm'}
                                            required
                                        />
                                    </FormControl>

                                    <FormControl onChange={handleChangeName}>
                                        <FormLabel>Name:</FormLabel>
                                        <Input defaultValue={name} type="text" required />
                                    </FormControl>

                                    <FormControl onChange={handleChangeNameZh}>
                                        <FormLabel>Name Zh:</FormLabel>
                                        <Input defaultValue={nameZh} type="text" />
                                    </FormControl>

                                    <FormControl onChange={(e) => onFormFieldChange(e.target.value, 'about')}>
                                        <FormLabel>About:</FormLabel>
                                        <Textarea defaultValue={formData.about} required />
                                    </FormControl>

                                    <FormControl onChange={(e) => onFormFieldChange(e.target.value, 'aboutZh')}>
                                        <FormLabel>About Zh:</FormLabel>
                                        <Textarea defaultValue={formData.aboutZh} />
                                    </FormControl>

                                    <FormControl onChange={(e) => onFormFieldChange(e.target.value, 'note')}>
                                        <FormLabel>Note:</FormLabel>
                                        <Textarea defaultValue={formData.note} required />
                                    </FormControl>

                                    <FormControl onChange={(e) => onFormFieldChange(e.target.value, 'noteZh')}>
                                        <FormLabel>Note Zh:</FormLabel>
                                        <Textarea defaultValue={formData.noteZh} />
                                    </FormControl>

                                    <FormControl onChange={(e) => setCount(e.target.value || 0)}>
                                        <FormLabel>Count:</FormLabel>
                                        <Input defaultValue={count} type="number" />
                                    </FormControl>

                                    <FormControl onChange={handleChangeCurator}>
                                        <FormLabel>Curator:</FormLabel>
                                        <Select value={curatorID}>
                                            <option value="">None</option>

                                            {curators.map(({ name, id }, index) => (
                                                <option key={index} value={id}>
                                                    {name}
                                                </option>
                                            ))}
                                        </Select>
                                    </FormControl>

                                    <FormControl>
                                        <FormLabel>Artists:</FormLabel>
                                        <MultiSelect
                                            isMulti
                                            value={selectedArtists}
                                            onChange={handleChangeTokens}
                                            tagVariant="solid"
                                            options={artistsOptions}
                                            menuPlacement={'top'}
                                        />
                                    </FormControl>

                                    <ItemsSelect
                                        selected={formData.presses}
                                        fieldName={'presses'}
                                        title={'Press'}
                                        onChange={(e) => onFormFieldChange(e.target.value, 'presses')}
                                        url={'/feature-presses'}
                                        image
                                        isMulti
                                    />

                                    <ItemsSelect
                                        selected={formData.tokens}
                                        fieldName={'name'}
                                        title={'Tokens'}
                                        onChange={(e) => onFormFieldChange(e.target.value, 'tokens')}
                                        url={'/future-tokens'}
                                        isMulti
                                    />

                                    <FormControl>
                                        <FormLabel>Color</FormLabel>
                                        <SketchPicker
                                            onChange={(e) => onFormFieldChange(e.hex, 'color')}
                                            color={formData.color}
                                        />
                                    </FormControl>

                                    <Button type="submit">{loading ? <Spinner /> : 'Submit'}</Button>
                                </Flex>
                            </CardBody>
                        </Card>

                        <MetaFormCard
                            formData={formData}
                            onFormFieldChange={(e, name) => onFormFieldChange(e.target.value, name)}
                            ogImageUploadUrl={'/api/admin/future-drop/upload/og/image'}
                            load={load}
                        />
                    </form>

                    <Flex flexDirection={'column'} w={'100%'} maxWidth={'600px'} rowGap={2} m={2}>
                        <Card>
                            <CardBody>
                                {drop.previewImg && <Image height={'auto'} src={drop.previewImg} />}

                                <Text>{drop.name}</Text>

                                <form>
                                    <FormControl>
                                        <FormLabel>Preview image</FormLabel>
                                        <Input
                                            type="file"
                                            onChange={(e) => setPreviewImg(e.target.files[0])}
                                            sx={{
                                                '::file-selector-button': {
                                                    height: 10,
                                                    padding: 0,
                                                    mr: 4,
                                                    background: 'none',
                                                    border: 'none',
                                                    fontWeight: 'bold',
                                                },
                                            }}
                                        />
                                    </FormControl>

                                    <Button mt={1} onClick={submitImgPreview} isDisabled={!previewImg}>
                                        {loading ? <Spinner /> : 'Upload preview image'}
                                    </Button>
                                </form>
                            </CardBody>
                        </Card>

                        <Card>
                            <CardBody>
                                <Box
                                    as={'video'}
                                    playsInline
                                    loop
                                    muted={'muted'}
                                    height={'auto'}
                                    src={drop.previewVideo}
                                    controls
                                />
                                <Text>{drop.name}</Text>

                                <form>
                                    <FormControl>
                                        <FormLabel>Preview video</FormLabel>
                                        <Input
                                            type="file"
                                            onChange={(e) => setPreviewVideo(e.target.files[0])}
                                            sx={{
                                                '::file-selector-button': {
                                                    height: 10,
                                                    padding: 0,
                                                    mr: 4,
                                                    background: 'none',
                                                    border: 'none',
                                                    fontWeight: 'bold',
                                                },
                                            }}
                                        />
                                    </FormControl>

                                    <Button mt={1} onClick={submitVideoPreview} isDisabled={!previewVideo}>
                                        {loading ? <Spinner /> : 'Upload preview video'}
                                    </Button>
                                </form>
                            </CardBody>
                        </Card>
                    </Flex>
                </HStack>
            ) : null}
        </Box>
    )
}

export default FutureDrop
