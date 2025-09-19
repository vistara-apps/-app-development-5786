import React from 'react'
import { Link } from 'react-router-dom'
import { Zap, Lightbulb, Edit3, BarChart3, ArrowRight, Check } from 'lucide-react'

export const LandingPage = () => {
  const features = [
    {
      icon: Lightbulb,
      title: 'Curated Email Library',
      description: 'Browse thousands of successful email campaigns, filtered by industry and goal.'
    },
    {
      icon: Edit3,
      title: 'AI-Powered Editor',
      description: 'Get real-time content suggestions and optimize your copy with AI assistance.'
    },
    {
      icon: BarChart3,
      title: 'Performance Analytics',
      description: 'Track opens, clicks, and conversions with industry benchmarking.'
    }
  ]

  const benefits = [
    'Access curated examples of best',
    'Improve email performance with AI',
    'Save time with integrated workflow',
    'Compare against industry averages',
    'Responsive mobile-ready previews'
  ]

  return (
    <div className="min-h-screen bg-dark-bg">
      {/* Header */}
      <header className="border-b border-dark-border">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Zap className="text-primary" size={32} />
              <span className="text-2xl font-bold text-dark-text">EmailMuse</span>
            </div>
            <div className="hidden sm:flex items-center space-x-4">
              <Link to="/login" className="btn-outline">
                Sign In
              </Link>
              <Link to="/signup" className="btn-primary">
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 lg:py-32">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl lg:text-6xl font-bold text-dark-text mb-6">
              Craft killer emails,{' '}
              <span className="text-primary">powered by AI</span>
            </h1>
            <p className="text-xl text-dark-textMuted mb-8 max-w-2xl mx-auto">
              Discover successful email examples, craft compelling campaigns with AI assistance, 
              and analyze performance to boost your email marketing results.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Link to="/signup" className="btn-primary text-lg px-8 py-3">
                Start Free Trial
                <ArrowRight className="ml-2" size={20} />
              </Link>
              <Link to="/app/inspiration" className="btn-outline text-lg px-8 py-3">
                Explore Examples
              </Link>
            </div>

            {/* Benefits List */}
            <div className="max-w-md mx-auto">
              <ul className="space-y-3 text-left">
                {benefits.map((benefit, index) => (
                  <li key={index} className="flex items-center text-dark-textMuted">
                    <Check className="text-primary mr-3 flex-shrink-0" size={16} />
                    {benefit}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 border-t border-dark-border">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-dark-text mb-4">
              Everything you need to create winning emails
            </h2>
            <p className="text-lg text-dark-textMuted">
              From inspiration to execution, EmailMuse provides the tools and insights 
              you need to craft emails that convert.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {features.map((feature, index) => (
              <div key={index} className="card text-center">
                <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="text-primary" size={24} />
                </div>
                <h3 className="text-xl font-semibold text-dark-text mb-3">
                  {feature.title}
                </h3>
                <p className="text-dark-textMuted">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 border-t border-dark-border">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold text-dark-text mb-4">
              Ready to transform your email marketing?
            </h2>
            <p className="text-lg text-dark-textMuted mb-8">
              Join thousands of marketers who use EmailMuse to create more effective email campaigns.
            </p>
            <Link to="/signup" className="btn-primary text-lg px-8 py-3">
              Start Your Free Trial
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-dark-border">
        <div className="container mx-auto px-4">
          <div className="flex flex-col sm:flex-row items-center justify-between">
            <div className="flex items-center space-x-2 mb-4 sm:mb-0">
              <Zap className="text-primary" size={24} />
              <span className="text-lg font-semibold text-dark-text">EmailMuse</span>
            </div>
            <p className="text-dark-textMuted text-sm">
              © 2024 EmailMuse. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}