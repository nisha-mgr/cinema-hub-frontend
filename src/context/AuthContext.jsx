import { createContext, useContext, useEffect, useState } from 'react'
import api, { tokenStore } from '../api/axios'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true) // true while we check an existing login

  // On page load: if a token is saved, ask the backend who we are.
  useEffect(() => {
    async function restore() {
      if (!tokenStore.access()) {
        setLoading(false)
        return
      }
      try {
        const { data } = await api.get('/auth/me/')
        if (data.is_admin) setUser(data)
        else tokenStore.clear()
      } catch {
        tokenStore.clear()
      } finally {
        setLoading(false)
      }
    }
    restore()
  }, [])

  async function login(username, password) {
    const { data: tokens } = await api.post('/auth/token/', { username, password })
    tokenStore.set(tokens)
    const { data: me } = await api.get('/auth/me/')
    if (!me.is_admin) {
      tokenStore.clear()
      throw new Error('This account is not a Platform Administrator.')
    }
    setUser(me)
  }

  function logout() {
    tokenStore.clear()
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>{children}</AuthContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => useContext(AuthContext)