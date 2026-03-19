'use client'

import { useState, DragEvent } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'

interface Pitch {
  id: string
  company: string
  title: string
  sector: string
  stage: 'lead' | 'qualified' | 'due-diligence' | 'negotiation' | 'signed-safe' | 'closed'
  funding: string
  valuation: string
  equity: string
  contact: string
  email: string
  phone: string
  location: string
  teamSize: string
  traction: string
  priority: 'high' | 'medium' | 'low'
  tags: string[]
  notes: string
  nextAction: string
  lastContact: string
  safeSigned: boolean
  safeUrl?: string
  safeDate?: string
  createdAt: string
  updatedAt: string
}

const KanbanBoard = () => {
  const [pitches, setPitches] = useState<Pitch[]>([
    {
      id: 'ece-series-a-15-1594931',
      company: 'ECE',
      title: 'Early Childhood Education Platform',
      sector: 'Education Technology',
      stage: 'due-diligence',
      funding: '$2.5M',
      valuation: '$15M',
      equity: '15%',
      contact: 'Sarah Johnson',
      email: 'sarah@ece-platform.com',
      phone: '+1 (415) 555-0123',
      location: 'San Francisco, CA',
      teamSize: '5-10',
      traction: 'Pilot in 12 schools, 85% retention rate',
      priority: 'high',
      tags: ['AI', 'EdTech', 'Series A'],
      notes: 'Strong team, proven educational outcomes. Need to verify financial projections.',
      nextAction: 'Schedule technical due diligence call',
      lastContact: '2024-03-15',
      safeSigned: false,
      createdAt: '2024-03-01',
      updatedAt: '2024-03-15'
    },
    {
      id: 'agent-series-a-15-1595728',
      company: 'Agent',
      title: 'AI-Powered Customer Service Platform',
      sector: 'Artificial Intelligence',
      stage: 'negotiation',
      funding: '$3M',
      valuation: '$20M',
      equity: '15%',
      contact: 'Michael Chen',
      email: 'michael@agent-ai.com',
      phone: '+1 (512) 555-0456',
      location: 'Austin, TX',
      teamSize: '10-15',
      traction: '50+ enterprise clients, $1M ARR',
      priority: 'high',
      tags: ['AI', 'SaaS', 'Enterprise'],
      notes: 'Excellent traction, strong revenue. SAFE terms being negotiated.',
      nextAction: 'Review SAFE agreement terms',
      lastContact: '2024-03-18',
      safeSigned: false,
      createdAt: '2024-03-05',
      updatedAt: '2024-03-18'
    },
    {
      id: 'cec-series-a-15-1595822',
      company: 'CEC',
      title: 'Clean Energy Conversion Technology',
      sector: 'Clean Energy',
      stage: 'qualified',
      funding: '$5M',
      valuation: '$30M',
      equity: '15%',
      contact: 'Emily Rodriguez',
      email: 'emily@cec-tech.com',
      phone: '+1 (303) 555-0789',
      location: 'Denver, CO',
      teamSize: '15-20',
      traction: '2 pilot plants, 3 major partnerships',
      priority: 'medium',
      tags: ['CleanTech', 'Energy', 'Hardware'],
      notes: 'Impressive technology, need deeper technical evaluation.',
      nextAction: 'Schedule plant tour and technical demo',
      lastContact: '2024-03-16',
      safeSigned: false,
      createdAt: '2024-03-08',
      updatedAt: '2024-03-16'
    },
    {
      id: 'tdt-series-a-15-1595873',
      company: 'TDT',
      title: 'Telemedicine Diagnostic Tools',
      sector: 'Healthcare Technology',
      stage: 'lead',
      funding: '$4M',
      valuation: '$25M',
      equity: '15%',
      contact: 'Dr. James Wilson',
      email: 'james@tdt-health.com',
      phone: '+1 (617) 555-0234',
      location: 'Boston, MA',
      teamSize: '12-18',
      traction: '10,000+ patients, 200+ doctors',
      priority: 'high',
      tags: ['HealthTech', 'FDA', 'B2B'],
      notes: 'FDA-cleared, strong clinical validation. Initial contact made.',
      nextAction: 'Schedule discovery call',
      lastContact: '2024-03-19',
      safeSigned: false,
      createdAt: '2024-03-19',
      updatedAt: '2024-03-19'
    },
    {
      id: 'omni-series-a-15-1595897',
      company: 'OMNI',
      title: 'Omnichannel Retail Analytics',
      sector: 'Retail Technology',
      stage: 'signed-safe',
      funding: '$2M',
      valuation: '$12M',
      equity: '15%',
      contact: 'Lisa Anderson',
      email: 'lisa@omni-retail.com',
      phone: '+1 (206) 555-0567',
      location: 'Seattle, WA',
      teamSize: '8-12',
      traction: '500+ retail locations, 40% revenue increase',
      priority: 'medium',
      tags: ['RetailTech', 'Analytics', 'SaaS'],
      notes: 'SAFE signed on March 10, 2024. Awaiting funding completion.',
      nextAction: 'Complete wire transfer',
      lastContact: '2024-03-17',
      safeSigned: true,
      safeUrl: '/documents/omni-safe-2024-03-10.pdf',
      safeDate: '2024-03-10',
      createdAt: '2024-03-01',
      updatedAt: '2024-03-17'
    },
    {
      id: 'spectra-series-a-15-1595997',
      company: 'Spectra',
      title: 'Spectral Imaging for Agriculture',
      sector: 'Agriculture Technology',
      stage: 'qualified',
      funding: '$3.5M',
      valuation: '$22M',
      equity: '15%',
      contact: 'Carlos Martinez',
      email: 'carlos@spectra-ag.com',
      phone: '+1 (559) 555-0890',
      location: 'Fresno, CA',
      teamSize: '10-15',
      traction: '50,000+ acres monitored, 25% yield increase',
      priority: 'medium',
      tags: ['AgTech', 'Imaging', 'Hardware'],
      notes: 'Strong agricultural ROI, seasonal business considerations.',
      nextAction: 'Review financial models and unit economics',
      lastContact: '2024-03-14',
      safeSigned: false,
      createdAt: '2024-03-10',
      updatedAt: '2024-03-14'
    }
  ])

  const [draggedPitch, setDraggedPitch] = useState<Pitch | null>(null)
  const [selectedPitch, setSelectedPitch] = useState<Pitch | null>(null)
  const [filterSector, setFilterSector] = useState<string>('all')
  const [filterPriority, setFilterPriority] = useState<string>('all')

  const stages = [
    { id: 'lead', title: 'Lead', color: 'blue', description: 'Initial contact' },
    { id: 'qualified', title: 'Qualified', color: 'green', description: 'Vetted opportunity' },
    { id: 'due-diligence', title: 'Due Diligence', color: 'yellow', description: 'Investigation phase' },
    { id: 'negotiation', title: 'Negotiation', color: 'orange', description: 'Terms discussion' },
    { id: 'signed-safe', title: 'SAFE Signed', color: 'purple', description: 'Agreement executed' },
    { id: 'closed', title: 'Closed', color: 'gray', description: 'Deal completed' }
  ]

  const sectors = [...new Set(pitches.map(p => p.sector))]

  const filteredPitches = pitches.filter(pitch => {
    const sectorMatch = filterSector === 'all' || pitch.sector === filterSector
    const priorityMatch = filterPriority === 'all' || pitch.priority === filterPriority
    return sectorMatch && priorityMatch
  })

  const handleDragStart = (pitch: Pitch) => {
    setDraggedPitch(pitch)
  }

  const handleDragEnd = () => {
    setDraggedPitch(null)
  }

  const handleDrop = (stage: string) => {
    if (draggedPitch) {
      setPitches(prev => prev.map(pitch => 
        pitch.id === draggedPitch.id 
          ? { ...pitch, stage: stage as Pitch['stage'], updatedAt: new Date().toISOString().split('T')[0] }
          : pitch
      ))
      setDraggedPitch(null)
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-700 border-red-200'
      case 'medium': return 'bg-yellow-100 text-yellow-700 border-yellow-200'
      case 'low': return 'bg-green-100 text-green-700 border-green-200'
      default: return 'bg-gray-100 text-gray-700 border-gray-200'
    }
  }

  const getStageColor = (color: string) => {
    switch (color) {
      case 'blue': return 'bg-blue-50 border-blue-200'
      case 'green': return 'bg-green-50 border-green-200'
      case 'yellow': return 'bg-yellow-50 border-yellow-200'
      case 'orange': return 'bg-orange-50 border-orange-200'
      case 'purple': return 'bg-purple-50 border-purple-200'
      case 'gray': return 'bg-gray-50 border-gray-200'
      default: return 'bg-white border-gray-200'
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <section className="py-6 px-6 border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                Pitch Pipeline & SAFE Management
              </h1>
              <p className="text-gray-600 dark:text-gray-300">
                Manage your investment pipeline from initial lead to signed SAFE agreements
              </p>
            </div>
            <div className="flex gap-3">
              <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                + Add Pitch
              </button>
              <button className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                Export Data
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Filters and Stats */}
      <section className="py-6 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-6">
            {/* Filters */}
            <div className="flex-1">
              <div className="flex flex-wrap gap-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Sector
                  </label>
                  <select
                    value={filterSector}
                    onChange={(e) => setFilterSector(e.target.value)}
                    className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                  >
                    <option value="all">All Sectors</option>
                    {sectors.map(sector => (
                      <option key={sector} value={sector}>{sector}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Priority
                  </label>
                  <select
                    value={filterPriority}
                    onChange={(e) => setFilterPriority(e.target.value)}
                    className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                  >
                    <option value="all">All Priorities</option>
                    <option value="high">High</option>
                    <option value="medium">Medium</option>
                    <option value="low">Low</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="flex gap-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                  {filteredPitches.length}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Total Pitches</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600 dark:text-green-400">
                  {filteredPitches.filter(p => p.safeSigned).length}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">SAFEs Signed</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                  ${filteredPitches.reduce((sum, p) => sum + parseInt(p.funding.replace(/[^0-9]/g, '')), 0).toLocaleString()}M
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Total Pipeline</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Kanban Board */}
      <section className="py-6 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
            {stages.map((stage) => (
              <div
                key={stage.id}
                className={`${getStageColor(stage.color)} rounded-lg border p-4 min-h-[600px]`}
                onClick={() => draggedPitch && handleDrop(stage.id)}
              >
                <div className="mb-4">
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                    {stage.title}
                  </h3>
                  <p className="text-xs text-gray-600 dark:text-gray-400">
                    {stage.description}
                  </p>
                  <div className="mt-2 text-sm font-medium text-gray-700 dark:text-gray-300">
                    {filteredPitches.filter(p => p.stage === stage.id).length} pitches
                  </div>
                </div>

                <div className="space-y-3">
                  {filteredPitches
                    .filter(pitch => pitch.stage === stage.id)
                    .map((pitch) => (
                    <motion.div
                      key={pitch.id}
                      drag
                      dragMomentum={false}
                      dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
                      onDragStart={() => handleDragStart(pitch)}
                      onDragEnd={handleDragEnd}
                      onClick={() => setSelectedPitch(pitch)}
                      className="bg-white dark:bg-gray-800 rounded-lg p-3 cursor-pointer hover:shadow-md transition-shadow border border-gray-200 dark:border-gray-700"
                      whileHover={{ scale: 1.02 }}
                      whileDrag={{ scale: 1.05, zIndex: 50 }}
                    >
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="font-semibold text-sm text-gray-900 dark:text-white">
                          {pitch.company}
                        </h4>
                        <span className={`text-xs px-2 py-1 rounded-full border ${getPriorityColor(pitch.priority)}`}>
                          {pitch.priority}
                        </span>
                      </div>
                      
                      <p className="text-xs text-gray-600 dark:text-gray-400 mb-2 line-clamp-2">
                        {pitch.title}
                      </p>

                      <div className="flex justify-between items-center text-xs">
                        <span className="text-gray-500 dark:text-gray-400">
                          {pitch.funding}
                        </span>
                        {pitch.safeSigned && (
                          <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs">
                            SAFE
                          </span>
                        )}
                      </div>

                      <div className="mt-2 flex flex-wrap gap-1">
                        {pitch.tags.slice(0, 2).map((tag, idx) => (
                          <span key={idx} className="text-xs px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 rounded">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pitch Detail Modal */}
      {selectedPitch && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-6 z-50"
          onClick={() => setSelectedPitch(null)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white dark:bg-gray-800 rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-start mb-6">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                  {selectedPitch.company} - {selectedPitch.title}
                </h2>
                <div className="flex items-center gap-3">
                  <span className={`px-3 py-1 rounded-full border ${getPriorityColor(selectedPitch.priority)}`}>
                    {selectedPitch.priority} priority
                  </span>
                  <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 rounded-full">
                    {selectedPitch.sector}
                  </span>
                  {selectedPitch.safeSigned && (
                    <span className="px-3 py-1 bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300 rounded-full">
                      SAFE Signed
                    </span>
                  )}
                </div>
              </div>
              <button
                onClick={() => setSelectedPitch(null)}
                className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
              >
                ✕
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Investment Details</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Funding Amount:</span>
                    <span className="font-medium text-gray-900 dark:text-white">{selectedPitch.funding}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Valuation:</span>
                    <span className="font-medium text-gray-900 dark:text-white">{selectedPitch.valuation}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Equity:</span>
                    <span className="font-medium text-gray-900 dark:text-white">{selectedPitch.equity}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Team Size:</span>
                    <span className="font-medium text-gray-900 dark:text-white">{selectedPitch.teamSize}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Location:</span>
                    <span className="font-medium text-gray-900 dark:text-white">{selectedPitch.location}</span>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Contact Information</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Contact:</span>
                    <span className="font-medium text-gray-900 dark:text-white">{selectedPitch.contact}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Email:</span>
                    <span className="font-medium text-gray-900 dark:text-white">{selectedPitch.email}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Phone:</span>
                    <span className="font-medium text-gray-900 dark:text-white">{selectedPitch.phone}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Last Contact:</span>
                    <span className="font-medium text-gray-900 dark:text-white">{selectedPitch.lastContact}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Traction</h3>
              <p className="text-gray-600 dark:text-gray-300">{selectedPitch.traction}</p>
            </div>

            <div className="mt-6">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Notes</h3>
              <p className="text-gray-600 dark:text-gray-300">{selectedPitch.notes}</p>
            </div>

            <div className="mt-6">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Next Action</h3>
              <p className="text-gray-600 dark:text-gray-300">{selectedPitch.nextAction}</p>
            </div>

            {selectedPitch.safeSigned && selectedPitch.safeUrl && (
              <div className="mt-6 p-4 bg-green-50 dark:bg-green-900 rounded-lg">
                <h3 className="font-semibold text-green-800 dark:text-green-200 mb-2">SAFE Agreement</h3>
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-green-700 dark:text-green-300">Signed on {selectedPitch.safeDate}</p>
                  </div>
                  <a
                    href={selectedPitch.safeUrl}
                    className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm"
                  >
                    View SAFE
                  </a>
                </div>
              </div>
            )}

            <div className="mt-6 flex gap-3">
              <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                Edit Pitch
              </button>
              <button className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                Add Note
              </button>
              {selectedPitch.safeUrl && (
                <a
                  href={selectedPitch.safeUrl}
                  className="px-4 py-2 border border-green-600 text-green-600 rounded-lg hover:bg-green-50 transition-colors"
                >
                  View Documents
                </a>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  )
}

export default KanbanBoard
