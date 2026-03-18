import React, { createContext, useContext, useState, useEffect } from 'react'
import { me } from '../api'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem('hermind_token')
    if (!token) {
      setLoading(false)
      return
    }
    me()
      .then((u) => setUser(u))
      .catch(() => localStorage.removeItem('hermind_token'))
      .finally(() => setLoading(false))
  }, [])

  const login = (token) => {
    localStorage.setItem('hermind_token', token)
    return me().then(setUser)
  }

  const logout = () => {
    localStorage.removeItem('hermind_token')
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
