'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  const { scrollY } = useScroll()
  
  const heroY = useTransform(scrollY, [0, 1000], [0, -300])
  const whatThisIsY = useTransform(scrollY, [0, 1000], [0, -150])
  const whatWeDoY = useTransform(scrollY, [0, 1000], [0, -100])
  const services = [
    {
      title: 'Website & App Development',
      description: 'Custom-built digital solutions tailored to your business needs',
      icon: '💻',
      color: 'from-blue-500 to-blue-600',
    },
    {
      title: 'Business Development',
      description: 'Strategic growth and optimization for your business',
      icon: '📈',
      color: 'from-purple-500 to-purple-600',
    },
    {
      title: 'Operations Consulting',
      description: 'Streamline your operations for maximum efficiency',
      icon: '⚙️',
      color: 'from-green-500 to-green-600',
    },
  ]

  const testimonials = [
    {
      quote: 'Unfiltered Consulting transformed our digital presence and increased our revenue by 300%.',
      author: 'Sarah Johnson',
      company: 'TechStart Inc.',
    },
    {
      quote: 'Their operational expertise helped us streamline our processes and save millions.',
      author: 'Michael Chen',
      company: 'Global Solutions',
    },
    {
      quote: 'The team delivered our custom app on time and under budget. Exceptional service!',
      author: 'Emily Rodriguez',
      company: 'Innovate Corp.',
    },
  ]

  const work = [
    {
      title: 'E-commerce Platform',
      category: 'Web Development',
      image: '🛍️',
    },
    {
      title: 'Business Analytics Dashboard',
      category: 'Data Analysis',
      image: '📊',
    },
    {
      title: 'Mobile Banking App',
      category: 'App Development',
      image: '📱',
    },
    {
      title: 'Supply Chain Optimization',
      category: 'Operations',
      image: '🚚',
    },
  ]

  return (
    <div className="relative overflow-hidden min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-950 dark:to-gray-900">
        <motion.div 
          className="absolute inset-0 opacity-10"
          style={{ y: heroY }}
        >
          <div className="absolute top-20 left-10 w-64 h-64 bg-blue-500 blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500 blur-3xl"></div>
        </motion.div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-6 py-24">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ 
              duration: 1.2, 
              ease: [0.6, 0.05, -0.01, 0.9]
            }}
            className="text-center max-w-4xl mx-auto"
          >
            <motion.h1 
              className="text-6xl md:text-8xl lg:text-9xl font-bold mb-8 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ 
                duration: 1.5,
                delay: 0.2,
                ease: [0.6, 0.05, -0.01, 0.9]
              }}
            >
              UNFILTERED
            </motion.h1>
            <motion.h1 
              className="text-6xl md:text-8xl lg:text-9xl font-bold mb-8 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent"
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ 
                duration: 1.5,
                delay: 0.4,
                ease: [0.6, 0.05, -0.01, 0.9]
              }}
            >
              CONSULTING
            </motion.h1>
            <motion.h2 
              className="text-2xl md:text-3xl font-light mb-8 text-gray-700 dark:text-gray-200"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ 
                duration: 1,
                delay: 0.8,
                ease: [0.6, 0.05, -0.01, 0.9]
              }}
            >
              Your Business. Structured. Scaled. Simplified.
            </motion.h2>
            <motion.p 
              className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-12 leading-relaxed max-w-3xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ 
                duration: 1,
                delay: 1.0,
                ease: [0.6, 0.05, -0.01, 0.9]
              }}
            >
              You don't need more tools.<br/>
              You need clarity, structure, and execution that actually compounds.
            </motion.p>
            <motion.p 
              className="text-lg md:text-xl text-gray-600 dark:text-gray-300 mb-12 leading-relaxed max-w-2xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ 
                duration: 1,
                delay: 1.2,
                ease: [0.6, 0.05, -0.01, 0.9]
              }}
            >
              Unfiltered Consulting is a <strong>business operating layer</strong>—designed to connect strategy, systems, and growth into one cohesive flow. We don't just advise. We <strong>architect how your business runs.</strong>
            </motion.p>
            <motion.div 
              className="flex flex-col sm:flex-row gap-4 justify-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ 
                duration: 1,
                delay: 1.4,
                ease: [0.6, 0.05, -0.01, 0.9]
              }}
            >
              <Link
                href="/questionnaire"
                className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold hover:shadow-xl hover:shadow-blue-500/30 transition-all transform hover:-translate-y-0.5 outline-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
              >
                Build Your Business Operating System
              </Link>
              <Link
                href="/services"
                className="px-8 py-4 bg-white dark:bg-gray-800 text-gray-900 dark:text-white font-semibold border border-gray-200 dark:border-gray-700 hover:border-blue-500 dark:hover:border-blue-500 transition-all outline-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
              >
                View Services
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* What This Is Section */}
      <section className="py-24 relative overflow-hidden">
        <motion.div 
          className="max-w-7xl mx-auto px-6"
          style={{ y: whatThisIsY }}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              What This Is
            </h2>
            <h3 className="text-2xl md:text-3xl font-light mb-8 text-gray-700 dark:text-gray-200">
              A System for How You Operate
            </h3>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <p className="text-lg text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                Most businesses break under fragmentation—too many tools, disconnected processes, and decisions made without visibility.
              </p>
              <p className="text-lg text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                We replace that chaos with:
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass-card p-8"
            >
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white font-bold mr-4 flex-shrink-0">
                    ✓
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">
                      Unified Business Architecture
                    </h4>
                    <p className="text-gray-600 dark:text-gray-300">
                      Align operations, marketing, product, and finance into one system
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center text-white font-bold mr-4 flex-shrink-0">
                    ✓
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">
                      Custom Process Design
                    </h4>
                    <p className="text-gray-600 dark:text-gray-300">
                      Build workflows that match <em>your</em> business—not someone else's template
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center text-white font-bold mr-4 flex-shrink-0">
                    ✓
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">
                      Connected Data & Decisions
                    </h4>
                    <p className="text-gray-600 dark:text-gray-300">
                      Turn scattered information into structured intelligence
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center text-white font-bold mr-4 flex-shrink-0">
                    ✓
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">
                      Execution Frameworks
                    </h4>
                    <p className="text-gray-600 dark:text-gray-300">
                      Bridge the gap between ideas and outcomes
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <p className="text-2xl font-bold text-gray-900 dark:text-white">
              Because when everything is connected,<br/>
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                execution becomes inevitable.
              </span>
            </p>
          </motion.div>
        </motion.div>
      </section>

      {/* What We Do Section */}
      <section className="py-24 bg-gray-50 dark:bg-gray-950 relative overflow-hidden">
        <motion.div 
          className="max-w-7xl mx-auto px-6"
          style={{ y: whatWeDoY }}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              What We Do
            </h2>
            <h3 className="text-2xl md:text-3xl font-light mb-8 text-gray-700 dark:text-gray-200">
              Build, Optimize, and Scale Your Machine
            </h3>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              We operate at the intersection of <strong>strategy, systems, and growth</strong>:
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="glass-card p-8"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white text-2xl mb-6">
                🏗️
              </div>
              <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">
                Business System Design
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Architect your internal "operating system" for clarity and scale
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="glass-card p-8"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center text-white text-2xl mb-6">
                ⚡
              </div>
              <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">
                Workflow Automation
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Eliminate repetitive work and reduce human error
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="glass-card p-8"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center text-white text-2xl mb-6">
                📈
              </div>
              <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">
                Growth Infrastructure
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Build systems that support acquisition, retention, and expansion
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="glass-card p-8"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center text-white text-2xl mb-6">
                📊
              </div>
              <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">
                Data & Dashboarding
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Create real-time visibility into performance and decision-making
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="glass-card p-8"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-red-600 flex items-center justify-center text-white text-2xl mb-6">
                💡
              </div>
              <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">
                Consulting & Advisory
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Strategic guidance grounded in execution—not theory
              </p>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-16"
          >
            <p className="text-lg text-gray-600 dark:text-gray-300 italic">
              Everything is modular. Everything is intentional.<br/>
              Everything is built to evolve as you grow.
            </p>
          </motion.div>
        </motion.div>
      </section>

      {/* How It Works Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              How It Works
            </h2>
            <h3 className="text-2xl md:text-3xl font-light mb-8 text-gray-700 dark:text-gray-200">
              Simple. Structured. Effective.
            </h3>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-center"
            >
              <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white text-3xl font-bold mx-auto mb-6">
                1
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
                Diagnose
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                We map your current systems, bottlenecks, and inefficiencies.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-center"
            >
              <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center text-white text-3xl font-bold mx-auto mb-6">
                2
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
                Architect
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                We design a tailored system that aligns with your goals.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="text-center"
            >
              <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center text-white text-3xl font-bold mx-auto mb-6">
                3
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
                Deploy & Scale
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                We implement, optimize, and evolve your workflows over time.
              </p>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-16"
          >
            <p className="text-xl text-gray-600 dark:text-gray-300">
              No fluff. No overcomplication.<br/>
              Just <strong>clear systems that drive results.</strong>
            </p>
          </motion.div>
        </div>
      </section>

      {/* Who This Is For Section */}
      <section className="py-24 bg-gray-50 dark:bg-gray-950 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Who This Is For
            </h2>
            <h3 className="text-2xl md:text-3xl font-light mb-8 text-gray-700 dark:text-gray-200">
              Builders, Operators, and Visionaries
            </h3>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="glass-card p-8 text-center"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white text-2xl mb-6 mx-auto">
                🚀
              </div>
              <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">
                Founders
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Scaling beyond early traction
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="glass-card p-8 text-center"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center text-white text-2xl mb-6 mx-auto">
                ⚡
              </div>
              <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">
                Startups
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Needing structure without rigidity
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="glass-card p-8 text-center"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center text-white text-2xl mb-6 mx-auto">
                👥
              </div>
              <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">
                Teams
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Tired of juggling disconnected tools
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="glass-card p-8 text-center"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center text-white text-2xl mb-6 mx-auto">
                🎯
              </div>
              <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">
                Operators
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Who want clarity, control, and leverage
              </p>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-16"
          >
            <p className="text-2xl font-bold text-gray-900 dark:text-white">
              If your business feels like it's <span className="text-orange-600">working harder than it should…</span><br/>
              this is where that changes.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Philosophy
            </h2>
            <h3 className="text-2xl md:text-3xl font-light mb-8 text-gray-700 dark:text-gray-200">
              Less Noise. More Signal.
            </h3>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
                <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
                  Unfiltered Consulting Communications Hub
                </h1>
                <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
                  Manage emails, direct messages, chatbot conversations, and customer orders all in one place.
                </p>
                <div className="flex flex-col gap-4 text-base font-medium sm:flex-row">
                  <Link
                    href="/communications"
                    className="flex h-12 w-full items-center justify-center gap-2 bg-foreground px-5 text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc] md:w-[158px]"
                  >
                    Open Communications Hub
                  </Link>
                  <Link
                    href="/communications/email"
                    className="flex h-12 w-full items-center justify-center border border-solid border-black/[.08] px-5 transition-colors hover:border-transparent hover:bg-black/[.04] dark:border-white/[.145] dark:hover:bg-[#1a1a1a] md:w-[158px]"
                  >
                    Email Client
                  </Link>
                </div>
              </div>
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
                Most businesses don't fail from lack of effort.<br/>
                They fail from lack of structure.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="w-8 h-8 bg-blue-600 flex items-center justify-center text-white text-sm font-bold mr-4 flex-shrink-0 mt-1">
                    ✓
                  </div>
                  <div>
                    <h4 className="text-lg font-bold mb-2 text-gray-900 dark:text-white">
                      Complexity should be <strong>designed</strong>, not endured
                    </h4>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="w-8 h-8 bg-purple-600 flex items-center justify-center text-white text-sm font-bold mr-4 flex-shrink-0 mt-1">
                    ✓
                  </div>
                  <div>
                    <h4 className="text-lg font-bold mb-2 text-gray-900 dark:text-white">
                      Systems should <strong>adapt to you</strong>, not the other way around
                    </h4>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="w-8 h-8 bg-green-600 flex items-center justify-center text-white text-sm font-bold mr-4 flex-shrink-0 mt-1">
                    ✓
                  </div>
                  <div>
                    <h4 className="text-lg font-bold mb-2 text-gray-900 dark:text-white">
                      Growth comes from <strong>clarity + execution</strong>, not just ideas
                    </h4>
                  </div>
                </div>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass-card p-8 text-center"
            >
              <p className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                This is consulting stripped down to what actually matters.
              </p>
              <div className="w-24 h-24 bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center text-white text-4xl font-bold mx-auto">
                UC
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 pb-32 relative overflow-hidden bg-gradient-to-br from-blue-600 to-purple-600">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white blur-3xl"></div>
        </div>
        
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
              Build Your Business Operating System
            </h2>
            <h3 className="text-2xl md:text-3xl font-light mb-8 text-blue-100">
              Your next level isn't another tactic.<br/>
              It's a better system.
            </h3>
            <p className="text-xl text-blue-100 mb-12 max-w-2xl mx-auto">
              Let's build it.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <Link
                href="/book"
                className="px-8 py-4 bg-white text-blue-600 font-semibold hover:shadow-xl hover:shadow-white/30 transition-all transform hover:-translate-y-0.5 outline-none focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-blue-600"
              >
                Book a Consultation
              </Link>
              <Link
                href="/services"
                className="px-8 py-4 bg-transparent text-white font-semibold border-2 border-white hover:bg-white hover:text-blue-600 transition-all outline-none focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-transparent"
              >
                View Case Studies
              </Link>
            </div>
            
            {/* Download One-Pager */}
            <div className="p-6 max-w-md mx-auto bg-white/10 backdrop-blur-md">
              <h3 className="text-xl font-semibold mb-4 text-white">Download Our One-Pager</h3>
              <p className="text-blue-100 mb-4">
                Get a complete overview of our services and approach in a single document.
              </p>
              <a
                href="/pure-consulting-one-pager.pdf"
                download
                className="inline-flex items-center px-6 py-3 bg-white text-blue-600 font-semibold hover:bg-gray-100 transition-colors"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Download PDF
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
