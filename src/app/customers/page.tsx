'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

export default function Customers() {
  const customerStories = [
    {
      company: 'TechCorp Industries',
      industry: 'Technology',
      quote: 'Flex has transformed how we manage our finances. The integration between business and personal accounts is seamless.',
      results: '40% reduction in administrative overhead',
      logo: 'TC'
    },
    {
      company: 'Global Retail Solutions',
      industry: 'Retail',
      quote: 'The international transfer capabilities have saved us thousands in fees and countless hours.',
      results: '60% faster international payments',
      logo: 'GR'
    },
    {
      company: 'Creative Agency Pro',
      industry: 'Creative Services',
      quote: 'Finally, a banking solution that understands the needs of modern businesses and creative professionals.',
      results: '25% improvement in cash flow management',
      logo: 'CA'
    }
  ]

  const stats = [
    { number: '10,000+', label: 'Active Customers' },
    { number: '$500M+', label: 'Transactions Processed' },
    { number: '99.9%', label: 'Uptime' },
    { number: '4.9/5', label: 'Customer Rating' }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-900 dark:via-blue-900 dark:to-indigo-900">
      {/* Hero Section */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6">
              Trusted by Thousands of
              <span className="text-primary"> Businesses</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Join the growing community of businesses and individuals who have transformed their financial management with Flex.
            </p>
          </motion.div>

          {/* Stats Grid */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20"
          >
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
                  {stat.number}
                </div>
                <div className="text-sm text-muted-foreground">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Customer Stories */}
      <section className="py-20 px-6 bg-background/50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-foreground mb-4">
              Customer Success Stories
            </h2>
            <p className="text-lg text-muted-foreground">
              Hear from our customers about their experience with Flex
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {customerStories.map((story, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 * index }}
                className="bg-card border border-border rounded-xl p-6 hover:shadow-lg transition-shadow"
              >
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center text-primary font-bold mr-4">
                    {story.logo}
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">{story.company}</h3>
                    <p className="text-sm text-muted-foreground">{story.industry}</p>
                  </div>
                </div>
                
                <blockquote className="text-muted-foreground mb-4 italic">
                  "{story.quote}"
                </blockquote>
                
                <div className="pt-4 border-t border-border">
                  <p className="text-sm font-medium text-primary">
                    {story.results}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl font-bold text-foreground mb-6">
              Ready to Join Our Community?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Start your journey with Flex today and experience the future of banking.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/auth"
                className="px-8 py-3 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition-colors"
              >
                Get Started
              </Link>
              <Link
                href="/contact"
                className="px-8 py-3 bg-background text-foreground font-semibold border border-border rounded-lg hover:bg-background/80 transition-colors"
              >
                Contact Sales
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
