import { useAuthToken } from '../../../hooks/useAuthToken'
import React, { useEffect, useRef, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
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
import { ItemsSelect } from '../../../components/ItemsSelect/ItemsSelect'
import BundledMultiEditor from '../../../components/BundledMultiEditor/BundledEditor'
import { MediaUpload } from '../../../components/MediaUpload/MediaUpload'

export const NewsForm = () => {
    const params = useParams()
    const navigate = useNavigate()
    const { authToken } = useAuthToken()
    const toast = useToast()
    const editorRef = useRef(null)
    const editorReadMoreRef = useRef(null)

    const [formData, setFormData] = useState({
        title: '',
        author: '',
        subtitle: '',
        cover_subtitle: '',
        is_displayed: true,
        is_main_article: false,
        start_at: '0001-01-01T00:00:00Z',
        news_item_tags: [],
        artists: [],
        curators: [],
        related_articles: [],
    })

    useEffect(() => {
        if (params.id) {
            load()
        }
    }, [params.id])

    async function load() {
        try {
            const response = await axios.get(`/api/news-items/${params.id}`, {
                headers: { Authorization: `bearer ${authToken}` },
            })
            setFormData({
                ...response.data,
                news_item_tags: response.data.news_item_tags.map((i) => i.id),
                artists: response.data.artists ? response.data.artists.map((i) => i.id) : [],
                curators: response.data.curators ? response.data.curators.map((i) => i.id) : [],
                related_articles: response.data.related_articles ? response.data.related_articles.map((i) => i.id) : [],
                start_at: response.data.start_at || '0001-01-01T00:00:00Z',
            })
        } catch (error) {
            console.error('Error loading news item:', error)
            toast({
                title: 'Error',
                description: 'Failed to load news item',
                status: 'error',
                duration: 3000,
                isClosable: true,
            })
        }
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        const url = params.id ? `/api/admin/news-items/${params.id}` : '/api/admin/news-items'
        const method = params.id ? 'PUT' : 'POST'

        try {
            const response = await axios.request({
                method: method,
                url: url,
                data: {
                    ...formData,
                    text: editorRef.current.getContent(),
                    is_displayed: Boolean(formData.is_displayed),
                    is_main_article: Boolean(formData.is_main_article),
                    read_more: editorReadMoreRef.current.getContent(),
                },
                headers: { Authorization: `bearer ${authToken}` },
            })

            toast({
                title: 'Success',
                description: 'Saved',
                status: 'success',
                duration: 3000,
                isClosable: true,
            })

            if (params.id) {
                await load()
            } else {
                navigate(`/admin/news/edit/${response.data.id}`)
            }
        } catch (err) {
            console.error('Error submitting form:', err)
            toast({
                title: 'Error',
                description: err.response?.data || 'Create Error',
                status: 'error',
                duration: 3000,
                isClosable: true,
            })
        }
    }

    const onFormFieldChange = (e, key) => {
        try {
            const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value
            setFormData((prev) => ({ ...prev, [key]: value }))
        } catch (error) {
            console.error('Error changing form field:', error)
            toast({
                title: 'Error',
                description: 'Failed to update form field',
                status: 'error',
                duration: 3000,
                isClosable: true,
            })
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
        'textarea',
    ]

    // h1, bullist numlist

    const tinyToolbar = 'undo redo | bold | h3 | image media | blockquote | h4 | h2 | insertInteractiveBlock | caption'

    const handleEditorInit = (evt, editor) => {
        editorRef.current = editor
        editor.ui.registry.addButton('insertInteractiveBlock', {
            text: 'Insert Interactive Block',
            onAction: () => {
                const id = prompt('Enter the ID for the interactive block:')
                if (id) {
                    editor.insertContent(`<div class="interactive-block" data-id="${id}"></div>`)
                }
            },
        })
    }

    const handleEditorReadMoreInit = (evt, editor) => {
        editorReadMoreRef.current = editor
    }

    return (
        <form onSubmit={handleSubmit} style={{ width: '100%' }}>
            <HStack p={2} alignItems={'flex-start'} width={'100%'}>
                <Card width={'100%'}>
                    <CardBody>
                        <Flex rowGap={2} flexDirection={'column'}>
                            <FormControl>
                                <FormLabel>Date:</FormLabel>
                                <DatePicker
                                    selected={
                                        formData.start_at !== '0001-01-01T00:00:00Z'
                                            ? new Date(formData.start_at)
                                            : null
                                    }
                                    onChange={(newValue) => {
                                        try {
                                            const formattedDate = newValue
                                                ? newValue.toISOString()
                                                : '0001-01-01T00:00:00Z'
                                            onFormFieldChange(
                                                {
                                                    target: {
                                                        value: formattedDate,
                                                    },
                                                },
                                                'start_at',
                                            )
                                        } catch (error) {
                                            console.error('Error changing date:', error)
                                            toast({
                                                title: 'Error',
                                                description: 'Failed to update date',
                                                status: 'error',
                                                duration: 3000,
                                                isClosable: true,
                                            })
                                        }
                                    }}
                                    showTimeSelect
                                    dateFormat={'dd/MM/yyyy HH:mm'}
                                    timeIntervals={1}
                                    timeFormat={'HH:mm'}
                                    isClearable
                                    required
                                />
                            </FormControl>

                            <FormControl onChange={(e) => onFormFieldChange(e, 'title')}>
                                <FormLabel>Title:</FormLabel>
                                <Input value={formData.title} type="text" required />
                            </FormControl>

                            <ItemsSelect
                                selected={formData.news_item_tags}
                                fieldName={'news_item_tags'}
                                title={'Tags'}
                                onChange={onFormFieldChange}
                                url={'/news-tags'}
                                isMulti
                                labelFormatter={(item) => item.en}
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
                                selected={formData.related_articles}
                                fieldName={'related_articles'}
                                title={'Related articles'}
                                onChange={onFormFieldChange}
                                url={'/news-items'}
                                isMulti
                                labelFormatter={(item) => item.title}
                                isRelatedArticles={true}
                            />

                            <FormControl onChange={(e) => onFormFieldChange(e, 'author')}>
                                <FormLabel>Author:</FormLabel>
                                <Input value={formData.author} type="text" required />
                            </FormControl>

                            <FormControl onChange={(e) => onFormFieldChange(e, 'subtitle')}>
                                <FormLabel>SubTitle:</FormLabel>
                                <Input value={formData.subtitle} type="text" required />
                            </FormControl>

                            <FormControl onChange={(e) => onFormFieldChange(e, 'cover_subtitle')}>
                                <FormLabel>Cover SubTitle:</FormLabel>
                                <Input value={formData.cover_subtitle} type="text" required />
                            </FormControl>

                            <FormControl>
                                <Checkbox
                                    isChecked={formData.is_displayed}
                                    onChange={(e) => onFormFieldChange(e, 'is_displayed')}
                                >
                                    Displayed
                                </Checkbox>
                            </FormControl>
                            <FormControl>
                                <Checkbox
                                    isChecked={formData.is_main_article}
                                    onChange={(e) => onFormFieldChange(e, 'is_main_article')}
                                >
                                    Main Article
                                </Checkbox>
                            </FormControl>
                            {authToken && (
                                <>
                                    <FormControl>
                                        <FormLabel>Text:</FormLabel>
                                        <BundledMultiEditor
                                            onInit={handleEditorInit}
                                            initialValue={formData.text}
                                            init={{
                                                quickbars_insert_toolbar: false,
                                                quickbars_selection_toolbar: false,
                                                height: 500,
                                                menubar: false,
                                                plugins: tinyPlugins,
                                                toolbar: tinyToolbar,

                                                content_style:
                                                    'body { font-family:Helvetica,Arial,sans-serif; font-size:14px } .interactive-block { background-color: #f0f0f0; padding: 10px; margin: 10px 0; } ',
                                                noneditable_noneditable_class: 'interactive-block custom-span',
                                                extended_valid_elements: 'div[class]',
                                                setup: (editor) => {
                                                    editor.ui.registry.addButton('insertInteractiveBlock', {
                                                        text: 'Insert Interactive Block',
                                                        onAction: () => {
                                                            editor.insertContent(
                                                                '<div class="interactive-block"></div>',
                                                            )
                                                        },
                                                    })
                                                    editor.ui.registry.addButton('caption', {
                                                        text: 'caption',
                                                        onAction: () => {
                                                            editor.insertContent(
                                                                '<span class="custom-span">[caption]</span>',
                                                            )
                                                        },
                                                    })
                                                },
                                                entities: '160,nbsp,38,amp,60,lt,62,gt',
                                                entity_encoding: 'raw',
                                            }}
                                            authToken={authToken}
                                        />
                                    </FormControl>
                                </>
                            )}
                            {authToken && (
                                <>
                                    <FormControl>
                                        <FormLabel>Read more text:</FormLabel>
                                        <BundledMultiEditor
                                            onInit={handleEditorReadMoreInit}
                                            initialValue={formData.read_more}
                                            init={{
                                                height: 500,
                                                menubar: false,
                                                plugins: tinyPlugins,
                                                toolbar: tinyToolbar,
                                                content_style:
                                                    'body { font-family:Helvetica,Arial,sans-serif; font-size:14px } .interactive-block { background-color: #f0f0f0; padding: 10px; margin: 10px 0; } ',
                                                noneditable_noneditable_class: 'interactive-block custom-span',
                                                extended_valid_elements: 'div[class]',
                                                setup: (editor) => {
                                                    editor.ui.registry.addButton('insertInteractiveBlock', {
                                                        text: 'Insert Interactive Block',
                                                        onAction: () => {
                                                            editor.insertContent(
                                                                '<div class="interactive-block">[Interactive Block]</div>',
                                                            )
                                                        },
                                                    })
                                                    editor.ui.registry.addButton('caption', {
                                                        text: 'caption',
                                                        onAction: () => {
                                                            editor.insertContent(
                                                                '<span class="custom-span">[caption]</span>',
                                                            )
                                                        },
                                                    })
                                                },
                                                entities: '160,nbsp,38,amp,60,lt,62,gt',
                                                entity_encoding: 'raw',
                                            }}
                                            authToken={authToken}
                                        />
                                    </FormControl>
                                </>
                            )}
                            {params.id && (
                                <MediaUpload
                                    title={'Image'}
                                    url={`/api/admin/news-items/${params.id}/image`}
                                    fileUrl={formData?.cover_image}
                                    onUpload={load}
                                    id={params.id}
                                />
                            )}
                            <Button type="submit" disabled={!formData.title.trim()}>
                                Submit
                            </Button>
                        </Flex>
                    </CardBody>
                </Card>
            </HStack>
        </form>
    )
}
