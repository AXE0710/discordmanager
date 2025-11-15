'use client'

import { useAuth } from '@/app/providers'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Shield, Trash2, Lock, Clock, AlertTriangle, CheckCircle, Users, TrendingDown } from 'lucide-react'
import { useState } from 'react'

const mockUsers = [
  {
    id: 1,
    username: 'UserName#1234',
    status: 'active',
    joinDate: '2024-01-15',
    warnings: 2,
    violations: ['Spam'],
  },
  {
    id: 2,
    username: 'Member#5678',
    status: 'timeout',
    joinDate: '2023-11-20',
    warnings: 5,
    violations: ['Profanity', 'Harassment'],
  },
  {
    id: 3,
    username: 'Helper#9012',
    status: 'active',
    joinDate: '2023-08-10',
    warnings: 0,
    violations: [],
  },
  {
    id: 4,
    username: 'NewUser#3456',
    status: 'timeout',
    joinDate: '2024-11-10',
    warnings: 3,
    violations: ['NSFW Content', 'Spam'],
  },
]

const usersLeftData = [
  { username: 'LeftMember#1111', leftDate: '2 days ago', reason: 'Manual leave' },
  { username: 'OldUser#2222', leftDate: '1 week ago', reason: 'Banned' },
  { username: 'InactiveUser#3333', leftDate: '2 weeks ago', reason: 'Manual leave' },
]

export default function ModActions() {
  const { user } = useAuth()
  const [users, setUsers] = useState(mockUsers)
  const [actionMessage, setActionMessage] = useState<{
    type: 'timeout' | 'remove'
    username: string
  } | null>(null)

  if (user?.role !== 'officer') {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Card className="bg-card border-discord-purple/30 w-full max-w-md shadow-lg">
          <CardHeader className="text-center space-y-4">
            <div className="flex justify-center">
              <div className="p-4 rounded-full bg-red-500/10">
                <Lock className="h-8 w-8 text-red-500" />
              </div>
            </div>
            <div>
              <CardTitle className="text-red-500">Access Denied</CardTitle>
              <CardDescription className="mt-2">
                Only moderators can perform mod actions. Please contact a moderator.
              </CardDescription>
            </div>
          </CardHeader>
        </Card>
      </div>
    )
  }

  const handleTimeout = (id: number) => {
    const userItem = users.find((u) => u.id === id)
    console.log('[v0] Timeout applied to user:', userItem)
    setUsers(
      users.map((u) =>
        u.id === id ? { ...u, status: 'timeout' } : u
      )
    )
    setActionMessage({ type: 'timeout', username: userItem?.username || '' })
    setTimeout(() => setActionMessage(null), 3000)
  }

  const handleBan = (id: number) => {
    const userItem = users.find((u) => u.id === id)
    console.log('[v0] Ban applied to user:', userItem)
    setUsers(users.filter((u) => u.id !== id))
    setActionMessage({ type: 'remove', username: userItem?.username || '' })
    setTimeout(() => setActionMessage(null), 3000)
  }

  return (
    <div className="space-y-8">
      <div className="animate-fade-in">
        <h2 className="text-4xl font-bold bg-gradient-to-r from-discord-purple to-discord-blue bg-clip-text text-transparent mb-2">
          Mod Actions
        </h2>
        <p className="text-muted-foreground flex items-center gap-2">
          <Shield className="h-4 w-4" />
          Moderator tools - Manage user restrictions and violations
        </p>
      </div>

      {actionMessage && (
        <div
          className={`p-4 rounded-lg border-l-4 animate-in flex items-start gap-3 ${
            actionMessage.type === 'remove'
              ? 'bg-red-500/10 text-red-700 dark:text-red-400 border-red-500'
              : 'bg-yellow-500/10 text-yellow-700 dark:text-yellow-400 border-yellow-500'
          }`}
        >
          <AlertTriangle className="h-5 w-5 flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold">
              {actionMessage.type === 'remove' ? 'User Banned' : 'User Timed Out'}
            </p>
            <p className="text-sm">
              {actionMessage.type === 'remove'
                ? `${actionMessage.username} has been banned from the server.`
                : `${actionMessage.username} has been timed out for 24 hours.`}
            </p>
          </div>
        </div>
      )}

      <Card className="border-discord-purple/20 shadow-lg overflow-hidden">
        <div className="bg-gradient-to-r from-discord-purple/10 to-discord-blue/10 border-b border-discord-purple/20 px-6 py-4">
          <CardTitle className="flex items-center gap-2 text-2xl">
            <div className="p-2 rounded-lg bg-discord-purple/20">
              <Users className="h-6 w-6 text-discord-purple" />
            </div>
            Active Users Management
          </CardTitle>
          <CardDescription>Monitor and manage user restrictions and violations</CardDescription>
        </div>
        <CardContent className="pt-6">
          {users.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <p>No users to display</p>
            </div>
          ) : (
            <div className="space-y-4">
              {users.map((userItem) => {
                const statusConfig = {
                  active: { label: 'Active', color: 'bg-green-500/20 text-green-700 dark:text-green-400', icon: CheckCircle },
                  timeout: { label: 'Timed Out', color: 'bg-yellow-500/20 text-yellow-700 dark:text-yellow-400', icon: Clock },
                }

                const config = statusConfig[userItem.status as keyof typeof statusConfig]
                const StatusIcon = config.icon

                return (
                  <div
                    key={userItem.id}
                    className="p-5 rounded-xl border border-discord-purple/20 bg-gradient-to-r from-card to-card/50 hover:from-discord-purple/5 hover:to-discord-blue/5 transition-all duration-300 hover:shadow-lg hover:shadow-discord-purple/20 hover:border-discord-purple/40 group"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h4 className="font-semibold text-foreground text-lg group-hover:text-discord-purple transition-colors">{userItem.username}</h4>
                          <span className={`px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1 ${config.color}`}>
                            <StatusIcon className="h-3 w-3" />
                            {config.label}
                          </span>
                        </div>
                        <div className="space-y-2 mt-3">
                          <p className="text-sm text-muted-foreground">
                            Joined: {userItem.joinDate}
                          </p>
                          <div className="flex items-center gap-2">
                            <AlertTriangle className="h-4 w-4 text-red-500" />
                            <span className="text-sm text-muted-foreground">{userItem.warnings} warning{userItem.warnings !== 1 ? 's' : ''}</span>
                          </div>
                          {userItem.violations.length > 0 && (
                            <div className="flex items-start gap-2 mt-2">
                              <span className="text-xs bg-red-500/20 text-red-700 dark:text-red-400 px-2 py-1 rounded font-semibold">Violations:</span>
                              <div className="flex flex-wrap gap-1">
                                {userItem.violations.map((violation) => (
                                  <span key={violation} className="text-xs bg-orange-500/20 text-orange-700 dark:text-orange-400 px-2 py-1 rounded">
                                    {violation}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="flex gap-2 flex-shrink-0">
                        <Button
                          onClick={() => handleTimeout(userItem.id)}
                          variant="outline"
                          size="sm"
                          className="gap-2 border-yellow-500/50 hover:bg-yellow-500/10 hover:text-yellow-600 rounded-lg transition-all"
                        >
                          <Clock className="h-4 w-4" />
                          <span className="hidden sm:inline">Timeout</span>
                        </Button>
                        <Button
                          onClick={() => handleBan(userItem.id)}
                          variant="outline"
                          size="sm"
                          className="gap-2 border-red-500/50 hover:bg-red-500/10 hover:text-red-600 rounded-lg transition-all"
                        >
                          <Trash2 className="h-4 w-4" />
                          <span className="hidden sm:inline">Ban</span>
                        </Button>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </CardContent>
      </Card>

      <Card className="border-discord-purple/20 shadow-lg overflow-hidden">
        <div className="bg-gradient-to-r from-red-500/10 to-orange-500/10 border-b border-red-500/20 px-6 py-4">
          <CardTitle className="flex items-center gap-2 text-2xl">
            <div className="p-2 rounded-lg bg-red-500/20">
              <TrendingDown className="h-6 w-6 text-red-500" />
            </div>
            Users Who Left
          </CardTitle>
          <CardDescription>Members who have left the server recently</CardDescription>
        </div>
        <CardContent className="pt-6">
          <div className="space-y-3">
            {usersLeftData.map((user, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl border border-red-500/20 bg-gradient-to-r from-red-500/5 to-orange-500/5 hover:from-red-500/10 hover:to-orange-500/10 transition-all duration-300 hover:shadow-lg hover:shadow-red-500/20 hover:border-red-500/40 group"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <h4 className="font-semibold text-foreground group-hover:text-red-500 transition-colors">{user.username}</h4>
                    <p className="text-sm text-muted-foreground mt-1">Left {user.leftDate}</p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <span className="text-xs bg-red-500/20 text-red-700 dark:text-red-400 px-3 py-1 rounded-full font-semibold">
                      {user.reason}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card className="border-discord-purple/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="h-5 w-5 text-discord-purple" />
            Moderator Guidelines
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li className="flex gap-2">
              <span className="text-discord-purple font-bold">•</span>
              <span>Use timeout for rule violations (24 hour restrictions)</span>
            </li>
            <li className="flex gap-2">
              <span className="text-discord-purple font-bold">•</span>
              <span>Ban users after multiple warnings or severe infractions</span>
            </li>
            <li className="flex gap-2">
              <span className="text-discord-purple font-bold">•</span>
              <span>Monitor warning levels and take action when necessary</span>
            </li>
            <li className="flex gap-2">
              <span className="text-discord-purple font-bold">•</span>
              <span>All mod actions are logged for audit purposes</span>
            </li>
          </ul>
        </CardContent>
      </Card>
    </div>
  )
}
