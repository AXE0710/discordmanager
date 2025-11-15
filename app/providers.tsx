'use client'

import React, { createContext, useContext, useState, useEffect } from 'react'

type UserRole = 'officer' | 'member'

interface User {
  name: string
  role: UserRole
}

interface AuthContextType {
  user: User | null
  isDarkMode: boolean
  login: (name: string, role: UserRole) => void
  logout: () => void
  toggleDarkMode: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isDarkMode, setIsDarkMode] = useState(false)
  const [mounted, setMounted] = useState(false)

  // Load persisted dark mode preference on mount
  useEffect(() => {
    const savedDarkMode = localStorage.getItem('darkMode') === 'true'
    setIsDarkMode(savedDarkMode)
    setMounted(true)
  }, [])

  // Apply dark mode class to document
  useEffect(() => {
    if (!mounted) return
    
    const htmlElement = document.documentElement
    if (isDarkMode) {
      htmlElement.classList.add('dark')
    } else {
      htmlElement.classList.remove('dark')
    }
    localStorage.setItem('darkMode', isDarkMode.toString())
  }, [isDarkMode, mounted])

  const login = (name: string, role: UserRole) => {
    setUser({ name, role })
  }

  const logout = () => {
    setUser(null)
  }

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode)
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isDarkMode,
        login,
        logout,
        toggleDarkMode,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}
