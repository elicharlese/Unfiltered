'use client'

import { useState, Suspense } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { useECommerce, ScheduledItem } from '@/contexts/ECommerceContext'

function CheckoutContent() {
  const router = useRouter()
  const { cart, cartTotal, createOrder, clearCart } = useECommerce()
  const [step, setStep] = useState<'review' | 'customer' | 'scheduling' | 'payment' | 'success'>('review')
  
  const [customerInfo, setCustomerInfo] = useState({
    name: '',
    email: '',
    phone: '',
  })
  
  const [schedules, setSchedules] = useState<ScheduledItem[]>([])
  const [isProcessing, setIsProcessing] = useState(false)
  const [currentOrder, setCurrentOrder] = useState<any>(null)

  // Redirect if no items in cart
  if (cart.length === 0 && step === 'review') {
    return (
      <div className="min-h-screen bg-white dark:bg-[#051F13] flex items-center justify-center">
        <Card className="max-w-md w-full">
          <CardContent className="py-12 text-center">
            <h2 className="text-2xl font-bold mb-4">Your cart is empty</h2>
            <p className="text-muted-foreground mb-6">Add items from our consultation services to proceed with checkout.</p>
            <Link href="/consult">
              <Button className="w-full">Browse Services</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    )
  }

  const handleCustomerInfoChange = (field: string, value: string) => {
    setCustomerInfo(prev => ({ ...prev, [field]: value }))
  }

  const handleScheduleService = (itemId: string, date: string, time: string, notes: string) => {
    const cartItem = cart.find(item => item.id === itemId)
    if (!cartItem) return

    const scheduleId = `SCHED-${Date.now()}`
    const newSchedule: ScheduledItem = {
      id: scheduleId,
      cartItemId: itemId,
      itemName: cartItem.name,
      scheduledDate: date,
      scheduledTime: time,
      customerNotes: notes,
      status: 'scheduled',
    }

    setSchedules(prev => {
      const existing = prev.find(s => s.cartItemId === itemId)
      if (existing) {
        return prev.map(s => s.cartItemId === itemId ? newSchedule : s)
      }
      return [...prev, newSchedule]
    })
  }

  const handleCompleteCheckout = async () => {
    if (!customerInfo.name || !customerInfo.email || !customerInfo.phone) {
      alert('Please fill in all customer information')
      return
    }

    setIsProcessing(true)
    
    // Simulate payment processing
    setTimeout(() => {
      const order = createOrder(customerInfo, schedules)
      setCurrentOrder(order)
      setIsProcessing(false)
      setStep('success')
    }, 2000)
  }

  return (
    <div className="min-h-screen bg-white dark:bg-[#051F13]">
      <div className="max-w-4xl mx-auto px-6 py-12">
        {/* Progress Steps */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-8">
            {['review', 'customer', 'scheduling', 'payment', 'success'].map((s, i) => (
              <div key={s} className="flex items-center flex-1">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all ${
                    step === s ? 'bg-green-600 text-white' :
                    ['review', 'customer', 'scheduling', 'payment'].includes(step) && 
                    ['review', 'customer', 'scheduling', 'payment'].indexOf(step) >= i 
                      ? 'bg-green-200 text-green-700'
                      : 'bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-400'
                  }`}
                >
                  {i + 1}
                </div>
                {i < 4 && (
                  <div className={`flex-1 h-1 mx-2 ${
                    ['review', 'customer', 'scheduling', 'payment'].includes(step) && 
                    ['review', 'customer', 'scheduling', 'payment'].indexOf(step) > i 
                      ? 'bg-green-600'
                      : 'bg-gray-200 dark:bg-gray-700'
                  }`} />
                )}
              </div>
            ))}
          </div>
          <div className="flex justify-between text-sm">
            <span className={step === 'review' ? 'text-green-600 font-semibold' : 'text-gray-600 dark:text-gray-400'}>Review</span>
            <span className={step === 'customer' ? 'text-green-600 font-semibold' : 'text-gray-600 dark:text-gray-400'}>Info</span>
            <span className={step === 'scheduling' ? 'text-green-600 font-semibold' : 'text-gray-600 dark:text-gray-400'}>Schedule</span>
            <span className={step === 'payment' ? 'text-green-600 font-semibold' : 'text-gray-600 dark:text-gray-400'}>Payment</span>
            <span className={step === 'success' ? 'text-green-600 font-semibold' : 'text-gray-600 dark:text-gray-400'}>Complete</span>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          key={step}
        >
          {/* Step 1: Review Cart */}
          {step === 'review' && (
            <Card>
              <CardHeader>
                <CardTitle>Review Your Order</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  {cart.map((item) => (
                    <div key={item.id} className="flex justify-between items-center p-4 bg-slate-50 dark:bg-slate-800 rounded-lg">
                      <div>
                        <h3 className="font-semibold">{item.name}</h3>
                        <p className="text-sm text-muted-foreground">Qty: {item.quantity} × ${item.price}</p>
                      </div>
                      <span className="font-bold">${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>
                <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
                  <div className="flex justify-between items-center text-lg font-bold">
                    <span>Total:</span>
                    <span>${cartTotal().toFixed(2)}</span>
                  </div>
                </div>
                <Button className="w-full" size="lg" onClick={() => setStep('customer')}>
                  Continue to Checkout
                </Button>
              </CardContent>
            </Card>
          )}

          {/* Step 2: Customer Information */}
          {step === 'customer' && (
            <Card>
              <CardHeader>
                <CardTitle>Your Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <label className="block text-sm font-medium mb-2">Full Name *</label>
                  <input
                    type="text"
                    value={customerInfo.name}
                    onChange={(e) => handleCustomerInfoChange('name', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-slate-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-green-600 focus:border-transparent"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Email Address *</label>
                  <input
                    type="email"
                    value={customerInfo.email}
                    onChange={(e) => handleCustomerInfoChange('email', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-slate-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-green-600 focus:border-transparent"
                    placeholder="john@example.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Phone Number *</label>
                  <input
                    type="tel"
                    value={customerInfo.phone}
                    onChange={(e) => handleCustomerInfoChange('phone', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-slate-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-green-600 focus:border-transparent"
                    placeholder="+1 (555) 000-0000"
                  />
                </div>
                <div className="flex gap-4">
                  <Button variant="outline" className="flex-1" onClick={() => setStep('review')}>
                    Back
                  </Button>
                  <Button className="flex-1" size="lg" onClick={() => setStep('scheduling')}>
                    Schedule Services
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Step 3: Schedule Services */}
          {step === 'scheduling' && (
            <Card>
              <CardHeader>
                <CardTitle>Schedule Your Services</CardTitle>
              </CardHeader>
              <CardContent className="space-y-8">
                {cart.map((item) => {
                  const schedule = schedules.find(s => s.cartItemId === item.id)
                  return (
                    <div key={item.id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-6">
                      <h3 className="font-bold text-lg mb-4">{item.name}</h3>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium mb-2">Date *</label>
                          <input
                            type="date"
                            value={schedule?.scheduledDate || ''}
                            onChange={(e) => handleScheduleService(item.id, e.target.value, schedule?.scheduledTime || '10:00', schedule?.customerNotes || '')}
                            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-slate-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-green-600 focus:border-transparent"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-2">Time *</label>
                          <input
                            type="time"
                            value={schedule?.scheduledTime || '10:00'}
                            onChange={(e) => handleScheduleService(item.id, schedule?.scheduledDate || '', e.target.value, schedule?.customerNotes || '')}
                            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-slate-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-green-600 focus:border-transparent"
                          />
                        </div>
                      </div>
                      <div className="mt-4">
                        <label className="block text-sm font-medium mb-2">Notes</label>
                        <textarea
                          value={schedule?.customerNotes || ''}
                          onChange={(e) => handleScheduleService(item.id, schedule?.scheduledDate || '', schedule?.scheduledTime || '10:00', e.target.value)}
                          className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-slate-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-green-600 focus:border-transparent"
                          placeholder="Any specific topics or requirements..."
                          rows={3}
                        />
                      </div>
                      {schedule && (
                        <div className="mt-3 text-sm text-green-600 font-medium">
                          ✓ Scheduled for {new Date(schedule.scheduledDate).toLocaleDateString()} at {schedule.scheduledTime}
                        </div>
                      )}
                    </div>
                  )
                })}
                <div className="flex gap-4">
                  <Button variant="outline" className="flex-1" onClick={() => setStep('customer')}>
                    Back
                  </Button>
                  <Button className="flex-1" size="lg" onClick={() => setStep('payment')}>
                    Review Payment
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Step 4: Payment Review */}
          {step === 'payment' && (
            <Card>
              <CardHeader>
                <CardTitle>Complete Your Purchase</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4 p-4 bg-slate-50 dark:bg-slate-800 rounded-lg">
                  <h3 className="font-bold text-lg">Order Summary</h3>
                  {cart.map((item) => (
                    <div key={item.id} className="flex justify-between">
                      <span>{item.name} × {item.quantity}</span>
                      <span>${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                  <div className="border-t border-gray-200 dark:border-gray-700 pt-4 flex justify-between font-bold text-lg">
                    <span>Total:</span>
                    <span>${cartTotal().toFixed(2)}</span>
                  </div>
                </div>

                <div className="p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg">
                  <p className="text-sm text-gray-700 dark:text-gray-300">
                    Payment processing is simulated. In production, this would integrate with Stripe or PayPal.
                  </p>
                </div>

                <div className="flex gap-4">
                  <Button variant="outline" className="flex-1" onClick={() => setStep('scheduling')}>
                    Back
                  </Button>
                  <Button 
                    className="flex-1" 
                    size="lg" 
                    onClick={handleCompleteCheckout}
                    disabled={isProcessing}
                  >
                    {isProcessing ? 'Processing...' : `Pay $${cartTotal().toFixed(2)}`}
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Step 5: Success */}
          {step === 'success' && currentOrder && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              <Card>
                <CardContent className="py-12">
                  <div className="text-center mb-8">
                    <div className="w-20 h-20 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto mb-6">
                      <svg className="w-10 h-10 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <h2 className="text-3xl font-bold mb-2">Order Confirmed!</h2>
                    <p className="text-muted-foreground mb-4">Order #{currentOrder.orderNumber}</p>
                  </div>

                  <div className="space-y-4 p-4 bg-slate-50 dark:bg-slate-800 rounded-lg mb-6">
                    <h3 className="font-bold">Order Details</h3>
                    {currentOrder.items.map((item: any) => (
                      <div key={item.id} className="text-sm">
                        <div className="font-medium">{item.name}</div>
                        <div className="text-muted-foreground">Qty: {item.quantity} × ${item.price}</div>
                      </div>
                    ))}
                    <div className="border-t border-gray-200 dark:border-gray-700 pt-4 flex justify-between font-bold">
                      <span>Total Paid:</span>
                      <span>${currentOrder.totalAmount.toFixed(2)}</span>
                    </div>
                  </div>

                  <div className="space-y-2 p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg mb-6">
                    <h3 className="font-bold text-sm">What's Next?</h3>
                    <ul className="text-sm space-y-2 text-gray-700 dark:text-gray-300">
                      <li>✓ Confirmation email sent to {currentOrder.customerEmail}</li>
                      <li>✓ Your consultations have been scheduled</li>
                      <li>✓ Access your orders and schedules anytime</li>
                    </ul>
                  </div>

                  <div className="flex flex-col gap-3">
                    <Link href="/orders" className="w-full">
                      <Button className="w-full" size="lg">View My Orders</Button>
                    </Link>
                    <Link href="/schedules" className="w-full">
                      <Button variant="outline" className="w-full" size="lg">View My Schedule</Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  )
}

export default function Checkout() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-white dark:bg-[#051F13] flex items-center justify-center">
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
