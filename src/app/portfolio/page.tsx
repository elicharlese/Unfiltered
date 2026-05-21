'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'

export default function Portfolio() {
  const [activeService, setActiveService] = useState('strategy')

  const services = [
    {
      id: 'strategy',
      title: 'Strategic Planning',
      description: 'Transform your vision into actionable roadmaps with data-driven insights and market analysis.',
      features: ['Market Research & Analysis', 'Growth Strategy Development', 'Competitive Intelligence', 'Performance Metrics']
    },
    {
      id: 'operations',
      title: 'Operations Excellence',
      description: 'Optimize your business processes for maximum efficiency and scalability.',
      features: ['Process Optimization', 'Workflow Automation', 'Resource Allocation', 'Quality Management']
    },
    {
      id: 'technology',
      title: 'Technology Integration',
      description: 'Leverage cutting-edge technology solutions to drive digital transformation.',
      features: ['System Architecture', 'Digital Transformation', 'Cloud Migration', 'Data Analytics']
    },
    {
      id: 'leadership',
      title: 'Leadership Development',
      description: 'Build high-performing teams and cultivate exceptional leadership capabilities.',
      features: ['Executive Coaching', 'Team Building', 'Change Management', 'Talent Development']
    }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <motion.section 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="relative bg-gradient-to-br from-green-50 via-white to-emerald-50 py-20 lg:py-32"
      >
        <div className="max-w-7xl mx-auto px-6">
          <motion.div 
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-5xl lg:text-6xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent mb-6">
              Unfiltered Consulting Portfolio
            </h1>
            <p className="text-2xl text-gray-600 dark:text-gray-300 mb-8">
              Elevate Your Business to Excellence
            </p>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-12">
              We partner with ambitious leaders to transform challenges into opportunities, 
              complexity into clarity, and potential into performance. Your success is our blueprint.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-8 py-3 bg-green-600 text-white rounded-full hover:bg-green-700 transition-colors">
                Schedule Consultation
              </button>
              <button className="px-8 py-3 border border-green-600 text-green-600 rounded-full hover:bg-green-50 transition-colors">
                View Our Work
              </button>
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* Services Section */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="py-20 bg-white"
      >
        <div className="max-w-7xl mx-auto px-6">
          <motion.div 
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Services</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Comprehensive consulting solutions tailored to your unique business challenges
            </p>
          </motion.div>
          
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {services.map((service) => (
              <button
                key={service.id}
                className={`px-6 py-3 rounded-full transition-all ${
                  activeService === service.id 
                    ? 'bg-green-600 text-white' 
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
                onClick={() => setActiveService(service.id)}
              >
                {service.title}
              </button>
            ))}
          </div>

          <div className="max-w-4xl mx-auto">
            {services.map((service) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ 
                  opacity: activeService === service.id ? 1 : 0,
                  y: activeService === service.id ? 0 : 20
                }}
                className={`${activeService === service.id ? 'block' : 'hidden'}`}
              >
                <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl p-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</h3>
                  <p className="text-lg text-gray-600 mb-6">{service.description}</p>
                  <ul className="space-y-3">
                    {service.features.map((feature, index) => (
                      <li key={index} className="flex items-center">
                        <div className="w-2 h-2 bg-green-600 rounded-full mr-3"></div>
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Approach Section */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="py-20 bg-gray-50"
      >
        <div className="max-w-7xl mx-auto px-6">
          <motion.div 
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Approach</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              How we deliver exceptional results for our clients
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                number: '01',
                title: 'Discover',
                description: 'We dive deep into your business to understand your unique challenges, opportunities, and objectives.'
              },
              {
                number: '02',
                title: 'Design',
                description: 'We craft tailored strategies and solutions that align with your vision and drive measurable results.'
              },
              {
                number: '03',
                title: 'Deploy',
                description: 'We implement solutions with precision, ensuring seamless integration and minimal disruption.'
              },
              {
                number: '04',
                title: 'Deliver',
                description: 'We measure success through tangible outcomes and continuous optimization for sustained growth.'
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ y: 30, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl font-bold text-green-600 mb-4">{item.number}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* CTA Section */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="py-20 bg-gradient-to-r from-green-600 to-emerald-600"
      >
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-white mb-6">Ready to Transform Your Business?</h2>
            <p className="text-xl text-green-100 mb-8 max-w-2xl mx-auto">
              Let's discuss how Unfiltered Consulting can help you achieve your goals and unlock your full potential.
            </p>
            <button className="px-8 py-3 bg-white text-green-600 rounded-full hover:bg-gray-50 transition-colors font-semibold">
              Get Started Today
            </button>
          </motion.div>
        </div>
      </motion.section>
    </div>
  )
}
