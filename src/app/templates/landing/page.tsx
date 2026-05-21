'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

export default function LandingTemplate() {
  const features = [
    {
      title: 'Hero Section',
      description: 'Eye-catching hero with animated backgrounds and compelling CTAs.',
      icon: '🎯'
    },
    {
      title: 'Feature Showcase',
      description: 'Interactive feature cards with hover effects and animations.',
      icon: '✨'
    },
    {
      title: 'Testimonials',
      description: 'Customer testimonials with ratings and company attribution.',
      icon: '💬'
    },
    {
      title: 'Pricing Tables',
      description: 'Responsive pricing tables with feature comparisons and CTAs.',
      icon: '💰'
    },
    {
      title: 'Contact Forms',
      description: 'Multi-step contact forms with validation and submission.',
      icon: '📝'
    },
    {
      title: 'Call-to-Action',
      description: 'Strategic CTAs throughout the page for maximum conversions.',
      icon: '🚀'
    }
  ]

  const techStack = [
    'Next.js 16', 'TypeScript', 'TailwindCSS', 'Framer Motion',
    'React Hook Form', 'Lucide Icons', 'React Intersection Observer'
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
              Landing Page Template
            </h1>
            <p className="text-xl text-white/80 max-w-3xl mx-auto">
              High-converting landing page template with modern design and optimized user experience.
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
                  git clone https://github.com/your-repo/landing-template.git
                </code>
              </div>
              <div className="bg-black/30 rounded-lg p-4">
                <code className="text-green-400">
                  cd landing-template && npm install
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
