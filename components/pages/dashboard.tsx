'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { CheckCircle, Clock, ListTodo, Users, UserCheck, AlertCircle, TrendingUp, Shield, Activity, TrendingDown } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

const mockServerData = {
  totalMembers: 1250,
  onlineMembers: 342,
  timeoutUsers: 8,
  bannedUsers: 3,
}

const activityStats = [
  { label: 'Total Members', value: mockServerData.totalMembers, icon: Users, color: 'text-discord-blue', bgColor: 'bg-discord-blue/10', trend: '+12%' },
  { label: 'Online Now', value: mockServerData.onlineMembers, icon: UserCheck, color: 'text-green-500', bgColor: 'bg-green-500/10', trend: '+5%' },
  { label: 'Timed Out', value: mockServerData.timeoutUsers, icon: Clock, color: 'text-yellow-500', bgColor: 'bg-yellow-500/10', trend: '-2%' },
  { label: 'Banned', value: mockServerData.bannedUsers, icon: AlertCircle, color: 'text-red-500', bgColor: 'bg-red-500/10', trend: '+1%' },
]

const serverGrowthData = [
  { month: 'Jan', members: 450, online: 120 },
  { month: 'Feb', members: 620, online: 180 },
  { month: 'Mar', members: 800, online: 250 },
  { month: 'Apr', members: 950, online: 300 },
  { month: 'May', members: 1100, online: 320 },
  { month: 'Jun', members: 1250, online: 342 },
]

const ruleViolationData = [
  { violation: 'Spam', count: 24, severity: 'medium' },
  { violation: 'Profanity', count: 18, severity: 'high' },
  { violation: 'NSFW', count: 12, severity: 'high' },
  { violation: 'Harassment', count: 8, severity: 'critical' },
  { violation: 'Links', count: 15, severity: 'low' },
]

const severityData = [
  { name: 'Critical', value: 8 },
  { name: 'High', value: 30 },
  { name: 'Medium', value: 24 },
  { name: 'Low', value: 15 },
]

const statusConfig = {
  completed: { color: 'bg-green-500/20 text-green-700 dark:text-green-400', icon: CheckCircle },
  'in-progress': { color: 'bg-blue-500/20 text-blue-700 dark:text-blue-400', icon: Clock },
  todo: { color: 'bg-gray-500/20 text-gray-700 dark:text-gray-400', icon: ListTodo },
}

const chartColors = ['#5865F2', '#57F287', '#FFA500', '#EB459E', '#FF6B6B']
const severityColors = {
  critical: '#ef4444',
  high: '#f97316',
  medium: '#eab308',
  low: '#3b82f6',
}

export default function Dashboard() {
  return (
    <div className="space-y-8 p-6 md:p-8">
      {/* Header Section */}
      <div className="animate-fade-in space-y-2">
        <h2 className="text-4xl font-bold bg-gradient-to-r from-discord-purple via-discord-blue to-discord-purple bg-clip-text text-transparent">
          Server Dashboard
        </h2>
        <p className="text-muted-foreground flex items-center gap-2">
          <Activity className="h-4 w-4" />
          Real-time Discord server statistics and insights
        </p>
      </div>

      {/* Stats Grid - Enhanced with better styling */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {activityStats.map((stat, idx) => {
          const Icon = stat.icon
          return (
            <div 
              key={stat.label} 
              className="animate-fade-in group"
              style={{ animationDelay: `${idx * 75}ms` }}
            >
              <Card className="border border-discord-purple/20 hover:border-discord-purple/60 transition-all duration-300 hover:shadow-2xl hover:shadow-discord-purple/30 hover:scale-105 bg-gradient-to-br from-card to-card/50 overflow-hidden relative">
                <div className="absolute inset-0 bg-gradient-to-br from-discord-purple/5 to-discord-blue/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 relative z-10">
                  <CardTitle className="text-sm font-medium text-foreground">{stat.label}</CardTitle>
                  <div className={`p-3 rounded-lg ${stat.bgColor} group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className={`h-5 w-5 ${stat.color}`} />
                  </div>
                </CardHeader>
                <CardContent className="relative z-10">
                  <div className="text-3xl font-bold text-foreground">{stat.value}</div>
                  <p className="text-xs text-muted-foreground mt-1">
                    {stat.label === 'Online Now' && `${Math.round((stat.value / mockServerData.totalMembers) * 100)}% active`}
                    {stat.label === 'Total Members' && 'Growing community'}
                    {stat.label === 'Timed Out' && 'Temporary restrictions'}
                    {stat.label === 'Banned' && 'Permanent bans'}
                  </p>
                  <div className={`text-xs font-semibold ${stat.trend.startsWith('+') ? 'text-green-500' : 'text-red-500'} mt-2`}>
                    {stat.trend} this month
                  </div>
                </CardContent>
              </Card>
            </div>
          )
        })}
      </div>

      {/* Server Growth Chart */}
      <div className="animate-fade-in" style={{ animationDelay: '300ms' }}>
        <Card className="border border-discord-purple/20 hover:border-discord-purple/40 transition-all duration-300 shadow-lg overflow-hidden">
          <CardHeader className="bg-gradient-to-r from-discord-purple/10 to-discord-blue/10 border-b border-discord-purple/20">
            <CardTitle className="flex items-center gap-3 text-2xl">
              <div className="p-2 rounded-lg bg-discord-purple/20">
                <TrendingUp className="h-6 w-6 text-discord-purple" />
              </div>
              Server Growth
            </CardTitle>
            <CardDescription className="mt-2">Member growth and online activity over the last 6 months</CardDescription>
          </CardHeader>
          <CardContent className="pt-8">
            <ResponsiveContainer width="100%" height={400}>
              <LineChart data={serverGrowthData} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
                <defs>
                  <linearGradient id="gradientMembers" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#5865F2" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#5865F2" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#404249" opacity={0.3} />
                <XAxis 
                  dataKey="month" 
                  stroke="#949ba4" 
                  style={{ fontSize: '14px' }}
                />
                <YAxis 
                  stroke="#949ba4"
                  style={{ fontSize: '14px' }}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#1e1f22', 
                    border: '2px solid #5865F2',
                    borderRadius: '12px',
                    boxShadow: '0 8px 24px rgba(88, 101, 242, 0.4)',
                    padding: '12px'
                  }}
                  labelStyle={{ color: '#ffffff' }}
                  wrapperStyle={{ outline: 'none' }}
                />
                <Legend 
                  wrapperStyle={{ paddingTop: '24px', fontSize: '14px' }}
                  iconType="line"
                />
                <Line 
                  type="monotone" 
                  dataKey="members" 
                  stroke="#5865F2" 
                  strokeWidth={3}
                  dot={{ fill: '#5865F2', r: 6, strokeWidth: 2, stroke: '#fff' }}
                  activeDot={{ r: 8, strokeWidth: 3 }}
                  animationDuration={1200}
                  name="Total Members"
                />
                <Line 
                  type="monotone" 
                  dataKey="online" 
                  stroke="#57F287" 
                  strokeWidth={3}
                  dot={{ fill: '#57F287', r: 6, strokeWidth: 2, stroke: '#fff' }}
                  activeDot={{ r: 8, strokeWidth: 3 }}
                  animationDuration={1200}
                  animationDelay={200}
                  name="Online Members"
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Server Status Distribution */}
      <div className="animate-fade-in" style={{ animationDelay: '600ms' }}>
        <Card className="border border-discord-purple/20 hover:border-discord-purple/40 transition-all duration-300 shadow-lg overflow-hidden">
          <CardHeader className="bg-gradient-to-r from-discord-purple/5 to-discord-blue/5 border-b border-discord-purple/10">
            <CardTitle className="flex items-center gap-2 text-xl">
              <div className="p-2 rounded-lg bg-discord-purple/20">
                <Activity className="h-5 w-5 text-discord-purple" />
              </div>
              Server Status Distribution
            </CardTitle>
            <CardDescription>Member activity breakdown</CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="space-y-6">
              {[
                { label: 'Online Members', value: mockServerData.onlineMembers, max: mockServerData.totalMembers, color: 'bg-gradient-to-r from-green-500 to-discord-blue' },
                { label: 'Away/Idle', value: Math.round(mockServerData.totalMembers * 0.4), max: mockServerData.totalMembers, color: 'bg-gradient-to-r from-yellow-500 to-orange-500' },
                { label: 'Do Not Disturb', value: Math.round(mockServerData.totalMembers * 0.15), max: mockServerData.totalMembers, color: 'bg-gradient-to-r from-red-500 to-pink-500' },
              ].map((item) => (
                <div key={item.label} className="group">
                  <div className="flex justify-between mb-2">
                    <span className="text-sm font-semibold text-foreground group-hover:text-discord-purple transition-colors">{item.label}</span>
                    <span className="text-sm font-bold text-discord-purple">
                      {item.value}/{item.max}
                    </span>
                  </div>
                  <div className="w-full bg-muted/50 rounded-full h-4 overflow-hidden border border-discord-purple/20 shadow-inner">
                    <div
                      className={`h-full rounded-full ${item.color} transition-all duration-1200 shadow-lg`}
                      style={{ width: `${(item.value / item.max) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activities */}
      <div className="animate-fade-in" style={{ animationDelay: '700ms' }}>
        <Card className="border border-discord-purple/20 hover:border-discord-purple/40 transition-all duration-300 shadow-lg overflow-hidden">
          <CardHeader className="bg-gradient-to-r from-discord-purple/5 to-discord-blue/5 border-b border-discord-purple/10">
            <CardTitle className="flex items-center gap-2 text-xl">
              <Activity className="h-5 w-5 text-discord-purple" />
              Recent Activities
            </CardTitle>
            <CardDescription>Latest server events and changes</CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="space-y-3">
              {[
                { type: 'member_join', title: 'New Member Joined', desc: 'UserName#1234 joined the server', time: '5 min ago', icon: '👋' },
                { type: 'timeout', title: 'User Timed Out', desc: 'Rules violation detected - Spam', time: '15 min ago', icon: '⏱️' },
                { type: 'announcement', title: 'Announcement Posted', desc: 'Weekly server updates announcement', time: '1 hour ago', icon: '📢' },
                { type: 'member_join', title: 'Member Reached Level 5', desc: 'UserName#5678 reached new status', time: '2 hours ago', icon: '⭐' },
              ].map((activity, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl border border-discord-purple/20 bg-gradient-to-r from-card to-card/50 hover:from-discord-purple/5 hover:to-discord-blue/5 transition-all duration-300 hover:shadow-lg hover:shadow-discord-purple/20 group cursor-pointer"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <span className="text-2xl">{activity.icon}</span>
                      <div>
                        <h4 className="font-semibold text-foreground group-hover:text-discord-purple transition-colors">{activity.title}</h4>
                        <p className="text-sm text-muted-foreground mt-1">{activity.desc}</p>
                      </div>
                    </div>
                    <span className="text-xs text-muted-foreground whitespace-nowrap">{activity.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Users Who Left Server Section */}
      <div className="animate-fade-in" style={{ animationDelay: '800ms' }}>
        <Card className="border-red-500/20 hover:border-red-500/40 transition-all duration-300 shadow-lg overflow-hidden">
          <CardHeader className="bg-gradient-to-r from-red-500/10 to-orange-500/10 border-b border-red-500/20">
            <CardTitle className="flex items-center gap-3 text-2xl">
              <div className="p-2 rounded-lg bg-red-500/20">
                <TrendingDown className="h-6 w-6 text-red-500" />
              </div>
              Users Who Left
            </CardTitle>
            <CardDescription className="mt-2">Recently departed server members</CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="space-y-3">
              {[
                { username: 'LeftMember#1111', leftDate: '2 days ago', reason: 'Manual leave' },
                { username: 'OldUser#2222', leftDate: '1 week ago', reason: 'Banned' },
                { username: 'InactiveUser#3333', leftDate: '2 weeks ago', reason: 'Manual leave' },
              ].map((user, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl border border-red-500/20 bg-gradient-to-r from-red-500/5 to-orange-500/5 hover:from-red-500/10 hover:to-orange-500/10 transition-all duration-300 hover:shadow-lg hover:shadow-red-500/20 hover:border-red-500/40 group"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-semibold text-foreground group-hover:text-red-500 transition-colors">{user.username}</h4>
                      <p className="text-sm text-muted-foreground mt-1">Left {user.leftDate}</p>
                    </div>
                    <span className="text-xs bg-red-500/20 text-red-700 dark:text-red-400 px-3 py-1 rounded-full font-semibold whitespace-nowrap">
                      {user.reason}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
