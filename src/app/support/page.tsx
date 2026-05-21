'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { Search, MessageCircle, Mail, Phone, Clock, CheckCircle, AlertCircle, BookOpen, Users, Zap } from 'lucide-react'

interface FAQ {
  id: string
  question: string
  answer: string
  category: 'general' | 'billing' | 'technical' | 'services'
  helpful: number
}

interface SupportTicket {
  id: string
  subject: string
  description: string
  priority: 'low' | 'medium' | 'high'
  status: 'open' | 'in-progress' | 'resolved'
  createdAt: Date
}

export default function SupportCenter() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [expandedFAQ, setExpandedFAQ] = useState<string | null>(null)
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    priority: 'medium' as 'low' | 'medium' | 'high'
  })

  const faqs: FAQ[] = [
    {
      id: '1',
      question: 'How do I book a consultation?',
      answer: 'You can book a consultation by visiting our Book page, selecting your desired service, choosing a convenient time slot, and completing the payment process. You\'ll receive a confirmation email with all the details.',
      category: 'general',
      helpful: 24
    },
    {
      id: '2',
      question: 'What payment methods do you accept?',
      answer: 'We accept credit/debit cards and cryptocurrency payments through Solana. You can choose your preferred payment method during the checkout process.',
      category: 'billing',
      helpful: 18
    },
    {
      id: '3',
      question: 'Can I reschedule or cancel my appointment?',
      answer: 'Yes, you can reschedule or cancel your appointment up to 24 hours before the scheduled time. Please contact our support team or use the link in your confirmation email.',
      category: 'general',
      helpful: 15
    },
    {
      id: '4',
      question: 'What services do you offer?',
      answer: 'We offer Business Consulting, Development Consultation, Operations Strategy, and GIS Analysis & Mapping services. Each service is tailored to meet your specific business needs.',
      category: 'services',
      helpful: 32
    },
    {
      id: '5',
      question: 'How long does a typical consultation last?',
      answer: 'Consultation durations vary by service: Business Consulting (60 minutes), Development Consultation (90 minutes), Operations Strategy (120 minutes), and GIS Analysis (180 minutes).',
      category: 'services',
      helpful: 21
    },
    {
      id: '6',
      question: 'Is there a refund policy?',
      answer: 'We offer a full refund if you cancel your appointment at least 24 hours in advance. For technical issues or service-related concerns, please contact our support team for assistance.',
      category: 'billing',
      helpful: 12
    },
    {
      id: '7',
      question: 'How do I access my previous consultations?',
      answer: 'You can access your consultation history through your dashboard. Log in to your account and navigate to the "My Consultations" section to view past and upcoming appointments.',
      category: 'technical',
      helpful: 8
    },
    {
      id: '8',
      question: 'What should I prepare for my consultation?',
      answer: 'Prepare any relevant documents, business goals, current challenges, and specific questions. Having this information ready will help us provide the most value during your consultation.',
      category: 'services',
      helpful: 19
    }
  ]

  const categories = [
    { id: 'all', name: 'All Categories', icon: BookOpen },
    { id: 'general', name: 'General', icon: MessageCircle },
    { id: 'billing', name: 'Billing', icon: Zap },
    { id: 'technical', name: 'Technical', icon: AlertCircle },
    { id: 'services', name: 'Services', icon: Users }
  ]

  const filteredFAQs = faqs.filter(faq => {
    const matchesSearch = faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === 'all' || faq.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log('Contact form submitted:', contactForm)
    // Reset form
    setContactForm({
      name: '',
      email: '',
      subject: '',
      message: '',
      priority: 'medium'
    })
  }

  const handleFAQHelpful = (faqId: string, helpful: boolean) => {
    // Update helpful count
    console.log(`FAQ ${faqId} was ${helpful ? 'helpful' : 'not helpful'}`)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-custom-light via-custom-blue to-custom-light dark:from-custom-dark dark:via-custom-blue dark:to-custom-dark">
      {/* Hero Section */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-bold mb-6 text-black dark:text-white"
          >
            Support Center
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-foreground dark:text-white/80 max-w-2xl mx-auto"
          >
            Find answers to common questions or get in touch with our support team
          </motion.p>
        </div>
      </section>

      {/* Quick Actions */}
      <section className="py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6 hover:bg-white/10 transition-all"
            >
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center">
                  <BookOpen className="w-6 h-6 text-green-400" />
                </div>
                <h3 className="text-lg font-semibold text-black dark:text-white">Knowledge Base</h3>
              </div>
              <p className="text-foreground/80 dark:text-white/70 mb-4">Browse our comprehensive FAQ section to find quick answers.</p>
              <Link href="#faq" className="text-green-400 hover:text-green-300 transition-colors">
                Browse FAQs →
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6 hover:bg-white/10 transition-all"
            >
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center">
                  <MessageCircle className="w-6 h-6 text-green-400" />
                </div>
                <h3 className="text-lg font-semibold text-black dark:text-white">Live Chat</h3>
              </div>
              <p className="text-foreground/80 dark:text-white/70 mb-4">Chat with our support team in real-time during business hours.</p>
              <button className="text-green-400 hover:text-green-300 transition-colors">
                Start Chat →
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6 hover:bg-white/10 transition-all"
            >
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-12 h-12 bg-purple-500/20 rounded-lg flex items-center justify-center">
                  <Mail className="w-6 h-6 text-purple-400" />
                </div>
                <h3 className="text-lg font-semibold text-black dark:text-white">Email Support</h3>
              </div>
              <p className="text-foreground/80 dark:text-white/70 mb-4">Send us a detailed message and we'll respond within 24 hours.</p>
              <Link href="#contact" className="text-purple-400 hover:text-purple-300 transition-colors">
                Send Email →
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-12 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-black dark:text-white mb-4">Frequently Asked Questions</h2>
            <p className="text-foreground/80 dark:text-white/70">Find quick answers to common questions</p>
          </motion.div>

          {/* Search and Filter */}
          <div className="mb-8 space-y-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/50 w-5 h-5" />
              <input
                type="text"
                placeholder="Search FAQs..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-white/5 backdrop-blur-xl border border-white/10 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>

            {/* Category Filter */}
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => {
                const Icon = category.icon
                return (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all ${
                      selectedCategory === category.id
                        ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                        : 'bg-white/5 text-white/70 hover:bg-white/10 border border-white/10'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span className="text-sm font-medium">{category.name}</span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* FAQ List */}
          <div className="space-y-4">
            {filteredFAQs.map((faq, index) => (
              <motion.div
                key={faq.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white/5 backdrop-blur-xl rounded-lg border border-white/10 overflow-hidden"
              >
                <button
                  onClick={() => setExpandedFAQ(expandedFAQ === faq.id ? null : faq.id)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-white/5 transition-all"
                >
                  <div className="flex-1">
                    <h3 className="text-black dark:text-white font-medium">{faq.question}</h3>
                    <div className="flex items-center space-x-4 mt-2">
                      <span className="text-xs text-white/50 capitalize">{faq.category}</span>
                      <span className="text-xs text-white/50">{faq.helpful} found this helpful</span>
                    </div>
                  </div>
                  <div className={`transform transition-transform ${expandedFAQ === faq.id ? 'rotate-180' : ''}`}>
                    <svg className="w-5 h-5 text-white/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </button>
                
                {expandedFAQ === faq.id && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="px-6 pb-4 border-t border-white/10"
                  >
                    <p className="text-foreground dark:text-white/80 mt-4">{faq.answer}</p>
                    <div className="mt-4 pt-4 border-t border-white/10">
                      <p className="text-sm text-white/50 mb-2">Was this helpful?</p>
                      <div className="flex space-x-2">
                        <button
                          onClick={() => handleFAQHelpful(faq.id, true)}
                          className="flex items-center space-x-1 px-3 py-1 text-sm bg-green-500/20 text-green-400 rounded hover:bg-green-500/30 transition-colors"
                        >
                          <CheckCircle className="w-4 h-4" />
                          <span>Yes</span>
                        </button>
                        <button
                          onClick={() => handleFAQHelpful(faq.id, false)}
                          className="flex items-center space-x-1 px-3 py-1 text-sm bg-red-500/20 text-red-400 rounded hover:bg-red-500/30 transition-colors"
                        >
                          <AlertCircle className="w-4 h-4" />
                          <span>No</span>
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>

          {filteredFAQs.length === 0 && (
            <div className="text-center py-12">
              <AlertCircle className="w-16 h-16 text-white/30 mx-auto mb-4" />
              <h3 className="text-xl font-medium text-black dark:text-white mb-2">No FAQs found</h3>
              <p className="text-foreground/70 dark:text-white/60">Try adjusting your search or filter criteria</p>
            </div>
          )}
        </div>
      </section>

      {/* Contact Form Section */}
      <section id="contact" className="py-12 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-8"
          >
            <h2 className="text-3xl font-bold text-black dark:text-white mb-8 text-center">Contact Support</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Contact Information */}
              <div className="space-y-6">
                <h3 className="text-xl font-semibold text-black dark:text-white mb-4">Get in Touch</h3>
                
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5 text-green-400" />
                  </div>
                  <div>
                    <h4 className="text-black dark:text-white font-medium">Email</h4>
                    <p className="text-foreground/80 dark:text-white/70">support@unfiltered.com</p>
                    <p className="text-foreground/70 dark:text-white/50 text-sm mt-1">We respond within 24 hours</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5 text-green-400" />
                  </div>
                  <div>
                    <h4 className="text-black dark:text-white font-medium">Phone</h4>
                    <p className="text-foreground/80 dark:text-white/70">+1 (555) 123-4567</p>
                    <p className="text-foreground/70 dark:text-white/50 text-sm mt-1">Mon-Fri, 9AM-6PM EST</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-purple-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Clock className="w-5 h-5 text-purple-400" />
                  </div>
                  <div>
                    <h4 className="text-black dark:text-white font-medium">Response Time</h4>
                    <p className="text-foreground/80 dark:text-white/70">Email: 24 hours</p>
                    <p className="text-foreground/80 dark:text-white/70">Chat: Immediate (business hours)</p>
                    <p className="text-foreground/80 dark:text-white/70">Phone: Immediate (business hours)</p>
                  </div>
                </div>
              </div>

              {/* Contact Form */}
              <form onSubmit={handleContactSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-black dark:text-white mb-2">
                    Name *
                  </label>
                  <input
                    type="text"
                    value={contactForm.name}
                    onChange={(e) => setContactForm({...contactForm, name: e.target.value})}
                    required
                    className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-black dark:text-white placeholder-gray-500 dark:placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-black dark:text-white mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    value={contactForm.email}
                    onChange={(e) => setContactForm({...contactForm, email: e.target.value})}
                    required
                    className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-black dark:text-white placeholder-gray-500 dark:placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-black dark:text-white mb-2">
                    Priority
                  </label>
                  <select
                    value={contactForm.priority}
                    onChange={(e) => setContactForm({...contactForm, priority: e.target.value as any})}
                    className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  >
                    <option value="low" className="bg-gray-800">Low</option>
                    <option value="medium" className="bg-gray-800">Medium</option>
                    <option value="high" className="bg-gray-800">High</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-black dark:text-white mb-2">
                    Subject *
                  </label>
                  <input
                    type="text"
                    value={contactForm.subject}
                    onChange={(e) => setContactForm({...contactForm, subject: e.target.value})}
                    required
                    className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-black dark:text-white placeholder-gray-500 dark:placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="How can we help?"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-black dark:text-white mb-2">
                    Message *
                  </label>
                  <textarea
                    value={contactForm.message}
                    onChange={(e) => setContactForm({...contactForm, message: e.target.value})}
                    required
                    rows={4}
                    className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent resize-none"
                    placeholder="Please describe your issue or question in detail..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-lg font-medium hover:shadow-lg hover:shadow-green-500/50 transition-all"
                >
                  Send Message
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
