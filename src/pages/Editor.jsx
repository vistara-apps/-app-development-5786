import React, { useState } from 'react'
import { 
  Save, 
  Eye, 
  Smartphone, 
  Monitor, 
  Download, 
  Wand2, 
  MessageSquare,
  Lightbulb,
  Target,
  Building2
} from 'lucide-react'
import { generateEmailContent, improveSujectLine, analyzeEmailContent } from '../services/aiService'

export const Editor = () => {
  const [subject, setSubject] = useState('')
  const [content, setContent] = useState('')
  const [previewMode, setPreviewMode] = useState('desktop')
  const [showAI, setShowAI] = useState(false)
  const [aiLoading, setAiLoading] = useState(false)
  const [aiResponse, setAiResponse] = useState('')
  const [industry, setIndustry] = useState('Technology')
  const [goal, setGoal] = useState('Engagement')

  const industries = ['Technology', 'E-commerce', 'Healthcare', 'Education', 'Finance', 'Retail']
  const goals = ['Engagement', 'Sales', 'Onboarding', 'Re-engagement', 'Education', 'Product Launch']

  const handleAIGenerate = async (type) => {
    setAiLoading(true)
    setShowAI(true)
    
    try {
      let response = ''
      
      switch (type) {
        case 'content':
          const prompt = `Generate email content for a ${goal.toLowerCase()} email in the ${industry.toLowerCase()} industry. Subject: "${subject}"`
          response = await generateEmailContent(prompt, { industry, goal })
          break
        case 'subject':
          response = await improveSujectLine(subject, industry, goal)
          break
        case 'analyze':
          response = await analyzeEmailContent(content)
          break
        default:
          response = 'AI assistance ready!'
      }
      
      setAiResponse(response)
    } catch (error) {
      setAiResponse('Sorry, there was an error generating content. Please try again.')
    } finally {
      setAiLoading(false)
    }
  }

  const handleSave = () => {
    const emailData = {
      subject,
      content,
      industry,
      goal,
      createdAt: new Date().toISOString()
    }
    localStorage.setItem('emailmuse_draft', JSON.stringify(emailData))
    alert('Email saved as draft!')
  }

  const handleExport = () => {
    const htmlContent = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${subject}</title>
</head>
<body style="margin: 0; padding: 20px; font-family: Arial, sans-serif; background-color: #f5f5f5;">
  <div style="max-width: 600px; margin: 0 auto; background: white; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
    ${content}
  </div>
</body>
</html>`

    const blob = new Blob([htmlContent], { type: 'text/html' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${subject || 'email'}.html`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="h-screen flex flex-col bg-dark-bg">
      {/* Header */}
      <div className="border-b border-dark-border p-4">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="flex-1">
            <h1 className="text-xl font-semibold text-dark-text mb-2">Email Editor</h1>
            <div className="flex flex-wrap gap-4">
              <select
                value={industry}
                onChange={(e) => setIndustry(e.target.value)}
                className="input"
              >
                {industries.map(ind => (
                  <option key={ind} value={ind}>{ind}</option>
                ))}
              </select>
              <select
                value={goal}
                onChange={(e) => setGoal(e.target.value)}
                className="input"
              >
                {goals.map(g => (
                  <option key={g} value={g}>{g}</option>
                ))}
              </select>
            </div>
          </div>
          
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => handleAIGenerate('content')}
              className="btn-outline flex items-center"
              disabled={aiLoading}
            >
              <Wand2 size={16} className="mr-2" />
              AI Generate
            </button>
            <button
              onClick={handleSave}
              className="btn-secondary flex items-center"
            >
              <Save size={16} className="mr-2" />
              Save
            </button>
            <button
              onClick={handleExport}
              className="btn-primary flex items-center"
            >
              <Download size={16} className="mr-2" />
              Export
            </button>
          </div>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {/* Editor Panel */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Subject Line */}
          <div className="p-4 border-b border-dark-border">
            <div className="flex items-center gap-2 mb-2">
              <label className="text-sm font-medium text-dark-text">Subject Line</label>
              <button
                onClick={() => handleAIGenerate('subject')}
                className="text-primary hover:text-primary/80 text-sm"
                disabled={aiLoading || !subject}
              >
                <Lightbulb size={16} />
              </button>
            </div>
            <input
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="input w-full"
              placeholder="Enter your email subject line..."
            />
          </div>

          {/* Content Editor */}
          <div className="flex-1 p-4 overflow-hidden">
            <div className="flex items-center justify-between mb-4">
              <label className="text-sm font-medium text-dark-text">Email Content</label>
              <button
                onClick={() => handleAIGenerate('analyze')}
                className="btn-outline text-sm flex items-center"
                disabled={aiLoading || !content}
              >
                <MessageSquare size={16} className="mr-2" />
                Analyze
              </button>
            </div>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="textarea w-full h-full resize-none"
              placeholder="Start writing your email content... Use HTML tags for formatting."
            />
          </div>
        </div>

        {/* Preview Panel */}
        <div className="w-full lg:w-1/2 border-l border-dark-border flex flex-col">
          {/* Preview Header */}
          <div className="p-4 border-b border-dark-border">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-dark-text">Preview</h3>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setPreviewMode('desktop')}
                  className={`p-2 rounded ${previewMode === 'desktop' ? 'bg-primary text-white' : 'text-dark-textMuted hover:text-dark-text'}`}
                >
                  <Monitor size={16} />
                </button>
                <button
                  onClick={() => setPreviewMode('mobile')}
                  className={`p-2 rounded ${previewMode === 'mobile' ? 'bg-primary text-white' : 'text-dark-textMuted hover:text-dark-text'}`}
                >
                  <Smartphone size={16} />
                </button>
              </div>
            </div>
          </div>

          {/* Preview Content */}
          <div className="flex-1 p-4 bg-gray-100 overflow-auto">
            <div className={`mx-auto bg-white rounded-lg shadow-sm ${
              previewMode === 'mobile' ? 'max-w-sm' : 'max-w-2xl'
            }`}>
              {/* Email Header */}
              <div className="p-4 border-b border-gray-200">
                <div className="text-sm text-gray-600 mb-1">Subject:</div>
                <div className="font-semibold text-gray-900">
                  {subject || 'Your email subject will appear here...'}
                </div>
              </div>

              {/* Email Body */}
              <div className="p-6">
                {content ? (
                  <div 
                    className="prose prose-sm max-w-none"
                    dangerouslySetInnerHTML={{ __html: content }}
                  />
                ) : (
                  <div className="text-gray-500 italic">
                    Your email content will appear here as you type...
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* AI Assistance Panel */}
        {showAI && (
          <div className="w-full lg:w-80 border-l border-dark-border flex flex-col bg-dark-surface">
            <div className="p-4 border-b border-dark-border">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-dark-text">AI Assistant</h3>
                <button
                  onClick={() => setShowAI(false)}
                  className="text-dark-textMuted hover:text-dark-text"
                >
                  ×
                </button>
              </div>
            </div>
            
            <div className="flex-1 p-4 overflow-auto">
              {aiLoading ? (
                <div className="flex items-center justify-center h-32">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                </div>
              ) : (
                <div className="prose prose-sm prose-invert max-w-none">
                  <pre className="whitespace-pre-wrap text-dark-text text-sm">
                    {aiResponse}
                  </pre>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}