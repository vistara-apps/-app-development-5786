import React, { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext()

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check for stored user session
    const storedUser = localStorage.getItem('emailmuse_user')
    if (storedUser) {
      setUser(JSON.parse(storedUser))
    }
    setLoading(false)
  }, [])

  const login = async (email, password) => {
    // Mock authentication - in real app would call API
    const mockUser = {
      userId: '1',
      email,
      createdAt: new Date().toISOString(),
      plan: 'free'
    }
    setUser(mockUser)
    localStorage.setItem('emailmuse_user', JSON.stringify(mockUser))
    return mockUser
  }

  const signup = async (email, password) => {
    // Mock signup - in real app would call API
    const mockUser = {
      userId: Date.now().toString(),
      email,
      createdAt: new Date().toISOString(),
      plan: 'free'
    }
    setUser(mockUser)
    localStorage.setItem('emailmuse_user', JSON.stringify(mockUser))
    return mockUser
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('emailmuse_user')
  }

  const value = {
    user,
    login,
    signup,
    logout,
    loading
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}