'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'

export default function UIComponentsLibrary() {
  const [activeTab, setActiveTab] = useState('buttons')

  const components = {
    buttons: [
      {
        name: 'Primary Button',
        description: 'Main action button with gradient background',
        code: `<Button className="bg-gradient-to-r from-green-500 to-emerald-600">Click Me</Button>`
      },
      {
        name: 'Secondary Button',
        description: 'Secondary action with outline style',
        code: `<Button variant="outline" className="border-white/20">Secondary</Button>`
      },
      {
        name: 'Ghost Button',
        description: 'Subtle button with hover effects',
        code: `<Button variant="ghost" className="hover:bg-white/10">Ghost</Button>`
      }
    ],
    cards: [
      {
        name: 'Glass Card',
        description: 'Glassmorphic card with blur effect',
        code: `<Card className="bg-white/5 backdrop-blur-xl border border-white/10">Content</Card>`
      },
      {
        name: 'Feature Card',
        description: 'Card with icon and description',
        code: `<FeatureCard icon="🚀" title="Feature" description="Description" />`
      },
      {
        name: 'Pricing Card',
        description: 'Pricing card with features list',
        code: `<PricingCard price="$29" features={["Feature 1", "Feature 2"]} />`
      }
    ],
    modals: [
      {
        name: 'Basic Modal',
        description: 'Simple modal with overlay',
        code: `<Modal isOpen={isOpen} onClose={handleClose}>Content</Modal>`
      },
      {
        name: 'Confirmation Modal',
        description: 'Modal with confirm/cancel actions',
        code: `<ConfirmModal onConfirm={handleConfirm} message="Are you sure?" />`
      },
      {
        name: 'Form Modal',
        description: 'Modal containing a form',
        code: `<FormModal form={form} onSubmit={handleSubmit}>Form Content</FormModal>`
      }
    ],
    badges: [
      {
        name: 'Status Badge',
        description: 'Badge showing status information',
        code: `<Badge variant="success">Active</Badge>`
      },
      {
        name: 'Notification Badge',
        description: 'Badge with notification count',
        code: `<NotificationBadge count={5}>Inbox</NotificationBadge>`
      },
      {
        name: 'Category Badge',
        description: 'Badge for categorization',
        code: `<CategoryBadge category="Technology" color="blue" />`
      }
    ]
  }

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
              UI Components Library
            </h1>
            <p className="text-xl text-white/80 max-w-3xl mx-auto">
              Reusable UI components built with TailwindCSS and consistent design system.
            </p>
          </div>

          {/* Tab Navigation */}
          <div className="flex flex-wrap gap-2 mb-8">
            {Object.keys(components).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-3 rounded-full capitalize transition-all ${
                  activeTab === tab
                    ? 'bg-white/20 text-white'
                    : 'bg-white/5 text-white/60 hover:bg-white/10 hover:text-white'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Components Grid */}
          <div className="grid gap-6">
            {components[activeTab as keyof typeof components].map((component, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6"
              >
                <h3 className="text-xl font-semibold text-white mb-2">
                  {component.name}
                </h3>
                <p className="text-white/70 mb-4">
                  {component.description}
                </p>
                <div className="bg-black/30 rounded-lg p-4">
                  <code className="text-green-400 text-sm">
                    {component.code}
                  </code>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Installation */}
          <div className="mt-12 bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-8">
            <h2 className="text-2xl font-bold text-white mb-6">Installation</h2>
            <div className="space-y-4">
              <div className="bg-black/30 rounded-lg p-4">
                <code className="text-green-400">
                  npm install @unfiltered/ui-components
                </code>
              </div>
              <div className="bg-black/30 rounded-lg p-4">
                <code className="text-green-400">
                  {'import { Button, Card, Modal } from \'@unfiltered/ui-components\''}
                </code>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
