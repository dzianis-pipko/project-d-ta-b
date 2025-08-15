import axios from 'axios'
import { useCallback, useEffect, useRef, useState } from 'react'
import { useAuthToken } from '../../hooks/useAuthToken'
import {
    Box,
    Button,
    Card,
    CardBody,
    CardHeader,
    Center,
    CircularProgress,
    CircularProgressLabel,
    Flex,
    Image,
    Spinner,
    useColorModeValue,
    useToast,
} from '@chakra-ui/react'
import { useDropzone } from 'react-dropzone'

export const FileUpload = ({ id, title, url, fileUrl, isVideo, onUpload, type, children, isEvents, isToken }) => {
    const { authToken } = useAuthToken()
    const toast = useToast()
    const [uploadedFile, setUploadedFile] = useState(fileUrl)
    const [file, setFile] = useState()
    const [loading, setLoading] = useState(false)
    const [progress, setProgress] = useState(0)
    const [preview, setPreview] = useState()

    useEffect(() => {
        setUploadedFile(fileUrl)
    }, [fileUrl])

    useEffect(() => {
        setProgress(0)
        if (!file) {
            setPreview(undefined)
            return
        }

        const objectUrl = URL.createObjectURL(file)
        setPreview(objectUrl)

        // free memory when ever this component is unmounted
        return () => URL.revokeObjectURL(objectUrl)
    }, [file])

    const onDrop = useCallback((acceptedFiles) => {
        setFile(acceptedFiles[0])
    }, [])

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop,
        accept: '.torrent',
        maxFiles: 1,
        multiple: false,
    })

    const dropText = isDragActive ? 'Collection the files here ...' : "Drag 'n' drop file here, or click to select files"

    const activeBg = useColorModeValue('gray.100', 'gray.600')
    const borderColor = useColorModeValue(
        isDragActive ? 'teal.300' : 'gray.300',
        isDragActive ? 'teal.500' : 'gray.500',
    )

    const onUploadProgress = function (progressEvent) {
        const percentCompleted = Math.round((progressEvent.loaded * 100) / progressEvent.total)
        setProgress(percentCompleted)
    }

    const submit = async (e) => {
        e.preventDefault()
        const formData = new FormData()
        formData.append('id', parseInt(id))
        formData.append('file', file)
        setLoading(true)

        const requestConfig = {
            headers: { Authorization: `bearer ${authToken}` },
            onUploadProgress,
        }

        const handleResponse = (res) => {
            toast({
                title: 'Success',
                description: res.response?.data || 'File Uploaded',
                status: 'success',
                duration: 3000,
                isClosable: true,
            })
            setFile(null)
            void onUpload()
        }

        const handleError = (err) => {
            toast({
                title: 'Error',
                description: err.response?.data || 'File Upload Error',
                status: 'error',
                duration: 3000,
                isClosable: true,
            })
        }

        try {
            const method = isEvents || isToken ? 'patch' : 'post'
            const response = await axios[method](url, formData, requestConfig)
            handleResponse(response)
        } catch (err) {
            handleError(err)
        } finally {
            setLoading(false)
        }
    }

    const fileView = (url) => {
        if (type === 'archive') {
            return (
                <div>
                    <Button onClick={() => window.open(fileUrl, '_blank', 'noreferrer')}>Open</Button>
                </div>
            )
        }

        return isVideo ? (
            <Box as={'video'} controls playsInline loop muted={'muted'} height={'auto'} src={url} />
        ) : (
            <Image height={'auto'} src={url} />
        )
    }

    return (
        <Card maxWidth={'600px'} w={'100%'}>
            <CardBody>
                <h3>{title}</h3>

                {children}

                {uploadedFile && (
                    <>
                        {fileView(uploadedFile)}

                        <Button mt={1} onClick={() => setUploadedFile(null)}>
                            {'Upload another file'}
                        </Button>
                    </>
                )}

                {!file && !uploadedFile && (
                    <form>
                        <Center
                            p={10}
                            cursor="pointer"
                            bg={isDragActive ? activeBg : 'transparent'}
                            _hover={{ bg: activeBg }}
                            transition="background-color 0.2s ease"
                            borderRadius={4}
                            border="3px dashed"
                            borderColor={borderColor}
                            {...getRootProps()}
                        >
                            <input {...getInputProps()} />
                            <p style={{ textAlign: 'center' }}>{dropText}</p>
                        </Center>

                        {fileUrl && (
                            <Button mt={1} mr={1} onClick={() => setUploadedFile(fileUrl)}>
                                {'Cancel'}
                            </Button>
                        )}
                    </form>
                )}

                {file && !uploadedFile && (
                    <Flex flexDirection={'column'}>
                        {fileView(preview)}

                        <Flex justifyContent={'space-between'} alignItems={'center'} mt={1}>
                            {file.name}

                            <Box>
                                <CircularProgress value={progress}>
                                    <CircularProgressLabel>{progress}%</CircularProgressLabel>
                                </CircularProgress>
                            </Box>
                        </Flex>

                        <Flex mt={1} alignItems={'center'}>
                            <Button
                                mr={1}
                                onClick={() => {
                                    setUploadedFile(fileUrl)
                                    setFile(null)
                                }}
                            >
                                {'Cancel'}
                            </Button>
                            <Button colorScheme={'green'} onClick={submit} isDisabled={!file}>
                                {loading ? <Spinner /> : 'Upload'}
                            </Button>
                        </Flex>
                    </Flex>
                )}
            </CardBody>
        </Card>
    )
}
