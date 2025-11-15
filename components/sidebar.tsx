'use client'

import { useAuth } from '@/app/providers'
import { Button } from '@/components/ui/button'
import { BarChart3, MessageSquare, Shield, Menu, X } from 'lucide-react'
import { useState } from 'react'

interface SidebarProps {
  currentPage: 'dashboard' | 'write' | 'modify'
  onPageChange: (page: 'dashboard' | 'write' | 'modify') => void
}

export default function Sidebar({ currentPage, onPageChange }: SidebarProps) {
  const { user } = useAuth()
  const [isOpen, setIsOpen] = useState(false)

  const navItems = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: BarChart3,
      accessible: true,
      description: 'Server stats',
    },
    {
      id: 'write',
      label: 'Announcements',
      icon: MessageSquare,
      accessible: true,
      description: 'Post updates',
    },
    {
      id: 'modify',
      label: 'Mod Actions',
      icon: Shield,
      accessible: user?.role === 'officer',
      description: 'Manage users',
    },
  ]

  const handleNavClick = (page: 'dashboard' | 'write' | 'modify') => {
    onPageChange(page)
    setIsOpen(false)
  }

  return (
    <>
      <Button
        onClick={() => setIsOpen(!isOpen)}
        variant="ghost"
        size="icon"
        className="fixed bottom-6 right-6 md:hidden z-40 bg-discord-purple hover:bg-discord-purple/90 text-white shadow-lg rounded-full transition-all"
      >
        {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </Button>

      <nav
        className={`fixed left-0 top-16 h-[calc(100vh-64px)] w-64 bg-card border-r border-discord-purple/20 transform transition-transform md:translate-x-0 z-40 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="p-6 space-y-2">
          {navItems.map(
            (item) =>
              item.accessible && (
                <button
                  key={item.id}
                  onClick={() =>
                    handleNavClick(item.id as 'dashboard' | 'write' | 'modify')
                  }
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                    currentPage === item.id
                      ? 'bg-gradient-to-r from-discord-purple to-discord-blue text-white shadow-lg shadow-discord-purple/50 animate-scale-in'
                      : 'text-foreground hover:bg-discord-purple/10 hover:text-discord-purple'
                  }`}
                >
                  <item.icon className="h-5 w-5" />
                  <div className="text-left">
                    <p className="font-medium text-sm">{item.label}</p>
                    <p className="text-xs opacity-75">{item.description}</p>
                  </div>
                </button>
              )
          )}
        </div>
      </nav>
    </>
  )
}
