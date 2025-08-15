import { useAuthToken } from '../../hooks/useAuthToken'
import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import {
    Button,
    Card,
    CardBody,
    Checkbox,
    Flex,
    FormControl,
    FormLabel,
    HStack,
    Input,
    Stack,
    useToast,
} from '@chakra-ui/react'
import axios from 'axios'
import DatePicker from 'react-datepicker'
import { ItemsSelect } from '../../components/ItemsSelect/ItemsSelect'
import { FileUpload } from '../../components/FileUpload/FileUpload'

export const FeaturedDrop = () => {
    const params = useParams()
    const { authToken } = useAuthToken()
    const toast = useToast()
    const [formData, setFormData] = useState({
        startAt: Math.floor(new Date().getTime() / 1000),
        name: '',
        nameZh: '',
        curatorID: null,
        artists: [],
        presses: [],
        tokens: [],
        count: 1,
        dropID: null,
        selected: false,
    })

    async function load() {
        const response = await axios.post(`/api/feature-drop`, {
            id: parseInt(params.id),
        })
        setFormData({
            ...response.data,
            curatorID: response.data.curator.id,
            artists: response.data.artists.map((i) => i.id),
            presses: response.data.presses.map((i) => i.id),
            tokens: response.data.tokens.map((i) => i.id),
        })
    }

    useEffect(() => {
        if (authToken) {
            void load()
        }
    }, [authToken])

    const handleSubmit = (e) => {
        e.preventDefault()

        axios
            .post(
                '/api/admin/feature-drop/edit ',
                {
                    id: params.id,
                    ...formData,
                    dropID: parseInt(formData.dropID),
                    count: parseInt(formData.count),
                },
                { headers: { Authorization: `bearer ${authToken}` } },
            )
            .then((res) => {
                void load()
            })
            .catch((err) =>
                toast({
                    title: 'Error',
                    description: err.response?.data || 'Create Error',
                    status: 'error',
                    duration: 3000,
                    isClosable: true,
                }),
            )
    }

    const onFormFieldChange = (e, key) => {
        setFormData((prev) => ({ ...prev, [key]: e.target.value }))
    }

    return (
        <HStack p={2} alignItems={'flex-start'}>
            <form onSubmit={handleSubmit}>
                <Card width={'600px'}>
                    <CardBody>
                        <Flex rowGap={2} flexDirection={'column'}>
                            <FormControl>
                                <FormLabel>Selected:</FormLabel>
                                <Checkbox
                                    isChecked={formData.selected}
                                    onChange={(e) =>
                                        onFormFieldChange({ target: { value: e.target.checked } }, 'selected')
                                    }
                                />
                            </FormControl>

                            <FormControl>
                                <FormLabel>Date:</FormLabel>
                                <DatePicker
                                    selected={formData.startAt * 1000}
                                    onChange={(newValue) => {
                                        newValue.setSeconds(0)
                                        onFormFieldChange(
                                            {
                                                target: {
                                                    value: Math.floor(new Date(newValue).getTime() / 1000),
                                                },
                                            },
                                            'startAt',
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
                                <Input defaultValue={formData.nameZh} type="text" required />
                            </FormControl>

                            <ItemsSelect
                                selected={formData.curatorID}
                                fieldName={'curatorID'}
                                title={'Curator'}
                                onChange={onFormFieldChange}
                                url={'/api/admin/curators'}
                            />

                            <ItemsSelect
                                selected={formData.artists}
                                fieldName={'artists'}
                                title={'Artists'}
                                onChange={onFormFieldChange}
                                url={'/api/admin/artists'}
                                labelFormatter={(item) => `${item.name} ${item.surname}`}
                                isMulti
                            />

                            <ItemsSelect
                                selected={formData.presses}
                                fieldName={'presses'}
                                title={'Press'}
                                onChange={onFormFieldChange}
                                url={'/feature-presses'}
                                image
                                isMulti
                            />

                            <ItemsSelect
                                selected={formData.tokens}
                                fieldName={'tokens'}
                                title={'Tokens'}
                                onChange={onFormFieldChange}
                                url={'/api/feature-tokens'}
                                isMulti
                                image
                            />

                            <FormControl onChange={(e) => onFormFieldChange(e, 'count')}>
                                <FormLabel>Count:</FormLabel>
                                <Input defaultValue={formData.count} type="number" required />
                            </FormControl>

                            <ItemsSelect
                                selected={formData.dropID}
                                fieldName={'dropID'}
                                title={'Collection ID'}
                                onChange={onFormFieldChange}
                                url={'/api/drops'}
                            />

                            <Button type="submit">Submit</Button>
                        </Flex>
                    </CardBody>
                </Card>
            </form>

            <Stack width={'600px'} gap={'16px'}>
                <FileUpload
                    title={'Desktop Image'}
                    url={'/api/admin/feature-drop/upload/desktop/image'}
                    fileUrl={formData.previewImgDesktop}
                    onUpload={load}
                    id={params.id}
                />

                <FileUpload
                    title={'Mobile Image'}
                    url={'/api/admin/feature-drop/upload/mobile/image'}
                    fileUrl={formData.previewImgMobile}
                    onUpload={load}
                    id={params.id}
                />

                <FileUpload
                    title={'Desktop Video'}
                    url={'/api/admin/feature-drop/upload/desktop/video'}
                    fileUrl={formData.previewVideoDesktop}
                    onUpload={load}
                    id={params.id}
                    isVideo
                />

                <FileUpload
                    title={'Mobile Video'}
                    url={'/api/admin/feature-drop/upload/mobile/video'}
                    fileUrl={formData.previewVideoMobile}
                    onUpload={load}
                    id={params.id}
                    isVideo
                />
            </Stack>
        </HStack>
    )
}
