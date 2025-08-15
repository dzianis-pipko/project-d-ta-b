import axios from 'axios'

import { useEffect, useState } from 'react'

import { useNavigate } from 'react-router-dom'

import {
    Button,
    Card,
    CardBody,
    Flex,
    FormControl,
    FormLabel,
    Input,
    Select,
    Textarea,
    useToast,
} from '@chakra-ui/react'
import 'react-datepicker/dist/react-datepicker.css'
import '../../assets/styles/datepicker.css'
import { Select as MultiSelect } from 'chakra-react-select'
import DatePicker from 'react-datepicker'
import { useAuthToken } from '../../hooks/useAuthToken'

function NewFutureDrop() {
    const toast = useToast()
    const navigate = useNavigate()
    const { authToken } = useAuthToken()
    const [unix, setUnix] = useState(0)
    const [curators, setCurators] = useState([])
    const [artists, setArtists] = useState([])
    const [formData, setFormData] = useState({
        name: '',
        nameZh: '',
        curatorID: undefined,
        artistsIDs: [],
        date: Math.floor(new Date().getTime() / 1000),
        unix: 0,
        about: '',
        aboutZh: '',
        note: '',
        noteZh: '',
    })

    const onFormFieldChange = (e, key) => {
        setFormData((prev) => ({ ...prev, [key]: e.target.value }))
    }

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

    useEffect(() => {
        setUnix(formData.date)
    }, [formData.date])

    const handleSubmit = (e) => {
        e.preventDefault()

        axios
            .post(
                '/api/admin/future-drop/create',
                {
                    ...formData,
                    startAt: unix,
                    curatorID: parseInt(formData.curatorID),
                    artists: formData.artistsIDs,
                    count: parseInt(formData.count || 0),
                },
                { headers: { Authorization: `bearer ${authToken}` } },
            )
            .then((res) => {
                navigate(`/admin/futureDrop/${res.data.id}`)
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

    const handleChangeArtists = (vals) => {
        const value = vals.map((val) => val.value)
        onFormFieldChange({ target: { value } }, 'artistsIDs')
    }

    const artistOptions = artists.map(({ id, name }) => ({ value: id, label: name }))
    const selectedArtists = formData.artistsIDs?.map((id) => artistOptions.find(({ value }) => value === id))

    return (
        <div>
            <form onSubmit={handleSubmit}>
                <Card m={2} maxWidth={'600px'}>
                    <CardBody>
                        <Flex rowGap={2} flexDirection={'column'}>
                            <FormControl>
                                <FormLabel>Date:</FormLabel>
                                <DatePicker
                                    selected={formData.date * 1000}
                                    onChange={(value) => {
                                        value.setSeconds(0)
                                        onFormFieldChange(
                                            {
                                                target: {
                                                    value: Math.floor(new Date(value).getTime() / 1000),
                                                },
                                            },
                                            'date',
                                        )
                                    }}
                                    showTimeSelect
                                    dateFormat={'dd/MM/yyyy HH:mm'}
                                    timeIntervals={1}
                                    timeFormat={'HH:mm'}
                                    required
                                />
                            </FormControl>

                            <FormControl onChange={(e) => onFormFieldChange(e, 'name')}>
                                <FormLabel>Name:</FormLabel>
                                <Input defaultValue={formData.name} type="text" required />
                            </FormControl>

                            <FormControl onChange={(e) => onFormFieldChange(e, 'nameZh')}>
                                <FormLabel>Name Zh:</FormLabel>
                                <Input defaultValue={formData.nameZh} type="text" />
                            </FormControl>

                            <FormControl onChange={(e) => onFormFieldChange(e, 'about')}>
                                <FormLabel>About:</FormLabel>
                                <Textarea defaultValue={formData.about} required />
                            </FormControl>

                            <FormControl onChange={(e) => onFormFieldChange(e, 'aboutZh')}>
                                <FormLabel>About Zh:</FormLabel>
                                <Textarea defaultValue={formData.aboutZh} />
                            </FormControl>

                            <FormControl onChange={(e) => onFormFieldChange(e, 'note')}>
                                <FormLabel>Note:</FormLabel>
                                <Textarea defaultValue={formData.note} required />
                            </FormControl>

                            <FormControl onChange={(e) => onFormFieldChange(e, 'noteZh')}>
                                <FormLabel>Note Zh:</FormLabel>
                                <Textarea defaultValue={formData.noteZh} />
                            </FormControl>

                            <FormControl onChange={(e) => onFormFieldChange(e, 'count')}>
                                <FormLabel>Count:</FormLabel>
                                <Input defaultValue={formData.count} type="number" />
                            </FormControl>

                            <FormControl onChange={(e) => onFormFieldChange(e, 'curatorID')}>
                                <FormLabel>Curator:</FormLabel>
                                <Select value={formData.curatorID}>
                                    <option value="">None</option>

                                    {curators.map(({ name, id }) => (
                                        <option key={id} value={id}>
                                            {name}
                                        </option>
                                    ))}
                                </Select>
                            </FormControl>

                            <FormControl>
                                <FormLabel>Artists:</FormLabel>
                                <MultiSelect
                                    isMulti
                                    onChange={handleChangeArtists}
                                    tagVariant="solid"
                                    value={selectedArtists}
                                    options={artistOptions}
                                    menuPlacement={'top'}
                                />
                            </FormControl>

                            <Button type="submit">Submit</Button>
                        </Flex>
                    </CardBody>
                </Card>
            </form>
        </div>
    )
}

export default NewFutureDrop
