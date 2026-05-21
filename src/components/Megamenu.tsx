'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'

const Megamenu = () => {
  const [activeSection, setActiveSection] = useState<string | null>(null)
  const timeoutRef = useRef<NodeJS.Timeout>()

  const menuSections = [
    {
      id: 'solutions',
      title: 'Solutions',
      description: 'Integrated business solutions',
      image: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=400&h=250&fit=crop',
      items: [
        { name: 'App Development', href: '/app', description: 'Build custom applications' },
        { name: 'Dashboard Analytics', href: '/dashboard', description: 'Real-time data insights' },
        { name: 'GIS Mapping', href: '/gis', description: 'Geographic intelligence' },
        { name: 'Communications Hub', href: '/communications', description: 'Customer engagement tools' },
      ]
    },
    {
      id: 'services',
      title: 'Services',
      description: 'Professional consulting & development',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=250&fit=crop',
      items: [
        { name: 'Digital Strategy', href: '/consult', description: 'Business transformation' },
        { name: 'Web Development', href: '/services', description: 'Modern web applications' },
        { name: 'Data Analytics', href: '/data', description: 'Business intelligence' },
        { name: 'Project Management', href: '/kanban', description: 'Visual workflow tools' },
      ]
    },
    {
      id: 'resources',
      title: 'Resources',
      description: 'Tools & documentation',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=250&fit=crop',
      items: [
        { name: 'Documentation', href: '/docs', description: 'Guides & documentation' },
        { name: 'Support Center', href: '/support', description: 'Help & support resources' },
        { name: 'Book Services', href: '/book', description: 'Schedule consultations' },
        { name: 'Communications Hub', href: '/communications', description: 'Customer engagement tools' },
      ]
    }
  ]

  const handleMouseEnter = (sectionId: string) => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
    }
    setActiveSection(sectionId)
  }

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setActiveSection(null)
    }, 200)
  }

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
    }
  }, [])

  return (
    <div className="relative">
      {/* Main Navigation */}
      <nav className="hidden lg:flex items-center space-x-8">
        {menuSections.map((section) => (
          <div
            key={section.id}
            className="relative"
            onMouseEnter={() => handleMouseEnter(section.id)}
            onMouseLeave={handleMouseLeave}
          >
            <button className="flex items-center space-x-2 text-base font-medium text-muted-foreground hover:text-foreground transition-colors py-2">
              <span>{section.title}</span>
              <ChevronRight className="w-4 h-4 transition-transform duration-200" />
            </button>
          </div>
        ))}
      </nav>

      {/* Megamenu Dropdown */}
      <AnimatePresence>
        {activeSection && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="fixed left-0 right-0 z-50 bg-white dark:bg-[#051F13] border-t border-border shadow-lg" style={{ top: 'calc(4rem + 5px)' }}
            onMouseEnter={() => {
              if (timeoutRef.current) {
                clearTimeout(timeoutRef.current)
              }
            }}
            onMouseLeave={handleMouseLeave}
          >
            <div className="max-w-7xl mx-auto px-6 py-8">
              <div className="grid grid-cols-12 gap-8">
                {/* Left Content - Items */}
                <div className="col-span-8">
                  <div className="grid grid-cols-2 gap-8">
                    {menuSections
                      .find(section => section.id === activeSection)
                      ?.items.map((item, itemIndex) => (
                        <motion.div
                          key={itemIndex}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: itemIndex * 0.05 }}
                        >
                          <Link
                            href={item.href}
                            className="group flex items-start space-x-3 p-4 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all duration-200"
                          >
                            <div className="flex-1">
                              <h4 className="font-semibold text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                                {item.name}
                              </h4>
                              <p className="text-xs text-muted-foreground mt-1">
                                {item.description}
                              </p>
                            </div>
                          </Link>
                        </motion.div>
                      ))}
                  </div>
                </div>

                {/* Right Content - Featured Image & CTA */}
                <div className="col-span-4">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.2 }}
                    className="relative overflow-hidden shadow-lg"
                  >
                    <img
                      src={menuSections.find(section => section.id === activeSection)?.image}
                      alt={menuSections.find(section => section.id === activeSection)?.title}
                      className="w-full h-48 object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
                      <div>
                        <h3 className="text-white font-semibold text-lg mb-2">
                          {menuSections.find(section => section.id === activeSection)?.title}
                        </h3>
                        <p className="text-white/80 text-sm mb-4">
                          {menuSections.find(section => section.id === activeSection)?.description}
                        </p>
                        <Link
                          href="/auth"
                          className="inline-flex items-center space-x-2 bg-primary text-primary-foreground px-3 py-1 text-sm font-medium hover:bg-primary/90 transition-colors"
                        >
                          <span>Get Started</span>
                          <ChevronRight className="w-4 h-4" />
                        </Link>
                      </div>
                    </div>
                  </motion.div>

                  {/* Quick Stats */}
                  <div className="grid grid-cols-2 gap-4 mt-6">
                    <div className="text-center p-4 bg-slate-100 dark:bg-slate-800">
                      <div className="text-2xl font-bold text-primary">500+</div>
                      <div className="text-xs text-muted-foreground">Projects Completed</div>
                    </div>
                    <div className="text-center p-4 bg-slate-100 dark:bg-slate-800">
                      <div className="text-2xl font-bold text-primary">98%</div>
                      <div className="text-xs text-muted-foreground">Client Satisfaction</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default Megamenu
