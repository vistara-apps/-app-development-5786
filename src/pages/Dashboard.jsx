import React from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { 
  Lightbulb, 
  Edit3, 
  BarChart3, 
  TrendingUp, 
  Mail, 
  Eye,
  MousePointer,
  Users
} from 'lucide-react'

export const Dashboard = () => {
  const { user } = useAuth()

  const stats = [
    {
      name: 'Total Campaigns',
      value: '12',
      change: '+2.5%',
      icon: Mail,
      color: 'text-blue-400'
    },
    {
      name: 'Avg Open Rate',
      value: '24.8%',
      change: '+4.1%',
      icon: Eye,
      color: 'text-green-400'
    },
    {
      name: 'Avg Click Rate',
      value: '3.2%',
      change: '+1.2%',
      icon: MousePointer,
      color: 'text-purple-400'
    },
    {
      name: 'Total Subscribers',
      value: '2,847',
      change: '+12.3%',
      icon: Users,
      color: 'text-orange-400'
    }
  ]

  const quickActions = [
    {
      title: 'Browse Inspiration',
      description: 'Discover successful email examples',
      icon: Lightbulb,
      href: '/app/inspiration',
      color: 'bg-yellow-500/20 text-yellow-400'
    },
    {
      title: 'Create New Email',
      description: 'Start crafting with AI assistance',
      icon: Edit3,
      href: '/app/editor',
      color: 'bg-blue-500/20 text-blue-400'
    },
    {
      title: 'View Analytics',
      description: 'Analyze campaign performance',
      icon: BarChart3,
      href: '/app/analytics',
      color: 'bg-green-500/20 text-green-400'
    }
  ]

  return (
    <div className="p-4 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl lg:text-3xl font-bold text-dark-text mb-2">
            Welcome back, {user?.email?.split('@')[0]}!
          </h1>
          <p className="text-dark-textMuted">
            Here's what's happening with your email campaigns today.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat) => (
            <div key={stat.name} className="card">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-dark-textMuted">{stat.name}</p>
                  <p className="text-2xl font-bold text-dark-text">{stat.value}</p>
                  <p className="text-sm text-green-400 flex items-center mt-1">
                    <TrendingUp size={16} className="mr-1" />
                    {stat.change}
                  </p>
                </div>
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${stat.color} bg-opacity-20`}>
                  <stat.icon size={24} className={stat.color} />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-dark-text mb-4">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {quickActions.map((action) => (
              <Link
                key={action.title}
                to={action.href}
                className="card hover:bg-dark-border/30 transition-colors group"
              >
                <div className="flex items-start space-x-4">
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${action.color}`}>
                    <action.icon size={24} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-dark-text group-hover:text-primary transition-colors">
                      {action.title}
                    </h3>
                    <p className="text-dark-textMuted">{action.description}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div>
          <h2 className="text-xl font-semibold text-dark-text mb-4">Recent Activity</h2>
          <div className="card">
            <div className="space-y-4">
              <div className="flex items-center space-x-4 p-4 bg-dark-bg rounded-lg">
                <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                <div className="flex-1">
                  <p className="text-dark-text">Campaign "Summer Sale" sent successfully</p>
                  <p className="text-sm text-dark-textMuted">2 hours ago</p>
                </div>
              </div>
              <div className="flex items-center space-x-4 p-4 bg-dark-bg rounded-lg">
                <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                <div className="flex-1">
                  <p className="text-dark-text">New email template created</p>
                  <p className="text-sm text-dark-textMuted">1 day ago</p>
                </div>
              </div>
              <div className="flex items-center space-x-4 p-4 bg-dark-bg rounded-lg">
                <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                <div className="flex-1">
                  <p className="text-dark-text">Campaign analytics updated</p>
                  <p className="text-sm text-dark-textMuted">2 days ago</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}