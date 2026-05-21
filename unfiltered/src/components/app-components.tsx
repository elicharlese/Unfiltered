"use client"

import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { sections, templates } from '@/lib/app-data'
import type { Section } from '@/types/app'

export default function HeroSection() {
  return (
    <section className="py-20 px-6">
      <div className="max-w-7xl mx-auto text-center">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent"
        >
          App & Development Hub
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto"
        >
          Everything you need to build, manage, and scale your applications. From app generators to consulting services, templates, and database management.
        </motion.p>
      </div>
    </section>
  )
}

interface NavigationTabsProps {
  activeSection: string
  onSectionChange: (section: string) => void
}

export function NavigationTabs({ activeSection, onSectionChange }: NavigationTabsProps) {
  return (
    <div className="flex flex-wrap justify-center gap-4 mb-12">
      {sections                      .map((section: Section) => (
        <button
          key={section.value}
          onClick={() => onSectionChange(section.value)}
          className={`flex items-center px-6 py-3 rounded-full font-medium transition-all ${
            activeSection === section.value
              ? 'bg-gradient-to-r from-green-600 to-emerald-600 text-white shadow-lg'
              : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700 hover:border-green-500 dark:hover:border-green-500'
          }`}
        >
          <span className="text-2xl mr-3">{section.icon}</span>
          {section.label}
        </button>
      ))}
    </div>
  )
}

interface TemplateCardProps {
  template: {
    name: string
    category: string
    description: string
    icon: string
  }
}

export function TemplateCard({ template }: TemplateCardProps) {
  return (
    <div className="p-4 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 hover:border-green-500 dark:hover:border-green-500 transition-colors">
      <div className="flex items-center">
        <span className="text-2xl mr-4">{template.icon}</span>
        <div>
          <div className="font-semibold text-gray-900 dark:text-white">
            {template.name}
          </div>
          <div className="text-sm text-gray-600 dark:text-gray-400">
            {template.category}
          </div>
        </div>
      </div>
    </div>
  )
}

interface CTAButtonProps {
  href: string
  children: React.ReactNode
  className?: string
}

export function CTAButton({ href, children, className = '' }: CTAButtonProps) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center px-8 py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-full font-semibold hover:shadow-lg hover:shadow-green-500/50 transition-all ${className}`}
    >
      {children}
    </Link>
  )
}
