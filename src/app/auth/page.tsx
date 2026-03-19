'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useRouter } from 'next/navigation'
import { Eye, EyeOff, ArrowLeft, Check } from 'lucide-react'

const AuthPage = () => {
  const [loginMethod, setLoginMethod] = useState<'email' | 'phone'>('email')
  const [showPassword, setShowPassword] = useState(false)
  const [rememberEmail, setRememberEmail] = useState(true)
  const [formData, setFormData] = useState({
    email: 'elicharles.e@gmail.com',
    password: '',
    phone: ''
  })
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    // Simulate authentication
    setTimeout(() => {
      setIsLoading(false)
      console.log('Login attempt:', { email: formData.email })
      router.push('/app')
    }, 2000)
  }

  return (
    <div className="min-h-screen bg-green-950 flex">
      {/* Left Side - Login Form */}
      <div className="w-full lg:w-1/2 flex flex-col p-8 lg:p-16">
        {/* Logo and Back Button */}
        <div className="mb-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center space-x-4"
          >
            <div className="text-white">
              <h1 className="text-3xl font-serif font-bold">Flex</h1>
            </div>
          </motion.div>
          
          <motion.button
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-6 flex items-center text-green-300 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </motion.button>
        </div>

        {/* Login Form */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex-1 max-w-md"
        >
          <h2 className="text-4xl font-serif text-white mb-8">Log in to Flex</h2>
          
          {/* Login Method Tabs */}
          <div className="mb-8">
            <p className="text-green-300 mb-4">Select a login method</p>
            <div className="flex space-x-2">
              <button
                onClick={() => setLoginMethod('email')}
                className={`px-6 py-3 rounded-lg font-medium transition-all ${
                  loginMethod === 'email'
                    ? 'bg-green-600 text-white'
                    : 'bg-green-900 text-green-300 hover:bg-green-800'
                }`}
              >
                Email
              </button>
              <button
                onClick={() => setLoginMethod('phone')}
                className={`px-6 py-3 rounded-lg font-medium transition-all ${
                  loginMethod === 'phone'
                    ? 'bg-green-600 text-white'
                    : 'bg-green-900 text-green-300 hover:bg-green-800'
                }`}
              >
                Phone number
              </button>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {loginMethod === 'email' ? (
              <div>
                <label className="block text-green-300 mb-2">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 bg-green-900 border border-green-800 rounded-lg text-white placeholder-green-700 focus:outline-none focus:border-green-600 focus:ring-2 focus:ring-green-600/20"
                />
              </div>
            ) : (
              <div>
                <label className="block text-green-300 mb-2">Phone number</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  required
                  placeholder="+1 (555) 000-0000"
                  className="w-full px-4 py-3 bg-green-900 border border-green-800 rounded-lg text-white placeholder-green-700 focus:outline-none focus:border-green-600 focus:ring-2 focus:ring-green-600/20"
                />
              </div>
            )}

            <div>
              <label className="block text-green-300 mb-2">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 bg-green-900 border border-green-800 rounded-lg text-white placeholder-green-700 focus:outline-none focus:border-green-600 focus:ring-2 focus:ring-green-600/20 pr-12"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-green-400 hover:text-white"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* Remember Email and Forgot Password */}
            <div className="flex items-center justify-between">
              <label className="flex items-center text-green-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberEmail}
                  onChange={(e) => setRememberEmail(e.target.checked)}
                  className="w-4 h-4 text-green-600 border-green-700 rounded focus:ring-green-600 focus:ring-2 bg-green-900 border-green-800"
                />
                <span className="ml-2 text-sm">Remember email</span>
              </label>
              <button
                type="button"
                className="text-sm text-green-300 hover:text-white transition-colors"
              >
                Forgot Password?
              </button>
            </div>

            {/* Login Button */}
            <motion.button
              type="submit"
              disabled={isLoading}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-3 px-6 bg-green-600 text-white font-semibold rounded-lg shadow-lg hover:bg-green-500 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  className="w-6 h-6 border-2 border-white border-t-transparent rounded-full mx-auto"
                />
              ) : (
                'Log in'
              )}
            </motion.button>
          </form>
        </motion.div>
      </div>

      {/* Right Side - Visual Elements */}
      <div className="hidden lg:flex lg:w-1/2 items-center justify-center bg-gradient-to-br from-green-900 to-green-950 relative overflow-hidden">
        {/* Phone Mockup */}
        <motion.div
          initial={{ opacity: 0, x: 50, rotateY: -15 }}
          animate={{ opacity: 1, x: 0, rotateY: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="relative z-10"
          style={{ perspective: '1000px' }}
        >
          {/* Phone Frame */}
          <div className="w-80 h-96 bg-black rounded-3xl p-2 shadow-2xl">
            <div className="w-full h-full bg-gradient-to-b from-green-50 to-green-100 rounded-2xl overflow-hidden">
              {/* Phone Screen Content */}
              <div className="p-4 h-full flex flex-col">
                {/* App Header */}
                <div className="flex justify-between items-center mb-4">
                  <div className="w-6 h-6 bg-green-600 rounded-full"></div>
                  <div className="text-xs text-gray-600">9:41 AM</div>
                  <div className="flex space-x-1">
                    <div className="w-4 h-3 bg-green-600 rounded-sm"></div>
                    <div className="w-4 h-3 bg-green-600 rounded-sm"></div>
                    <div className="w-4 h-3 bg-green-600 rounded-sm"></div>
                  </div>
                </div>

                {/* App Tabs */}
                <div className="flex space-x-4 mb-6 border-b border-green-200">
                  <button className="pb-2 px-1 text-sm font-medium text-green-700 border-b-2 border-green-600">Summary</button>
                  <button className="pb-2 px-1 text-sm text-gray-500">Banking</button>
                  <button className="pb-2 px-1 text-sm text-gray-500">Credit</button>
                </div>

                {/* Account Balance */}
                <div className="mb-6">
                  <p className="text-xs text-gray-600 mb-1">Total Banking Balance</p>
                  <p className="text-2xl font-bold text-gray-800">$12,450.00</p>
                  <p className="text-xs text-green-600">↑ 12.5% from last month</p>
                </div>

                {/* Activity */}
                <div className="mb-6">
                  <p className="text-xs text-gray-600 mb-2">Last 19 Days</p>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <div className="flex items-center space-x-2">
                        <div className="w-8 h-8 bg-green-200 rounded-full"></div>
                        <div>
                          <p className="text-xs font-medium">Deposit</p>
                          <p className="text-xs text-gray-500">Today</p>
                        </div>
                      </div>
                      <p className="text-sm font-medium text-green-600">+$500</p>
                    </div>
                    <div className="flex justify-between items-center">
                      <div className="flex items-center space-x-2">
                        <div className="w-8 h-8 bg-red-200 rounded-full"></div>
                        <div>
                          <p className="text-xs font-medium">Withdrawal</p>
                          <p className="text-xs text-gray-500">Yesterday</p>
                        </div>
                      </div>
                      <p className="text-sm font-medium text-red-600">-$200</p>
                    </div>
                  </div>
                </div>

                {/* Available Credit */}
                <div className="mt-auto">
                  <p className="text-xs text-gray-600 mb-1">Available Credit</p>
                  <p className="text-lg font-bold text-gray-800">$8,500.00</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Credit Cards */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="absolute bottom-20 right-20 space-y-2"
        >
          {/* First Card */}
          <div className="w-48 h-28 bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg shadow-xl p-4 transform rotate-6">
            <div className="flex justify-between items-start mb-8">
              <div className="w-8 h-8 bg-yellow-400 rounded-sm"></div>
              <div className="text-white text-xs">PLATINUM</div>
            </div>
            <div className="text-white text-xs tracking-wider mb-2">•••• •••• •••• 4532</div>
            <div className="text-white text-xs">12/25</div>
          </div>

          {/* Second Card */}
          <div className="w-48 h-28 bg-gradient-to-br from-green-800 to-green-900 rounded-lg shadow-xl p-4 transform -rotate-3 -translate-y-4">
            <div className="flex justify-between items-start mb-8">
              <div className="w-8 h-8 bg-blue-400 rounded-full"></div>
              <div className="text-white text-xs">BUSINESS</div>
            </div>
            <div className="text-white text-xs tracking-wider mb-2">•••• •••• •••• 7891</div>
            <div className="text-white text-xs">09/24</div>
          </div>
        </motion.div>

        {/* Background Elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 right-20 w-64 h-64 bg-green-400 rounded-full filter blur-3xl"></div>
          <div className="absolute bottom-20 left-20 w-96 h-96 bg-green-600 rounded-full filter blur-3xl"></div>
        </div>
      </div>
    </div>
  )
}

export default AuthPage
