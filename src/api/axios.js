import axios from 'axios'

// All requests go through the Vite proxy: /django/login/ -> http://127.0.0.1:8000/login/
// (see vite.config.js). This keeps cookies and CSRF working without CORS.
export const API_URL = '/django'

// Direct link to Django itself. Only used for "Open in Django Admin" links.
// Uses the same hostname as this page so the login cookie is shared (cookies ignore ports).
export const DJANGO_URL =
  import.meta.env.VITE_DJANGO_URL || `${window.location.protocol}//${window.location.hostname}:8000`

const api = axios.create({
  baseURL: API_URL,
  withCredentials: true,
})

// Get a cookie by name
export function getCookie(name) {
  const cookies = document.cookie.split(';')

  for (const cookie of cookies) {
    const [key, ...value] = cookie.trim().split('=')

    if (key === name) {
      return decodeURIComponent(value.join('='))
    }
  }

  return null
}

// Get a CSRF token from Django (the login page sets the csrftoken cookie)
export async function getCsrfToken() {
  await api.get('/login/')

  const token = getCookie('csrftoken')

  if (!token) {
    throw new Error('CSRF token not found. Please refresh the page and try again.')
  }

  return token
}

// Turn any axios error into a message that is safe to show to the user.
export function errorMessage(error) {
  if (!error.response) {
    return error.message && !error.request
      ? error.message
      : 'Cannot connect to Django. Make sure the backend server is running.'
  }

  const status = error.response.status
  const method = (error.config?.method || 'get').toLowerCase()

  if (status === 403) {
    return method === 'get'
      ? 'You do not have permission to view this.'
      : 'CSRF verification failed. Please refresh and try again.'
  }

  if (status === 404) return 'The requested backend URL was not found.'
  if (status >= 500) return 'A server error occurred. Please try again later.'

  return `Request failed with status ${status}.`
}

export default api