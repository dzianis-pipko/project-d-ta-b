import { useEffect, useState } from 'react'
import { FormControl, FormLabel, Select, useToast } from '@chakra-ui/react'
import { getRequestById } from '../../../api/api'

const ContractSelect = ({ artistID, onFormFieldChange }) => {
    const [availableContracts, setAvailableContracts] = useState([]);
    console.log('availableContracts', availableContracts)
    const toast = useToast()
    useEffect(() => {
        const fetchArtistData = async () => {
            try {
                const {data} = await getRequestById(`/artists/${parseInt(artistID)}`)
                // Set existing contracts in the store
                if (data) {
                    setAvailableContracts(data.address721);
                }
            } catch (err) {
                toast({
                    title: 'Error',
                    description: err.toString() || 'Error while fetching artists',
                    status: 'error',
                    duration: 3000,
                    isClosable: true,
                })
            }
        }
        if (artistID) {
            fetchArtistData();
        }
    }, [artistID, toast])
    return (
        <FormControl>
            <FormLabel>Contract:</FormLabel>
            <Select name="artistContract721ID" placeholder="Select contract" onChange={(e) => onFormFieldChange({
                target: {
                    value: parseInt(e.target.value)
                }
            }, 'artistContract721ID')}>
                {availableContracts?.map((contract) => (
                    <option key={contract.id} value={contract.id}>
                        {`ERC721 - ${contract.contract_name} - ${contract.symbol} (${contract.address.slice(
                            0,
                            6,
                        )}...${contract.address.slice(-4)}) - ${contract.commission}%`}
                    </option>
                ))}
            </Select>
        </FormControl>
    )
}

export default ContractSelect;
