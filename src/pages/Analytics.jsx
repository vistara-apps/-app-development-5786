import React, { useState } from 'react'
import { 
  TrendingUp, 
  TrendingDown, 
  Mail, 
  Eye, 
  MousePointer, 
  UserX,
  Calendar,
  Filter,
  Download
} from 'lucide-react'

export const Analytics = () => {
  const [timeRange, setTimeRange] = useState('30d')
  const [selectedCampaign, setSelectedCampaign] = useState('all')

  const campaigns = [
    {
      id: '1',
      name: 'Summer Sale 2024',
      subject: 'Don\'t miss our biggest sale of the summer!',
      sentDate: '2024-01-15',
      recipients: 2847,
      opens: 687,
      clicks: 89,
      bounces: 23,
      openRate: 24.1,
      clickRate: 3.1,
      bounceRate: 0.8
    },
    {
      id: '2',
      name: 'Product Launch: New Features',
      subject: 'Introducing game-changing features',
      sentDate: '2024-01-10',
      recipients: 1523,
      opens: 456,
      clicks: 78,
      bounces: 12,
      openRate: 29.9,
      clickRate: 5.1,
      bounceRate: 0.8
    },
    {
      id: '3',
      name: 'Weekly Newsletter #45',
      subject: 'This week in tech: AI breakthroughs',
      sentDate: '2024-01-08',
      recipients: 3201,
      opens: 832,
      clicks: 124,
      bounces: 31,
      openRate: 26.0,
      clickRate: 3.9,
      bounceRate: 1.0
    }
  ]

  const overallStats = {
    totalSent: campaigns.reduce((sum, c) => sum + c.recipients, 0),
    totalOpens: campaigns.reduce((sum, c) => sum + c.opens, 0),
    totalClicks: campaigns.reduce((sum, c) => sum + c.clicks, 0),
    totalBounces: campaigns.reduce((sum, c) => sum + c.bounces, 0),
  }

  const avgOpenRate = (overallStats.totalOpens / overallStats.totalSent * 100).toFixed(1)
  const avgClickRate = (overallStats.totalClicks / overallStats.totalSent * 100).toFixed(1)
  const avgBounceRate = (overallStats.totalBounces / overallStats.totalSent * 100).toFixed(1)

  const industryBenchmarks = {
    openRate: 21.3,
    clickRate: 2.6,
    bounceRate: 0.4
  }

  const statsCards = [
    {
      name: 'Total Emails Sent',
      value: overallStats.totalSent.toLocaleString(),
      change: '+12.3%',
      trend: 'up',
      icon: Mail,
      color: 'text-blue-400'
    },
    {
      name: 'Average Open Rate',
      value: `${avgOpenRate}%`,
      change: '+2.1%',
      trend: 'up',
      icon: Eye,
      color: 'text-green-400',
      benchmark: `Industry: ${industryBenchmarks.openRate}%`
    },
    {
      name: 'Average Click Rate',
      value: `${avgClickRate}%`,
      change: '+0.8%',
      trend: 'up',
      icon: MousePointer,
      color: 'text-purple-400',
      benchmark: `Industry: ${industryBenchmarks.clickRate}%`
    },
    {
      name: 'Average Bounce Rate',
      value: `${avgBounceRate}%`,
      change: '-0.2%',
      trend: 'down',
      icon: UserX,
      color: 'text-orange-400',
      benchmark: `Industry: ${industryBenchmarks.bounceRate}%`
    }
  ]

  return (
    <div className="p-4 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8">
          <div>
            <h1 className="text-2xl lg:text-3xl font-bold text-dark-text mb-2">
              Campaign Analytics
            </h1>
            <p className="text-dark-textMuted">
              Track performance and compare against industry benchmarks.
            </p>
          </div>
          
          <div className="flex flex-wrap gap-4 mt-4 lg:mt-0">
            <select
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
              className="input"
            >
              <option value="7d">Last 7 days</option>
              <option value="30d">Last 30 days</option>
              <option value="90d">Last 90 days</option>
              <option value="1y">Last year</option>
            </select>
            <button className="btn-outline flex items-center">
              <Download size={16} className="mr-2" />
              Export
            </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {statsCards.map((stat) => (
            <div key={stat.name} className="card">
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${stat.color} bg-opacity-20`}>
                  <stat.icon size={24} className={stat.color} />
                </div>
                <div className={`flex items-center text-sm ${
                  stat.trend === 'up' ? 'text-green-400' : 'text-red-400'
                }`}>
                  {stat.trend === 'up' ? (
                    <TrendingUp size={16} className="mr-1" />
                  ) : (
                    <TrendingDown size={16} className="mr-1" />
                  )}
                  {stat.change}
                </div>
              </div>
              
              <div>
                <p className="text-2xl font-bold text-dark-text mb-1">
                  {stat.value}
                </p>
                <p className="text-sm text-dark-textMuted mb-1">
                  {stat.name}
                </p>
                {stat.benchmark && (
                  <p className="text-xs text-dark-textMuted">
                    {stat.benchmark}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Campaign Performance Table */}
        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-dark-text">
              Campaign Performance
            </h2>
            <select
              value={selectedCampaign}
              onChange={(e) => setSelectedCampaign(e.target.value)}
              className="input"
            >
              <option value="all">All Campaigns</option>
              {campaigns.map(campaign => (
                <option key={campaign.id} value={campaign.id}>
                  {campaign.name}
                </option>
              ))}
            </select>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-dark-border">
                  <th className="text-left py-3 text-dark-textMuted font-medium">Campaign</th>
                  <th className="text-left py-3 text-dark-textMuted font-medium">Sent</th>
                  <th className="text-left py-3 text-dark-textMuted font-medium">Opens</th>
                  <th className="text-left py-3 text-dark-textMuted font-medium">Clicks</th>
                  <th className="text-left py-3 text-dark-textMuted font-medium">Open Rate</th>
                  <th className="text-left py-3 text-dark-textMuted font-medium">Click Rate</th>
                  <th className="text-left py-3 text-dark-textMuted font-medium">Date</th>
                </tr>
              </thead>
              <tbody>
                {campaigns
                  .filter(campaign => selectedCampaign === 'all' || campaign.id === selectedCampaign)
                  .map((campaign) => (
                    <tr key={campaign.id} className="border-b border-dark-border/50">
                      <td className="py-4">
                        <div>
                          <p className="text-dark-text font-medium">{campaign.name}</p>
                          <p className="text-sm text-dark-textMuted">{campaign.subject}</p>
                        </div>
                      </td>
                      <td className="py-4 text-dark-text">
                        {campaign.recipients.toLocaleString()}
                      </td>
                      <td className="py-4 text-dark-text">
                        {campaign.opens.toLocaleString()}
                      </td>
                      <td className="py-4 text-dark-text">
                        {campaign.clicks.toLocaleString()}
                      </td>
                      <td className="py-4">
                        <div className="flex items-center">
                          <span className={`text-sm font-medium ${
                            campaign.openRate > industryBenchmarks.openRate 
                              ? 'text-green-400' 
                              : 'text-orange-400'
                          }`}>
                            {campaign.openRate}%
                          </span>
                          {campaign.openRate > industryBenchmarks.openRate && (
                            <TrendingUp size={14} className="ml-1 text-green-400" />
                          )}
                        </div>
                      </td>
                      <td className="py-4">
                        <div className="flex items-center">
                          <span className={`text-sm font-medium ${
                            campaign.clickRate > industryBenchmarks.clickRate 
                              ? 'text-green-400' 
                              : 'text-orange-400'
                          }`}>
                            {campaign.clickRate}%
                          </span>
                          {campaign.clickRate > industryBenchmarks.clickRate && (
                            <TrendingUp size={14} className="ml-1 text-green-400" />
                          )}
                        </div>
                      </td>
                      <td className="py-4 text-dark-textMuted">
                        {new Date(campaign.sentDate).toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Industry Benchmarks */}
        <div className="mt-8 card">
          <h2 className="text-xl font-semibold text-dark-text mb-6">
            Industry Benchmarks
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-green-400 mb-2">
                {industryBenchmarks.openRate}%
              </div>
              <div className="text-dark-textMuted">Average Open Rate</div>
              <div className="text-sm text-dark-textMuted mt-1">
                Your avg: {avgOpenRate}%
              </div>
            </div>
            
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-400 mb-2">
                {industryBenchmarks.clickRate}%
              </div>
              <div className="text-dark-textMuted">Average Click Rate</div>
              <div className="text-sm text-dark-textMuted mt-1">
                Your avg: {avgClickRate}%
              </div>
            </div>
            
            <div className="text-center">
              <div className="text-3xl font-bold text-orange-400 mb-2">
                {industryBenchmarks.bounceRate}%
              </div>
              <div className="text-dark-textMuted">Average Bounce Rate</div>
              <div className="text-sm text-dark-textMuted mt-1">
                Your avg: {avgBounceRate}%
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}