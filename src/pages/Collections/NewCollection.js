import { useState } from 'react'
import DatePicker from 'react-datepicker'
import { useNavigate } from 'react-router-dom'

import { Button, Card, CardBody, Flex, FormControl, FormLabel, Input, Textarea, useToast } from '@chakra-ui/react'
import { ItemsSelect } from '../../components/ItemsSelect/ItemsSelect'

import { postRequest } from '../../api/api'

// import 'react-datepicker/dist/react-datepicker.css'
import '../../assets/styles/datepicker.css'

function NewToken() {
    const toast = useToast()
    const navigate = useNavigate()

    const [formData, setFormData] = useState({
        // image: '',
        release_date: '',
        title: '',
        about: '',
        statement: '',
        // blockchain_address: '',
        artists: [],
        curators: [],
        tokens: [],
        news: [],
    })

    const handleSubmit = (e) => {
        e.preventDefault()

        const fieldMessages = {
            // curators: 'Please select at least one curator.',
            artists: 'Please select at least one artist.',
            tokens: 'Please select at least one artwork.',
            // news: 'Please select at least one article.',
        };

        const missingFields = Object.keys(fieldMessages).filter((key) => {
            const value = formData[key];
            return Array.isArray(value) && value.length === 0;
        });

        if (missingFields.length > 0) {
            missingFields.forEach((field) => {
                toast({
                    title: 'Error',
                    description: fieldMessages[field],
                    status: 'error',
                    duration: 3000,
                    isClosable: true,
                });
            });
            return;
        }

        postRequest(
            '/admin/collections',
            {
                ...formData,
            },
        ).then((res) => {
            if (res.data.id) {
                navigate(`/admin/collection/${res.data.id}`)
            } else {
                console.log(res)
            }

        }).catch((err) =>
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

    return (
        <div className="NewDrop">
            <form onSubmit={handleSubmit} className="NewDropForm">
                <Card m={2} maxWidth={'600px'}>
                    <CardBody>
                        <Flex rowGap={2} flexDirection={'column'}>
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
                                                target: { value: isoString },
                                            },
                                            'release_date',
                                        )
                                    }}
                                    required
                                    showTimeSelect
                                    dateFormat={'dd/MM/yyyy HH:mm'}
                                    timeIntervals={1}
                                    timeFormat={'HH:mm'}
                                    minDate={new Date()}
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
                            <FormControl>
                                <FormLabel>About:</FormLabel>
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
                            <ItemsSelect
                                selected={formData.curators}
                                fieldName={'curators'}
                                title={'Curators'}
                                onChange={onFormFieldChange}
                                url={'/admin/curators'}
                                required
                                isMulti
                                labelFormatter={(item) => item.name}

                            />
                            <ItemsSelect
                                selected={formData.artists}
                                fieldName={'artists'}
                                title={'Artists'}
                                onChange={onFormFieldChange}
                                url={'/admin/artists'}
                                required
                                isMulti
                                labelFormatter={(item) => item.name}
                            />
                            <ItemsSelect
                                selected={formData.tokens}
                                fieldName={'tokens'}
                                title={'Artworks'}
                                onChange={onFormFieldChange}
                                url={'/admin/tokens?page_size=10000'}
                                required
                                isMulti
                                labelFormatter={(item) => item.name}
                            />
                            <ItemsSelect
                                selected={formData.news}
                                fieldName={'news'}
                                title={'Articles'}
                                onChange={onFormFieldChange}
                                url={'/admin/news-items'}
                                required
                                isMulti
                                labelFormatter={(item) => item.title}
                            />
                            <Button type="submit">Submit</Button>
                        </Flex>
                    </CardBody>
                </Card>
            </form>
        </div>
    )
}

export default NewToken