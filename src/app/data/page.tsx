'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'

const DataPage = () => {
  const [activeTab, setActiveTab] = useState('services')
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    serviceType: '',
    dataVolume: '',
    dataTypes: '',
    currentSystems: '',
    goals: '',
    timeline: '',
    budget: ''
  })

  const dataServices = [
    {
      id: 'preprocessing',
      title: 'Data Pre-processing',
      description: 'Clean, transform, and prepare your data for analysis and modeling',
      icon: '🧹',
      features: ['Data Cleaning', 'Missing Value Handling', 'Outlier Detection', 'Data Transformation'],
      price: 'Starting at $3,000'
    },
    {
      id: 'database',
      title: 'Database Management',
      description: 'Design, implement, and maintain robust database systems',
      icon: '🗄️',
      features: ['Database Design', 'Performance Optimization', 'Security Implementation', 'Backup Solutions'],
      price: 'Starting at $5,000'
    },
    {
      id: 'analysis',
      title: 'Data Analysis',
      description: 'Extract insights and patterns from your data using advanced analytics',
      icon: '📊',
      features: ['Statistical Analysis', 'Trend Analysis', 'Predictive Modeling', 'Report Generation'],
      price: 'Starting at $4,000'
    },
    {
      id: 'spatial',
      title: 'Spatial Services',
      description: 'Geographic data analysis, mapping, and location intelligence',
      icon: '🗺️',
      features: ['GIS Analysis', 'Spatial Modeling', 'Mapping Solutions', 'Location Intelligence'],
      price: 'Starting at $6,000'
    }
  ]

  const databaseTypes = [
    { name: 'PostgreSQL', description: 'Powerful open-source relational database', icon: '🐘' },
    { name: 'MySQL', description: 'Popular open-source database for web applications', icon: '🐬' },
    { name: 'MongoDB', description: 'Flexible NoSQL document database', icon: '🍃' },
    { name: 'Redis', description: 'In-memory data structure store', icon: '⚡' },
    { name: 'Elasticsearch', description: 'Distributed search and analytics engine', icon: '🔍' },
    { name: 'Snowflake', description: 'Cloud data platform', icon: '❄️' }
  ]

  const dataTools = [
    { name: 'Python', description: 'Data analysis and machine learning', icon: '🐍' },
    { name: 'R', description: 'Statistical computing and graphics', icon: '📈' },
    { name: 'SQL', description: 'Database querying and management', icon: '🗃️' },
    { name: 'Tableau', description: 'Business intelligence and visualization', icon: '📊' },
    { name: 'Power BI', description: 'Interactive data visualization', icon: '📈' },
    { name: 'Excel', description: 'Spreadsheet analysis and reporting', icon: '📊' }
  ]

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Data services form submitted:', formData)
    alert('Thank you for your interest! We will contact you within 24 hours.')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Hero Section */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl font-bold mb-6 bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent"
          >
            Data Services & Analytics
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-gray-600 dark:text-gray-300 mb-12"
          >
            Transform your raw data into actionable insights with our comprehensive data services
          </motion.p>
        </div>
      </section>

      {/* Navigation Tabs */}
      <section className="px-6 mb-12">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-wrap justify-center gap-4">
            {[
              { id: 'services', name: 'Services' },
              { id: 'database', name: 'Database Management' },
              { id: 'tools', name: 'Tools & Technologies' },
              { id: 'consultation', name: 'Get Consultation' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-3 rounded-full transition-all ${
                  activeTab === tab.id
                    ? 'bg-green-600 text-white shadow-lg'
                    : 'glass-card hover:bg-white/10'
                }`}
              >
                {tab.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Services Tab */}
      {activeTab === 'services' && (
        <section className="px-6 pb-20">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {dataServices.map((service, index) => (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  className="glass-card p-8 group"
                >
                  <div className="text-5xl mb-4">{service.icon}</div>
                  
                  <h3 className="text-2xl font-bold mb-3 group-hover:text-green-600 transition-colors">
                    {service.title}
                  </h3>
                  
                  <p className="text-gray-600 dark:text-gray-300 mb-6">
                    {service.description}
                  </p>
                  
                  <div className="mb-6">
                    <h4 className="font-semibold mb-2">Key Services:</h4>
                    <ul className="space-y-1">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center text-sm text-gray-600 dark:text-gray-300">
                          <svg className="w-4 h-4 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-green-600 font-semibold">{service.price}</span>
                    <Link
                      href="/consult"
                      className="px-4 py-2 bg-green-600 text-white rounded-full hover:bg-green-700 transition-colors"
                    >
                      Learn More
                    </Link>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Database Management Tab */}
      {activeTab === 'database' && (
        <section className="px-6 pb-20">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl font-bold mb-4">Database Management Solutions</h2>
              <p className="text-lg text-gray-600 dark:text-gray-300">
                We work with all major database technologies to provide optimal solutions for your data needs
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {databaseTypes.map((db, index) => (
                <motion.div
                  key={db.name}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  className="glass-card p-6 text-center group"
                >
                  <div className="text-4xl mb-4">{db.icon}</div>
                  <h3 className="text-xl font-bold mb-2 group-hover:text-green-600 transition-colors">
                    {db.name}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 text-sm">
                    {db.description}
                  </p>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="mt-12 glass-card p-8"
            >
              <h3 className="text-2xl font-bold mb-6">Database Services Include:</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold mb-3 text-green-600">Design & Architecture</h4>
                  <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                    <li>• Schema design and optimization</li>
                    <li>• Data modeling and normalization</li>
                    <li>• Performance tuning and indexing</li>
                    <li>• Scalability planning</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-3 text-green-600">Maintenance & Support</h4>
                  <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                    <li>• Regular backups and recovery</li>
                    <li>• Security hardening</li>
                    <li>• Monitoring and alerting</li>
                    <li>• Migration and upgrades</li>
                  </ul>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      )}

      {/* Tools & Technologies Tab */}
      {activeTab === 'tools' && (
        <section className="px-6 pb-20">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl font-bold mb-4">Tools & Technologies</h2>
              <p className="text-lg text-gray-600 dark:text-gray-300">
                We leverage cutting-edge tools to deliver comprehensive data solutions
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {dataTools.map((tool, index) => (
                <motion.div
                  key={tool.name}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  className="glass-card p-6 text-center group"
                >
                  <div className="text-4xl mb-4">{tool.icon}</div>
                  <h3 className="text-xl font-bold mb-2 group-hover:text-green-600 transition-colors">
                    {tool.name}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 text-sm">
                    {tool.description}
                  </p>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="mt-12 glass-card p-8"
            >
              <h3 className="text-2xl font-bold mb-6">Our Data Process</h3>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="text-center">
                  <div className="w-16 h-16 bg-green-600 text-white rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-bold">1</span>
                  </div>
                  <h4 className="font-semibold mb-2">Data Collection</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-300">Gather and consolidate data from various sources</p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-green-600 text-white rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-bold">2</span>
                  </div>
                  <h4 className="font-semibold mb-2">Data Cleaning</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-300">Process and clean data for analysis</p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-green-600 text-white rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-bold">3</span>
                  </div>
                  <h4 className="font-semibold mb-2">Analysis</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-300">Apply analytical techniques and models</p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-green-600 text-white rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-bold">4</span>
                  </div>
                  <h4 className="font-semibold mb-2">Visualization</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-300">Create insights and actionable reports</p>
                </div>
              </div>
            </motion.div>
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
              <h2 className="text-3xl font-bold mb-4">Get Data Consultation</h2>
              <p className="text-lg text-gray-600 dark:text-gray-300">
                Tell us about your data needs and we'll provide tailored solutions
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
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-green-500 focus:ring-2 focus:ring-blue-200"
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
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-green-500 focus:ring-2 focus:ring-blue-200"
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
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-green-500 focus:ring-2 focus:ring-blue-200"
                    placeholder="Acme Corporation"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Service Type *</label>
                  <select
                    name="serviceType"
                    value={formData.serviceType}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-green-500 focus:ring-2 focus:ring-blue-200"
                  >
                    <option value="">Select a service</option>
                    {dataServices.map((service) => (
                      <option key={service.id} value={service.id}>
                        {service.title}
                      </option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Data Volume</label>
                  <select
                    name="dataVolume"
                    value={formData.dataVolume}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-green-500 focus:ring-2 focus:ring-blue-200"
                  >
                    <option value="">Select data volume</option>
                    <option value="small">Small (GB scale)</option>
                    <option value="medium">Medium (TB scale)</option>
                    <option value="large">Large (PB scale)</option>
                    <option value="enterprise">Enterprise (PB+ scale)</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Data Types</label>
                  <input
                    type="text"
                    name="dataTypes"
                    value={formData.dataTypes}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-green-500 focus:ring-2 focus:ring-blue-200"
                    placeholder="e.g., Customer data, Sales data, Sensor data"
                  />
                </div>
              </div>

              <div className="mt-6">
                <label className="block text-sm font-medium mb-2">Current Systems</label>
                <textarea
                  name="currentSystems"
                  value={formData.currentSystems}
                  onChange={handleInputChange}
                  rows={3}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-green-500 focus:ring-2 focus:ring-blue-200"
                  placeholder="Describe your current data systems and infrastructure..."
                />
              </div>

              <div className="mt-6">
                <label className="block text-sm font-medium mb-2">Goals & Objectives *</label>
                <textarea
                  name="goals"
                  value={formData.goals}
                  onChange={handleInputChange}
                  required
                  rows={4}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-green-500 focus:ring-2 focus:ring-blue-200"
                  placeholder="What do you hope to achieve with your data project?"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                <div>
                  <label className="block text-sm font-medium mb-2">Timeline</label>
                  <select
                    name="timeline"
                    value={formData.timeline}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-green-500 focus:ring-2 focus:ring-blue-200"
                  >
                    <option value="">Select timeline</option>
                    <option value="urgent">Urgent (within 1 month)</option>
                    <option value="short">Short-term (1-3 months)</option>
                    <option value="medium">Medium-term (3-6 months)</option>
                    <option value="long">Long-term (6+ months)</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Budget</label>
                  <select
                    name="budget"
                    value={formData.budget}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-green-500 focus:ring-2 focus:ring-blue-200"
                  >
                    <option value="">Select budget range</option>
                    <option value="5k-10k">$5,000 - $10,000</option>
                    <option value="10k-25k">$10,000 - $25,000</option>
                    <option value="25k-50k">$25,000 - $50,000</option>
                    <option value="50k+">$50,000+</option>
                  </select>
                </div>
              </div>

              <div className="mt-8 text-center">
                <button
                  type="submit"
                  className="px-8 py-4 bg-green-600 text-white rounded-full hover:bg-green-700 transition-all transform hover:scale-105"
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

export default DataPage
