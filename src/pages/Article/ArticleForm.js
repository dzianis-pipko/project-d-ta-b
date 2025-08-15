import { useParams } from 'react-router-dom'
import axios from 'axios'
import { useCallback, useEffect, useState, useRef } from 'react'
import { ethers, providers } from 'ethers'
import MintableERC721 from '../../MintableERC721.json'
import MintableERC1155 from '../../MintableERC1155.json'
import RentableERC1155 from '../../RentableERC1155.json'
import { Select as MultiSelect } from 'chakra-react-select'
import TAEXProxy from '../../TAEXProxy.json'
import DatePicker from 'react-datepicker'
import {
    Button,
    Card,
    CardBody,
    CardFooter,
    CardHeader,
    Flex,
    FormControl,
    FormLabel,
    HStack,
    Input,
    Spinner,
    Stack,
    Text,
    Textarea,
    useToast,
    Checkbox,
} from '@chakra-ui/react'
import { useAuthToken } from '../../hooks/useAuthToken'
import { FileUpload } from '../../components/FileUpload/FileUpload'
import { MetaFormCard } from '../../components/MetaFormCard/MetaFormCard'
import { useWeb3Provider, useWeb3Signer } from '../../hooks/ethersHooks'
import BundledEditor from '../../components/BundledEditor/BundledEditor'
import { ItemsSelect } from '../../components/ItemsSelect/ItemsSelect'

export const ArticleForm = () => {
    const toast = useToast()
    const params = useParams()
    const { authToken } = useAuthToken()
    const [targetChain, setTargetChain] = useState(0)
    const [ethProv, setEthProv] = useState(undefined)
    const [address, setAddress] = useState('')
    const [date, setDate] = useState(Math.floor(new Date().getTime() / 1000))
    const [unix, setUnix] = useState(0)
    const [formData, setFormData] = useState({
        tags: [],
        title: '',
        subtitle: '',
        cover: '',
    })
    const web3 = useWeb3Signer()
    const provider = useWeb3Provider()
    const [authors, setAuthors] = useState([])
    const [authorID, setAuthorID] = useState()

    const onFormFieldChange = (e, key) => {
        setFormData((prev) => ({ ...prev, [key]: e.target.value }))
    }

    const handleSubmit = (e) => {
        e.preventDefault()

        axios
            .post(
                '/api/admin/artist/edit',
                {
                    id: parseInt(params.artistId),
                    ...formData,
                },
                { headers: { Authorization: `bearer ${authToken}` } },
            )
            .then((res) => {
                window.location.reload()
            })
            .catch((err) =>
                toast({
                    title: 'Error',
                    description: err.response?.data || 'Update Error',
                    status: 'error',
                    duration: 3000,
                    isClosable: true,
                }),
            )
    }

    useEffect(() => {
        async function load() {
            const response = await axios.get(`/api/info`)
            setTargetChain(response.data.networkID)

            const ethersProvider = new providers.Web3Provider(provider)
            setEthProv(ethersProvider)

            const accs = await web3.eth.getAccounts()
            setAddress(accs[0])
        }

        if (provider) {
            void load()
        }
    }, [provider])

    async function load() {
        const response = await axios.post(`/api/artist`, {
            id: parseInt(params.artistId),
        })
        setFormData(response.data)
    }

    const saveFormData = useCallback(
        async (data) => {
            axios
                .post(
                    '/api/admin/artist/edit',
                    {
                        id: parseInt(params.artistId),
                        ...(data || formData),
                    },
                    { headers: { Authorization: `bearer ${authToken}` } },
                )
                .then((res) => {
                    void load()
                })
                .catch((err) =>
                    toast({
                        title: 'Error',
                        description: err.response?.data || 'Update Error',
                        status: 'error',
                        duration: 3000,
                        isClosable: true,
                    }),
                )
        },
        [authToken, formData, params.artistId],
    )

    useEffect(() => {
        if (authToken) {
            void load()
        }
    }, [authToken])

    useEffect(() => {
        setUnix(date)
    }, [date])

    const handleChangeAuthor = (val) => {
        setAuthorID(val.value)
    }

    const authorOptions = authors.map(({ id, name }) => ({
        value: id,
        label: name,
    }))
    const selectedAuthor = authorID ? authorOptions.find((author) => author.value === authorID) : null
    const editorRef = useRef(null)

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

    const tinyToolbar = 'undo redo ' + 'bold | h3 |  image media | blockquote| '
    /*     "alignleft aligncenter alignright alignjustify | " +
    "bullist numlist outdent indent | removeformat | " +
    "blockquote | quickimage quicktable | help"; */
    return (
        <div className="Artist">
            <form onSubmit={handleSubmit}>
                <HStack p={4} alignItems={'flex-start'}>
                    <Card width={'100%'} maxWidth={'600px'}>
                        <CardBody>
                            <Flex gap={'8px'} flexDirection={'column'}>
                                <ItemsSelect
                                    selected={formData.tags}
                                    fieldName={'tag'}
                                    title={'Tag'}
                                    onChange={onFormFieldChange}
                                    url={'/api/news-tags'}
                                    isMulti
                                    labelFormatter={(item) => item.en + ' ' + item.zh}
                                />
                                <FormControl onChange={(e) => onFormFieldChange(e, 'title')}>
                                    <FormLabel>Title:</FormLabel>
                                    <Input defaultValue={formData.nameZh} type="text" required />
                                </FormControl>
                                <FormControl onChange={(e) => onFormFieldChange(e, 'subtitle')}>
                                    <FormLabel>Subtitle:</FormLabel>
                                    <Input defaultValue={formData.description} type="text" required />
                                </FormControl>
                                <FormControl onChange={(e) => onFormFieldChange(e, 'cover')}>
                                    <FormLabel>Cover + caption:</FormLabel>
                                    <Input defaultValue={formData.descriptionZh} type="text" required />
                                </FormControl>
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
                                <Flex fontWeight={500}>Author:</Flex>
                                <MultiSelect
                                    value={selectedAuthor}
                                    onChange={handleChangeAuthor}
                                    tagVariant="solid"
                                    options={authorOptions}
                                    menuPlacement={'top'}
                                />
                                <Flex gap={2} alignItems={'center'}>
                                    Main Article <Checkbox />
                                </Flex>
                                <FormControl>
                                    <FormLabel>Text:</FormLabel>
                                    <BundledEditor
                                        onInit={(evt, editor) => (editorRef.current = editor)}
                                        initialValue={formData.text}
                                        init={{
                                            height: 500,
                                            menubar: false,
                                            plugins: tinyPlugins,
                                            toolbar: tinyToolbar,
                                            image_caption: true,
                                            quickbars_selection_toolbar: 'bold italic | quicklink h3 blockquote',
                                            quickbars_insert_toolbar: 'quickimage quicktable media',
                                            content_style:
                                                'body { font-family:Helvetica,Arial,sans-serif; font-size:14px }',
                                        }}
                                        authToken={authToken}
                                    />
                                </FormControl>
                                <Button type={'submit'} onClick={saveFormData}>
                                    Save
                                </Button>
                            </Flex>
                        </CardBody>
                    </Card>
                </HStack>
            </form>
        </div>
    )
}
