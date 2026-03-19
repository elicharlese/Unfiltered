'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'

const AppPage = () => {
  const [activeTab, setActiveTab] = useState('generator')
  const [generatedApp, setGeneratedApp] = useState<any>(null)
  const [formData, setFormData] = useState({
    appName: '',
    appType: '',
    platform: '',
    features: '',
    design: '',
    budget: '',
    timeline: '',
    name: '',
    email: '',
    company: '',
    requirements: '',
    currentStack: '',
    targetStack: '',
    userBase: '',
    competitors: '',
    monetization: '',
    technicalSpecs: '',
    integrations: '',
    maintenance: '',
    scalability: '',
    security: '',
    performance: '',
    deployment: '',
    testing: '',
    documentation: ''
  })

  const appTypes = [
    { id: 'web', name: 'Web Application', icon: '🌐', description: 'Responsive web apps for desktop and mobile' },
    { id: 'mobile', name: 'Mobile App', icon: '📱', description: 'Native iOS and Android applications' },
    { id: 'desktop', name: 'Desktop App', icon: '💻', description: 'Cross-platform desktop applications' },
    { id: 'progressive', name: 'PWA', icon: '⚡', description: 'Progressive Web Applications' },
    { id: 'enterprise', name: 'Enterprise', icon: '🏢', description: 'Large-scale enterprise solutions' },
    { id: 'startup', name: 'Startup MVP', icon: '🚀', description: 'Minimum Viable Product for startups' }
  ]

  const features = [
    'User Authentication', 'Real-time Chat', 'Payment Processing', 'Analytics Dashboard',
    'File Upload/Download', 'Push Notifications', 'Social Media Integration', 'Email Marketing',
    'Database Management', 'API Integration', 'Search Functionality', 'Multi-language Support',
    'Content Management', 'E-commerce', 'Booking System', 'Project Management'
  ]

  const designStyles = [
    { id: 'modern', name: 'Modern & Clean', preview: '🎨' },
    { id: 'minimal', name: 'Minimalist', preview: '⚪' },
    { id: 'bold', name: 'Bold & Vibrant', preview: '🌈' },
    { id: 'corporate', name: 'Corporate', preview: '🏛️' },
    { id: 'creative', name: 'Creative', preview: '✨' },
    { id: 'dark', name: 'Dark Mode', preview: '🌙' }
  ]

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleFeatureToggle = (feature: string) => {
    const currentFeatures = formData.features.split(',').filter(f => f.trim())
    if (currentFeatures.includes(feature)) {
      setFormData({
        ...formData,
        features: currentFeatures.filter(f => f !== feature).join(', ')
      })
    } else {
      setFormData({
        ...formData,
        features: [...currentFeatures, feature].join(', ')
      })
    }
  }

  const generateApp = () => {
    const appSpec = {
      name: formData.appName || 'Untitled App',
      type: formData.appType,
      platform: formData.platform,
      features: formData.features.split(',').filter(f => f.trim()),
      design: formData.design,
      estimatedCost: calculateCost(),
      estimatedTimeline: calculateTimeline(),
      techStack: recommendTechStack(),
      architecture: generateArchitecture()
    }
    setGeneratedApp(appSpec)
  }

  const calculateCost = () => {
    const baseCost = 5000
    const featureMultiplier = formData.features.split(',').filter(f => f.trim()).length * 1000
    const platformMultiplier = formData.platform === 'all' ? 2 : 1.5
    return Math.round(baseCost + featureMultiplier * platformMultiplier)
  }

  const calculateTimeline = () => {
    const baseWeeks = 4
    const featureWeeks = formData.features.split(',').filter(f => f.trim()).length * 0.5
    const platformWeeks = formData.platform === 'all' ? 4 : 2
    return Math.round(baseWeeks + featureWeeks + platformWeeks)
  }

  const recommendTechStack = () => {
    const stacks = {
      web: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Node.js'],
      mobile: ['React Native', 'TypeScript', 'Redux', 'Firebase'],
      desktop: ['Electron', 'React', 'TypeScript', 'SQLite'],
      enterprise: ['Java', 'Spring Boot', 'React', 'PostgreSQL', 'Docker']
    }
    return stacks[formData.appType as keyof typeof stacks] || stacks.web
  }

  const generateArchitecture = () => {
    return {
      frontend: 'React-based SPA with component architecture',
      backend: 'RESTful API with microservices pattern',
      database: 'PostgreSQL with Redis caching',
      deployment: 'Docker containers on cloud platform',
      security: 'JWT authentication with HTTPS'
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('App development form submitted:', formData)
    alert('Thank you for your app development request! We will contact you within 24 hours.')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-50 dark:from-green-950 dark:via-green-900 dark:to-emerald-950">
      {/* Hero Section */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl font-bold mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent"
          >
            App Development & Tools
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-gray-600 dark:text-gray-300 mb-12"
          >
            Build custom applications, generate app specs, and access development tools
          </motion.p>
        </div>
      </section>

      {/* Navigation Tabs */}
      <section className="px-6 mb-12">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-wrap justify-center gap-4">
            {[
              { id: 'generator', name: 'App Generator' },
              { id: 'development', name: 'Development Services' },
              { id: 'tools', name: 'Tools & Templates' },
              { id: 'consultation', name: 'Get Consultation' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-3 rounded-full transition-all ${
                  activeTab === tab.id
                    ? 'bg-primary text-primary-foreground shadow-lg'
                    : 'glass-card hover:bg-white/10'
                }`}
              >
                {tab.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* App Generator Tab */}
      {activeTab === 'generator' && (
        <section className="px-6 pb-20">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl font-bold mb-4">App Generator</h2>
              <p className="text-lg text-gray-600 dark:text-gray-300">
                Generate comprehensive app specifications instantly
              </p>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Configuration Panel */}
              <div className="glass-card p-8">
                <h3 className="text-2xl font-bold mb-6">Configure Your App</h3>
                
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">App Name *</label>
                    <input
                      type="text"
                      name="appName"
                      value={formData.appName}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 focus:border-green-600 focus:ring-2 focus:ring-green-600/20 dark:bg-gray-800 dark:text-white"
                      placeholder="My Awesome App"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">App Type *</label>
                    <div className="grid grid-cols-2 gap-3">
                      {appTypes.map((type) => (
                        <button
                          key={type.id}
                          onClick={() => setFormData({ ...formData, appType: type.id })}
                          className={`p-3 rounded-lg border-2 transition-all ${
                            formData.appType === type.id
                              ? 'border-green-600 bg-green-600/10'
                              : 'border-gray-200 dark:border-gray-600 hover:border-gray-300'
                          }`}
                        >
                          <div className="text-2xl mb-1">{type.icon}</div>
                          <div className="font-medium text-sm">{type.name}</div>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Target Platform *</label>
                    <select
                      name="platform"
                      value={formData.platform}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 focus:border-green-600 focus:ring-2 focus:ring-green-600/20 dark:bg-gray-800 dark:text-white"
                    >
                      <option value="">Select platform</option>
                      <option value="web">Web Only</option>
                      <option value="mobile">Mobile Only</option>
                      <option value="desktop">Desktop Only</option>
                      <option value="web-mobile">Web & Mobile</option>
                      <option value="all">All Platforms</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Design Style</label>
                    <div className="grid grid-cols-3 gap-3">
                      {designStyles.map((style) => (
                        <button
                          key={style.id}
                          onClick={() => setFormData({ ...formData, design: style.id })}
                          className={`p-3 rounded-lg border-2 transition-all ${
                            formData.design === style.id
                              ? 'border-green-600 bg-green-600/10'
                              : 'border-gray-200 dark:border-gray-600 hover:border-gray-300'
                          }`}
                        >
                          <div className="text-2xl mb-1">{style.preview}</div>
                          <div className="font-medium text-xs">{style.name}</div>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Features</label>
                    <div className="grid grid-cols-2 gap-2 max-h-48 overflow-y-auto">
                      {features.map((feature) => (
                        <label key={feature} className="flex items-center space-x-2">
                          <input
                            type="checkbox"
                            checked={formData.features.includes(feature)}
                            onChange={() => handleFeatureToggle(feature)}
                            className="rounded border-gray-300 dark:border-gray-600 text-green-600 focus:ring-green-600 dark:bg-gray-800"
                          />
                          <span className="text-sm">{feature}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">Budget Range</label>
                      <select
                        name="budget"
                        value={formData.budget}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 focus:border-green-600 focus:ring-2 focus:ring-green-600/20 dark:bg-gray-800 dark:text-white"
                      >
                        <option value="">Select budget</option>
                        <option value="5k-15k">$5,000 - $15,000</option>
                        <option value="15k-30k">$15,000 - $30,000</option>
                        <option value="30k-50k">$30,000 - $50,000</option>
                        <option value="50k-100k">$50,000 - $100,000</option>
                        <option value="100k+">$100,000+</option>
                      </select>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium mb-2">Timeline</label>
                      <select
                        name="timeline"
                        value={formData.timeline}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 focus:border-green-600 focus:ring-2 focus:ring-green-600/20 dark:bg-gray-800 dark:text-white"
                      >
                        <option value="">Select timeline</option>
                        <option value="urgent">Urgent (2-4 weeks)</option>
                        <option value="fast">Fast (1-2 months)</option>
                        <option value="normal">Normal (3-6 months)</option>
                        <option value="extended">Extended (6+ months)</option>
                      </select>
                    </div>
                  </div>

                  <button
                    onClick={generateApp}
                    className="w-full py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                  >
                    Generate App Specification
                  </button>
                </div>
              </div>

              {/* Generated Specification */}
              <div className="glass-card p-8">
                <h3 className="text-2xl font-bold mb-6">Generated Specification</h3>
                
                {generatedApp ? (
                  <div className="space-y-6">
                    <div>
                      <h4 className="font-semibold text-primary mb-2">App Overview</h4>
                      <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
                        <p className="font-medium">{generatedApp.name}</p>
                        <p className="text-sm text-gray-600 dark:text-gray-300">
                          {appTypes.find(t => t.id === generatedApp.type)?.description}
                        </p>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-semibold text-primary mb-2">Features</h4>
                      <div className="flex flex-wrap gap-2">
                        {generatedApp.features.map((feature: string, index: number) => (
                          <span key={index} className="px-3 py-1 bg-primary/20 text-primary rounded-full text-sm">
                            {feature}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="font-semibold text-primary mb-2">Tech Stack</h4>
                      <div className="flex flex-wrap gap-2">
                        {generatedApp.techStack.map((tech: string, index: number) => (
                          <span key={index} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="font-semibold text-primary mb-2">Architecture</h4>
                      <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg text-sm space-y-1">
                        {Object.entries(generatedApp.architecture).map(([key, value]) => (
                          <div key={key}>
                            <span className="font-medium capitalize">{key}:</span> {String(value)}
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-green-50 p-4 rounded-lg">
                        <p className="text-sm text-gray-600 mb-1">Estimated Cost</p>
                        <p className="text-2xl font-bold text-green-600">
                          ${generatedApp.estimatedCost.toLocaleString()}
                        </p>
                      </div>
                      <div className="bg-primary/10 p-4 rounded-lg">
                        <p className="text-sm text-gray-600 mb-1">Timeline</p>
                        <p className="text-2xl font-bold text-primary">
                          {generatedApp.estimatedTimeline} weeks
                        </p>
                      </div>
                    </div>

                    <Link
                      href="/consult"
                      className="block w-full py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-center"
                    >
                      Get Development Quote
                    </Link>
                  </div>
                ) : (
                  <div className="text-center py-12 text-gray-500">
                    <div className="text-6xl mb-4">🚀</div>
                    <p>Configure your app and click "Generate App Specification"</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Development Services Tab */}
      {activeTab === 'development' && (
        <section className="px-6 pb-20">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl font-bold mb-4">Development Services</h2>
              <p className="text-lg text-gray-600 dark:text-gray-300">
                Full-cycle development services from concept to deployment
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  title: 'Frontend Development',
                  icon: '🎨',
                  description: 'Modern, responsive user interfaces',
                  services: ['React/Vue/Angular', 'Responsive Design', 'UI/UX Implementation', 'Performance Optimization']
                },
                {
                  title: 'Backend Development',
                  icon: '⚙️',
                  description: 'Robust server-side solutions',
                  services: ['API Development', 'Database Design', 'Cloud Integration', 'Security Implementation']
                },
                {
                  title: 'Mobile Development',
                  icon: '📱',
                  description: 'Native and cross-platform apps',
                  services: ['iOS Development', 'Android Development', 'React Native', 'Flutter']
                },
                {
                  title: 'Database Management',
                  icon: '🗄️',
                  description: 'Efficient data storage solutions',
                  services: ['Database Design', 'Migration Services', 'Performance Tuning', 'Backup Solutions']
                },
                {
                  title: 'DevOps & Deployment',
                  icon: '🚀',
                  description: 'Seamless deployment and scaling',
                  services: ['CI/CD Pipelines', 'Cloud Deployment', 'Monitoring', 'Scaling Solutions']
                },
                {
                  title: 'Maintenance & Support',
                  icon: '🔧',
                  description: 'Ongoing support and updates',
                  services: ['Bug Fixes', 'Feature Updates', 'Performance Monitoring', 'Security Updates']
                }
              ].map((service, index) => (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  className="glass-card p-6 group"
                >
                  <div className="text-4xl mb-4">{service.icon}</div>
                  <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 mb-4">
                    {service.description}
                  </p>
                  <ul className="space-y-2">
                    {service.services.map((item, idx) => (
                      <li key={idx} className="flex items-center text-sm text-gray-600 dark:text-gray-300">
                        <svg className="w-4 h-4 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        {item}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Tools & Templates Tab */}
      {activeTab === 'tools' && (
        <section className="px-6 pb-20">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl font-bold mb-4">Tools & Templates</h2>
              <p className="text-lg text-gray-600 dark:text-gray-300">
                Accelerate development with our tools and templates
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                {
                  title: 'Project Templates',
                  icon: '📋',
                  description: 'Pre-built project scaffolds',
                  items: ['E-commerce Template', 'SaaS Dashboard', 'Social Media App', 'Booking System'],
                  color: 'primary'
                },
                {
                  title: 'Component Libraries',
                  icon: '🧩',
                  description: 'Reusable UI components',
                  items: ['Form Components', 'Chart Components', 'Navigation Components', 'Layout Components'],
                  color: 'purple'
                },
                {
                  title: 'Development Tools',
                  icon: '🛠️',
                  description: 'Productivity tools for developers',
                  items: ['Code Generators', 'API Testers', 'Database Managers', 'Deployment Scripts'],
                  color: 'green'
                },
                {
                  title: 'Documentation Templates',
                  icon: '📚',
                  description: 'Professional documentation templates',
                  items: ['API Documentation', 'User Guides', 'Technical Specs', 'README Templates'],
                  color: 'orange'
                }
              ].map((category, index) => (
                <motion.div
                  key={category.title}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  className="glass-card p-8"
                >
                  <div className="text-5xl mb-4">{category.icon}</div>
                  <h3 className="text-2xl font-bold mb-3">{category.title}</h3>
                  <p className="text-gray-600 dark:text-gray-300 mb-6">
                    {category.description}
                  </p>
                  <div className="space-y-3">
                    {category.items.map((item, idx) => (
                      <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                        <span className="font-medium">{item}</span>
                        <button className="px-3 py-1 bg-primary text-primary-foreground rounded-full text-sm hover:bg-primary/90 transition-colors">
                          Access
                        </button>
                      </div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Consultation Tab */}
      {activeTab === 'consultation' && (
        <section className="px-6 pb-20">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl font-bold mb-4">Get Development Consultation</h2>
              <p className="text-lg text-gray-600 dark:text-gray-300">
                Share your app requirements and we'll provide expert guidance
              </p>
            </motion.div>

            <form onSubmit={handleSubmit} className="glass-card p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium mb-2">Full Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 focus:border-green-600 focus:ring-2 focus:ring-green-600/20 dark:bg-gray-800 dark:text-white"
                    placeholder="Your Name"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Email Address *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 focus:border-green-600 focus:ring-2 focus:ring-green-600/20 dark:bg-gray-800 dark:text-white"
                    placeholder="your@email.com"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Company Name</label>
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 focus:border-green-600 focus:ring-2 focus:ring-green-600/20 dark:bg-gray-800 dark:text-white"
                    placeholder="Acme Corporation"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">App Type *</label>
                  <select
                    name="appType"
                    value={formData.appType}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 focus:border-green-600 focus:ring-2 focus:ring-green-600/20 dark:bg-gray-800 dark:text-white"
                  >
                    <option value="">Select app type</option>
                    {appTypes.map((type) => (
                      <option key={type.id} value={type.id}>
                        {type.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-6">
                <label className="block text-sm font-medium mb-2">Project Requirements *</label>
                <textarea
                  name="requirements"
                  value={formData.requirements}
                  onChange={handleInputChange}
                  required
                  rows={4}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 focus:border-green-600 focus:ring-2 focus:ring-green-600/20 dark:bg-gray-800 dark:text-white"
                  placeholder="Describe your app idea and requirements in detail..."
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                <div>
                  <label className="block text-sm font-medium mb-2">Current Technology Stack</label>
                  <textarea
                    name="currentStack"
                    value={formData.currentStack}
                    onChange={handleInputChange}
                    rows={3}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 focus:border-green-600 focus:ring-2 focus:ring-green-600/20 dark:bg-gray-800 dark:text-white"
                    placeholder="Existing technologies (if any)..."
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Target User Base</label>
                  <input
                    type="text"
                    name="userBase"
                    value={formData.userBase}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 focus:border-green-600 focus:ring-2 focus:ring-green-600/20 dark:bg-gray-800 dark:text-white"
                    placeholder="e.g., B2B, B2C, Internal, Enterprise"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                <div>
                  <label className="block text-sm font-medium mb-2">Budget</label>
                  <select
                    name="budget"
                    value={formData.budget}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 focus:border-green-600 focus:ring-2 focus:ring-green-600/20 dark:bg-gray-800 dark:text-white"
                  >
                    <option value="">Select budget range</option>
                    <option value="5k-15k">$5,000 - $15,000</option>
                    <option value="15k-30k">$15,000 - $30,000</option>
                    <option value="30k-50k">$30,000 - $50,000</option>
                    <option value="50k-100k">$50,000 - $100,000</option>
                    <option value="100k+">$100,000+</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Timeline</label>
                  <select
                    name="timeline"
                    value={formData.timeline}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 focus:border-green-600 focus:ring-2 focus:ring-green-600/20 dark:bg-gray-800 dark:text-white"
                  >
                    <option value="">Select timeline</option>
                    <option value="urgent">Urgent (2-4 weeks)</option>
                    <option value="fast">Fast (1-2 months)</option>
                    <option value="normal">Normal (3-6 months)</option>
                    <option value="extended">Extended (6+ months)</option>
                  </select>
                </div>
              </div>

              <div className="mt-8 text-center">
                <button
                  type="submit"
                  className="px-8 py-4 bg-green-600 text-white rounded-full hover:bg-green-700 transition-all transform hover:scale-105"
                >
                  Submit Development Request
                </button>
              </div>
            </form>
          </div>
        </section>
      )}
    </div>
  )
}

export default AppPage
