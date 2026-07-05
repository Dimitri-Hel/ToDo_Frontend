import axios from 'axios'

const baseUrl = 'http://localhost:5207'

export const RequestFunction = async (routeUrl, crudMethod, requestData) => {
    // Helper to check if route needs auth
    const requiresAuth = ['/task', '/appointment'].some(prefix => routeUrl.startsWith(prefix));

    // Prepare request config with token if needed
   const getConfig = () => {
    const config = {
        headers: {
            'Content-Type': 'application/json',
        },
        withCredentials: true,
    }

    if (requiresAuth) {
        const token = localStorage.getItem('token')
        console.log('Using token:', token)  // <-- Add this
        if (token) {
            config.headers['Authorization'] = `Bearer ${token}`
            console.log('Authorization header set:', config.headers['Authorization'])
        }
    }

    return config
}

    // Function to make the actual request
    const makeRequest = async () => {
        const config = getConfig()
        switch (crudMethod) {
            case 'POST':
                return await axios.post(`${baseUrl}${routeUrl}`, requestData, config)
            case 'GET':
                return await axios.get(`${baseUrl}${routeUrl}`, config)
            case 'PUT':
                return await axios.put(`${baseUrl}${routeUrl}`, requestData, config)
            case 'DELETE':
                config.data = requestData
                return await axios.delete(`${baseUrl}${routeUrl}`, config)
            default:
                throw new Error('Invalid CRUD method')
        }
    }

    try {
        return await makeRequest()
    } catch (error) {
        const isExpired = error.response?.status === 401 &&
                          error.response?.data?.message === 'Access token has expired'

        if (isExpired) {
            try {
                console.log('Refreshing token...')
                const refreshToken = localStorage.getItem('refreshToken')
                const accessToken = localStorage.getItem('token')

                console.log(`This is accesstoken: ${refreshToken} and this is other one: ${accessToken}`)
                const refreshResponse = await axios.post(`${baseUrl}/user/refreshToken`, {
                    accessToken,
                    refreshToken
                })

                if (refreshResponse.status === 200 && refreshResponse.data.status === true) {
                    localStorage.setItem('token', refreshResponse.data.accessToken)
                    localStorage.setItem('refreshToken', refreshResponse.data.refreshToken)

                    // Retry original request with new token
                    return await makeRequest()
                } else {
                    return refreshResponse
                }
            } catch (refreshError) {
                console.error('Token refresh failed:', refreshError)
                return {
                    status: 401,
                    data: {
                        status: false,
                        message: 'Unauthorized. Token refresh failed.',
                    }
                }
            }
        }

        // Other errors
        if (error.response) {
            return error.response
        } else {
            return {
                status: 500,
                data: {
                    status: false,
                    message: 'Network error or no response from server',
                },
            }
        }
    }
}
