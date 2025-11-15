'use client'

import { useAuth } from '@/app/providers'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { MessageCircle } from 'lucide-react'

export default function LoginPage() {
  const { login } = useAuth()

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-discord-900 to-background p-4 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-80 h-80 bg-discord-purple/15 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-discord-blue/10 rounded-full blur-3xl animate-pulse animation-delay-300" />
        <div className="absolute top-1/2 left-1/2 w-72 h-72 bg-discord-blurple/5 rounded-full blur-3xl animate-float" />
      </div>

      <Card className="w-full max-w-md relative z-10 border-discord-purple/40 bg-card/80 backdrop-blur shadow-2xl hover-glow animate-scale-in">
        <CardHeader className="space-y-5 text-center pb-8">

       
          <div>
            <CardTitle className="text-3xl font-bold gradient-text">
              Discord Server Manager
            </CardTitle>
            <CardDescription className="mt-3 text-sm font-medium text-muted-foreground">
              Manage your community with powerful moderation tools
            </CardDescription>
          </div>
        </CardHeader>

        <CardContent className="space-y-4">
          <Button
            onClick={() => login('Officer User', 'officer')}
            className="w-full h-12 text-base font-semibold rounded-lg bg-gradient-to-r from-discord-purple to-discord-blurple hover:shadow-lg hover:shadow-discord-purple/40 transition-all transform hover:scale-105"
          >
            <MessageCircle className="mr-2 h-5 w-5" />
            Login as Moderator
          </Button>

          <Button
            onClick={() => login('Member User', 'member')}
            variant="outline"
            className="w-full h-12 text-base font-semibold rounded-lg border-discord-purple/50 hover:bg-discord-purple/10 hover:border-discord-purple transition-all"
          >
            <MessageCircle className="mr-2 h-5 w-5" />
            Login as Member
          </Button>

          <div className="pt-6 space-y-4 border-t border-border">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Demo Credentials</p>
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 rounded-lg bg-gradient-bg-subtle border border-discord-purple/20 hover:border-discord-purple/40 transition-all">
                <p className="font-semibold text-sm gradient-text">Moderator</p>
                <p className="text-xs text-muted-foreground mt-1">Full mod tools</p>
              </div>
              <div className="p-3 rounded-lg bg-gradient-bg-subtle border border-discord-blue/20 hover:border-discord-blue/40 transition-all">
                <p className="font-semibold text-sm text-discord-blue">Member</p>
                <p className="text-xs text-muted-foreground mt-1">View & post</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
