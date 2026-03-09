import { createContext, useContext, useState, useCallback, useEffect } from 'react'

const STORAGE_KEY = 'auth'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [state, setState] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (!raw) return { token: null, user: null }
      const data = JSON.parse(raw)
      return { token: data.token, user: data.user }
    } catch {
      return { token: null, user: null }
    }
  })

  const setAuth = useCallback((token, user) => {
    const next = { token, user }
    setState(next)
    if (token && user) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
    } else {
      localStorage.removeItem(STORAGE_KEY)
    }
  }, [])

  const logout = useCallback(() => {
    setState({ token: null, user: null })
    localStorage.removeItem(STORAGE_KEY)
  }, [])

  return (
    <AuthContext.Provider value={{ ...state, setAuth, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
