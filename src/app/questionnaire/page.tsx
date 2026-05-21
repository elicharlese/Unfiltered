'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'

const questionnaire = [
  {
    id: 'business-type',
    question: 'What type of business do you operate?',
    type: 'radio',
    options: [
      'Service-based business',
      'Product/e-commerce business',
      'Consulting/Agency',
      'Manufacturing',
      'Technology/SaaS',
      'Other'
    ]
  },
  {
    id: 'team-size',
    question: 'What is your current team size?',
    type: 'radio',
    options: [
      'Just me (solopreneur)',
      '2-5 team members',
      '6-20 team members',
      '21-50 team members',
      '50+ team members'
    ]
  },
  {
    id: 'revenue',
    question: 'What is your current annual revenue range?',
    type: 'radio',
    options: [
      'Pre-revenue / Startup phase',
      '$0 - $50,000',
      '$50,000 - $250,000',
      '$250,000 - $1M',
      '$1M+'
    ]
  },
  {
    id: 'biggest-challenge',
    question: 'What is your biggest operational challenge right now?',
    type: 'radio',
    options: [
      'Client acquisition and marketing',
      'Team management and communication',
      'Financial planning and cash flow',
      'Product/service delivery',
      'Scaling and growth',
      'Time management and productivity'
    ]
  },
  {
    id: 'tech-stack',
    question: 'How would you describe your current technology stack?',
    type: 'radio',
    options: [
      'Minimal - just basic tools',
      'Moderate - some specialized software',
      'Complex - multiple integrated systems',
      'Overwhelmed - too many disconnected tools'
    ]
  },
  {
    id: 'goals',
    question: 'What are your primary business goals for the next 12 months?',
    type: 'checkbox',
    options: [
      'Increase revenue by 50% or more',
      'Hire and build a team',
      'Launch new products/services',
      'Improve operational efficiency',
      'Better work-life balance',
      'Expand to new markets'
    ]
  },
  {
    id: 'processes',
    question: 'How documented are your business processes?',
    type: 'radio',
    options: [
      'Mostly in my head',
      'Some basic documentation',
      'Well-documented key processes',
      'Comprehensive process library'
    ]
  },
  {
    id: 'decision-making',
    question: 'How do you currently make business decisions?',
    type: 'radio',
    options: [
      'Mostly gut feeling',
      'Basic data and intuition',
      'Data-driven with some analytics',
      'Comprehensive data analysis and reporting'
    ]
  }
]

export default function Questionnaire() {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<Record<string, string | string[]>>({})
  const [showResults, setShowResults] = useState(false)
  const [email, setEmail] = useState('')

  const handleAnswer = (questionId: string, answer: string | string[]) => {
    setAnswers(prev => ({ ...prev, [questionId]: answer }))
  }

  const handleNext = () => {
    if (currentQuestion < questionnaire.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    } else {
      setShowResults(true)
    }
  }

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
    }
  }

  const generateOperatingSystem = () => {
    const businessType = answers['business-type'] as string
    const teamSize = answers['team-size'] as string
    const challenge = answers['biggest-challenge'] as string
    
    // Generate recommendations based on answers
    const recommendations: {
      primary: string
      components: string[]
      priority: string
    } = {
      primary: '',
      components: [],
      priority: ''
    }

    // Logic for generating recommendations
    if (teamSize === 'Just me (solopreneur)' || teamSize === '2-5 team members') {
      recommendations.primary = 'Solopreneur Operating System'
      recommendations.components = [
        'Personal productivity dashboard',
        'Client acquisition funnel',
        'Financial tracking system',
        'Content creation workflow'
      ]
      recommendations.priority = 'Focus on automation and client acquisition'
    } else if (teamSize === '6-20 team members') {
      recommendations.primary = 'Small Team Operating System'
      recommendations.components = [
        'Team communication hub',
        'Project management system',
        'Performance tracking dashboard',
        'Standardized processes library'
      ]
      recommendations.priority = 'Focus on team coordination and process documentation'
    } else {
      recommendations.primary = 'Enterprise Operating System'
      recommendations.components = [
        'Comprehensive dashboard system',
        'Advanced analytics platform',
        'Multi-department workflow system',
        'Strategic planning framework'
      ]
      recommendations.priority = 'Focus on scalability and advanced analytics'
    }

    return recommendations
  }

  const results = generateOperatingSystem()

  if (showResults) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-50 dark:from-gray-900 dark:via-gray-950 dark:to-gray-900">
        <div className="max-w-4xl mx-auto px-6 py-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-8 bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
              Your Business Operating System
            </h1>
            
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 mb-8">
              <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">
                {results.primary}
              </h2>
              
              <div className="mb-8">
                <h3 className="text-lg font-semibold mb-4 text-gray-700 dark:text-gray-300">
                  Recommended Components:
                </h3>
                <ul className="space-y-2">
                  {results.components.map((component, index) => (
                    <li key={index} className="flex items-center text-gray-600 dark:text-gray-400">
                      <div className="w-2 h-2 bg-green-600 rounded-full mr-3"></div>
                      {component}
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="mb-8 p-4 bg-green-50 dark:bg-emerald-900/20 rounded-lg">
                <h3 className="text-lg font-semibold mb-2 text-blue-900 dark:text-green-300">
                  Priority Focus:
                </h3>
                <p className="text-blue-800 dark:text-green-200">
                  {results.priority}
                </p>
              </div>
              
              <div className="text-center">
                <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
                  Get the complete implementation guide and custom-built operating system for your business.
                </p>
                <div className="bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-lg p-6 mb-6">
                  <h3 className="text-2xl font-bold mb-2">Complete Operating System Package</h3>
                  <p className="text-3xl font-bold mb-4">$997</p>
                  <ul className="text-left space-y-2 mb-6">
                    <li>✓ Custom dashboard setup</li>
                    <li>✓ Process documentation templates</li>
                    <li>✓ Team training materials</li>
                    <li>✓ 90-day implementation plan</li>
                    <li>✓ Ongoing support access</li>
                  </ul>
                </div>
                
                <div className="space-y-4">
                  <input
                    type="email"
                    placeholder="Enter your email to continue"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full max-w-md mx-auto px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                  />
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link
                      href={`/checkout?email=${encodeURIComponent(email)}&package=${encodeURIComponent(results.primary)}`}
                      className="px-8 py-4 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-full font-semibold hover:shadow-xl transition-all"
                    >
                      Get Full System Access
                    </Link>
                    <button
                      onClick={() => setShowResults(false)}
                      className="px-8 py-4 bg-white dark:bg-gray-800 text-gray-900 dark:text-white rounded-full font-semibold border border-gray-200 dark:border-gray-700 hover:border-green-500 transition-all"
                    >
                      Review Answers
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    )
  }

  const question = questionnaire[currentQuestion]

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-50 dark:from-gray-900 dark:via-gray-950 dark:to-gray-900">
      <div className="max-w-2xl mx-auto px-6 py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400 mb-2">
              <span>Question {currentQuestion + 1} of {questionnaire.length}</span>
              <span>{Math.round(((currentQuestion + 1) / questionnaire.length) * 100)}%</span>
            </div>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
              <div 
                className="bg-gradient-to-r from-green-600 to-emerald-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${((currentQuestion + 1) / questionnaire.length) * 100}%` }}
              ></div>
            </div>
          </div>

          {/* Question */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8">
            <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">
              {question.question}
            </h2>
            
            {/* Options */}
            <div className="space-y-3 mb-8">
              {question.options.map((option, index) => (
                <label
                  key={index}
                  className="flex items-center p-4 border border-gray-200 dark:border-gray-700 rounded-lg cursor-pointer hover:border-green-500 dark:hover:border-green-500 transition-colors"
                >
                  <input
                    type={question.type}
                    name={question.id}
                    value={option}
                    checked={
                      question.type === 'checkbox'
                        ? Array.isArray(answers[question.id]) && (answers[question.id] as string[]).includes(option)
                        : answers[question.id] === option
                    }
                    onChange={(e) => {
                      if (question.type === 'checkbox') {
                        const currentAnswers = (answers[question.id] as string[]) || []
                        if (e.target.checked) {
                          handleAnswer(question.id, [...currentAnswers, option])
                        } else {
                          handleAnswer(question.id, currentAnswers.filter(a => a !== option))
                        }
                      } else {
                        handleAnswer(question.id, option)
                      }
                    }}
                    className="mr-3"
                  />
                  <span className="text-gray-700 dark:text-gray-300">{option}</span>
                </label>
              ))}
            </div>

            {/* Navigation */}
            <div className="flex justify-between">
              <button
                onClick={handlePrevious}
                disabled={currentQuestion === 0}
                className="px-6 py-3 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg font-medium disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
              >
                Previous
              </button>
              <button
                onClick={handleNext}
                disabled={!answers[question.id]}
                className="px-6 py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-lg font-medium disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg transition-all"
              >
                {currentQuestion === questionnaire.length - 1 ? 'See Results' : 'Next'}
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
