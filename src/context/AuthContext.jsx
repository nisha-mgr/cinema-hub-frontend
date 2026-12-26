import { createContext, useContext, useState } from 'react'
import { clearTokens } from '../api/axios'

const AuthContext = createContext(null)

function loadSaved() {
  try {
    const s = localStorage.getItem('chUser')
    return s ? JSON.parse(s) : null
  } catch {
    localStorage.removeItem('chUser')
    return null
  }
}

export function AuthProvider({ children }) {
  const [user, setUserState] = useState(loadSaved)

  function setUser(u) {
    if (u) localStorage.setItem('chUser', JSON.stringify(u))
    else localStorage.removeItem('chUser')
    setUserState(u)
  }

  function logout() {
    clearTokens()
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, setUser, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
