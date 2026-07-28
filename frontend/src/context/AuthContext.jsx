import { createContext, useContext, useEffect, useState } from 'react'
import client from '../api/client'

const AuthContext = createContext(null)

const MOCK_DEMO_USER = {
  id: 1,
  username: 'demo_user',
  first_name: 'Demo',
  last_name: 'User',
  email: 'demo@sarpanah.com',
  is_seller: true,
  location: 'Lahore'
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  const loadUser = async () => {
    const token = localStorage.getItem('access')
    if (!token) {
      setLoading(false)
      return
    }
    if (token === 'demo_access_token_mock') {
      setUser(MOCK_DEMO_USER)
      setLoading(false)
      return
    }
    try {
      const res = await client.get('/auth/me/')
      setUser(res.data)
    } catch {
      setUser(null)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadUser()
  }, [])

  const login = async (username, password) => {
    const res = await client.post('/auth/login/', { username, password })
    localStorage.setItem('access', res.data.access)
    localStorage.setItem('refresh', res.data.refresh)
    await loadUser()
  }

  const demoLogin = async () => {
    try {
      const res = await client.post('/auth/login/', { username: 'demo_user', password: 'sarpanah123' })
      localStorage.setItem('access', res.data.access)
      localStorage.setItem('refresh', res.data.refresh)
      await loadUser()
    } catch {
      // Instant Fallback to Mock Session if Backend API server is offline
      localStorage.setItem('access', 'demo_access_token_mock')
      localStorage.setItem('refresh', 'demo_refresh_token_mock')
      setUser(MOCK_DEMO_USER)
    }
  }

  const register = async (payload) => {
    const res = await client.post('/auth/register/', payload)
    localStorage.setItem('access', res.data.access)
    localStorage.setItem('refresh', res.data.refresh)
    setUser(res.data.user)
  }

  const logout = () => {
    localStorage.removeItem('access')
    localStorage.removeItem('refresh')
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, demoLogin, register, logout, refreshUser: loadUser }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
