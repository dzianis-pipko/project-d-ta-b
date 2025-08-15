import { useAccount, useDisconnect, useSignMessage } from 'wagmi'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import { useAuthToken } from '../../hooks/useAuthToken'
import { useCurrentUser } from '../../hooks/useCurrentUser'

export const Auth = () => {
    const navigate = useNavigate()
    const { disconnect } = useDisconnect()
    const { authToken } = useAuthToken()
    const { loadUser } = useCurrentUser()

    const { signMessage } = useSignMessage({
        onSuccess: async (data) => {
            const response = await axios.post(`/api/auth/wallet/login`, {
                wallet: address,
                signature: data,
            })

            localStorage.setItem('token', response.data.token)
            window.dispatchEvent(new Event('set_token'))
            await loadUser()
        },
        onError: () => {
            disconnect()
        },
    })

    const { address } = useAccount({
        async onConnect({ address }) {
            if (authToken !== null) {
                await loadUser()
            } else {
                const data = {
                    wallet: address,
                }
                const response = await axios.post(`/api/auth/wallet/register`, data)

                await signMessage({ message: response.data.nonce })
            }
        },
        onDisconnect() {
            removeTokenValue()
            removePubKey()
            navigate('/admin')
        },
    })

    return <></>
}

function removeTokenValue() {
    return localStorage.removeItem('token')
}

function removePubKey() {
    return localStorage.removeItem('pubKey')
}
