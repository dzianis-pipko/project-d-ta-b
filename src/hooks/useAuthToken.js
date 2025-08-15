import { useCallback, useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'

export const useAuthToken = () => {
    const location = useLocation()
    const [authToken, setAuthToken] = useState(null)

    const setToken = useCallback(() => {
        const atoken = localStorage.getItem('token')
        if (atoken !== null) {
            setAuthToken(atoken)
        }
    }, [location.pathname])

    useEffect(() => {
        window.addEventListener('set_token', setToken)

        return () => {
            window.removeEventListener('set_token', setToken)
        }
    }, [setToken])

    useEffect(() => {
        setToken()
    }, [])

    return {
        authToken,
    }
}
