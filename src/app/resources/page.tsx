'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { useState } from 'react'

export default function Resources() {
  const [selectedCategory, setSelectedCategory] = useState('all')

  const categories = [
    { id: 'all', name: 'All Resources' },
    { id: 'guides', name: 'Guides' },
    { id: 'api', name: 'API Documentation' },
    { id: 'tutorials', name: 'Tutorials' },
    { id: 'webinars', name: 'Webinars' }
  ]

  const resources = [
    {
      id: 1,
      title: 'Getting Started with Flex Business Banking',
      description: 'A comprehensive guide to setting up your business account and maximizing your banking experience.',
      category: 'guides',
      readTime: '5 min read',
      date: '2024-03-15',
      featured: true
    },
    {
      id: 2,
      title: 'API Integration Best Practices',
      description: 'Learn how to integrate Flex APIs into your existing systems for seamless automation.',
      category: 'api',
      readTime: '10 min read',
      date: '2024-03-12',
      featured: false
    },
    {
      id: 3,
      title: 'International Transfers Tutorial',
      description: 'Step-by-step tutorial on sending and receiving international payments efficiently.',
      category: 'tutorials',
      readTime: '8 min read',
      date: '2024-03-10',
      featured: false
    },
    {
      id: 4,
      title: 'Webinar: Future of Digital Banking',
      description: 'Watch our latest webinar on emerging trends in digital banking and fintech innovation.',
      category: 'webinars',
      readTime: '45 min',
      date: '2024-03-08',
      featured: true
    },
    {
      id: 5,
      title: 'Security Best Practices Guide',
      description: 'Essential security measures to protect your business and personal accounts.',
      category: 'guides',
      readTime: '7 min read',
      date: '2024-03-05',
      featured: false
    },
    {
      id: 6,
      title: 'Advanced Analytics Dashboard',
      description: 'Unlock powerful insights with our advanced analytics and reporting features.',
      category: 'tutorials',
      readTime: '12 min read',
      date: '2024-03-01',
      featured: false
    }
  ]

  const filteredResources = selectedCategory === 'all' 
    ? resources 
    : resources.filter(resource => resource.category === selectedCategory)

  const quickLinks = [
    { title: 'API Documentation', href: '/docs/api', icon: '📚' },
    { title: 'Developer Portal', href: '/developers', icon: '👨‍💻' },
    { title: 'Support Center', href: '/support', icon: '💬' },
    { title: 'Community Forum', href: '/community', icon: '🤝' }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-[#061F13] dark:via-blue-900 dark:to-indigo-900">
      {/* Hero Section */}
      <section className="pt-0 pb-24 px-6 bg-background">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h1 className="text-5xl md:text-6xl font-bold text-[#FFFFFF] mb-6">
              Resources &amp;
              <span className="text-primary"> Documentation</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Everything you need to get the most out of Flex. From guides to API docs, we've got you covered.
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="grid md:grid-cols-4 gap-6 mb-16"
          >
            {quickLinks.map((link, index) => (
              <Link
                key={index}
                href={link.href}
                className="bg-card border border-border rounded-lg p-6 hover:shadow-lg transition-all hover:scale-105 text-center group"
              >
                <div className="text-3xl mb-3">{link.icon}</div>
                <h3 className="font-semibold text-[#FFFFFF] group-hover:text-primary transition-colors">
                  {link.title}
                </h3>
              </Link>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 px-6 bg-background/50">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-6 py-2 rounded-full font-medium transition-all ${
                  selectedCategory === category.id
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-background text-muted-foreground hover:text-foreground border border-border'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Resources Grid */}
      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredResources.map((resource, index) => (
              <motion.div
                key={resource.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 * index }}
                className={`bg-card border rounded-xl p-6 hover:shadow-lg transition-all cursor-pointer ${
                  resource.featured ? 'border-primary' : 'border-border'
                }`}
              >
                {resource.featured && (
                  <div className="inline-block bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-medium mb-4">
                    Featured
                  </div>
                )}
                
                <div className="flex items-center text-sm text-muted-foreground mb-3">
                  <span className="capitalize">{resource.category}</span>
                  <span className="mx-2">•</span>
                  <span>{resource.readTime}</span>
                </div>
                
                <h3 className="text-xl font-semibold text-[#FFFFFF] mb-3 hover:text-primary transition-colors">
                  {resource.title}
                </h3>
                
                <p className="text-muted-foreground mb-4 line-clamp-3">
                  {resource.description}
                </p>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">
                    {new Date(resource.date).toLocaleDateString()}
                  </span>
                  <Link
                    href={`/resources/${resource.id}`}
                    className="text-primary hover:text-primary/80 font-medium text-sm flex items-center"
                  >
                    Read More
                    <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 px-6 bg-background/50">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl font-bold text-[#FFFFFF] mb-4">
              Stay Updated
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Get the latest resources, updates, and insights delivered to your inbox.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 bg-background border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <button className="px-6 py-3 bg-primary text-primary-foreground font-medium rounded-lg hover:bg-primary/90 transition-colors">
                Subscribe
              </button>
            </div>
            
            <p className="text-sm text-muted-foreground mt-4">
              No spam. Unsubscribe anytime.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Help Section */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h2 className="text-3xl font-bold text-[#FFFFFF] mb-8">
              Need More Help?
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center text-2xl mx-auto mb-4">
                  💬
                </div>
                <h3 className="text-xl font-semibold text-[#FFFFFF] mb-2">Live Support</h3>
                <p className="text-muted-foreground mb-4">Chat with our support team 24/7</p>
                <Link href="/support" className="text-primary hover:text-primary/80 font-medium">
                  Start Chat →
                </Link>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center text-2xl mx-auto mb-4">
                  📧
                </div>
                <h3 className="text-xl font-semibold text-[#FFFFFF] mb-2">Email Support</h3>
                <p className="text-muted-foreground mb-4">Get help via email within 24 hours</p>
                <Link href="mailto:support@flex.com" className="text-primary hover:text-primary/80 font-medium">
                  support@flex.com →
                </Link>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center text-2xl mx-auto mb-4">
                  📚
                </div>
                <h3 className="text-xl font-semibold text-[#FFFFFF] mb-2">Help Center</h3>
                <p className="text-muted-foreground mb-4">Browse our comprehensive help articles</p>
                <Link href="/help" className="text-primary hover:text-primary/80 font-medium">
                  Browse Articles →
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
