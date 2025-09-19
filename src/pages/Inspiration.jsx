import React, { useState, useMemo } from 'react'
import { Search, Filter, Eye, MousePointer, Building2, Target, Palette, Tag } from 'lucide-react'
import { emailInspiration, industries, goals, styles } from '../data/inspirationData'

export const Inspiration = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedIndustry, setSelectedIndustry] = useState('All')
  const [selectedGoal, setSelectedGoal] = useState('All')
  const [selectedStyle, setSelectedStyle] = useState('All')
  const [selectedEmail, setSelectedEmail] = useState(null)

  const filteredEmails = useMemo(() => {
    return emailInspiration.filter(email => {
      const matchesSearch = email.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           email.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           email.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
      
      const matchesIndustry = selectedIndustry === 'All' || email.industry === selectedIndustry
      const matchesGoal = selectedGoal === 'All' || email.goal === selectedGoal
      const matchesStyle = selectedStyle === 'All' || email.style === selectedStyle
      
      return matchesSearch && matchesIndustry && matchesGoal && matchesStyle
    })
  }, [searchTerm, selectedIndustry, selectedGoal, selectedStyle])

  return (
    <div className="p-4 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl lg:text-3xl font-bold text-dark-text mb-2">
            Email Inspiration Library
          </h1>
          <p className="text-dark-textMuted">
            Discover successful email campaigns and learn from the best.
          </p>
        </div>

        {/* Search and Filters */}
        <div className="mb-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-dark-textMuted" size={20} />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input pl-10 w-full"
                placeholder="Search emails, subjects, tags..."
              />
            </div>

            {/* Industry Filter */}
            <select
              value={selectedIndustry}
              onChange={(e) => setSelectedIndustry(e.target.value)}
              className="input"
            >
              {industries.map(industry => (
                <option key={industry} value={industry}>{industry}</option>
              ))}
            </select>

            {/* Goal Filter */}
            <select
              value={selectedGoal}
              onChange={(e) => setSelectedGoal(e.target.value)}
              className="input"
            >
              {goals.map(goal => (
                <option key={goal} value={goal}>{goal}</option>
              ))}
            </select>

            {/* Style Filter */}
            <select
              value={selectedStyle}
              onChange={(e) => setSelectedStyle(e.target.value)}
              className="input"
            >
              {styles.map(style => (
                <option key={style} value={style}>{style}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-dark-textMuted">
            Showing {filteredEmails.length} of {emailInspiration.length} emails
          </p>
        </div>

        {/* Email Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEmails.map((email) => (
            <div
              key={email.id}
              className="card hover:bg-dark-border/30 transition-colors cursor-pointer"
              onClick={() => setSelectedEmail(email)}
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-dark-text mb-1">
                    {email.title}
                  </h3>
                  <p className="text-sm text-dark-textMuted">
                    {email.company}
                  </p>
                </div>
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <div className="w-2 h-2 bg-accent rounded-full"></div>
                </div>
              </div>

              {/* Subject */}
              <div className="mb-4">
                <p className="text-dark-text font-medium">
                  "{email.subject}"
                </p>
              </div>

              {/* Metadata */}
              <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                <div className="flex items-center text-dark-textMuted">
                  <Building2 size={14} className="mr-1" />
                  {email.industry}
                </div>
                <div className="flex items-center text-dark-textMuted">
                  <Target size={14} className="mr-1" />
                  {email.goal}
                </div>
                <div className="flex items-center text-dark-textMuted">
                  <Palette size={14} className="mr-1" />
                  {email.style}
                </div>
              </div>

              {/* Metrics */}
              <div className="flex space-x-4 mb-4 text-sm">
                <div className="flex items-center text-green-400">
                  <Eye size={14} className="mr-1" />
                  {email.openRate}
                </div>
                <div className="flex items-center text-blue-400">
                  <MousePointer size={14} className="mr-1" />
                  {email.clickRate}
                </div>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2">
                {email.tags.slice(0, 3).map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-1 bg-primary/20 text-primary text-xs rounded-md"
                  >
                    {tag}
                  </span>
                ))}
                {email.tags.length > 3 && (
                  <span className="px-2 py-1 bg-dark-border text-dark-textMuted text-xs rounded-md">
                    +{email.tags.length - 3}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Email Detail Modal */}
        {selectedEmail && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
            <div className="bg-dark-surface border border-dark-border rounded-lg max-w-2xl w-full max-h-[80vh] overflow-y-auto">
              <div className="p-6">
                {/* Header */}
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <h2 className="text-2xl font-bold text-dark-text mb-2">
                      {selectedEmail.title}
                    </h2>
                    <p className="text-dark-textMuted">{selectedEmail.company}</p>
                  </div>
                  <button
                    onClick={() => setSelectedEmail(null)}
                    className="text-dark-textMuted hover:text-dark-text"
                  >
                    ×
                  </button>
                </div>

                {/* Subject */}
                <div className="mb-6">
                  <h3 className="text-sm font-medium text-dark-textMuted mb-2">Subject Line</h3>
                  <p className="text-lg text-dark-text font-medium">
                    "{selectedEmail.subject}"
                  </p>
                </div>

                {/* Description */}
                <div className="mb-6">
                  <h3 className="text-sm font-medium text-dark-textMuted mb-2">Description</h3>
                  <p className="text-dark-text">
                    {selectedEmail.description}
                  </p>
                </div>

                {/* Preview */}
                <div className="mb-6">
                  <h3 className="text-sm font-medium text-dark-textMuted mb-2">Preview</h3>
                  <div className="bg-dark-bg border border-dark-border rounded-lg p-4">
                    <p className="text-dark-text">
                      {selectedEmail.preview}
                    </p>
                  </div>
                </div>

                {/* Metadata Grid */}
                <div className="grid grid-cols-2 gap-6 mb-6">
                  <div>
                    <h3 className="text-sm font-medium text-dark-textMuted mb-2">Industry</h3>
                    <p className="text-dark-text">{selectedEmail.industry}</p>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-dark-textMuted mb-2">Goal</h3>
                    <p className="text-dark-text">{selectedEmail.goal}</p>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-dark-textMuted mb-2">Style</h3>
                    <p className="text-dark-text">{selectedEmail.style}</p>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-dark-textMuted mb-2">Performance</h3>
                    <div className="flex space-x-4 text-sm">
                      <span className="text-green-400">{selectedEmail.openRate} opens</span>
                      <span className="text-blue-400">{selectedEmail.clickRate} clicks</span>
                    </div>
                  </div>
                </div>

                {/* Tags */}
                <div className="mb-6">
                  <h3 className="text-sm font-medium text-dark-textMuted mb-2">Tags</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedEmail.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 bg-primary/20 text-primary text-sm rounded-md"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex space-x-4">
                  <button className="btn-primary">
                    Use as Template
                  </button>
                  <button className="btn-outline">
                    Save to Favorites
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}