import * as React from 'react'
import { useWalletClient } from 'wagmi'
import { providers } from 'ethers'
import Web3 from 'web3'

export function walletClientToSigner(walletClient) {
    const { account, chain, transport } = walletClient
    const network = {
        chainId: chain.id,
        name: chain.name,
        ensAddress: chain.contracts?.ensRegistry?.address,
    }
    const provider = new providers.Web3Provider(transport, network)
    return provider.getSigner(account.address)
}

/** Hook to convert a viem Wallet Client to an ethers.js Signer. */
export function useEthersSigner({ chainId } = {}) {
    const { data: walletClient } = useWalletClient({ chainId })
    return React.useMemo(() => (walletClient ? walletClientToSigner(walletClient) : undefined), [walletClient])
}

export function useWeb3Provider({ chainId } = {}) {
    const { data: walletClient } = useWalletClient({ chainId })
    return walletClient ? walletClientToSigner(walletClient).provider.provider : null
}

export function useWeb3Signer({ chainId } = {}) {
    const provider = useWeb3Provider({ chainId })
    return React.useMemo(() => (provider ? new Web3(provider) : undefined), [provider])
}
