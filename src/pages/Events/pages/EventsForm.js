import {useAuthToken} from '../../../hooks/useAuthToken'
import {useEffect, useRef, useState} from 'react'
import {useNavigate, useParams} from 'react-router-dom'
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
    Spinner,
    Stack,
    useToast,
} from '@chakra-ui/react'
import DatePicker from 'react-datepicker'
import {ItemsSelect} from '../../../components/ItemsSelect/ItemsSelect'
import {MetaFormCard} from '../../../components/MetaFormCard/MetaFormCard'
import {getRequestById, postRequest, putRequest} from '../../../api/api'
import BundledMultiEditor from '../../../components/BundledMultiEditor/BundledEditor'
import {MediaUpload} from '../../../components/MediaUpload/MediaUpload'

export const EventsForm = () => {
    const params = useParams()
    const navigate = useNavigate()
    const {authToken} = useAuthToken()
    const toast = useToast()
    const editorRef = useRef(null)
    const [loading, setLoading] = useState(false)
    const [formData, setFormData] = useState({
        title: '',
        subtitle: '',
        cover: '',
        // cover_caption: '',
        city: '',
        location: '',
        date_from: '',
        date_to: '',
        days_off: [],
        admission: '',
        is_main_event: false,
        text: '',
        press_contact: '',
        author: '',
        artists: [],
        curators: [],
        tokens: [],
        news: [],
        artworks: [],
        event_additional_members: [],
        tags: [],
        status: '',
    })

    const onFormFieldChange = (e, key) => {
        setFormData((prev) => ({...prev, [key]: e.target.value}))
    }

    const load = async () => {
        if (!parseInt(params.id)) return

        try {
            const response = await getRequestById(`/admin/events/${parseInt(params.id)}`)

            const data = response.data

            if (data && typeof data === 'object' && !Array.isArray(data)) {
                const tokensIds = data.tokens.map((item) => item.id)

                setFormData({
                    ...data,
                    tokens: tokensIds,
                    tags: data.tags.map((i) => i.id),
                    status: data.status,
                    artists: data.artists ? data.artists.map((i) => i.id) : [],
                    curators: data.curators ? data.curators.map((i) => i.id) : [],
                    news: data.news ? data.news.map((i) => i.id) : [],
                    days_off: data.days_off || [],
                })
            } else {
                console.warn('Unexpected response format:', data)
            }
        } catch (error) {
            console.error('Error loading event data:', error)
        }
    }

    useEffect(() => {
        if (authToken && params.id) {
            void load()
        }
    }, [authToken, params.id])

    const handleSubmit = async (e) => {
        e.preventDefault()
        setLoading(true)
        try {
            const url = params.id ? `admin/events/${parseInt(params.id)}` : 'admin/events'

            let response

            if (params.id) {
                response = await putRequest(url, {
                    ...formData,
                    text: editorRef.current.getContent(),
                })
            } else {
                response = await postRequest(url, {
                    ...formData,
                    text: editorRef.current.getContent(),
                })
            }

            toast({
                title: 'Success',
                description: 'Saved',
                status: 'success',
                duration: 3000,
                isClosable: true,
            })
            if (params.id) {
                void load()
            } else {
                navigate(`/admin/events/edit/${response.data.id}`)
            }
        } catch (err) {
            console.log('err ', err)
            toast({
                title: 'Error',
                description: err.response?.data.error || err.response?.data || 'Update Error',
                status: 'error',
                duration: 3000,
                isClosable: true,
            })
        } finally {
            setLoading(false)
        }
    }

    const tinyPlugins = [
        'advlist',
        'anchor',
        'autolink',
        'help',
        'image',
        'link',
        'lists',
        'searchreplace',
        'table',
        'wordcount',
        'media',
        'mediaembed',
        'codesample',
        'footnotes',
        'quickbars',
    ]

    const tinyToolbar = 'undo redo ' + 'bold | h3 |  image media | blockquote| h4'
    /*     "alignleft aligncenter alignright alignjustify | " +
    "bullist numlist outdent indent | removeformat | " +
    "blockquote | quickimage quicktable | help"; */

    return (
        <form onSubmit={handleSubmit} style={{width: '100%'}}>
            <HStack p={2} alignItems={'flex-start'} width={'100%'}>
                <Card>
                    <CardBody>
                        <Flex rowGap={2} flexDirection={'column'}>
                            <FormControl>
                                <FormLabel>Opening times:</FormLabel>
                                <DatePicker
                                    selected={
                                        formData.date_from !== '0001-01-01T00:00:00Z' && formData.date_from
                                            ? new Date(formData.date_from)
                                            : null
                                    }
                                    onChange={(newValue) => {
                                        if (newValue && !isNaN(newValue.getTime())) {
                                            newValue.setSeconds(0)
                                            const isoString = newValue.toISOString()
                                            onFormFieldChange(
                                                {
                                                    target: {
                                                        value: isoString,
                                                    },
                                                },
                                                'date_from',
                                            )
                                        }
                                    }}
                                    showTimeSelect
                                    dateFormat={'dd/MM/yyyy HH:mm'}
                                    timeIntervals={1}
                                    timeFormat={'HH:mm'}
                                    required
                                />
                            </FormControl>
                            <FormControl>
                                <DatePicker
                                    selected={
                                        formData.date_to !== '0001-01-01T00:00:00Z' && formData.date_to
                                            ? new Date(formData.date_to)
                                            : null
                                    }
                                    onChange={(newValue) => {
                                        if (newValue && !isNaN(newValue.getTime())) {
                                            newValue.setSeconds(0)
                                            const isoString = newValue.toISOString()
                                            onFormFieldChange(
                                                {
                                                    target: {
                                                        value: isoString,
                                                    },
                                                },
                                                'date_to',
                                            )
                                        }
                                    }}
                                    showTimeSelect
                                    dateFormat={'dd/MM/yyyy HH:mm'}
                                    timeIntervals={1}
                                    timeFormat={'HH:mm'}
                                    required
                                />
                            </FormControl>
                            <ItemsSelect
                                selected={formData.days_off}
                                fieldName={'days_off'}
                                title={'Days off'}
                                onChange={onFormFieldChange}
                                isMulti
                                labelFormatter={(item) => item.name}
                                fieldOption={[
                                    'Sunday',
                                    'Monday',
                                    'Tuesday',
                                    'Wednesday',
                                    'Thursday',
                                    'Friday',
                                    'Saturday',
                                ]}
                            />

                            <FormControl onChange={(e) => onFormFieldChange(e, 'title')}>
                                <FormLabel>Title:</FormLabel>
                                <Input defaultValue={formData.title} type="text" required/>
                            </FormControl>

                            <ItemsSelect
                                selected={formData.tags}
                                fieldName={'tags'}
                                title={'Event tags'}
                                onChange={onFormFieldChange}
                                url={'/admin/event-tags'}
                                isMulti
                                labelFormatter={(item) => item.en}
                            />
                            <ItemsSelect
                                selected={formData.status}
                                fieldName={'status'}
                                title={'Event status'}
                                onChange={onFormFieldChange}
                                url={'/admin/events/statuses'}
                                isMulti={false}
                                labelFormatter={(item) => item.status}
                                isStatus
                                required
                            />
                            <ItemsSelect
                                selected={formData.artists}
                                fieldName={'artists'}
                                title={'Artists'}
                                onChange={onFormFieldChange}
                                url={'/artists'}
                                isMulti
                                labelFormatter={(item) => item.name}
                            />
                            <ItemsSelect
                                selected={formData.curators}
                                fieldName={'curators'}
                                title={'Curators'}
                                onChange={onFormFieldChange}
                                url={'/curators'}
                                isMulti
                                labelFormatter={(item) => item.name}
                            />
                            <ItemsSelect
                                selected={formData.tokens}
                                fieldName={'tokens'}
                                title={'Artworks'}
                                onChange={onFormFieldChange}
                                url={'/admin/tokens'}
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
                            <FormControl onChange={(e) => onFormFieldChange(e, 'admission')}>
                                <FormLabel>Admission:</FormLabel>
                                <Input defaultValue={formData.admission} type="text" required/>
                            </FormControl>
                            <FormControl onChange={(e) => onFormFieldChange(e, 'author')}>
                                <FormLabel>Author:</FormLabel>
                                <Input defaultValue={formData.author} type="text" required/>
                            </FormControl>

                            <FormControl onChange={(e) => onFormFieldChange(e, 'press_contact')}>
                                <FormLabel>Press contact:</FormLabel>
                                <Input defaultValue={formData.press_contact} type="text" required/>
                            </FormControl>

                            <FormControl onChange={(e) => onFormFieldChange(e, 'city')}>
                                <FormLabel>City:</FormLabel>
                                <Input defaultValue={formData.city} type="text" required/>
                            </FormControl>
                            <FormControl onChange={(e) => onFormFieldChange(e, 'location')}>
                                <FormLabel>Location:</FormLabel>
                                <Input defaultValue={formData.location} type="text" required/>
                            </FormControl>
                            {authToken && (
                                <>
                                    <FormControl>
                                        <FormLabel>Text:</FormLabel>
                                        <BundledMultiEditor
                                            onInit={(evt, editor) => {
                                                try {
                                                    editorRef.current = editor
                                                } catch (error) {
                                                    console.error('Error initializing editor:', error)
                                                    toast({
                                                        title: 'Error',
                                                        description: 'Failed to initialize editor',
                                                        status: 'error',
                                                        duration: 3000,
                                                        isClosable: true,
                                                    })
                                                }
                                            }}
                                            initialValue={formData.text}
                                            init={{
                                                height: 500,
                                                menubar: false,
                                                plugins: tinyPlugins,
                                                toolbar: tinyToolbar,
                                                content_style:
                                                    'body { font-family:Helvetica,Arial,sans-serif; font-size:14px }',
                                                entities: '160,nbsp,38,amp,60,lt,62,gt',
                                                entity_encoding: 'raw',
                                            }}
                                            authToken={authToken}
                                        />
                                    </FormControl>
                                    <FormControl display={'flex'} alignItems={'center'}>
                                        <FormLabel mb={0}>Main Event:</FormLabel>
                                        <Checkbox
                                            isChecked={formData.is_main_event}
                                            onChange={(e) =>
                                                onFormFieldChange(
                                                    {target: {value: e.target.checked}},
                                                    'is_main_event',
                                                )
                                            }
                                        />
                                    </FormControl>
                                </>
                            )}
                            <Button type="submit">{loading ? <Spinner/> : 'Submit'}</Button>
                        </Flex>
                    </CardBody>
                </Card>

                {params.id !== undefined && (
                    <Stack width={'40%'} maxWidth={'600px'} gap={'12px'}>
                        <MediaUpload
                            title={'Cover'}
                            url={`/api/admin/events/${parseInt(params.id)}`}
                            fileUrl={formData?.cover}
                            onUpload={load}
                            id={params.id}
                            isEvents
                        />
                        <MetaFormCard
                            formData={formData}
                            onFormFieldChange={onFormFieldChange}
                            ogImageUploadUrl={'/api/admin/news-item/upload/og/image'}
                            load={load}
                        />

                        {/* <Card>
							<CardBody>
								<FormControl
									onChange={e => onFormFieldChange(e, 'cover_caption')}
								>
									<FormLabel>Cover caption:</FormLabel>
									<Input defaultValue={formData.cover_caption} type='text' />
								</FormControl>
							</CardBody>
						</Card> */}
                    </Stack>
                )}
            </HStack>
        </form>
    )
}
