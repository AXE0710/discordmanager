'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { MessageSquare, CheckCircle, AlertCircle, Send, Users, Calendar } from 'lucide-react'

export default function MakeAnnouncement() {
  const [title, setTitle] = useState('')
  const [message, setMessage] = useState('')
  const [showSuccess, setShowSuccess] = useState(false)
  const [showError, setShowError] = useState(false)
  const [announcements, setAnnouncements] = useState([
    {
      id: 1,
      title: 'Server Maintenance',
      message: 'Server will be down for maintenance on Sunday',
      timestamp: '2 hours ago',
      author: 'Admin#0001',
      reactions: 45
    },
    {
      id: 2,
      title: 'New Rules Update',
      message: 'Please read the updated server rules in #rules channel',
      timestamp: '1 day ago',
      author: 'Moderator#5678',
      reactions: 23
    },
  ])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!title.trim() || !message.trim()) {
      setShowError(true)
      setTimeout(() => setShowError(false), 3000)
      return
    }

    const announcementData = {
      id: announcements.length + 1,
      title: title.trim(),
      message: message.trim(),
      timestamp: 'now',
      author: 'You',
      reactions: 0
    }
    console.log('[v0] Announcement posted successfully:', announcementData)
    
    setAnnouncements([announcementData, ...announcements])
    setShowSuccess(true)
    setTitle('')
    setMessage('')
    setTimeout(() => setShowSuccess(false), 3000)
  }

  return (
    <div className="space-y-8 max-w-4xl">
      <div className="animate-fade-in">
        <h2 className="text-4xl font-bold bg-gradient-to-r from-discord-purple to-discord-blue bg-clip-text text-transparent mb-2">
          Make Announcement
        </h2>
        <p className="text-muted-foreground flex items-center gap-2">
          <MessageSquare className="h-4 w-4" />
          Post important announcements to your Discord server
        </p>
      </div>

      {showSuccess && (
        <div className="p-4 rounded-lg bg-green-500/20 text-green-700 dark:text-green-400 border border-green-500/50 flex items-center gap-3 animate-in">
          <CheckCircle className="h-5 w-5 flex-shrink-0" />
          <div>
            <p className="font-semibold">Announcement Posted!</p>
            <p className="text-sm">Your announcement has been sent to the server and is now visible to all members.</p>
          </div>
        </div>
      )}

      {showError && (
        <div className="p-4 rounded-lg bg-red-500/20 text-red-700 dark:text-red-400 border border-red-500/50 flex items-center gap-3 animate-in">
          <AlertCircle className="h-5 w-5 flex-shrink-0" />
          <div>
            <p className="font-semibold">Error</p>
            <p className="text-sm">Please fill in all fields before posting.</p>
          </div>
        </div>
      )}

      <Card className="border-discord-purple/20 shadow-lg overflow-hidden">
        <div className="bg-gradient-to-r from-discord-purple/10 to-discord-blue/10 border-b border-discord-purple/20 px-6 py-4">
          <CardTitle className="flex items-center gap-2 text-2xl">
            <div className="p-2 rounded-lg bg-discord-purple/20">
              <MessageSquare className="h-6 w-6 text-discord-purple" />
            </div>
            Create New Announcement
          </CardTitle>
          <CardDescription className="mt-2">Post important updates and messages to your entire server</CardDescription>
        </div>
        <CardContent className="pt-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label htmlFor="title" className="text-sm font-medium text-foreground">
                Announcement Title <span className="text-red-500">*</span>
              </label>
              <input
                id="title"
                type="text"
                placeholder="e.g., Weekly Server Update, New Event Announcement..."
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-4 py-3 rounded-lg border border-discord-purple/30 bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-discord-purple focus:border-transparent dark:bg-background/50 transition-all"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="message" className="text-sm font-medium text-foreground">
                Message <span className="text-red-500">*</span>
              </label>
              <textarea
                id="message"
                placeholder="Write your announcement here... You can mention important updates, events, or changes..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={10}
                className="w-full px-4 py-3 rounded-lg border border-discord-purple/30 bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-discord-purple focus:border-transparent dark:bg-background/50 resize-none transition-all"
              />
            </div>

            <div className="flex gap-3">
              <Button type="submit" className="flex-1 bg-discord-purple hover:bg-discord-purple/90 rounded-lg gap-2 py-3">
                <Send className="h-4 w-4" />
                Post Announcement
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setTitle('')
                  setMessage('')
                }}
                className="flex-1 border-discord-purple/50 rounded-lg py-3"
              >
                Clear
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      <Card className="border-discord-purple/20 shadow-lg overflow-hidden">
        <div className="bg-gradient-to-r from-discord-purple/10 to-discord-blue/10 border-b border-discord-purple/20 px-6 py-4">
          <CardTitle className="flex items-center gap-2 text-xl">
            <Users className="h-5 w-5 text-discord-purple" />
            Recent Announcements
          </CardTitle>
          <CardDescription>Latest announcements posted to the server</CardDescription>
        </div>
        <CardContent className="pt-6">
          <div className="space-y-4">
            {announcements.map((announcement) => (
              <div
                key={announcement.id}
                className="p-4 rounded-xl border border-discord-purple/20 bg-gradient-to-r from-card to-card/50 hover:from-discord-purple/5 hover:to-discord-blue/5 transition-all duration-300 hover:shadow-lg hover:shadow-discord-purple/20 group"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <h4 className="font-semibold text-foreground text-lg group-hover:text-discord-purple transition-colors">{announcement.title}</h4>
                    <p className="text-sm text-muted-foreground mt-2">{announcement.message}</p>
                    <div className="flex items-center gap-4 mt-3 text-xs text-muted-foreground">
                      <span>Posted by {announcement.author}</span>
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {announcement.timestamp}
                      </span>
                    </div>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <div className="text-2xl">👍</div>
                    <p className="text-xs text-muted-foreground mt-1">{announcement.reactions}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card className="border-discord-purple/20">
        <CardHeader>
          <CardTitle className="text-base">Announcement Guidelines</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li className="flex gap-2">
              <span className="text-discord-purple font-bold">•</span>
              <span>Keep titles clear and concise for quick scanning</span>
            </li>
            <li className="flex gap-2">
              <span className="text-discord-purple font-bold">•</span>
              <span>Use announcements for important server updates and events</span>
            </li>
            <li className="flex gap-2">
              <span className="text-discord-purple font-bold">•</span>
              <span>Mention relevant @roles when necessary for visibility</span>
            </li>
            <li className="flex gap-2">
              <span className="text-discord-purple font-bold">•</span>
              <span>All announcements are logged and timestamped</span>
            </li>
          </ul>
        </CardContent>
      </Card>
    </div>
  )
}
