'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { clsx } from 'clsx'
import ThemeToggle from './ThemeToggle'
import Megamenu from './Megamenu'

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Products', href: '/products' },
    { name: 'Customers', href: '/customers', active: true },
    { name: 'Pricing', href: '/pricing' },
    { name: 'Resources', href: '/resources' },
    { name: 'About', href: '/about' },
  ]

  return (
    <>
      {/* Announcement Bar */}
      <div className="bg-[#0A1F13] border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-6 py-2">
          <div className="flex items-center justify-center text-gray-400 text-sm">
            <span>Flex Raises $60M Series B to Scale AI-Native Finance.</span>
            <Link href="#" className="ml-2 text-gray-400 hover:text-gray-300 transition-colors flex items-center">
              Learn More
              <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={clsx(
          'sticky top-0 left-0 right-0 z-50 transition-all duration-300 bg-[#1A362D]',
          'border-b border-gray-800'
        )}
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between h-16">
            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-gray-300 hover:text-white transition-colors"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                {mobileMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>

            {/* Left Navigation Links - Desktop Only */}
            <div className="hidden lg:flex items-center space-x-8">
              {navLinks.slice(0, 3).map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className={clsx(
                    'text-gray-300 hover:text-white transition-colors text-sm font-medium',
                    link.active && 'border-b border-gray-500 pb-4'
                  )}
                >
                  {link.name}
                </Link>
              ))}
            </div>

            {/* Center Logo */}
            <div className="flex-1 lg:flex-none lg:absolute lg:left-1/2 lg:transform lg:-translate-x-1/2">
              <Link href="/" className="flex items-center justify-center lg:justify-start">
                <span className="text-2xl font-obra-letra text-gray-300">
                  Flex
                </span>
              </Link>
            </div>

            {/* Right Navigation Links and Buttons - Desktop Only */}
            <div className="hidden lg:flex items-center space-x-8">
              {navLinks.slice(3).map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-gray-300 hover:text-white transition-colors text-sm font-medium"
                >
                  {link.name}
                </Link>
              ))}
              
              {/* Action Buttons */}
              <div className="flex items-center space-x-4">
                <Link
                  href="/auth"
                  className="text-gray-300 hover:text-white transition-colors text-sm font-medium"
                >
                  Log In
                </Link>
                
                <Link
                  href="/auth"
                  className="border border-gray-600 text-gray-300 hover:text-white hover:border-gray-500 px-4 py-1.5 text-sm font-medium transition-all duration-300"
                >
                  Apply Now
                </Link>
              </div>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-[#1A362D] border-b border-gray-800 overflow-hidden"
          >
            <div className="px-6 py-4 space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={clsx(
                    'block py-2 text-sm font-medium text-gray-300 hover:text-white transition-colors',
                    link.active && 'border-b border-gray-500 pb-1'
                  )}
                >
                  {link.name}
                </Link>
              ))}
              <div className="pt-4 space-y-3">
                <Link
                  href="/auth"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block w-full text-center px-4 py-2 text-sm font-medium text-gray-300 hover:text-white transition-colors"
                >
                  Log In
                </Link>
                
                <Link
                  href="/auth"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block w-full text-center border border-gray-600 text-gray-300 hover:text-white hover:border-gray-500 px-4 py-2 text-sm font-medium transition-all duration-300"
                >
                  Apply Now
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default Navbar
