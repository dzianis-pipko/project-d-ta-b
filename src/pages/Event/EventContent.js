import axios from 'axios'

import { useCallback, useState, useRef, useEffect } from 'react'

import { providers } from 'ethers'
import { Button, Flex, FormControl, FormLabel, useToast } from '@chakra-ui/react'
import BundledEditor from '../../components/BundledEditor/BundledEditor'
import { useParams } from 'react-router-dom'
import { useAuthToken } from '../../hooks/useAuthToken'
import { useWeb3Provider, useWeb3Signer } from '../../hooks/ethersHooks'

export const EventContent = () => {
    const params = useParams()
    const { authToken } = useAuthToken()
    const toast = useToast()
    const [targetChain, setTargetChain] = useState(0)
    const provider = useWeb3Provider()
    const [ethProv, setEthProv] = useState(undefined)
    const [address, setAddress] = useState('')
    const web3 = useWeb3Signer()
    const [formData, setFormData] = useState({
        editor: '',
    })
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
            try {
                const response = await axios.get(`/api/info`)
                setTargetChain(response.data.networkID)

                if (provider) {
                    const ethersProvider = new providers.Web3Provider(provider)
                    setEthProv(ethersProvider)

                    const accs = await web3.eth.getAccounts()
                    setAddress(accs[0])
                }
            } catch (error) {
                console.error('Error:', error)
            }
        }

        if (provider) {
            load()
        }
    }, [provider])

    async function load() {
        try {
            const response = await axios.post(`/api/artist`, {
                id: parseInt(params.artistId),
            })
            setFormData(response.data)
        } catch (error) {
            console.error('Error:', error)
            setFormData(null)
        }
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
    const editorRef = useRef(null)
    return (
        <Flex bg={'white'} p={6} rounded={12} flexDirection={'column'}>
            <FormControl>
                <FormLabel>Content:</FormLabel>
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
                        content_style: 'body { font-family:Helvetica,Arial,sans-serif; font-size:14px }',
                    }}
                    authToken={authToken}
                />
            </FormControl>
            <Button type={'submit'} onClick={handleSubmit} w={'fit-content'} mt={10}>
                Save
            </Button>
        </Flex>
    )
}
