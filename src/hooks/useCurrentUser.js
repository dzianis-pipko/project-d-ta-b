import { useState } from 'react'
import { useAuthToken } from './useAuthToken'
import axios from 'axios'
import { useDisconnect } from 'wagmi'

export const useCurrentUser = () => {
    const { authToken } = useAuthToken()
    const [user, setUser] = useState(null)
    const { disconnect } = useDisconnect()

    async function load() {
        if (!authToken) {
            return
        }

        try {
            const response = await axios.get(`/api/user/current`, { headers: { Authorization: `bearer ${authToken}` } })
            if (!response.data.isAdmin) {
                disconnect()
                return
            }
            setUser(response.data)
        } catch {
            disconnect()
        }
    }

    return { user, loadUser: load }
}
