'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import Image from "next/image";
import Link from "next/link";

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
    <div className="relative overflow-hidden min-h-screen bg-[#051F13]">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Pattern */}
        <motion.div 
          className="absolute inset-0 opacity-10"
          style={{ y: heroY }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-[#16A34A] via-transparent to-[#22C55E]"></div>
          {/* Wavy lines pattern */}
          <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="waves" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
                <path d="M0 50 Q25 30 50 50 T100 50" stroke="#22C55E" strokeWidth="0.5" fill="none" opacity="0.3"/>
                <path d="M0 70 Q25 50 50 70 T100 70" stroke="#4ADE80" strokeWidth="0.5" fill="none" opacity="0.2"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#waves)" />
          </svg>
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
                className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 text-white leading-tight"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ 
                  duration: 1.5,
                  delay: 0.2,
                  ease: [0.6, 0.05, -0.01, 0.9]
                }}
              >
                Your Whole World.<br/>
                <span className="text-white font-bold">Business</span> and <span className="text-white font-bold italic">Personal</span><span className="text-white align-super text-sm">+</span>.<br/>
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
                  <div key={index} className="flex items-center text-white/90 text-sm">
                    <svg className="w-4 h-4 mr-2 text-[#4ADE80]" fill="currentColor" viewBox="0 0 20 20">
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
                <button className="px-8 py-3 bg-[#051F13] text-white font-semibold border border-white/20 hover:bg-[#0A2E0A] transition-all">
                  Business
                </button>
                <button className="px-8 py-3 bg-[#051F13] text-white font-semibold border border-white/20 hover:bg-[#0A2E0A] transition-all">
                  Personal
                </button>
              </motion.div>

              <motion.p 
                className="text-white/60 text-sm"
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

            {/* Right Content - Credit Card */}
            <motion.div
              initial={{ opacity: 0, x: 50, rotateY: 90 }}
              animate={{ opacity: 1, x: 0, rotateY: 0 }}
              transition={{ 
                duration: 1.5,
                delay: 0.6,
                ease: [0.6, 0.05, -0.01, 0.9]
              }}
              className="flex justify-center lg:justify-end"
            >
              <div className="relative">
                {/* Credit Card */}
                <div className="w-96 h-60 bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl shadow-2xl p-8 relative overflow-hidden">
                  {/* Card Pattern */}
                  <div className="absolute inset-0 opacity-5">
                    <div className="absolute top-4 right-4 w-20 h-20 bg-[#22C55E] rounded-full blur-xl"></div>
                    <div className="absolute bottom-4 left-4 w-16 h-16 bg-[#4ADE80] rounded-full blur-lg"></div>
                  </div>
                  
                  {/* Card Content */}
                  <div className="relative z-10">
                    <div className="flex justify-between items-start mb-8">
                      <div>
                        <h3 className="text-gray-800 font-bold text-lg">Infinite Business</h3>
                        <p className="text-gray-600 text-xs">Premium Card</p>
                      </div>
                      <div className="text-right">
                        <div className="text-gray-800 font-mono text-sm">4532</div>
                        <div className="text-gray-800 font-mono text-sm">•••• ••••</div>
                      </div>
                    </div>
                    
                    <div className="flex justify-between items-end">
                      <div className="text-gray-800 font-mono text-lg">3789</div>
                      <div className="text-gray-800 font-bold text-xl">VISA</div>
                    </div>
                  </div>
                  
                  {/* Chip */}
                  <div className="absolute top-8 left-8 w-12 h-10 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-md"></div>
                </div>
                
                {/* Card Shadow */}
                <div className="absolute -bottom-4 left-4 right-4 h-8 bg-black/20 rounded-2xl blur-xl"></div>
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
          <p className="text-white/40 text-xs max-w-2xl mx-auto px-6">
            Banking services provided by partner banks. Member FDIC. Credit card subject to credit approval. Terms and conditions apply.
          </p>
        </motion.div>
      </section>
    </div>
  )
}
