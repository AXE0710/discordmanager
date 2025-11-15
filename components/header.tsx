'use client'

import { useTheme } from 'next-themes'
import { useAuth } from '@/app/providers'
import { Button } from '@/components/ui/button'
import { Sun, Moon, LogOut, MessageCircle } from 'lucide-react'

export default function Header() {
  const { user, logout } = useAuth()
  const { theme, setTheme } = useTheme()

  return (
    <header className="fixed top-0 left-0 right-0 h-16 bg-card/95 backdrop-blur border-b border-discord-purple/20 flex items-center justify-between px-4 md:px-8 z-50 animate-slide-down">
      <div className="flex items-center gap-3">
        <div className="p-2 rounded-lg bg-discord-purple/20 hover-glow">
          <MessageCircle className="h-5 w-5 text-discord-purple" />
        </div>
        <h1 className="text-xl font-bold gradient-text">
          Discord Manager
        </h1>
      </div>

      <div className="flex items-center gap-4">
        {user && (
          <div className="hidden sm:flex items-center gap-3 px-4 py-2 rounded-lg bg-discord-purple/10 border border-discord-purple/30 hover:border-discord-purple/50 transition-all">
            <span className="text-sm font-medium text-foreground">
              {user.name}
            </span>
            <span className="text-xs px-2 py-1 rounded-md bg-discord-purple text-white font-bold">
              {user.role === 'officer' ? 'Moderator' : 'Member'}
            </span>
          </div>
        )}

        <Button
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          variant="ghost"
          size="icon"
          className="rounded-full hover:bg-discord-purple/20 transition-colors"
        >
          {theme === 'dark' ? (
            <Sun className="h-5 w-5 text-yellow-500" />
          ) : (
            <Moon className="h-5 w-5 text-slate-600" />
          )}
        </Button>

        <Button
          onClick={logout}
          variant="outline"
          size="sm"
          className="gap-2 border-discord-purple/50 hover:bg-discord-purple/10 rounded-lg transition-all"
        >
          <LogOut className="h-4 w-4" />
          <span className="hidden sm:inline">Logout</span>
        </Button>
      </div>
    </header>
  )
}
