'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { useState } from 'react'

export default function Pricing() {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('monthly')

  const plans = [
    {
      name: 'Starter',
      description: 'Perfect for individuals and small businesses getting started',
      price: billingCycle === 'monthly' ? 9 : 7,
      features: [
        'Basic business checking',
        'Personal banking integration',
        'Up to 10 free transfers/month',
        'Basic analytics dashboard',
        'Email support',
        'Mobile app access'
      ],
      excluded: [
        'International transfers',
        'Priority support',
        'Advanced analytics',
        'API access'
      ],
      popular: false
    },
    {
      name: 'Professional',
      description: 'Ideal for growing businesses with more complex needs',
      price: billingCycle === 'monthly' ? 29 : 24,
      features: [
        'Everything in Starter',
        'Unlimited domestic transfers',
        'International transfers (2% fee)',
        'Advanced analytics & reporting',
        'Priority support (24/7)',
        'API access',
        'Multi-user accounts',
        'Custom integrations'
      ],
      excluded: [
        'Dedicated account manager',
        'Custom pricing for volume'
      ],
      popular: true
    },
    {
      name: 'Enterprise',
      description: 'Comprehensive solution for large organizations',
      price: billingCycle === 'monthly' ? 99 : 79,
      features: [
        'Everything in Professional',
        'Unlimited international transfers',
        'Dedicated account manager',
        'Custom pricing for volume',
        'White-label options',
        'Advanced security features',
        'Custom compliance solutions',
        'SLA guarantee',
        'On-premise deployment option'
      ],
      excluded: [],
      popular: false
    }
  ]

  const addOns = [
    {
      name: 'International Business',
      price: '$19/month',
      description: 'Enhanced international banking with better rates'
    },
    {
      name: 'Advanced Analytics',
      price: '$15/month',
      description: 'Deep insights and custom reporting'
    },
    {
      name: 'API Pro',
      price: '$49/month',
      description: 'Unlimited API calls and webhook support'
    }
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
              Simple, Transparent
              <span className="text-primary"> Pricing</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
              Choose the perfect plan for your business. No hidden fees, no surprises.
            </p>
            
            {/* Billing Toggle */}
            <div className="flex items-center justify-center space-x-4">
              <span className={`text-sm ${billingCycle === 'monthly' ? 'text-foreground font-medium' : 'text-muted-foreground'}`}>
                Monthly
              </span>
              <button
                onClick={() => setBillingCycle(billingCycle === 'monthly' ? 'annual' : 'monthly')}
                className="relative inline-flex h-6 w-11 items-center rounded-full bg-primary/20 transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-primary transition-transform ${
                    billingCycle === 'annual' ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
              <span className={`text-sm ${billingCycle === 'annual' ? 'text-foreground font-medium' : 'text-muted-foreground'}`}>
                Annual
                <span className="ml-1 text-xs text-primary bg-primary/10 px-2 py-1 rounded">
                  Save 20%
                </span>
              </span>
            </div>
          </motion.div>

          {/* Pricing Cards */}
          <div className="grid md:grid-cols-3 gap-8 mb-20">
            {plans.map((plan, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 * index }}
                className={`relative bg-card border rounded-xl p-8 ${
                  plan.popular 
                    ? 'border-primary shadow-lg scale-105' 
                    : 'border-border hover:shadow-lg transition-shadow'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-medium">
                      Most Popular
                    </span>
                  </div>
                )}
                
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-foreground mb-2">{plan.name}</h3>
                  <p className="text-muted-foreground mb-4">{plan.description}</p>
                  <div className="text-4xl font-bold text-foreground">
                    ${plan.price}
                    <span className="text-lg text-muted-foreground">/month</span>
                  </div>
                </div>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start">
                      <svg className="w-5 h-5 text-primary mr-3 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      <span className="text-sm text-foreground">{feature}</span>
                    </li>
                  ))}
                  {plan.excluded.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start opacity-50">
                      <svg className="w-5 h-5 text-muted-foreground mr-3 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                      </svg>
                      <span className="text-sm text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href="/auth"
                  className={`block w-full py-3 px-6 rounded-lg font-medium text-center transition-colors ${
                    plan.popular
                      ? 'bg-primary text-primary-foreground hover:bg-primary/90'
                      : 'bg-background text-foreground border border-border hover:bg-background/80'
                  }`}
                >
                  Get Started
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Add-ons Section */}
      <section className="py-20 px-6 bg-background/50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-foreground mb-4">
              Enhance Your Plan
            </h2>
            <p className="text-lg text-muted-foreground">
              Add powerful features to customize your experience
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {addOns.map((addOn, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 * index }}
                className="bg-card border border-border rounded-xl p-6"
              >
                <h3 className="text-xl font-semibold text-foreground mb-2">{addOn.name}</h3>
                <p className="text-2xl font-bold text-primary mb-3">{addOn.price}</p>
                <p className="text-muted-foreground">{addOn.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-foreground mb-4">
              Frequently Asked Questions
            </h2>
          </motion.div>

          <div className="space-y-6">
            {[
              {
                q: 'Can I change plans anytime?',
                a: 'Yes, you can upgrade or downgrade your plan at any time. Changes take effect at the start of your next billing cycle.'
              },
              {
                q: 'Is there a free trial?',
                a: 'We offer a 14-day free trial for all paid plans. No credit card required to start your trial.'
              },
              {
                q: 'What payment methods do you accept?',
                a: 'We accept all major credit cards, debit cards, and ACH transfers for annual plans.'
              },
              {
                q: 'Do you offer discounts for nonprofits?',
                a: 'Yes, we offer a 50% discount for qualified nonprofit organizations. Contact our sales team to learn more.'
              }
            ].map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 * index }}
                className="bg-card border border-border rounded-lg p-6"
              >
                <h3 className="text-lg font-semibold text-foreground mb-2">{faq.q}</h3>
                <p className="text-muted-foreground">{faq.a}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
