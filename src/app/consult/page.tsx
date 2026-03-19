'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'

const ConsultPage = () => {
  const [consultType, setConsultType] = useState('')
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    role: '',
    industry: '',
    methodology: '',
    department: '',
    currentChallenges: '',
    goals: '',
    timeline: '',
    budget: '',
    teamSize: '',
    currentTech: '',
    targetTech: '',
    currentProcesses: '',
    painPoints: '',
    expectedOutcomes: '',
    projectScope: '',
    currentStack: '',
    targetStack: '',
    dataVolume: '',
    dataTypes: '',
    analysisGoals: '',
    mappingRequirements: '',
    spatialData: '',
    projectType: '',
    features: '',
    targetPlatforms: '',
    userBase: ''
  })

  const consultingTypes = [
    {
      id: 'business',
      title: 'Business Consulting',
      description: 'Strategic planning, market analysis, and growth strategies',
      icon: '📈',
      color: 'blue'
    },
    {
      id: 'development',
      title: 'Development Consulting',
      description: 'Technical architecture, code review, and development best practices',
      icon: '💻',
      color: 'purple'
    },
    {
      id: 'operations',
      title: 'Operations Consulting',
      description: 'Process optimization, workflow automation, and efficiency improvement',
      icon: '⚙️',
      color: 'green'
    },
    {
      id: 'application',
      title: 'Application Development',
      description: 'Full-stack development from personal projects to enterprise applications',
      icon: '📱',
      color: 'orange'
    }
  ]

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Consultation form submitted:', { consultType, ...formData })
    alert('Thank you for your consultation request! We will contact you within 24 hours.')
  }

  const renderBusinessForm = () => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-6"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium mb-2">Company Size *</label>
          <select
            name="teamSize"
            value={formData.teamSize}
            onChange={handleInputChange}
            required
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
          >
            <option value="">Select company size</option>
            <option value="1-10">1-10 employees</option>
            <option value="11-50">11-50 employees</option>
            <option value="51-200">51-200 employees</option>
            <option value="201-500">201-500 employees</option>
            <option value="500+">500+ employees</option>
          </select>
        </div>
        
        <div>
          <label className="block text-sm font-medium mb-2">Industry *</label>
          <input
            type="text"
            name="industry"
            value={formData.industry || ''}
            onChange={handleInputChange}
            required
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
            placeholder="e.g., Technology, Healthcare, Finance"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">Current Business Challenges *</label>
        <textarea
          name="currentChallenges"
          value={formData.currentChallenges}
          onChange={handleInputChange}
          required
          rows={4}
          className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
          placeholder="Describe the main challenges your business is currently facing..."
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">Business Goals *</label>
        <textarea
          name="goals"
          value={formData.goals}
          onChange={handleInputChange}
          required
          rows={4}
          className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
          placeholder="What are your primary business objectives for the next 6-12 months?"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium mb-2">Timeline *</label>
          <select
            name="timeline"
            value={formData.timeline}
            onChange={handleInputChange}
            required
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
          >
            <option value="">Select timeline</option>
            <option value="immediate">Immediate (within 1 month)</option>
            <option value="short-term">Short-term (1-3 months)</option>
            <option value="medium-term">Medium-term (3-6 months)</option>
            <option value="long-term">Long-term (6+ months)</option>
          </select>
        </div>
        
        <div>
          <label className="block text-sm font-medium mb-2">Consulting Budget *</label>
          <select
            name="budget"
            value={formData.budget}
            onChange={handleInputChange}
            required
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
          >
            <option value="">Select budget range</option>
            <option value="5k-10k">$5,000 - $10,000</option>
            <option value="10k-25k">$10,000 - $25,000</option>
            <option value="25k-50k">$25,000 - $50,000</option>
            <option value="50k-100k">$50,000 - $100,000</option>
            <option value="100k+">$100,000+</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">Expected Outcomes *</label>
        <textarea
          name="expectedOutcomes"
          value={formData.expectedOutcomes}
          onChange={handleInputChange}
          required
          rows={4}
          className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
          placeholder="What specific results do you expect from this consulting engagement?"
        />
      </div>
    </motion.div>
  )

  const renderDevelopmentForm = () => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-6"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium mb-2">Current Technology Stack *</label>
          <textarea
            name="currentStack"
            value={formData.currentStack}
            onChange={handleInputChange}
            required
            rows={3}
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-purple-500 focus:ring-2 focus:ring-purple-200"
            placeholder="List your current technologies, frameworks, and tools..."
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium mb-2">Target Technology Stack</label>
          <textarea
            name="targetStack"
            value={formData.targetStack}
            onChange={handleInputChange}
            rows={3}
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-purple-500 focus:ring-2 focus:ring-purple-200"
            placeholder="Desired technologies or frameworks you want to adopt..."
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">Development Challenges *</label>
        <textarea
          name="painPoints"
          value={formData.painPoints}
          onChange={handleInputChange}
          required
          rows={4}
          className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-purple-500 focus:ring-2 focus:ring-purple-200"
          placeholder="Describe technical challenges, performance issues, or development bottlenecks..."
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">Project Scope *</label>
        <textarea
          name="projectScope"
          value={formData.projectScope}
          onChange={handleInputChange}
          required
          rows={4}
          className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-purple-500 focus:ring-2 focus:ring-purple-200"
          placeholder="Describe the scope of development work needed..."
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium mb-2">Team Size *</label>
          <select
            name="teamSize"
            value={formData.teamSize}
            onChange={handleInputChange}
            required
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-purple-500 focus:ring-2 focus:ring-purple-200"
          >
            <option value="">Select team size</option>
            <option value="solo">Solo developer</option>
            <option value="small">Small team (2-5)</option>
            <option value="medium">Medium team (6-15)</option>
            <option value="large">Large team (16+)</option>
          </select>
        </div>
        
        <div>
          <label className="block text-sm font-medium mb-2">Development Methodology</label>
          <select
            name="methodology"
            value={formData.methodology || ''}
            onChange={handleInputChange}
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-purple-500 focus:ring-2 focus:ring-purple-200"
          >
            <option value="">Select methodology</option>
            <option value="agile">Agile/Scrum</option>
            <option value="waterfall">Waterfall</option>
            <option value="kanban">Kanban</option>
            <option value="hybrid">Hybrid</option>
            <option value="none">No formal methodology</option>
          </select>
        </div>
      </div>
    </motion.div>
  )

  const renderOperationsForm = () => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-6"
    >
      <div>
        <label className="block text-sm font-medium mb-2">Current Processes *</label>
        <textarea
          name="currentProcesses"
          value={formData.currentProcesses}
          onChange={handleInputChange}
          required
          rows={4}
          className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-green-500 focus:ring-2 focus:ring-green-200"
          placeholder="Describe your current business processes and workflows..."
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">Operational Pain Points *</label>
        <textarea
          name="painPoints"
          value={formData.painPoints}
          onChange={handleInputChange}
          required
          rows={4}
          className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-green-500 focus:ring-2 focus:ring-green-200"
          placeholder="What operational challenges are you facing? (e.g., inefficiencies, bottlenecks, communication issues)"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium mb-2">Team Size *</label>
          <select
            name="teamSize"
            value={formData.teamSize}
            onChange={handleInputChange}
            required
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-green-500 focus:ring-2 focus:ring-green-200"
          >
            <option value="">Select team size</option>
            <option value="1-10">1-10 employees</option>
            <option value="11-50">11-50 employees</option>
            <option value="51-200">51-200 employees</option>
            <option value="201-500">201-500 employees</option>
            <option value="500+">500+ employees</option>
          </select>
        </div>
        
        <div>
          <label className="block text-sm font-medium mb-2">Department Focus</label>
          <select
            name="department"
            value={formData.department || ''}
            onChange={handleInputChange}
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-green-500 focus:ring-2 focus:ring-green-200"
          >
            <option value="">Select department</option>
            <option value="all">Entire Organization</option>
            <option value="operations">Operations</option>
            <option value="finance">Finance</option>
            <option value="hr">Human Resources</option>
            <option value="sales">Sales</option>
            <option value="marketing">Marketing</option>
            <option value="it">IT/Technology</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">Expected Outcomes *</label>
        <textarea
          name="expectedOutcomes"
          value={formData.expectedOutcomes}
          onChange={handleInputChange}
          required
          rows={4}
          className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-green-500 focus:ring-2 focus:ring-green-200"
          placeholder="What specific improvements are you looking to achieve? (e.g., cost reduction, time savings, quality improvement)"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium mb-2">Timeline *</label>
          <select
            name="timeline"
            value={formData.timeline}
            onChange={handleInputChange}
            required
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-green-500 focus:ring-2 focus:ring-green-200"
          >
            <option value="">Select timeline</option>
            <option value="immediate">Immediate (within 1 month)</option>
            <option value="short-term">Short-term (1-3 months)</option>
            <option value="medium-term">Medium-term (3-6 months)</option>
            <option value="long-term">Long-term (6+ months)</option>
          </select>
        </div>
        
        <div>
          <label className="block text-sm font-medium mb-2">Budget *</label>
          <select
            name="budget"
            value={formData.budget}
            onChange={handleInputChange}
            required
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-green-500 focus:ring-2 focus:ring-green-200"
          >
            <option value="">Select budget range</option>
            <option value="5k-10k">$5,000 - $10,000</option>
            <option value="10k-25k">$10,000 - $25,000</option>
            <option value="25k-50k">$25,000 - $50,000</option>
            <option value="50k+">$50,000+</option>
          </select>
        </div>
      </div>
    </motion.div>
  )

  const renderApplicationForm = () => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-6"
    >
      <div>
        <label className="block text-sm font-medium mb-2">Project Type *</label>
        <select
          name="projectType"
          value={formData.projectType}
          onChange={handleInputChange}
          required
          className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-orange-500 focus:ring-2 focus:ring-orange-200"
        >
          <option value="">Select project type</option>
          <option value="personal">Personal Project</option>
          <option value="startup">Startup MVP</option>
          <option value="small-business">Small Business Application</option>
          <option value="enterprise">Enterprise Application</option>
          <option value="mobile-app">Mobile Application</option>
          <option value="web-app">Web Application</option>
          <option value="desktop-app">Desktop Application</option>
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium mb-2">Target Platforms *</label>
          <select
            name="targetPlatforms"
            value={formData.targetPlatforms}
            onChange={handleInputChange}
            required
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-orange-500 focus:ring-2 focus:ring-orange-200"
          >
            <option value="">Select platforms</option>
            <option value="web">Web Only</option>
            <option value="ios">iOS Only</option>
            <option value="android">Android Only</option>
            <option value="ios-android">iOS & Android</option>
            <option value="web-mobile">Web & Mobile</option>
            <option value="desktop">Desktop</option>
            <option value="all">All Platforms</option>
          </select>
        </div>
        
        <div>
          <label className="block text-sm font-medium mb-2">Expected User Base</label>
          <select
            name="userBase"
            value={formData.userBase}
            onChange={handleInputChange}
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-orange-500 focus:ring-2 focus:ring-orange-200"
          >
            <option value="">Select user base</option>
            <option value="personal">Personal Use</option>
            <option value="small-team">Small Team (10-50)</option>
            <option value="medium-team">Medium Team (50-200)</option>
            <option value="large-team">Large Team (200-1000)</option>
            <option value="enterprise">Enterprise (1000+)</option>
            <option value="public">Public/Consumer</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">Key Features *</label>
        <textarea
          name="features"
          value={formData.features}
          onChange={handleInputChange}
          required
          rows={4}
          className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-orange-500 focus:ring-2 focus:ring-orange-200"
          placeholder="List the key features and functionality you need..."
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium mb-2">Current Technology Stack</label>
          <textarea
            name="currentStack"
            value={formData.currentStack}
            onChange={handleInputChange}
            rows={3}
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-orange-500 focus:ring-2 focus:ring-orange-200"
            placeholder="Existing technologies (if any)..."
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium mb-2">Preferred Technologies</label>
          <textarea
            name="targetStack"
            value={formData.targetStack}
            onChange={handleInputChange}
            rows={3}
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-orange-500 focus:ring-2 focus:ring-orange-200"
            placeholder="Technologies you prefer to use..."
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium mb-2">Timeline *</label>
          <select
            name="timeline"
            value={formData.timeline}
            onChange={handleInputChange}
            required
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-orange-500 focus:ring-2 focus:ring-orange-200"
          >
            <option value="">Select timeline</option>
            <option value="urgent">Urgent (2-4 weeks)</option>
            <option value="fast">Fast (1-2 months)</option>
            <option value="normal">Normal (3-6 months)</option>
            <option value="extended">Extended (6+ months)</option>
          </select>
        </div>
        
        <div>
          <label className="block text-sm font-medium mb-2">Budget *</label>
          <select
            name="budget"
            value={formData.budget}
            onChange={handleInputChange}
            required
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-orange-500 focus:ring-2 focus:ring-orange-200"
          >
            <option value="">Select budget range</option>
            <option value="1k-5k">$1,000 - $5,000</option>
            <option value="5k-15k">$5,000 - $15,000</option>
            <option value="15k-50k">$15,000 - $50,000</option>
            <option value="50k-100k">$50,000 - $100,000</option>
            <option value="100k+">$100,000+</option>
          </select>
        </div>
      </div>
    </motion.div>
  )

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Hero Section */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"
          >
            Consulting Services
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-gray-600 dark:text-gray-300 mb-12"
          >
            Get expert guidance tailored to your specific needs. Choose your consulting type below.
          </motion.p>
        </div>
      </section>

      {/* Consulting Type Selection */}
      {!consultType && (
        <section className="px-6 pb-20">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {consultingTypes.map((type, index) => (
                <motion.div
                  key={type.id}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  onClick={() => setConsultType(type.id)}
                  className="glass-card p-8 cursor-pointer group hover:scale-105 transition-all"
                >
                  <div className="text-5xl mb-4">{type.icon}</div>
                  <h3 className="text-2xl font-bold mb-3 group-hover:text-blue-600 transition-colors">
                    {type.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 mb-6">
                    {type.description}
                  </p>
                  <div className="flex items-center text-blue-600 font-semibold">
                    Get Started
                    <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Consultation Form */}
      {consultType && (
        <section className="px-6 pb-20">
          <div className="max-w-4xl mx-auto">
            <button
              onClick={() => setConsultType('')}
              className="mb-6 flex items-center text-blue-600 hover:text-blue-700 transition-colors"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Back to consulting types
            </button>

            <form onSubmit={handleSubmit}>
              {/* Contact Information */}
              <div className="glass-card p-8 mb-8">
                <h2 className="text-2xl font-bold mb-6">Contact Information</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">Full Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                      placeholder="John Doe"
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
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                      placeholder="john@example.com"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2">Phone Number</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                      placeholder="+1 (555) 123-4567"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2">Company Name</label>
                    <input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                      placeholder="Acme Corporation"
                    />
                  </div>
                  
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium mb-2">Your Role</label>
                    <input
                      type="text"
                      name="role"
                      value={formData.role}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                      placeholder="e.g., CEO, CTO, Project Manager"
                    />
                  </div>
                </div>
              </div>

              {/* Specific Form Based on Consultation Type */}
              <div className="glass-card p-8 mb-8">
                <h2 className="text-2xl font-bold mb-6">
                  {consultingTypes.find(t => t.id === consultType)?.title} Details
                </h2>
                
                {consultType === 'business' && renderBusinessForm()}
                {consultType === 'development' && renderDevelopmentForm()}
                {consultType === 'operations' && renderOperationsForm()}
                {consultType === 'application' && renderApplicationForm()}
              </div>

              {/* Submit Button */}
              <div className="text-center">
                <button
                  type="submit"
                  className="px-8 py-4 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-all transform hover:scale-105"
                >
                  Submit Consultation Request
                </button>
              </div>
            </form>
          </div>
        </section>
      )}
    </div>
  )
}

export default ConsultPage
