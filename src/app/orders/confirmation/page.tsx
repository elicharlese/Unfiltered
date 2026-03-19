'use client'

import { useState, useEffect, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

function OrderConfirmationContent() {
  const searchParams = useSearchParams()
  const [orderData, setOrderData] = useState({
    orderNumber: '',
    packageName: '',
    email: '',
    amount: '',
    date: ''
  })

  useEffect(() => {
    // Generate order data from URL params or create mock data
    const orderNum = `ORD-${Date.now().toString().slice(-6)}`
    const packageName = searchParams.get('package') || 'Business Operating System'
    const email = searchParams.get('email') || 'customer@user.com'
    
    setOrderData({
      orderNumber: orderNum,
      packageName: packageName,
      email: email,
      amount: '$997',
      date: new Date().toLocaleDateString()
    })
  }, [searchParams])

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-950 dark:to-gray-900">
      <div className="max-w-4xl mx-auto px-6 py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          {/* Success Icon */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="w-20 h-20 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto mb-6"
          >
            <svg className="w-10 h-10 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </motion.div>
          
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Thank You!
          </h1>
          
          <h2 className="text-2xl md:text-3xl font-semibold text-gray-700 dark:text-gray-300 mb-6">
            Your Order Has Been Confirmed
          </h2>
          
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
            We truly appreciate your business and are excited to help you transform your operations with our Business Operating System.
          </p>
          
          {/* Order Details Card */}
          <Card className="mb-8 text-left">
            <CardHeader>
              <CardTitle className="text-2xl text-gray-900 dark:text-white">
                Order Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Order Number</h3>
                  <p className="text-lg font-semibold text-gray-900 dark:text-white">{orderData.orderNumber}</p>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Date</h3>
                  <p className="text-lg font-semibold text-gray-900 dark:text-white">{orderData.date}</p>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Package</h3>
                  <p className="text-lg font-semibold text-gray-900 dark:text-white">{orderData.packageName}</p>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Total Amount</h3>
                  <p className="text-lg font-semibold text-gray-900 dark:text-white">{orderData.amount}</p>
                </div>
              </div>
              
              <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
                <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Email Confirmation Sent To</h3>
                <p className="text-lg font-semibold text-gray-900 dark:text-white">{orderData.email}</p>
              </div>
            </CardContent>
          </Card>
          
          {/* Next Steps */}
          <Card className="mb-8 text-left">
            <CardHeader>
              <CardTitle className="text-2xl text-gray-900 dark:text-white">
                What's Next?
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold mr-4 flex-shrink-0">
                    1
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                      Check Your Email
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300">
                      You'll receive a detailed confirmation email with your receipt and next steps within 5 minutes.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold mr-4 flex-shrink-0">
                    2
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                      Schedule Onboarding
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300">
                      Book your 30-minute onboarding call to customize your business operating system.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold mr-4 flex-shrink-0">
                    3
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                      Track Your Progress
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300">
                      Monitor your implementation progress in your dashboard.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
          
          {/* Action Buttons */}
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/dashboard">
                <Button buttonSize="lg">
                  Go to Dashboard
                </Button>
              </Link>
              <Link href="/orders">
                <Button variant="outline" buttonSize="lg">
                  View Order Status
                </Button>
              </Link>
            </div>
            
            <div className="text-gray-600 dark:text-gray-300">
              <p>Need help? Contact us at{' '}
                <a href="mailto:support@pureconsulting.com" className="text-blue-600 hover:text-blue-700">
                  support@pureconsulting.com
                </a>
              </p>
              <p className="mt-2">Order Number: <strong>{orderData.orderNumber}</strong></p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default function OrderConfirmation() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-950 dark:to-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-300">Loading order confirmation...</p>
        </div>
      </div>
    }>
      <OrderConfirmationContent />
    </Suspense>
  )
}
