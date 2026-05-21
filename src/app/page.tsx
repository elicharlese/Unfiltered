'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import Globe from '../components/Globe'

export default function Home() {
  const { scrollY } = useScroll()
  
  const heroY = useTransform(scrollY, [0, 1000], [0, -300])

  const features = [
    'Personal Banking',
    'HNW Credit Card', 
    'Personal Cards',
    'Free Payments & Bill Pay',
    'Business Banking',
    'Business Credit Card',
    'Business Cards',
    'International Transfers'
  ]

  return (
    <div className="relative overflow-hidden min-h-screen bg-gradient-to-br from-slate-50 via-green-50 to-emerald-50 dark:from-slate-900 dark:via-emerald-900 dark:to-emerald-900">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Gradient */}
        <motion.div 
          className="absolute inset-0"
          style={{ y: heroY }}
        >
          <div className="absolute inset-0 bg-slate-100 dark:bg-[#061F13]"></div>
        </motion.div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-6 py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ 
                duration: 1.2, 
                ease: [0.6, 0.05, -0.01, 0.9]
              }}
              className="text-left"
            >
              <motion.h1 
                className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 text-foreground leading-tight"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ 
                  duration: 1.5,
                  delay: 0.2,
                  ease: [0.6, 0.05, -0.01, 0.9]
                }}
              >
                Your Whole World.<br/>
                <span className="text-foreground font-bold">Business</span> and <span className="text-foreground font-bold italic">Personal</span><span className="text-foreground align-super text-sm">+</span>.<br/>
                In One Place.
              </motion.h1>
              
              {/* Feature List */}
              <motion.div 
                className="grid grid-cols-2 gap-4 mb-8"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ 
                  duration: 1,
                  delay: 0.8,
                  ease: [0.6, 0.05, -0.01, 0.9]
                }}
              >
                {features.map((feature, index) => (
                  <div key={index} className="flex items-center text-foreground/80 text-sm">
                    <svg className="w-4 h-4 mr-2 text-custom-blue" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    {feature}
                  </div>
                ))}
              </motion.div>

              {/* Action Buttons */}
              <motion.div 
                className="flex flex-col sm:flex-row gap-4 mb-8"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ 
                  duration: 1,
                  delay: 1.2,
                  ease: [0.6, 0.05, -0.01, 0.9]
                }}
              >
                <a href="/services" className="px-8 py-3 bg-background/80 text-foreground font-semibold border border-border hover:bg-background transition-all inline-block text-center">
                  Business
                </a>
                <a href="/auth" className="px-8 py-3 bg-background/80 text-foreground font-semibold border border-border hover:bg-background transition-all inline-block text-center">
                  Personal
                </a>
              </motion.div>

              <motion.p 
                className="text-foreground/60 text-sm"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ 
                  duration: 1,
                  delay: 1.4,
                  ease: [0.6, 0.05, -0.01, 0.9]
                }}
              >
                Personal Platform is coming soon.
              </motion.p>
            </motion.div>

            {/* Right Content - 3D Globe */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ 
                duration: 1.5,
                delay: 0.6,
                ease: [0.6, 0.05, -0.01, 0.9]
              }}
              className="flex justify-center lg:justify-end"
            >
              <div className="w-full max-w-md aspect-square relative">
                <Globe />
              </div>
            </motion.div>
          </div>
        </div>

        {/* Footer Disclaimer */}
        <motion.div 
          className="absolute bottom-8 left-0 right-0 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ 
            duration: 1,
            delay: 2,
            ease: [0.6, 0.05, -0.01, 0.9]
          }}
        >
          <p className="text-foreground/40 text-xs max-w-2xl mx-auto px-6">
            Banking services provided by partner banks. Member FDIC. Credit card subject to credit approval. Terms and conditions apply.
          </p>
        </motion.div>
      </section>
    </div>
  )
}
