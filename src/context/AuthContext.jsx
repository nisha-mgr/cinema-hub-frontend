import { createContext, useContext, useState } from 'react'
import axios, { getCsrfToken, getCookie, errorMessage } from '../api/axios'
import { getAdminSession } from '../api/adminApi'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const savedUser = localStorage.getItem('user')
      return savedUser ? JSON.parse(savedUser) : null
    } catch {
      localStorage.removeItem('user')
      return null
    }
  })

  const [loading, setLoading] = useState(false)

  async function login(username, password) {
    setLoading(true)

    try {
      // Get Django CSRF token
      await getCsrfToken()

      const csrfToken = getCookie('csrftoken')

      // Send credentials to your existing Django login URL
      const formData = new URLSearchParams()
      formData.append('username', username)
      formData.append('password', password)

      await axios.post('/login/', formData, {
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
          'X-CSRFToken': csrfToken,
        },
      })

      // Django answers 200 even for a wrong password (it re-renders the form),
      // so check that we really have a logged-in Django admin (is_staff) session.
      const session = await getAdminSession()

      if (!session) {
        throw new Error(
          'Sign-in failed. Check your username and password, and make sure this is a platform administrator (staff) account.'
        )
      }

      // Django stores the authenticated session in a cookie
      const userData = { username: session.username || username }

      localStorage.setItem('user', JSON.stringify(userData))
      setUser(userData)

      return userData
    } catch (error) {
      throw new Error(errorMessage(error))
    } finally {
      setLoading(false)
    }
  }

  async function logout() {
    try {
      await axios.get('/logout/')
    } finally {
      localStorage.removeItem('user')
      localStorage.removeItem('access')
      localStorage.removeItem('refresh')
      setUser(null)
    }
  }

  return (
    <AuthContext.Provider
      value={{ user, login, logout, loading, setUser }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)

  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider')
  }

  return context
}