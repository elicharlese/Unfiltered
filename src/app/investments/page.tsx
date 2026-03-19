'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'

export default function Investments() {
  const [selectedPitch, setSelectedPitch] = useState<string | null>(null)

  const angelInvestments = [
    {
      id: 'ece-series-a-15-1594931',
      name: 'ECE Series A-15',
      title: 'Early Childhood Education Platform',
      description: 'Innovative educational technology platform focused on early childhood development with AI-driven personalized learning paths.',
      sector: 'Education Technology',
      funding: '$2.5M',
      valuation: '$15M',
      equity: '15%',
      stage: 'Series A',
      highlights: [
        'AI-powered personalized learning',
        'Comprehensive curriculum for ages 3-8',
        'Parent and teacher dashboard',
        'Proven educational outcomes',
        'Scalable subscription model'
      ],
      url: 'https://www.angelinvestmentnetwork.us/business-proposals/ece-series-a-15-1594931',
      status: 'Active',
      location: 'San Francisco, CA',
      team: '5-10 employees',
      traction: 'Pilot in 12 schools, 85% retention rate'
    },
    {
      id: 'agent-series-a-15-1595728',
      name: 'Agent Series A-15',
      title: 'AI-Powered Customer Service Platform',
      description: 'Revolutionary AI agent platform that transforms customer service with natural language processing and automation.',
      sector: 'Artificial Intelligence',
      funding: '$3M',
      valuation: '$20M',
      equity: '15%',
      stage: 'Series A',
      highlights: [
        'Advanced NLP capabilities',
        '24/7 automated customer support',
        'Multi-channel integration',
        '95% customer satisfaction rate',
        'Enterprise-ready security'
      ],
      url: 'https://www.angelinvestmentnetwork.us/business-proposals/agent-series-a-15-1595728',
      status: 'Active',
      location: 'Austin, TX',
      team: '10-15 employees',
      traction: '50+ enterprise clients, $1M ARR'
    },
    {
      id: 'cec-series-a-15-1595822',
      name: 'CEC Series A-15',
      title: 'Clean Energy Conversion Technology',
      description: 'Breakthrough technology for converting waste materials into clean energy with unprecedented efficiency.',
      sector: 'Clean Energy',
      funding: '$5M',
      valuation: '$30M',
      equity: '15%',
      stage: 'Series A',
      highlights: [
        'Patented conversion technology',
        '85% energy efficiency',
        'Zero emissions process',
        'Scalable to industrial levels',
        'Multiple revenue streams'
      ],
      url: 'https://www.angelinvestmentnetwork.us/business-proposals/cec-series-a-15-1595822',
      status: 'Active',
      location: 'Denver, CO',
      team: '15-20 employees',
      traction: '2 pilot plants, 3 major partnerships'
    },
    {
      id: 'tdt-series-a-15-1595873',
      name: 'TDT Series A-15',
      title: 'Telemedicine Diagnostic Tools',
      description: 'Advanced telemedicine platform with AI-powered diagnostic tools for remote healthcare delivery.',
      sector: 'Healthcare Technology',
      funding: '$4M',
      valuation: '$25M',
      equity: '15%',
      stage: 'Series A',
      highlights: [
        'FDA-cleared diagnostic tools',
        'Real-time remote consultations',
        'AI-assisted diagnosis',
        'HIPAA compliant platform',
        'Insurance reimbursement ready'
      ],
      url: 'https://www.angelinvestmentnetwork.us/business-proposals/tdt-series-a-15-1595873',
      status: 'Active',
      location: 'Boston, MA',
      team: '12-18 employees',
      traction: '10,000+ patients, 200+ doctors'
    },
    {
      id: 'omni-series-a-15-1595897',
      name: 'OMNI Series A-15',
      title: 'Omnichannel Retail Analytics',
      description: 'Comprehensive analytics platform that unifies online and offline retail data for actionable insights.',
      sector: 'Retail Technology',
      funding: '$2M',
      valuation: '$12M',
      equity: '15%',
      stage: 'Series A',
      highlights: [
        'Real-time inventory management',
        'Customer behavior analytics',
        'Predictive demand forecasting',
        'Seamless POS integration',
        'Mobile-first dashboard'
      ],
      url: 'https://www.angelinvestmentnetwork.us/business-proposals/omni-series-a-15-1595897',
      status: 'Active',
      location: 'Seattle, WA',
      team: '8-12 employees',
      traction: '500+ retail locations, 40% revenue increase'
    },
    {
      id: 'stoke-series-a-15-1595974',
      name: 'Stoke Series A-15',
      title: 'Smart Grid Optimization Platform',
      description: 'AI-driven platform for optimizing electricity distribution and reducing grid congestion.',
      sector: 'Energy Technology',
      funding: '$6M',
      valuation: '$35M',
      equity: '15%',
      stage: 'Series A',
      highlights: [
        'Grid load balancing algorithms',
        'Predictive maintenance',
        'Renewable energy integration',
        'Real-time monitoring',
        'Utility-grade reliability'
      ],
      url: 'https://www.angelinvestmentnetwork.us/business-proposals/stoke-series-a-15-1595974',
      status: 'Active',
      location: 'Chicago, IL',
      team: '20-25 employees',
      traction: '3 utility partnerships, 15% efficiency gains'
    },
    {
      id: 'spectra-series-a-15-1595997',
      name: 'Spectra Series A-15',
      title: 'Spectral Imaging for Agriculture',
      description: 'Advanced spectral imaging technology for precision agriculture and crop health monitoring.',
      sector: 'Agriculture Technology',
      funding: '$3.5M',
      valuation: '$22M',
      equity: '15%',
      stage: 'Series A',
      highlights: [
        'Multi-spectral imaging sensors',
        'AI-powered crop analysis',
        'Early disease detection',
        'Yield optimization algorithms',
        'Drone and satellite integration'
      ],
      url: 'https://www.angelinvestmentnetwork.us/business-proposals/spectra-series-a-15-1595997',
      status: 'Active',
      location: 'Fresno, CA',
      team: '10-15 employees',
      traction: '50,000+ acres monitored, 25% yield increase'
    },
    {
      id: 'dashed-series-a-15-1596005',
      name: 'Dashed Series A-15',
      title: 'Autonomous Delivery Network',
      description: 'Last-mile autonomous delivery platform using drones and robots for urban logistics.',
      sector: 'Logistics Technology',
      funding: '$8M',
      valuation: '$40M',
      equity: '20%',
      stage: 'Series A',
      highlights: [
        'Autonomous drone fleet',
        'Robotic ground delivery',
        'Real-time tracking system',
        'Urban airspace integration',
        'Regulatory compliance'
      ],
      url: 'https://www.angelinvestmentnetwork.us/business-proposals/dashed-series-a-15-1596005',
      status: 'Active',
      location: 'Phoenix, AZ',
      team: '25-30 employees',
      traction: '10,000+ deliveries, 99% on-time rate'
    },
    {
      id: 'gsl-series-a-15-1596017',
      name: 'GSL Series A-15',
      title: 'Global Supply Chain Logistics',
      description: 'End-to-end supply chain optimization platform with blockchain verification and AI forecasting.',
      sector: 'Supply Chain Technology',
      funding: '$4.5M',
      valuation: '$28M',
      equity: '15%',
      stage: 'Series A',
      highlights: [
        'Blockchain supply chain tracking',
        'AI demand forecasting',
        'Real-time inventory visibility',
        'Supplier risk assessment',
        'Carbon footprint monitoring'
      ],
      url: 'https://www.angelinvestmentnetwork.us/business-proposals/gsl-series-a-15-1596017',
      status: 'Active',
      location: 'Miami, FL',
      team: '15-20 employees',
      traction: '100+ suppliers, 30% cost reduction'
    }
  ]

  const sectors = [...new Set(angelInvestments.map(inv => inv.sector))]

  const filteredInvestments = selectedPitch 
    ? angelInvestments.filter(inv => inv.id === selectedPitch)
    : angelInvestments

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Hero Section */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"
          >
            Angel Investment Opportunities
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto"
          >
            Explore curated investment opportunities from innovative startups seeking Series A funding. 
            Each pitch represents a vetted opportunity with high growth potential across multiple sectors.
          </motion.p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 px-6 border-t border-gray-200 dark:border-gray-800">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { label: 'Total Opportunities', value: '9', icon: '📊' },
              { label: 'Total Funding', value: '$38.5M', icon: '💰' },
              { label: 'Sectors Covered', value: '8', icon: '🎯' },
              { label: 'Average Valuation', value: '$24.1M', icon: '📈' }
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass-card p-6"
              >
                <div className="text-3xl mb-2">{stat.icon}</div>
                <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            <button
              onClick={() => setSelectedPitch(null)}
              className={`px-6 py-3 rounded-full font-medium transition-all ${
                !selectedPitch
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                  : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700'
              }`}
            >
              All Opportunities (9)
            </button>
            {angelInvestments.map((investment) => (
              <button
                key={investment.id}
                onClick={() => setSelectedPitch(investment.id)}
                className={`px-6 py-3 rounded-full font-medium transition-all ${
                  selectedPitch === investment.id
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                    : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700'
                }`}
              >
                {investment.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Investment Cards */}
      <section className="py-8 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {filteredInvestments.map((investment, index) => (
              <motion.div
                key={investment.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="glass-card p-8"
              >
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                      {investment.title}
                    </h3>
                    <div className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-400">
                      <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 rounded-full">
                        {investment.sector}
                      </span>
                      <span className="px-3 py-1 bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300 rounded-full">
                        {investment.stage}
                      </span>
                      <span className="px-3 py-1 bg-purple-100 dark:bg-purple-900 text-purple-700 dark:text-purple-300 rounded-full">
                        {investment.status}
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                      {investment.funding}
                    </div>
                    <div className="text-sm text-gray-500 dark:text-gray-500">
                      Seeking
                    </div>
                  </div>
                </div>

                <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                  {investment.description}
                </p>

                <div className="grid grid-cols-3 gap-4 mb-6">
                  <div className="text-center p-3 bg-gray-50 dark:bg-gray-800 rounded-full">
                    <div className="text-lg font-bold text-gray-900 dark:text-white">
                      {investment.equity}
                    </div>
                    <div className="text-xs text-gray-600 dark:text-gray-400">Equity</div>
                  </div>
                  <div className="text-center p-3 bg-gray-50 dark:bg-gray-800 rounded-full">
                    <div className="text-lg font-bold text-gray-900 dark:text-white">
                      {investment.valuation}
                    </div>
                    <div className="text-xs text-gray-600 dark:text-gray-400">Valuation</div>
                  </div>
                  <div className="text-center p-3 bg-gray-50 dark:bg-gray-800 rounded-full">
                    <div className="text-lg font-bold text-gray-900 dark:text-white">
                      {investment.team}
                    </div>
                    <div className="text-xs text-gray-600 dark:text-gray-400">Team Size</div>
                  </div>
                </div>

                <div className="mb-6">
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-3">Key Highlights</h4>
                  <ul className="space-y-2">
                    {investment.highlights.slice(0, 3).map((highlight, idx) => (
                      <li key={idx} className="flex items-start">
                        <div className="w-2 h-2 rounded-full bg-green-500 mr-3 mt-2 flex-shrink-0"></div>
                        <span className="text-sm text-gray-700 dark:text-gray-300">{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    <div className="flex items-center gap-2 mb-1">
                      <span>📍</span>
                      <span>{investment.location}</span>
                    </div>
                    <div className="text-xs">{investment.traction}</div>
                  </div>
                  <div className="flex gap-3">
                    <a
                      href={investment.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors text-sm font-medium"
                    >
                      View Pitch
                    </a>
                    <Link
                      href="/book"
                      className="px-4 py-2 border border-blue-600 text-blue-600 rounded-full hover:bg-blue-50 transition-colors text-sm font-medium"
                    >
                      Contact
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Sector Overview */}
      <section className="py-16 px-6 bg-gray-50 dark:bg-gray-950">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white">
              Sector Distribution
            </h2>
            <p className="text-gray-600 dark:text-gray-300">
              Diverse investment opportunities across high-growth sectors
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {sectors.map((sector, index) => {
              const count = angelInvestments.filter(inv => inv.sector === sector).length
              return (
                <motion.div
                  key={sector}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="glass-card p-6 text-center"
                >
                  <div className="text-2xl font-bold text-blue-600 dark:text-blue-400 mb-2">
                    {count}
                  </div>
                  <div className="text-sm text-gray-700 dark:text-gray-300">
                    {sector}
                  </div>
                </motion.div>
              )
            })}
          </div>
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
            Ready to Invest?
          </h2>
          <p className="text-xl text-blue-100 mb-12 max-w-2xl mx-auto">
            Connect with our investment team to learn more about these opportunities and how to participate in funding rounds.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/book"
              className="px-8 py-4 bg-white text-blue-600 rounded-full font-semibold hover:shadow-2xl hover:shadow-white/50 transition-all transform hover:-translate-y-1"
            >
              Schedule Investment Consultation
            </Link>
            <a
              href="mailto:investments@pure-consulting.com"
              className="px-8 py-4 bg-transparent text-white rounded-full font-semibold border-2 border-white hover:bg-white hover:text-blue-600 transition-all"
            >
              Email Investment Team
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
