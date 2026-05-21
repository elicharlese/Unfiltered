'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { useECommerce } from '@/contexts/ECommerceContext'

export default function Consult() {
  const [activeTab, setActiveTab] = useState('overview')
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    service: '',
    message: '',
    phone: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const { addToCart } = useECommerce()
  const [addedToCart, setAddedToCart] = useState<string | null>(null)

  const consultationServices = [
    {
      icon: '🎯',
      title: 'Business Strategy',
      description: 'Align your business goals with actionable strategies tailored to your industry',
      duration: '60 min',
      price: '$250',
      features: [
        'Market analysis',
        'Competitive positioning',
        'Growth roadmap',
        'Risk assessment',
      ],
    },
    {
      icon: '💼',
      title: 'Financial Planning',
      description: 'Comprehensive financial planning and cash flow optimization solutions',
      duration: '90 min',
      price: '$350',
      features: [
        'Budget planning',
        'Cash flow analysis',
        'Investment strategy',
        'Tax optimization',
      ],
    },
    {
      icon: '🚀',
      title: 'Growth Acceleration',
      description: 'Scale your business with proven growth strategies and implementation support',
      duration: '120 min',
      price: '$500',
      features: [
        'Growth audit',
        'Market expansion',
        'Sales strategy',
        'Operational scaling',
      ],
    },
    {
      icon: '🔄',
      title: 'Digital Transformation',
      description: 'Modernize your business operations with technology and process optimization',
      duration: '120 min',
      price: '$500',
      features: [
        'Technology audit',
        'Process automation',
        'System integration',
        'Change management',
      ],
    },
    {
      icon: '👥',
      title: 'Leadership Coaching',
      description: 'Develop leadership skills and organizational effectiveness through expert coaching',
      duration: '60 min',
      price: '$300',
      features: [
        'Executive coaching',
        'Team building',
        'Communication skills',
        'Decision-making',
      ],
    },
    {
      icon: '📊',
      title: 'Data & Analytics',
      description: 'Leverage data to make informed business decisions with comprehensive analytics',
      duration: '90 min',
      price: '$400',
      features: [
        'Data strategy',
        'KPI development',
        'Analytics setup',
        'Reporting dashboards',
      ],
    },
  ]

  const serviceTypes = [
    { id: '', label: 'Select a service' },
    { id: 'strategy', label: 'Business Strategy' },
    { id: 'financial', label: 'Financial Planning' },
    { id: 'growth', label: 'Growth Acceleration' },
    { id: 'digital', label: 'Digital Transformation' },
    { id: 'leadership', label: 'Leadership Coaching' },
    { id: 'data', label: 'Data & Analytics' },
  ]

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log('Form submitted:', formData)
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setFormData({
        name: '',
        email: '',
        company: '',
        service: '',
        message: '',
        phone: '',
      })
    }, 3000)
  }

  const handleAddToCart = (service: typeof consultationServices[0]) => {
    const price = parseInt(service.price.replace('$', ''))
    addToCart({
      id: service.title.toLowerCase().replace(/\s+/g, '-'),
      name: service.title,
      price: price,
      description: service.description,
      duration: parseInt(service.duration),
    })
    setAddedToCart(service.title)
    setTimeout(() => setAddedToCart(null), 2000)
  }

  return (
    <div className="min-h-screen bg-white dark:bg-[#051F13]">
      {/* Hero Section */}
      <section className="py-20 px-6 bg-white dark:bg-[#051F13]">
        <div className="max-w-7xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent"
          >
            Expert Consultation Services
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto"
          >
            Get expert guidance from industry leaders to transform your business and achieve your strategic goals.
          </motion.p>
        </div>
      </section>

      {/* Navigation Tabs */}
      <section className="sticky top-16 z-40 bg-white dark:bg-[#051F13] border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex gap-8">
            {[
              { id: 'overview', label: 'Services' },
              { id: 'consultation', label: 'Book Consultation' },
              { id: 'process', label: 'Our Process' },
              { id: 'faq', label: 'FAQs' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-4 px-2 font-medium border-b-2 transition-all ${
                  activeTab === tab.id
                    ? 'border-green-600 text-green-600'
                    : 'border-transparent text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Services Overview Tab */}
      {activeTab === 'overview' && (
        <section className="py-20 px-6 bg-white dark:bg-[#051F13]">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl font-bold mb-12 text-gray-900 dark:text-white">Consultation Services</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {consultationServices.map((service, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                  >
                    <Card className="h-full hover:shadow-lg transition-all dark:bg-[#0A2818] dark:border-gray-800">
                      <CardHeader>
                        <div className="text-4xl mb-3">{service.icon}</div>
                        <CardTitle className="text-gray-900 dark:text-white">{service.title}</CardTitle>
                        <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">{service.duration}</p>
                      </CardHeader>
                      <CardContent>
                        <p className="text-gray-600 dark:text-gray-300 mb-6">{service.description}</p>
                        <ul className="space-y-2 mb-6">
                          {service.features.map((feature, idx) => (
                            <li key={idx} className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
                              <span className="text-green-600">✓</span>
                              {feature}
                            </li>
                          ))}
                        </ul>
                        <div className="flex flex-col gap-3 pt-4 border-t border-gray-200 dark:border-gray-800">
                          <span className="text-2xl font-bold text-green-600">{service.price}</span>
                          <div className="flex gap-2">
                            <Button 
                              onClick={() => setActiveTab('consultation')}
                              className="flex-1 bg-green-600 hover:bg-green-700 text-white"
                            >
                              Book Now
                            </Button>
                            <Button 
                              onClick={() => handleAddToCart(service)}
                              className={`flex-1 transition-all ${
                                addedToCart === service.title
                                  ? 'bg-emerald-600 hover:bg-emerald-700'
                                  : 'bg-slate-700 hover:bg-slate-800'
                              } text-white`}
                            >
                              {addedToCart === service.title ? '✓ Added' : 'Add to Cart'}
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>
      )}

      {/* Book Consultation Tab */}
      {activeTab === 'consultation' && (
        <section className="py-20 px-6 bg-gray-50 dark:bg-[#0A2818]">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl font-bold mb-2 text-gray-900 dark:text-white">Schedule Your Consultation</h2>
              <p className="text-gray-600 dark:text-gray-300 mb-12">
                Fill out the form below and our team will get back to you within 24 hours to confirm your consultation.
              </p>

              <Card className="dark:bg-[#051F13] dark:border-gray-800">
                <CardContent className="p-8">
                  {submitted ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-center py-12"
                    >
                      <div className="text-5xl mb-4">✓</div>
                      <h3 className="text-2xl font-bold text-green-600 mb-2">Consultation Requested!</h3>
                      <p className="text-gray-600 dark:text-gray-300">
                        We'll be in touch shortly with available time slots.
                      </p>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Full Name *
                          </label>
                          <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleInputChange}
                            required
                            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-[#0A2818] text-gray-900 dark:text-white focus:ring-2 focus:ring-green-600 focus:border-transparent"
                            placeholder="John Doe"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Email Address *
                          </label>
                          <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            required
                            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-[#0A2818] text-gray-900 dark:text-white focus:ring-2 focus:ring-green-600 focus:border-transparent"
                            placeholder="john@example.com"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Company
                          </label>
                          <input
                            type="text"
                            name="company"
                            value={formData.company}
                            onChange={handleInputChange}
                            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-[#0A2818] text-gray-900 dark:text-white focus:ring-2 focus:ring-green-600 focus:border-transparent"
                            placeholder="Your Company"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Phone Number
                          </label>
                          <input
                            type="tel"
                            name="phone"
                            value={formData.phone}
                            onChange={handleInputChange}
                            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-[#0A2818] text-gray-900 dark:text-white focus:ring-2 focus:ring-green-600 focus:border-transparent"
                            placeholder="(555) 123-4567"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                          Service Type *
                        </label>
                        <select
                          name="service"
                          value={formData.service}
                          onChange={handleInputChange}
                          required
                          className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-[#0A2818] text-gray-900 dark:text-white focus:ring-2 focus:ring-green-600 focus:border-transparent"
                        >
                          {serviceTypes.map((service) => (
                            <option key={service.id} value={service.id}>
                              {service.label}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                          Tell Us About Your Needs *
                        </label>
                        <textarea
                          name="message"
                          value={formData.message}
                          onChange={handleInputChange}
                          required
                          rows={5}
                          className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-[#0A2818] text-gray-900 dark:text-white focus:ring-2 focus:ring-green-600 focus:border-transparent resize-none"
                          placeholder="Describe what you're looking to accomplish and any specific challenges you're facing..."
                        />
                      </div>

                      <div className="flex gap-4 pt-4">
                        <Button
                          type="submit"
                          className="flex-1 bg-green-600 hover:bg-green-700 text-white py-3 font-semibold"
                        >
                          Request Consultation
                        </Button>
                        <Button
                          type="button"
                          variant="outline"
                          onClick={() => setActiveTab('overview')}
                          className="flex-1 dark:text-white dark:border-gray-700"
                        >
                          Back to Services
                        </Button>
                      </div>
                    </form>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </section>
      )}

      {/* Process Tab */}
      {activeTab === 'process' && (
        <section className="py-20 px-6 bg-white dark:bg-[#051F13]">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl font-bold mb-12 text-gray-900 dark:text-white">Our Consultation Process</h2>
              <div className="space-y-8">
                {[
                  {
                    step: '01',
                    title: 'Initial Consultation',
                    description: 'Schedule a brief discovery call to understand your business, challenges, and goals.',
                  },
                  {
                    step: '02',
                    title: 'Preparation & Analysis',
                    description: 'Our team reviews your materials and conducts preliminary analysis specific to your industry.',
                  },
                  {
                    step: '03',
                    title: 'Deep-Dive Session',
                    description: 'Attend your scheduled consultation with expert advisors who will explore solutions in detail.',
                  },
                  {
                    step: '04',
                    title: 'Action Plan Delivery',
                    description: 'Receive a customized action plan with recommendations, timelines, and next steps.',
                  },
                  {
                    step: '05',
                    title: 'Follow-up Support',
                    description: 'We provide ongoing support and guidance to help you implement your action plan successfully.',
                  },
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="flex gap-6"
                  >
                    <div className="flex-shrink-0">
                      <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center text-white text-2xl font-bold">
                        {item.step}
                      </div>
                    </div>
                    <div className="flex-1 pt-2">
                      <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                        {item.title}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-300">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>
      )}

      {/* FAQ Tab */}
      {activeTab === 'faq' && (
        <section className="py-20 px-6 bg-gray-50 dark:bg-[#0A2818]">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl font-bold mb-12 text-gray-900 dark:text-white">Frequently Asked Questions</h2>
              <div className="space-y-6">
                {[
                  {
                    q: 'How long does a consultation typically last?',
                    a: 'Consultations typically range from 60 to 120 minutes depending on the service type and complexity of your needs.',
                  },
                  {
                    q: 'What should I prepare before my consultation?',
                    a: 'Prepare any relevant business documents, metrics, or questions you have. Our team will provide a detailed preparation guide after you book.',
                  },
                  {
                    q: 'Can consultations be conducted virtually?',
                    a: 'Yes, all consultations can be conducted via video conference, phone, or in-person depending on your preference.',
                  },
                  {
                    q: 'Do you offer follow-up sessions?',
                    a: 'Absolutely. We include follow-up support to help you implement recommendations and achieve your goals.',
                  },
                  {
                    q: 'What is your rescheduling policy?',
                    a: 'You can reschedule up to 48 hours before your consultation at no charge. Cancellations within 48 hours may be subject to a fee.',
                  },
                  {
                    q: 'Are consultations confidential?',
                    a: 'Yes, all consultations are fully confidential under our standard consulting agreement.',
                  },
                ].map((faq, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                    className="bg-white dark:bg-[#051F13] p-6 rounded-lg border border-gray-200 dark:border-gray-800"
                  >
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                      {faq.q}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300">
                      {faq.a}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="py-20 px-6 bg-gradient-to-br from-green-600 to-emerald-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-6">Ready to Transform Your Business?</h2>
          <p className="text-xl text-green-100 mb-8 max-w-2xl mx-auto">
            Schedule your consultation today and start your journey toward achieving your strategic goals.
          </p>
          <Button
            onClick={() => setActiveTab('consultation')}
            className="bg-white text-green-600 hover:bg-gray-100 text-lg px-8 py-3"
          >
            Book Your Consultation
          </Button>
        </div>
      </section>
    </div>
  )
}
