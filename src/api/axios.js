import axios from 'axios'

export const API_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000/api'

// Where the JWT tokens are kept in the browser.
export const tokenStore = {
  access: () => localStorage.getItem('access'),
  refresh: () => localStorage.getItem('refresh'),
  set: ({ access, refresh }) => {
    if (access) localStorage.setItem('access', access)
    if (refresh) localStorage.setItem('refresh', refresh)
  },
  clear: () => {
    localStorage.removeItem('access')
    localStorage.removeItem('refresh')
  },
}

const api = axios.create({ baseURL: API_URL })

// 1) Send the access token with every request.
api.interceptors.request.use((config) => {
  const token = tokenStore.access()
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

// 2) If the access token expired (401), get a new one with the refresh token and retry once.
let refreshing = null

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const original = error.config
    const isLoginCall = original?.url?.includes('auth/token')

    if (error.response?.status === 401 && !original._retry && !isLoginCall && tokenStore.refresh()) {
      original._retry = true
      try {
        refreshing =
          refreshing ||
          axios
            .post(`${API_URL}/auth/token/refresh/`, { refresh: tokenStore.refresh() })
            .finally(() => {
              refreshing = null
            })
        const { data } = await refreshing
        tokenStore.set({ access: data.access })
        original.headers.Authorization = `Bearer ${data.access}`
        return api(original)
      } catch {
        tokenStore.clear()
        window.location.assign('/login')
      }
    }
    return Promise.reject(error)
  },
)

// Turn an axios error into a message you can show on screen.
export function errorMessage(error, fallback = 'Something went wrong. Please try again.') {
  if (!error.response) return 'Cannot reach the server. Is the Django backend running?'
  return error.response.data?.detail || fallback
}

export default api