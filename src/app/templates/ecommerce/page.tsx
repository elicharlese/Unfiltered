'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

export default function EcommerceTemplate() {
  const features = [
    {
      title: 'Product Management',
      description: 'Complete CRUD operations for products with categories, variants, and inventory tracking.',
      icon: '📦'
    },
    {
      title: 'Shopping Cart',
      description: 'Persistent shopping cart with quantity management and real-time calculations.',
      icon: '🛒'
    },
    {
      title: 'Payment Integration',
      description: 'Stripe, PayPal, and other payment gateway integrations with secure checkout.',
      icon: '💳'
    },
    {
      title: 'Order Management',
      description: 'Order tracking, status updates, and customer notification system.',
      icon: '📋'
    },
    {
      title: 'User Authentication',
      description: 'Secure user registration, login, and profile management.',
      icon: '🔐'
    },
    {
      title: 'Admin Dashboard',
      description: 'Comprehensive admin panel for managing products, orders, and customers.',
      icon: '📊'
    }
  ]

  const techStack = [
    'Next.js 16', 'TypeScript', 'TailwindCSS', 'Stripe API', 
    'PostgreSQL', 'Prisma ORM', 'Framer Motion', 'React Hook Form'
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-custom-light via-custom-blue to-custom-light dark:from-custom-dark dark:via-custom-blue dark:to-custom-dark">
      <div className="container mx-auto px-6 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-5xl font-bold text-white mb-4">
              E-commerce Template
            </h1>
            <p className="text-xl text-white/80 max-w-3xl mx-auto">
              A complete, production-ready e-commerce solution with modern design and comprehensive features.
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6 hover:bg-white/10 transition-all duration-300"
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-white/70">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Tech Stack */}
          <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-8 mb-12">
            <h2 className="text-2xl font-bold text-white mb-6">Technology Stack</h2>
            <div className="flex flex-wrap gap-3">
              {techStack.map((tech, index) => (
                <span
                  key={index}
                  className="px-4 py-2 bg-white/10 rounded-full text-white/80 text-sm"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Installation Guide */}
          <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-8 mb-12">
            <h2 className="text-2xl font-bold text-white mb-6">Quick Start</h2>
            <div className="space-y-4">
              <div className="bg-black/30 rounded-lg p-4">
                <code className="text-green-400">
                  git clone https://github.com/your-repo/ecommerce-template.git
                </code>
              </div>
              <div className="bg-black/30 rounded-lg p-4">
                <code className="text-green-400">
                  cd ecommerce-template && npm install
                </code>
              </div>
              <div className="bg-black/30 rounded-lg p-4">
                <code className="text-green-400">
                  cp .env.example .env.local
                </code>
              </div>
              <div className="bg-black/30 rounded-lg p-4">
                <code className="text-green-400">
                  npm run dev
                </code>
              </div>
            </div>
          </div>

          {/* CTA Section */}
          <div className="text-center">
            <Link
              href="/auth"
              className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-semibold rounded-full hover:from-green-600 hover:to-emerald-700 transition-all duration-300 transform hover:scale-105"
            >
              Get Started with This Template
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
