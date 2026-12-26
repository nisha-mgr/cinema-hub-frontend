import axios from 'axios'

// All requests go through the Vite proxy: /api/auth/login/ -> http://127.0.0.1:8000/api/auth/login/
// (see vite.config.js).
export const API_URL = import.meta.env.VITE_API_URL || '/api'

const ACCESS_KEY = 'chAccess'
const REFRESH_KEY = 'chRefresh'

export function getAccessToken() {
  return localStorage.getItem(ACCESS_KEY)
}

export function getRefreshToken() {
  return localStorage.getItem(REFRESH_KEY)
}

// Save the tokens returned by login / register.
export function setTokens({ access, refresh }) {
  if (access) localStorage.setItem(ACCESS_KEY, access)
  if (refresh) localStorage.setItem(REFRESH_KEY, refresh)
}

export function clearTokens() {
  localStorage.removeItem(ACCESS_KEY)
  localStorage.removeItem(REFRESH_KEY)
}

const api = axios.create({ baseURL: API_URL })

// Attach the access token to every request.
api.interceptors.request.use((config) => {
  const token = getAccessToken()
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

// If the access token has expired, get a new one once and retry the request.
let refreshing = null

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const original = error.config
    const refresh = getRefreshToken()
    const url = original?.url || ''
    const canRetry =
      error.response?.status === 401 &&
      refresh &&
      !original._retry &&
      !url.includes('/auth/login/') &&
      !url.includes('/auth/refresh/')

    if (!canRetry) return Promise.reject(error)

    original._retry = true
    try {
      refreshing = refreshing || axios.post(`${API_URL}/auth/refresh/`, { refresh })
      const res = await refreshing
      refreshing = null
      localStorage.setItem(ACCESS_KEY, res.data.access)
      original.headers.Authorization = `Bearer ${res.data.access}`
      return api(original)
    } catch (refreshError) {
      refreshing = null
      clearTokens()
      localStorage.removeItem('chUser')
      window.location.href = '/login'
      return Promise.reject(refreshError)
    }
  },
)

// Turn any axios error into a readable message.
// The backend always sends {"detail": "...", "errors": {...}}.
export function errorMessage(error) {
  const data = error.response?.data

  if (data) {
    if (data.errors && typeof data.errors === 'object') {
      const first = Object.values(data.errors)[0]
      if (Array.isArray(first) && first.length) return String(first[0])
      if (typeof first === 'string') return first
    }
    if (typeof data.detail === 'string') return data.detail
  }

  if (!error.response) {
    return 'Cannot connect to the server. Make sure the backend is running.'
  }
  if (error.response.status >= 500) {
    return 'A server error occurred. Please try again later.'
  }
  return `Request failed with status ${error.response.status}.`
}

export default api
