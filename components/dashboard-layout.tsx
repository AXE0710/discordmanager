'use client'

import { useState } from 'react'
import { useAuth } from '@/app/providers'
import Header from '@/components/header'
import Sidebar from '@/components/sidebar'
import Dashboard from '@/components/pages/dashboard'
import WriteData from '@/components/pages/write-data'
import ModifyRecords from '@/components/pages/modify-records'

type Page = 'dashboard' | 'write' | 'modify'

export default function DashboardLayout() {
  const [currentPage, setCurrentPage] = useState<Page>('dashboard')
  const { user } = useAuth()

  if (!user) return null

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard />
      case 'write':
        return <WriteData />
      case 'modify':
        return user.role === 'officer' ? <ModifyRecords /> : null
      default:
        return <Dashboard />
    }
  }

  return (
    <div className="min-h-screen bg-background text-foreground dark:bg-background dark:text-foreground">
      <Header />
      <div className="flex">
        <Sidebar currentPage={currentPage} onPageChange={setCurrentPage} />
        <main className="flex-1 p-4 md:p-8 ml-0 md:ml-64 pt-20">
          {renderPage()}
        </main>
      </div>
    </div>
  )
}
