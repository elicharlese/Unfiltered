'use client'

import { useState, useEffect, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

function CheckoutContent() {
  const searchParams = useSearchParams()
  const [email, setEmail] = useState('')
  const [packageName, setPackageName] = useState('')
  const [isProcessing, setIsProcessing] = useState(false)
  const [isComplete, setIsComplete] = useState(false)

  useEffect(() => {
    const emailParam = searchParams.get('email')
    const packageParam = searchParams.get('package')
    if (emailParam) setEmail(emailParam)
    if (packageParam) setPackageName(packageParam)
  }, [searchParams])

  const handlePayment = async () => {
    setIsProcessing(true)
    // Simulate payment processing
    setTimeout(() => {
      setIsComplete(true)
      setIsProcessing(false)
      // Redirect to order confirmation page
      window.location.href = `/orders/confirmation?package=${encodeURIComponent(packageName)}&email=${encodeURIComponent(email)}`
    }, 3000)
  }

  if (isComplete) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-50 dark:from-gray-900 dark:via-gray-950 dark:to-gray-900">
        <div className="max-w-4xl mx-auto px-6 py-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <div className="w-20 h-20 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-10 h-10 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            
            <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
              Payment Successful!
            </h1>
            
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
              Thank you for purchasing the {packageName}. Your business operating system is now being prepared.
            </p>
            
            <Card className="mb-8">
              <CardHeader>
                <CardTitle className="text-2xl text-gray-900 dark:text-white">
                  What happens next?
                </CardTitle>
              </CardHeader>
              <CardContent>
              
              <div className="space-y-4 text-left">
                <div className="flex items-start">
                  <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center text-white font-bold mr-4 flex-shrink-0">
                    1
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                      Confirmation Email
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300">
                      You'll receive a confirmation email at {email} with your receipt and next steps.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center text-white font-bold mr-4 flex-shrink-0">
                    2
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                      Onboarding Call
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300">
                      We'll schedule a 30-minute onboarding call to customize your operating system.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center text-white font-bold mr-4 flex-shrink-0">
                    3
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                      System Implementation
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300">
                      Your custom business operating system will be implemented within 7-10 business days.
                    </p>
                  </div>
                </div>
              </div>
              </CardContent>
            </Card>
            
            <div className="space-y-4">
              <Link href="/dashboard">
                <Button size="lg">
                  Go to Dashboard
                </Button>
              </Link>
              <div className="text-gray-600 dark:text-gray-300">
                Questions? Contact us at{' '}
                <a href="mailto:support@pureconsulting.com" className="text-green-600 hover:text-green-700">
                  support@pureconsulting.com
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-50 dark:from-gray-900 dark:via-gray-950 dark:to-gray-900">
      <div className="max-w-2xl mx-auto px-6 py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="text-3xl text-gray-900 dark:text-white">
                Complete Your Purchase
              </CardTitle>
            </CardHeader>
            <CardContent>
            
            <div className="mb-8">
              <div className="glass-card p-8">
              <h2 className="text-xl font-bold mb-2 text-white">{packageName}</h2>
              <p className="text-3xl font-bold mb-4 text-white">$997</p>
              <ul className="text-sm space-y-1 text-white/90">
                <li>✓ Custom dashboard setup</li>
                <li>✓ Process documentation templates</li>
                <li>✓ Team training materials</li>
                <li>✓ 90-day implementation plan</li>
                <li>✓ Ongoing support access</li>
              </ul>
            </div>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Email Address
                  </label>
                  <Input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    variant="glass"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Card Information
                  </label>
                  <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg border border-gray-200 dark:border-gray-600">
                    <div className="text-center text-gray-500 dark:text-gray-400">
                      <svg className="w-12 h-12 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                      </svg>
                      <p>Secure payment form would be integrated here</p>
                      <p className="text-sm">Stripe/PayPal integration</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="space-y-4">
              <Link href="/checkout/billing">
                <Button size="lg" className="w-full">
                  Proceed to Checkout
                </Button>
              </Link>
              
              <div className="text-center text-sm text-gray-600 dark:text-gray-400">
                <p>By proceeding, you agree to our Terms of Service and Privacy Policy.</p>
                <p className="mt-2">30-day money-back guarantee.</p>
              </div>
            </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}

export default function Checkout() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-50 dark:from-gray-900 dark:via-gray-950 dark:to-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-green-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-300">Loading checkout...</p>
        </div>
      </div>
    }>
      <CheckoutContent />
    </Suspense>
  )
}
