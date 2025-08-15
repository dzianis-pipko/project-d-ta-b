import { useAuthToken } from '../../hooks/useAuthToken'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
    Button,
    Card,
    CardBody,
    Checkbox,
    Flex,
    FormControl,
    FormLabel,
    Input,
    Stack,
    useToast,
} from '@chakra-ui/react'
import axios from 'axios'
import DatePicker from 'react-datepicker'
import { ItemsSelect } from '../../components/ItemsSelect/ItemsSelect'

export const NewFeaturedDrop = () => {
    const navigate = useNavigate()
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
    })

    const handleSubmit = (e) => {
        e.preventDefault()

        axios
            .post(
                '/api/admin/feature-drop/create ',
                {
                    ...formData,
                    startAt: new Date(formData.startAt).getTime(),
                    dropID: parseInt(formData.dropID),
                    count: parseInt(formData.count),
                },
                { headers: { Authorization: `bearer ${authToken}` } },
            )
            .then((res) => {
                navigate(`/admin/featuredDrops/edit/${res.data.id}`)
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
        <Stack>
            <form onSubmit={handleSubmit}>
                <Card m={2} maxWidth={'600px'}>
                    <CardBody>
                        <Flex rowGap={2} flexDirection={'column'}>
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
                                <Input defaultValue={formData.nameZh} type="text" />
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
        </Stack>
    )
}
