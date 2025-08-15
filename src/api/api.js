import axios from 'axios'

const apiClient = axios.create({
    baseURL: '/api',
    headers: {
        'Content-Type': 'application/json',
    },
})

apiClient.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token')
        if (token) {
            config.headers['Authorization'] = `Bearer ${token}`
        }
        return config
    },
    (error) => {
        return Promise.reject(error)
    },
)

apiClient.interceptors.response.use(
    (response) => {
        return response
    },
    (error) => {
        console.error('API Error:', error.response || error.message)
        return Promise.reject(error)
    },
)

export const getRequest = async (url) => {
    try {
        const response = await apiClient.get(url )
        return response
    } catch (error) {
        console.error(`Error making GET request to ${url}:`, error)
        throw error
    }
}

export const getRequestById = async (url) => {
    try {
        const response = await apiClient.get(url)
        return response
    } catch (error) {
        console.error(`Error making GET request to ${url}:`, error)
        throw error
    }
}

export const postRequest = async (url, data) => {
    try {
        const response = await apiClient.post(url, data)
        return response
    } catch (error) {
        console.error(`Error making POST request to ${url}:`, error)
        throw error
    }
}

export const putRequest = async (url, data) => {
    try {
        const response = await apiClient.put(url, data)
        return response
    } catch (error) {
        console.error(`Error making PUT request to ${url}:`, error)
        throw error
    }
}

export const patchRequest = async (url, data) => {
    try {
        const response = await apiClient.patch(url, data)
        return response
    } catch (error) {
        console.error(`Error making PATCH request to ${url}:`, error)
        throw error
    }
}

export const deleteRequest = async (url) => {
    try {
        const response = await apiClient.delete(url)
        return response
    } catch (error) {
        console.error(`Error making DELETE request to ${url}:`, error)
        throw error
    }
}
