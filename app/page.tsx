'use client'

import { useAuth } from './providers'
import LoginPage from '@/components/login-page'
import DashboardLayout from '@/components/dashboard-layout'

export default function Home() {
  const { user } = useAuth()

  if (!user) {
    return <LoginPage />
  }

  return <DashboardLayout />
}
