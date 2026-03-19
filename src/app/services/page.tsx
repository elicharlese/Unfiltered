'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

export default function Services() {
  const [activeCategory, setActiveCategory] = useState('all')

  const services = [
    {
      category: 'development',
      title: 'Website Development',
      description: 'Custom-built websites with modern design and cutting-edge technology',
      icon: '🌐',
      price: '$1,500 - $10,000',
      features: [
        'Responsive design',
        'SEO optimization',
        'Content management system',
        'Performance optimization',
      ],
    },
    {
      category: 'development',
      title: 'Application Development',
      description: 'Mobile and desktop applications tailored to your business needs',
      icon: '📱',
      price: '$2,500 - $20,000',
      features: [
        'Cross-platform compatibility',
        'Native mobile apps',
        'Web applications',
        'API integration',
      ],
    },
    {
      category: 'development',
      title: 'E-commerce Development',
      description: 'Complete online store solutions with payment processing and inventory management',
      icon: '🛍️',
      price: '$3,000 - $15,000',
      features: [
        'Secure payment gateways',
        'Inventory management',
        'Order tracking',
        'Analytics dashboard',
      ],
    },
    {
      category: 'business',
      title: 'Business Strategy',
      description: 'Strategic planning and business development consulting',
      icon: '📈',
      price: '$500 - $5,000',
      features: [
        'Market research',
        'Competitor analysis',
        'Business model development',
        'Growth strategy',
      ],
    },
    {
      category: 'business',
      title: 'Digital Marketing',
      description: 'Comprehensive digital marketing strategies to grow your online presence',
      icon: '🚀',
      price: '$300 - $3,000',
      features: [
        'Social media marketing',
        'Content strategy',
        'Email marketing',
        'Analytics and reporting',
      ],
    },
    {
      category: 'business',
      title: 'Brand Development',
      description: 'Creating and refining your brand identity for maximum impact',
      icon: '🎨',
      price: '$800 - $8,000',
      features: [
        'Brand strategy',
        'Visual identity design',
        'Brand guidelines',
        'Marketing materials',
      ],
    },
    {
      category: 'operations',
      title: 'Process Optimization',
      description: 'Streamlining your business operations for maximum efficiency',
      icon: '⚙️',
      price: '$400 - $4,000',
      features: [
        'Workflow analysis',
        'Process automation',
        'Efficiency improvements',
        'Cost reduction',
      ],
    },
    {
      category: 'operations',
      title: 'Supply Chain Management',
      description: 'Optimizing your supply chain and logistics operations',
      icon: '🚚',
      price: '$600 - $6,000',
      features: [
        'Supply chain analysis',
        'Inventory management',
        'Logistics optimization',
        'Vendor management',
      ],
    },
    {
      category: 'operations',
      title: 'Project Management',
      description: 'Professional project management services for complex initiatives',
      icon: '📋',
      price: '$500 - $5,000',
      features: [
        'Project planning',
        'Risk management',
        'Resource allocation',
        'Progress tracking',
      ],
    },
  ]

  const categories = [
    { value: 'all', label: 'All Services' },
    { value: 'development', label: 'Development' },
    { value: 'business', label: 'Business Development' },
    { value: 'operations', label: 'Operations' },
  ]

  const filteredServices = activeCategory === 'all' 
    ? services 
    : services.filter(service => service.category === activeCategory)

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Hero Section */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"
          >
            Business System Services
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-gray-600 dark:text-gray-300 mb-12 max-w-3xl mx-auto"
          >
            Modular services designed to architect your business operating system. From strategy to execution, we build the systems that scale.
          </motion.p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 px-6 border-t border-gray-200 dark:border-gray-800">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category.value}
                onClick={() => setActiveCategory(category.value)}
                className={`px-6 py-2 rounded-full font-medium transition-all ${
                  activeCategory === category.value
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                    : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700 hover:border-blue-500 dark:hover:border-blue-500'
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredServices.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card interactive>
                  <CardHeader>
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-2xl mb-6">
                      {service.icon}
                    </div>
                    <CardTitle className="text-2xl text-gray-900 dark:text-white">
                      {service.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 dark:text-gray-400 mb-6">
                      {service.description}
                    </p>
                    <div className="mb-6">
                      <div className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-2">
                        {service.price}
                      </div>
                      <div className="text-sm text-gray-500 dark:text-gray-500">
                        Starting from
                      </div>
                    </div>
                    <ul className="space-y-2 mb-8">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center">
                          <svg className="w-5 h-5 text-green-500 mr-2" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                          </svg>
                          <span className="text-gray-700 dark:text-gray-300">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <Link href={`/checkout/billing?package=${encodeURIComponent(service.title)}`}>
                      <Button className="w-full">
                        Purchase Now
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {filteredServices.length === 0 && (
            <div className="text-center py-24">
              <div className="text-6xl mb-4">📭</div>
              <h3 className="text-2xl font-bold mb-2 text-gray-900 dark:text-white">
                No services found
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Try selecting a different category
              </p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 relative overflow-hidden bg-gradient-to-br from-blue-600 to-purple-600">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
        </div>
        
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-blue-100 mb-12 max-w-2xl mx-auto">
            Contact us today to discuss how our services can help transform your business
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/book">
              <Button buttonSize="xl" className="bg-white text-blue-600 hover:shadow-2xl hover:shadow-white/50">
                Book a Consultation
              </Button>
            </Link>
            <Link href="/contact">
              <Button variant="outline" buttonSize="xl" className="border-2 border-white text-white hover:bg-white hover:text-blue-600">
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
