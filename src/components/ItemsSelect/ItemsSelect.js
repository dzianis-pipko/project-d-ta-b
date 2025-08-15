import { FormControl, FormLabel } from '@chakra-ui/react'
import { useEffect, useState } from 'react'
import { Select } from 'chakra-react-select'
import { useAuthToken } from '../../hooks/useAuthToken'
import { getRequest } from '../../api/api'

export const ItemsSelect = ({
    url,
    selected,
    onChange,
    fieldName,
    title,
    isMulti,
    image,
    isStatus,
    labelFormatter = (item) => item.name,
    isRelatedArticles,
    fieldOption,
    isToken,
    isAttribute,
}) => {
    const [items, setItems] = useState([])
    const { authToken } = useAuthToken()

    const load = async () => {
        try {
            const response = await getRequest(url)

            const data = isToken ? response.data.data : response.data

            if (isStatus) {
                if (data && typeof data === 'object' && !Array.isArray(data)) {
                    const resultsStatus = data.results.map((item, index) => {
                        return { id: index, status: item }
                    })
                    setItems(resultsStatus)
                } else {
                    console.warn('Unexpected response format:', data)
                }
            } else {
                if (Array.isArray(data)) {
                    setItems(data)
                } else if ('data' in data) {
                    setItems(data.data)

                } else {
                    console.warn('Unexpected response format:', data)
                }
            }
        } catch (error) {
            console.error('Error load data:', error)
        }
    }

    useEffect(() => {
        if (authToken && !fieldOption) {
            void load()
        } else if (fieldOption) {
            const values = fieldOption.map((item) => ({ id: item.toLowerCase(), name: item }))

            setItems(values)
        }
    }, [authToken, fieldOption])

    const options = items.map((item) => ({
        value: isStatus ? item.status : item.id,
        label: image ? (
            <img
                style={{
                    background: 'grey',
                    height: '24px',
                }}
                src={item.previewImg}
            />
        ) : (
            labelFormatter(item)
        ),
        ...item,
    }))

    const selectedItems = Array.isArray(selected)
        ? options.filter((item) => selected?.includes(item.id))
        : isStatus
            ? options.find((item) => item.value === selected)
            : options.find((item) => item.id === selected)

    const _onChange = (val) => {
        const getValue = (value) => (isMulti ? value.map((v) => (isAttribute ? v.id : v.value)) : value.value)
        const newValue = isRelatedArticles && isMulti ? val.slice(0, 3) : val

        onChange({ target: { value: getValue(newValue) } }, fieldName)
    }


    return (
        <FormControl>
            <FormLabel>{title}:</FormLabel>
            <Select
                zIndex={99}
                isMulti={Boolean(isMulti)}
                onChange={_onChange}
                value={selectedItems}
                options={options}

            ></Select>
        </FormControl>
    )
}
