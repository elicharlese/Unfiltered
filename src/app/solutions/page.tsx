'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { Rocket, BarChart, MapPin, ArrowRight, Star, TrendingUp } from 'lucide-react'

const SolutionsPage = () => {
  const [activeTab, setActiveTab] = useState<string>('overview')

  const solutions = [
    {
      id: 'app',
      title: 'App Development',
      description: 'Build custom applications with our intelligent app generator',
      icon: <Rocket className="w-8 h-8" />,
      href: '/app',
      features: ['App Generator', 'Real-time Development', 'Multi-platform Support', 'Instant Prototyping'],
      color: 'from-green-500 to-emerald-600',
      stats: { projects: '200+', satisfaction: '99%' }
    },
    {
      id: 'dashboard',
      title: 'Dashboard Analytics',
      description: 'Real-time data insights and business intelligence',
      icon: <BarChart className="w-8 h-8" />,
      href: '/dashboard',
      features: ['Real-time Analytics', 'Custom Dashboards', 'Data Visualization', 'Performance Metrics'],
      color: 'from-green-500 to-teal-600',
      stats: { projects: '150+', satisfaction: '98%' }
    },
    {
      id: 'gis',
      title: 'GIS Mapping',
      description: 'Geographic information systems and location intelligence',
      icon: <MapPin className="w-8 h-8" />,
      href: '/gis',
      features: ['Interactive Maps', 'Location Analytics', 'Spatial Data', 'Geographic Insights'],
      color: 'from-orange-500 to-red-600',
      stats: { projects: '100+', satisfaction: '97%' }
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Hero Section */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl font-bold mb-6 bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent"
          >
            Business Solutions
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-gray-600 dark:text-gray-300 mb-12 max-w-3xl mx-auto"
          >
            Comprehensive solutions for modern businesses. From app development to data analytics and geographic intelligence.
          </motion.p>
        </div>
      </section>

      {/* Solutions Grid */}
      <section className="px-6 pb-20">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {solutions.map((solution, index) => (
              <motion.div
                key={solution.id}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="group relative"
              >
                <div className="relative glass-card p-8 h-full hover:shadow-2xl transition-all duration-300">
                  {/* Gradient Background */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${solution.color} opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity duration-300`}></div>
                  
                  {/* Content */}
                  <div className="relative z-10">
                    <div className={`inline-flex p-3 rounded-lg bg-gradient-to-br ${solution.color} text-white mb-6`}>
                      {solution.icon}
                    </div>
                    
                    <h3 className="text-2xl font-bold mb-4 text-foreground group-hover:text-primary transition-colors">
                      {solution.title}
                    </h3>
                    
                    <p className="text-gray-600 dark:text-gray-300 mb-6">
                      {solution.description}
                    </p>
                    
                    <div className="space-y-3 mb-6">
                      {solution.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                          <div className="w-1.5 h-1.5 bg-primary rounded-full mr-3"></div>
                          {feature}
                        </div>
                      ))}
                    </div>
                    
                    {/* Stats */}
                    <div className="grid grid-cols-2 gap-4 mb-6">
                      <div className="text-center p-3 bg-accent/30 rounded-lg">
                        <div className="text-lg font-bold text-primary">{solution.stats.projects}</div>
                        <div className="text-xs text-muted-foreground">Projects</div>
                      </div>
                      <div className="text-center p-3 bg-accent/30 rounded-lg">
                        <div className="text-lg font-bold text-primary">{solution.stats.satisfaction}</div>
                        <div className="text-xs text-muted-foreground">Satisfaction</div>
                      </div>
                    </div>
                    
                    <Link
                      href={solution.href}
                      className="inline-flex items-center space-x-2 text-primary font-medium hover:text-primary/80 transition-colors group"
                    >
                      <span>Explore Solution</span>
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="px-6 pb-20">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold mb-4">Why Choose Our Solutions?</h2>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              Industry-leading features that drive business success
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: <TrendingUp className="w-6 h-6" />,
                title: 'Scalable Growth',
                description: 'Solutions that grow with your business'
              },
              {
                icon: <Star className="w-6 h-6" />,
                title: 'Proven Results',
                description: 'Track record of successful implementations'
              },
              {
                icon: <Rocket className="w-6 h-6" />,
                title: 'Fast Deployment',
                description: 'Quick setup and immediate value'
              },
              {
                icon: <BarChart className="w-6 h-6" />,
                title: 'Data-Driven',
                description: 'Analytics and insights for better decisions'
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="glass-card p-6 text-center"
              >
                <div className="inline-flex p-3 bg-primary/10 rounded-lg text-primary mb-4">
                  {feature.icon}
                </div>
                <h3 className="font-semibold mb-2">{feature.title}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 pb-20">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="glass-card p-12 text-center"
          >
            <h2 className="text-3xl font-bold mb-4">Ready to Transform Your Business?</h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">
              Get started with our solutions and see immediate results
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/auth"
                className="inline-flex items-center justify-center px-8 py-3 bg-primary text-primary-foreground rounded-full hover:bg-primary/90 transition-colors font-medium"
              >
                Get Started Now
              </Link>
              <Link
                href="/consult"
                className="inline-flex items-center justify-center px-8 py-3 border border-border rounded-full hover:bg-accent transition-colors font-medium"
              >
                Schedule Consultation
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default SolutionsPage
