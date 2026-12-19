
import {
  createContext,
  useContext,
  useEffect,
  useState,
} from 'react'

import api, {
  getCsrfToken,
  getCookie,
  errorMessage,
} from '../api/axios'

import {
  getAdminSession,
} from '../api/adminApi'

import {
  isAdminResponse,
  parseAdminUsername,
} from '../api/djangoAdmin'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  // Verify the actual Django session when the app starts.
  useEffect(() => {
    let active = true

    async function verifySession() {
      try {
        const session = await getAdminSession()

        if (!active) return

        if (session?.username) {
          const userData = {
            username: session.username,
          }

          setUser(userData)
          localStorage.setItem('user', JSON.stringify(userData))
        } else {
          setUser(null)
          localStorage.removeItem('user')
        }
      } catch (error) {
        if (!active) return

        setUser(null)
        localStorage.removeItem('user')
      } finally {
        if (active) {
          setLoading(false)
        }
      }
    }

    verifySession()

    return () => {
      active = false
    }
  }, [])

  // Login using the existing Django login URL.
  async function login(username, password) {
    setLoading(true)

    try {
      // Get CSRF token first.
      await getCsrfToken()

      const csrfToken = getCookie('csrftoken')

      if (!csrfToken) {
        throw new Error('CSRF token not found. Please refresh and try again.')
      }

      const formData = new URLSearchParams()

      formData.append('username', username)
      formData.append('password', password)

      // Send login request to Django.
      const response = await api.post('/login/', formData, {
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
          'X-CSRFToken': csrfToken,
        },
      })

      // Django redirects successful admin users to /admin/.
      // Failed logins return to /login/.
      // Customers and cinema managers go to their own dashboards.
      if (!isAdminResponse(response)) {
        throw new Error(
          'Invalid username or password, or you do not have admin access.'
        )
      }

      // Read the authenticated admin username from Django.
      const adminUsername = parseAdminUsername(response.data)

      if (!adminUsername) {
        throw new Error(
          'Could not verify the administrator account.'
        )
      }

      const userData = {
        username: adminUsername,
      }

      setUser(userData)

      localStorage.setItem(
        'user',
        JSON.stringify(userData)
      )

      return userData

    } catch (error) {
      setUser(null)
      localStorage.removeItem('user')

      throw new Error(errorMessage(error))
    } finally {
      setLoading(false)
    }
  }

  // Logout from Django and clear local authentication.
  async function logout() {
    try {
      await api.get('/logout/')
    } catch (error) {
      console.error('Django logout error:', error)
    } finally {
      setUser(null)

      localStorage.removeItem('user')
      localStorage.removeItem('access')
      localStorage.removeItem('refresh')
    }
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        loading,
        setUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)

  if (!context) {
    throw new Error(
      'useAuth must be used inside AuthProvider'
    )
  }

  return context
}
