import { useParams } from 'react-router-dom'
import { useEffect, useState } from 'react'
import {
    Button,
    Card,
    CardBody,
    CardHeader,
    Flex,
    FormControl,
    FormLabel,
    HStack,
    Input,
    Spinner,
    Stack,
    Textarea,
    useToast,
} from '@chakra-ui/react'
import { useAuthToken } from '../hooks/useAuthToken'
import { FileUpload } from '../components/FileUpload/FileUpload'
import { MetaFormCard } from '../components/MetaFormCard/MetaFormCard'
import DatePicker from 'react-datepicker'
import { ItemsSelect } from '../components/ItemsSelect/ItemsSelect'
import { getRequestById, putRequest } from '../api/api'

function Curator() {
    const toast = useToast()
    const params = useParams()
    const id = params.id
    const [selectedFile, setSelectedFile] = useState(null)
    const { authToken } = useAuthToken()
    const [date, setDate] = useState(Math.floor(new Date().getTime() / 1000))
    const [unix, setUnix] = useState(0)
    const [formData, setFormData] = useState({})
    const [loading, setLoading] = useState(false)
    const onFormFieldChange = (e, key) => {
        setFormData((prev) => ({ ...prev, [key]: e.target.value }))
    }

    const load = async () => {
        if (!parseInt(params.curatorId)) return

        try {
            const response = await getRequestById(`/curators/${parseInt(params.curatorId)}`)

            const data = response.data

            if (data && typeof data === 'object' && !Array.isArray(data)) {
                setFormData({
                    ...data,
                    artists: response.data.artists.map((i) => i.id),
                })
            } else {
                console.warn('Unexpected response format:', data)
            }
        } catch (error) {
            console.error('Error loading advisor data:', error)
        }
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setLoading(true)
        try {
            let response = await putRequest(`/admin/curators/${parseInt(params.curatorId)}`, formData)

            if (parseInt(params.curatorId)) {
                load()
            }
        } catch (err) {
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

    useEffect(() => {
        setUnix(date)
    }, [date])

    useEffect(() => {
        if (authToken) {
            load()
        }
    }, [authToken, id])

    return (
        <div className="Curator">
            <form onSubmit={handleSubmit}>
                <HStack p={2} alignItems={'flex-start'}>
                    <Card width={'100%'} maxWidth={'600px'}>
                        <CardBody>
                            <Flex rowGap={2} flexDirection={'column'}>
                                <FormControl onChange={(e) => onFormFieldChange(e, 'name')}>
                                    <FormLabel>Name:</FormLabel>
                                    <Input defaultValue={formData.name} type="text" required={true} />
                                </FormControl>

                                <FormControl onChange={(e) => onFormFieldChange(e, 'bio')}>
                                    <FormLabel>Description:</FormLabel>
                                    <Textarea defaultValue={formData.bio} required={true} />
                                </FormControl>

                                <ItemsSelect
                                    selected={formData.artists}
                                    fieldName={'artists'}
                                    title={'Artists'}
                                    onChange={onFormFieldChange}
                                    url={`/artists`}
                                    isMulti
                                    labelFormatter={(item) => item.name + ' ' + item.surname}
                                />

                                <FormControl onChange={(e) => onFormFieldChange(e, 'position')}>
                                    <FormLabel>Position:</FormLabel>
                                    <Input defaultValue={formData.position} type="text" required={true} />
                                </FormControl>

                                <Button isDisabled={!formData.name} mt={2} type={'submit'}>
                                    {loading ? <Spinner /> : 'Submit'}
                                </Button>

                                <Card mb={10}>
                                    <CardHeader>
                                        <h3>Exhibitions</h3>
                                    </CardHeader>
                                    <CardBody>
                                        <Flex gap={'8px'} flexDirection={'column'}>
                                            <FormControl
                                                onChange={(e) => onFormFieldChange(e, 'exhibitionsSolo')}
                                                // isDisabled={!!id}
                                            >
                                                <FormLabel>Solo content:</FormLabel>
                                                <Textarea defaultValue={formData.exhibitionsSolo} type="text" />
                                            </FormControl>
                                            <FormControl
                                                onChange={(e) => onFormFieldChange(e, 'exhibitionsGroup')}
                                                // isDisabled={!!id}
                                            >
                                                <FormLabel>group content:</FormLabel>
                                                <Textarea defaultValue={formData.exhibitionsGroup} type="text" />
                                            </FormControl>
                                            <FormControl
                                                onChange={(e) => onFormFieldChange(e, 'exhibitionsArtResidencies')}
                                                // isDisabled={!!id}
                                            >
                                                <FormLabel>Art residencies content:</FormLabel>
                                                <Textarea
                                                    defaultValue={formData.exhibitionsArtResidencies}
                                                    type="text"
                                                />
                                            </FormControl>
                                            <FormControl
                                                onChange={(e) => onFormFieldChange(e, 'exhibitionsAffiliations')}
                                            >
                                                <FormLabel>Affiliations content:</FormLabel>
                                                <Textarea defaultValue={formData.exhibitionsAffiliations} type="text" />
                                            </FormControl>
                                            <FormControl onChange={(e) => onFormFieldChange(e, 'exhibitionsArtFairs')}>
                                                <FormLabel>Art Fairs & Biennales content:</FormLabel>
                                                <Textarea defaultValue={formData.exhibitionsArtFairs} type="text" />
                                            </FormControl>
                                            {/* === */}
                                        </Flex>
                                    </CardBody>
                                </Card>
                                {/* ==== */}
                                <Card mb={10}>
                                    <CardHeader>
                                        <h3>Award and Prizes Affiliations</h3>
                                    </CardHeader>
                                    <CardBody>
                                        <Flex gap={'8px'} flexDirection={'column'}>
                                            <FormControl
                                                onChange={(e) => onFormFieldChange(e, 'exhibitionsAwards')}
                                                // isDisabled={!!id}
                                            >
                                                <FormLabel>Award :</FormLabel>
                                                <Textarea defaultValue={formData.exhibitionsAwards} type="text" />
                                            </FormControl>
                                            {/* === */}
                                        </Flex>
                                    </CardBody>
                                </Card>
                                {/* ==== */}
                                <Card mb={10}>
                                    <CardHeader>
                                        <h3>Publications</h3>
                                    </CardHeader>
                                    <CardBody>
                                        <Flex gap={'8px'} flexDirection={'column'}>
                                            <FormControl
                                                onChange={(e) => onFormFieldChange(e, 'exhibitionsPublications')}
                                                // isDisabled={!!id}
                                            >
                                                <FormLabel>Publications :</FormLabel>
                                                <Textarea defaultValue={formData.exhibitionsPublications} type="text" />
                                            </FormControl>
                                            {/* === */}
                                        </Flex>
                                    </CardBody>
                                </Card>
                                {/* ==== */}
                                <Card mb={10}>
                                    <CardHeader>
                                        <h3>Collaborations</h3>
                                    </CardHeader>
                                    <CardBody>
                                        <Flex gap={'8px'} flexDirection={'column'}>
                                            <FormControl
                                                onChange={(e) => onFormFieldChange(e, 'exhibitionsCollaborations')}
                                                // isDisabled={!!id}
                                            >
                                                <FormLabel>Collaborations :</FormLabel>
                                                <Textarea
                                                    defaultValue={formData.exhibitionsCollaborations}
                                                    type="text"
                                                />
                                            </FormControl>
                                            {/* === */}
                                        </Flex>
                                    </CardBody>
                                </Card>
                                {/* ==== */}
                                <Card mb={10}>
                                    <CardHeader>
                                        <h3>Fellowship</h3>
                                    </CardHeader>
                                    <CardBody>
                                        <Flex gap={'8px'} flexDirection={'column'}>
                                            <FormControl
                                                onChange={(e) => onFormFieldChange(e, 'exhibitionsFellowship')}
                                                // isDisabled={!!id}
                                            >
                                                <FormLabel>Fellowship :</FormLabel>
                                                <Textarea defaultValue={formData.exhibitionsFellowship} type="text" />
                                            </FormControl>
                                            {/* === */}
                                        </Flex>
                                    </CardBody>
                                </Card>
                                {/* ==== */}
                            </Flex>
                        </CardBody>
                    </Card>

                    <Stack w={'100%'} maxWidth={'600px'}>
                        <FileUpload
                            title={'Avatar'}
                            url={`/api/admin/curators/${parseInt(params.curatorId)}/image`}
                            fileUrl={formData.avatar}
                            onUpload={load}
                            id={params.curatorId}
                        />
                    </Stack>
                    <MetaFormCard
                        formData={formData}
                        onFormFieldChange={onFormFieldChange}
                        ogImageUploadUrl={'/api/admin/curator/upload/og/image'}
                        load={load}
                    />
                </HStack>
            </form>
        </div>
    )
}

export default Curator
