import axios from 'axios'

const instance = axios.create({
  baseURL: '/api',
  headers: { 'Content-Type': 'application/json' }
})

// Attach JWT token to every request
instance.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Unwrap the ApiResponse<T> envelope: { status, message, data }
instance.interceptors.response.use(
  (response) => {
    // Return the inner `data` field directly
    return response.data?.data !== undefined ? response.data.data : response.data
  },
  (error) => {
    const message =
      error.response?.data?.message ||
      error.response?.data?.errors ||
      error.message ||
      'Đã xảy ra lỗi'
    return Promise.reject(new Error(typeof message === 'string' ? message : JSON.stringify(message)))
  }
)

export default instance