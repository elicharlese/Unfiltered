'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'

export default function App() {
  const [activeSection, setActiveSection] = useState('generator')

  const sections = [
    { value: 'generator', label: 'App Generator', icon: '⚙️' },
    { value: 'consulting', label: 'Consulting', icon: '💼' },
    { value: 'development', label: 'Development', icon: '💻' },
    { value: 'operations', label: 'Operations', icon: '📊' },
    { value: 'templates', label: 'Templates', icon: '📋' },
    { value: 'database', label: 'Database', icon: '🗄️' },
  ]

  const templates = [
    {
      name: 'E-commerce Platform',
      category: 'Web',
      description: 'Complete online store with payment integration',
      icon: '🛍️',
    },
    {
      name: 'Task Management App',
      category: 'Productivity',
      description: 'Team collaboration and task tracking',
      icon: '📝',
    },
    {
      name: 'Analytics Dashboard',
      category: 'Data',
      description: 'Real-time data visualization and reporting',
      icon: '📈',
    },
    {
      name: 'CRM System',
      category: 'Business',
      description: 'Customer relationship management solution',
      icon: '👥',
    },
  ]

  const spreadsheets = [
    {
      name: 'Financial Analysis',
      category: 'Finance',
      description: 'Comprehensive financial modeling template',
      icon: '💰',
    },
    {
      name: 'Project Timeline',
      category: 'Project Management',
      description: 'Gantt chart and project tracking',
      icon: '📅',
    },
    {
      name: 'Inventory Management',
      category: 'Operations',
      description: 'Stock tracking and management system',
      icon: '📦',
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Hero Section */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent"
          >
            App & Development Hub
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto"
          >
            Everything you need to build, manage, and scale your applications. From app generators to consulting services, templates, and database management.
          </motion.p>
        </div>
      </section>

      {/* Navigation Tabs */}
      <section className="py-8 px-6 border-t border-gray-200 dark:border-gray-800">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {sections.map((section) => (
              <button
                key={section.value}
                onClick={() => setActiveSection(section.value)}
                className={`flex items-center px-6 py-3 rounded-full font-medium transition-all ${
                  activeSection === section.value
                    ? 'bg-gradient-to-r from-green-600 to-emerald-600 text-white shadow-lg'
                    : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700 hover:border-green-500 dark:hover:border-green-500'
                }`}
              >
                <span className="text-2xl mr-3">{section.icon}</span>
                {section.label}
              </button>
            ))}
          </div>

          {/* App Generator Section */}
          {activeSection === 'generator' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-card p-8"
            >
              <h3 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">
                App Generator
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
                Generate custom applications quickly and easily with our app generator. Choose from various templates and configurations to get started.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h4 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">
                    Choose a Template
                  </h4>
                  <div className="space-y-3">
                    {templates.map((template, index) => (
                      <div
                        key={index}
                        className="p-4 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 hover:border-green-500 dark:hover:border-green-500 transition-colors"
                      >
                        <div className="flex items-center">
                          <span className="text-2xl mr-4">{template.icon}</span>
                          <div>
                            <div className="font-semibold text-gray-900 dark:text-white">
                              {template.name}
                            </div>
                            <div className="text-sm text-gray-600 dark:text-gray-400">
                              {template.category}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">
                    Configuration
                  </h4>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Project Name *
                      </label>
                      <input
                        type="text"
                        required
                        className="w-full px-4 py-2 rounded-lg bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400"
                        placeholder="Enter project name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Technology Stack *
                      </label>
                      <select
                        required
                        className="w-full px-4 py-2 rounded-lg bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400"
                      >
                        <option value="">Select technology stack</option>
                        <option value="react">React</option>
                        <option value="vue">Vue.js</option>
                        <option value="angular">Angular</option>
                        <option value="nextjs">Next.js</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Database *
                      </label>
                      <select
                        required
                        className="w-full px-4 py-2 rounded-lg bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400"
                      >
                        <option value="">Select database</option>
                        <option value="mongodb">MongoDB</option>
                        <option value="postgresql">PostgreSQL</option>
                        <option value="mysql">MySQL</option>
                        <option value="firebase">Firebase</option>
                      </select>
                    </div>
                    <button
                        className="w-full px-6 py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-full font-semibold hover:shadow-lg hover:shadow-green-500/50 transition-all"
                    >
                      Generate App
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Consulting Section */}
          {activeSection === 'consulting' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-card p-8"
            >
              <h3 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">
                Consulting Services
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  {
                    title: 'Business Strategy',
                    description: 'Strategic planning and business development',
                    icon: '📈',
                  },
                  {
                    title: 'Technology Consulting',
                    description: 'Technology roadmap and architecture design',
                    icon: '🔧',
                  },
                  {
                    title: 'Digital Transformation',
                    description: 'Modernization and process optimization',
                    icon: '🚀',
                  },
                ].map((service, index) => (
                  <div
                    key={index}
                    className="p-6 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 hover:border-green-500 dark:hover:border-green-500 transition-colors"
                  >
                    <div className="text-3xl mb-4">{service.icon}</div>
                    <div className="font-semibold text-lg mb-2 text-gray-900 dark:text-white">
                      {service.title}
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      {service.description}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Development Section */}
          {activeSection === 'development' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-card p-8"
            >
              <h3 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">
                Development Services
              </h3>
              <div className="space-y-6">
                {[
                  {
                    title: 'Web Development',
                    description: 'Custom websites and web applications',
                    features: ['Responsive design', 'SEO optimization', 'CMS integration'],
                  },
                  {
                    title: 'Mobile Development',
                    description: 'Native and cross-platform mobile apps',
                    features: ['iOS', 'Android', 'React Native', 'Flutter'],
                  },
                  {
                    title: 'API Development',
                    description: 'RESTful and GraphQL API services',
                    features: ['API design', 'Documentation', 'Testing'],
                  },
                ].map((service, index) => (
                  <div key={index} className="p-6 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
                    <div className="flex justify-between items-start mb-4">
                      <div className="font-semibold text-lg text-gray-900 dark:text-white">
                        {service.title}
                      </div>
                      <Link
                        href="/book"
                        className="text-green-600 dark:text-green-400 hover:text-green-700 dark:hover:text-green-300 text-sm"
                      >
                        Learn more →
                      </Link>
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                      {service.description}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {service.features.map((feature, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 text-xs rounded-full"
                        >
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Operations Section */}
          {activeSection === 'operations' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-card p-8"
            >
              <h3 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">
                Operations Management
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h4 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">
                    Process Optimization
                  </h4>
                  <ul className="space-y-3 text-gray-600 dark:text-gray-400">
                    <li className="flex items-start">
                      <span className="text-green-500 mr-3">✓</span>
                      <span>Workflow analysis and improvement</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-green-500 mr-3">✓</span>
                      <span>Automation opportunities identification</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-green-500 mr-3">✓</span>
                      <span>Performance metrics and KPIs</span>
                    </li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">
                    Infrastructure Management
                  </h4>
                  <ul className="space-y-3 text-gray-600 dark:text-gray-400">
                    <li className="flex items-start">
                      <span className="text-green-500 mr-3">✓</span>
                      <span>Cloud architecture design</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-green-500 mr-3">✓</span>
                      <span>DevOps practices implementation</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-green-500 mr-3">✓</span>
                      <span>Monitoring and performance optimization</span>
                    </li>
                  </ul>
                </div>
              </div>
            </motion.div>
          )}

          {/* Templates Section */}
          {activeSection === 'templates' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-card p-8"
            >
              <h3 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">
                Templates & Resources
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h4 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">
                    Application Templates
                  </h4>
                  <div className="space-y-3">
                    {templates.map((template, index) => (
                      <div
                        key={index}
                        className="p-4 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 hover:border-green-500 dark:hover:border-green-500 transition-colors"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center">
                            <span className="text-2xl mr-4">{template.icon}</span>
                            <div>
                              <div className="font-semibold text-gray-900 dark:text-white">
                                {template.name}
                              </div>
                              <div className="text-sm text-gray-600 dark:text-gray-400">
                                {template.category}
                              </div>
                            </div>
                          </div>
                          <button className="text-green-600 dark:text-green-400 hover:text-green-700 dark:hover:text-green-300">
                            Download
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">
                    Spreadsheets & Documents
                  </h4>
                  <div className="space-y-3">
                    {spreadsheets.map((spreadsheet, index) => (
                      <div
                        key={index}
                        className="p-4 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 hover:border-green-500 dark:hover:border-green-500 transition-colors"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center">
                            <span className="text-2xl mr-4">{spreadsheet.icon}</span>
                            <div>
                              <div className="font-semibold text-gray-900 dark:text-white">
                                {spreadsheet.name}
                              </div>
                              <div className="text-sm text-gray-600 dark:text-gray-400">
                                {spreadsheet.category}
                              </div>
                            </div>
                          </div>
                          <button className="text-green-600 dark:text-green-400 hover:text-green-700 dark:hover:text-green-300">
                            Download
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Database Section */}
          {activeSection === 'database' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-card p-8"
            >
              <h3 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">
                Database Management
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h4 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">
                    Database Services
                  </h4>
                  <div className="space-y-3">
                    {[
                      {
                        title: 'Database Design',
                        description: 'Schema design and optimization',
                        icon: '🎨',
                      },
                      {
                        title: 'Performance Tuning',
                        description: 'Query optimization and indexing',
                        icon: '⚡',
                      },
                      {
                        title: 'Backup & Recovery',
                        description: 'Data protection and disaster recovery',
                        icon: '💾',
                      },
                      {
                        title: 'Migration',
                        description: 'Database migration and modernization',
                        icon: '🚚',
                      },
                    ].map((service, index) => (
                      <div
                        key={index}
                        className="p-4 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 hover:border-green-500 dark:hover:border-green-500 transition-colors"
                      >
                        <div className="flex items-center">
                          <span className="text-2xl mr-4">{service.icon}</span>
                          <div>
                            <div className="font-semibold text-gray-900 dark:text-white">
                              {service.title}
                            </div>
                            <div className="text-sm text-gray-600 dark:text-gray-400">
                              {service.description}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">
                    Database Solutions
                  </h4>
                  <div className="space-y-3">
                    {[
                      {
                        name: 'Relational Databases',
                        description: 'PostgreSQL, MySQL, SQL Server',
                        icon: '🗄️',
                      },
                      {
                        name: 'NoSQL Databases',
                        description: 'MongoDB, Cassandra, Redis',
                        icon: '📦',
                      },
                      {
                        name: 'Cloud Databases',
                        description: 'AWS RDS, Azure SQL, GCP Cloud SQL',
                        icon: '☁️',
                      },
                      {
                        name: 'Data Warehouses',
                        description: 'Snowflake, BigQuery, Redshift',
                        icon: '🏢',
                      },
                    ].map((solution, index) => (
                      <div
                        key={index}
                        className="p-4 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 hover:border-green-500 dark:hover:border-green-500 transition-colors"
                      >
                        <div className="flex items-center">
                          <span className="text-2xl mr-4">{solution.icon}</span>
                          <div>
                            <div className="font-semibold text-gray-900 dark:text-white">
                              {solution.name}
                            </div>
                            <div className="text-sm text-gray-600 dark:text-gray-400">
                              {solution.description}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 relative overflow-hidden bg-gradient-to-br from-green-600 to-emerald-600">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
        </div>
        
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-green-100 mb-12 max-w-2xl mx-auto">
            Choose your path: book a consultation, explore our services, or download our one-pager
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/book"
              className="px-8 py-4 bg-white text-green-600 rounded-full font-semibold hover:shadow-2xl hover:shadow-white/50 transition-all transform hover:-translate-y-1"
            >
              Book a Consultation
            </Link>
            <Link
              href="/services"
              className="px-8 py-4 bg-transparent text-white rounded-full font-semibold border-2 border-white hover:bg-white hover:text-green-600 transition-all"
            >
              View Services
            </Link>
            <Link
              href="/one-pager.pdf"
              className="px-8 py-4 bg-transparent text-white rounded-full font-semibold border-2 border-white hover:bg-white hover:text-green-600 transition-all"
            >
              Download One-Pager
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
