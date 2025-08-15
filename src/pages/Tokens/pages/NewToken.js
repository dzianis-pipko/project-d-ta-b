import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ethers } from 'ethers'
import {
    Button,
    Card,
    CardBody,
    Checkbox,
    Flex,
    FormControl,
    FormLabel,
    Input,
    Select,
    Textarea,
    useToast,
} from '@chakra-ui/react'
import { useAuthToken } from '../../../hooks/useAuthToken'
import { ItemsSelect } from '../../../components/ItemsSelect/ItemsSelect'
import ContractSelect from '../components/ContractSelect'
import { postRequest } from '../../../api/api'

function NewToken() {
    const toast = useToast()
    const navigate = useNavigate()
    const { authToken } = useAuthToken()

    const [formData, setFormData] = useState({
        artistID: null,
        curatorID: null,
        name: '',
        nameZh: '',
        note: '',
        noteZh: '',
        tokenID: 0,
        price: 0,
        details: '',
        detailsZh: '',
        // editions: '', //1
        type: 'ERC-721',
        ethPrice: '',
    })

    const onFormFieldChange = (e, key) => {
        setFormData((prev) => ({ ...prev, [key]: e.target.value }))
    }

    useEffect(() => {
        if (formData.price !== '') {
            onFormFieldChange({ target: { value: ethers.utils.formatEther(formData.price) } }, 'ethprice')
        }
    }, [formData.price])

    const handleSubmit = async (e) => {
        e.preventDefault()

        try {
            const response = await postRequest('/admin/tokens', {
                ...formData,
                artistID: parseInt(formData.artistID),
                curatorID: parseInt(formData.curatorID),
                // editions: parseInt(formData.editions),
                price: `${parseInt(formData.price)}`,
                tokenID: `${parseInt(formData.tokenID)}`,
            })
            toast({
                title: 'Success',
                description: 'Saved',
                status: 'success',
                duration: 2000,
                isClosable: true,
            })

            // navigate(`/admin/token/${response.id}`)
            navigate(`/admin/tokens`)
        } catch (err) {
            toast({
                title: 'Error',
                description: err.response?.data.error || err.response?.data || 'Update Error',
                status: 'error',
                duration: 3000,
                isClosable: true,
            })
        }
    }

    const handleChangePrice = (e) => {
        try {
            let p = ethers.utils.parseEther(e.target.value)
            onFormFieldChange({ target: { value: p.toString() } }, 'price')
        } catch {}
    }

    return (
        <div className="NewToken">
            <form onSubmit={handleSubmit} className="NewTokenForm">
                <Card m={2}>
                    <CardBody>
                        <Flex flexDirection={'column'} rowGap={2}>
                            <FormControl onChange={(e) => onFormFieldChange(e, 'name')}>
                                <FormLabel>Name:</FormLabel>
                                <Input defaultValue={formData.name} type="text" required />
                            </FormControl>

                            <FormControl onChange={(e) => onFormFieldChange(e, 'nameZh')}>
                                <FormLabel>Name Zh:</FormLabel>
                                <Input defaultValue={formData.nameZh} type="text" />
                            </FormControl>

                            <FormControl onChange={(e) => onFormFieldChange(e, 'note')}>
                                <FormLabel>Note:</FormLabel>
                                <Textarea defaultValue={formData.note} required />
                            </FormControl>

                            <FormControl onChange={(e) => onFormFieldChange(e, 'noteZh')}>
                                <FormLabel>Note Zh:</FormLabel>
                                <Textarea defaultValue={formData.noteZh} />
                            </FormControl>

                            <FormControl onChange={(e) => onFormFieldChange(e, 'tokenID')}>
                                <FormLabel>TokenID:</FormLabel>
                                <Input defaultValue={formData.tokenID} type="text" required />
                            </FormControl>

                            <FormControl onChange={handleChangePrice}>
                                <FormLabel>Price:</FormLabel>
                                <Input defaultValue={formData.ethPrice} type="text" required />
                            </FormControl>

                            <FormControl onChange={(e) => onFormFieldChange(e, 'details')}>
                                <FormLabel>Details:</FormLabel>
                                <Textarea defaultValue={formData.details} required />
                            </FormControl>

                            <FormControl onChange={(e) => onFormFieldChange(e, 'detailsZh')}>
                                <FormLabel>Details Zh:</FormLabel>
                                <Textarea defaultValue={formData.detailsZh} />
                            </FormControl>

                            {/* <FormControl onChange={(e) => onFormFieldChange(e, 'editions')}>
                                <FormLabel>Editions:</FormLabel>
                                <Input defaultValue={formData.editions} type="number" required />
                            </FormControl> */}

                            <FormControl onChange={(e) => onFormFieldChange(e, 'type')}>
                                <FormLabel>Type:</FormLabel>
                                <Select defaultValue={formData.type}>
                                    <option value="ERC-721">ERC-721</option>
                                    <option value="ERC-1155" disabled>
                                        ERC-1155
                                    </option>
                                </Select>
                            </FormControl>

                            <ItemsSelect
                                selected={formData.artistID}
                                fieldName={'artistID'}
                                title={'Artist'}
                                onChange={onFormFieldChange}
                                url={'/admin/artists'}
                                labelFormatter={(item) => `${item.name} ${item.surname}`}
                            />

                            <ContractSelect artistID={formData.artistID} {...{ onFormFieldChange }} />

                            <ItemsSelect
                                selected={formData.curatorID}
                                fieldName={'curatorID'}
                                title={'Curator'}
                                onChange={onFormFieldChange}
                                url={'/admin/curators'}
                            />
                            <Button type={'submit'}>Submit</Button>
                        </Flex>
                    </CardBody>
                </Card>
            </form>
        </div>
    )
}

export default NewToken
