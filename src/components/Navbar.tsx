'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { clsx } from 'clsx'
import ThemeToggle from './ThemeToggle'
import Megamenu from './Megamenu'
import { Cart } from './Cart'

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
    { name: 'Support', href: '/support' },
    { name: 'Communications', href: '/communications' },
  ]

  return (
    <>
      {/* Announcement Bar */}
      <div className="bg-card border-b border-border">
        <div className="max-w-7xl mx-auto px-6 py-2">
          <div className="flex items-center justify-center text-muted-foreground text-sm">
            <span>Unfiltered Raises $60M Series B to Scale AI-Native Finance.</span>
            <Link href="#" className="ml-2 text-muted-foreground hover:text-foreground transition-colors flex items-center">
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
          'sticky top-0 left-0 right-0 z-50 transition-all duration-300 bg-background',
          'border-b border-border'
        )}
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between h-16 relative">
            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-muted-foreground hover:text-foreground transition-colors"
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
              {/* Megamenu */}
              <div className="relative">
                <Megamenu />
              </div>
            </div>

            {/* Center Logo */}
            <div className="flex-1 lg:flex-none lg:absolute lg:left-1/2 lg:transform lg:-translate-x-1/2 lg:-translate-x-[65px]">
              <Link href="/" className="flex items-center justify-center lg:justify-start">
                <img 
                  src="/light-logo.svg" 
                  alt="Unfiltered Logo" 
                  className="w-8 h-8 mr-2 dark:hidden"
                />
                <img 
                  src="/dark-logo.svg" 
                  alt="Unfiltered Logo" 
                  className="w-8 h-8 mr-2 hidden dark:block"
                />
                <span className="text-2xl font-obra-letra text-foreground">
                  Unfiltered
                </span>
              </Link>
            </div>

            {/* Right Navigation Links and Buttons - Desktop Only */}
            <div className="hidden lg:flex items-center space-x-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className={clsx(
                    'text-muted-foreground hover:text-foreground transition-colors text-base font-medium'
                  )}
                >
                  {link.name}
                </Link>
              ))}
              
              {/* Action Buttons */}
              <div className="flex items-center space-x-4">
                <Cart />
                <ThemeToggle />
                <Link
                  href="/auth"
                  className="text-muted-foreground hover:text-foreground transition-colors text-sm font-medium"
                >
                  Log In
                </Link>
                
                <Link
                  href="/auth"
                  className="border border-border text-foreground hover:text-primary hover:border-primary px-4 py-1.5 text-sm font-medium transition-all duration-300"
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
            className="lg:hidden bg-background border-b border-border overflow-hidden"
          >
            <div className="px-6 py-4 space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={clsx(
                    'block py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors'
                  )}
                >
                  {link.name}
                </Link>
              ))}
              <div className="pt-4 space-y-3">
                <Link
                  href="/auth"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block w-full text-center px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                >
                  Log In
                </Link>
                
                <Link
                  href="/auth"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block w-full text-center border border-border text-foreground hover:text-primary hover:border-primary px-4 py-2 text-sm font-medium transition-all duration-300"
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
