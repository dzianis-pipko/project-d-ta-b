import { Box, Card, CardBody, CardHeader, Flex, Stack, Text } from '@chakra-ui/react'

const DeployedContractsList = ({artist}) => {
    const { address721: contracts } = artist;
    if (contracts.length === 0) return null;
    return (
        <Card mt={4}>
            <CardHeader>
                <Text fontWeight={600}>Deployed Contracts</Text>
            </CardHeader>
            <CardBody>
                <Stack spacing={4}>
                    {contracts.map((contract) => (
                        <Box key={contract.id} p={4} borderWidth="1px" borderRadius="md" borderColor="gray.200">
                            <Stack spacing={2}>
                                <Flex justify="space-between">
                                    <Text fontWeight={500}>{contract.contract_name}</Text>
                                </Flex>
                                <Text fontSize="sm" fontFamily="monospace">
                                    Contract address: {contract.address}
                                </Text>
                                <Flex gap={4}>
                                    <Text fontSize="sm">Symbol: {contract.symbol}</Text>
                                    <Text fontSize="sm">Primary sale fee: {contract.commission}%</Text>
                                </Flex>
                            </Stack>
                        </Box>
                    ))}
                </Stack>
            </CardBody>
        </Card>
    )
}
export default DeployedContractsList
