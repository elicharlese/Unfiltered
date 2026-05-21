'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { useECommerce, Order } from '@/contexts/ECommerceContext'

export default function Orders() {
  const { orders, updateOrderStatus } = useECommerce()
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null)
  const [filter, setFilter] = useState<'all' | 'pending' | 'confirmed' | 'completed' | 'cancelled'>('all')

  const filteredOrders = filter === 'all' 
    ? orders 
    : orders.filter(order => order.status === filter)

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200'
      case 'confirmed': return 'bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200'
      case 'completed': return 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200'
      case 'cancelled': return 'bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200'
      default: return 'bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-gray-200'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending': return '⏳'
      case 'confirmed': return '✓'
      case 'completed': return '✓✓'
      case 'cancelled': return '✗'
      default: return '•'
    }
  }

  return (
    <div className="min-h-screen bg-white dark:bg-[#051F13]">
      {/* Hero Section */}
      <section className="py-20 px-6 bg-white dark:bg-[#051F13]">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
              Your Orders
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl">
              Track your consultations and service purchases. View details, manage schedules, and monitor order status.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Orders Section */}
      <section className="py-12 px-6 bg-white dark:bg-[#051F13]">
        <div className="max-w-7xl mx-auto">
          {orders.length === 0 ? (
            <Card>
              <CardContent className="py-12 text-center">
                <div className="text-6xl mb-4">📦</div>
                <h2 className="text-2xl font-bold mb-2">No Orders Yet</h2>
                <p className="text-muted-foreground mb-6">Start by browsing our consultation services and adding them to your cart.</p>
                <Link href="/consult">
                  <Button size="lg">Browse Services</Button>
                </Link>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-6">
              {/* Filter Tabs */}
              <div className="flex flex-wrap gap-2">
                {['all', 'pending', 'confirmed', 'completed', 'cancelled'].map(f => (
                  <button
                    key={f}
                    onClick={() => setFilter(f as any)}
                    className={`px-4 py-2 rounded-lg font-medium transition-all capitalize ${
                      filter === f
                        ? 'bg-green-600 text-white'
                        : 'bg-slate-100 dark:bg-slate-800 text-gray-700 dark:text-gray-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>

              {/* Orders List */}
              <div className="space-y-4">
                {filteredOrders.length === 0 ? (
                  <Card>
                    <CardContent className="py-12 text-center">
                      <p className="text-muted-foreground">No {filter !== 'all' ? filter : ''} orders found.</p>
                    </CardContent>
                  </Card>
                ) : (
                  filteredOrders.map((order, index) => (
                    <motion.div
                      key={order.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                        <CardContent className="p-6">
                          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                            <div className="flex-1">
                              <div className="flex items-center gap-3 mb-3">
                                <h3 className="text-lg font-bold">{order.orderNumber}</h3>
                                <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(order.status)}`}>
                                  {getStatusIcon(order.status)} {order.status}
                                </span>
                              </div>
                              
                              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm mb-3">
                                <div>
                                  <p className="text-muted-foreground">Customer</p>
                                  <p className="font-medium">{order.customerName}</p>
                                </div>
                                <div>
                                  <p className="text-muted-foreground">Email</p>
                                  <p className="font-medium text-sm">{order.customerEmail}</p>
                                </div>
                                <div>
                                  <p className="text-muted-foreground">Items</p>
                                  <p className="font-medium">{order.items.length} service(s)</p>
                                </div>
                                <div>
                                  <p className="text-muted-foreground">Total</p>
                                  <p className="font-bold text-green-600">${order.totalAmount.toFixed(2)}</p>
                                </div>
                              </div>

                              <div className="text-xs text-muted-foreground">
                                Ordered: {new Date(order.createdAt).toLocaleDateString()} at {new Date(order.createdAt).toLocaleTimeString()}
                              </div>
                            </div>

                            <Button 
                              onClick={() => setSelectedOrder(order)}
                              className="bg-green-600 hover:bg-green-700"
                            >
                              View Details
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Order Details Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white dark:bg-slate-900 rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto"
          >
            <div className="p-6 border-b border-gray-200 dark:border-gray-700 flex justify-between items-start">
              <div>
                <h2 className="text-2xl font-bold mb-2">{selectedOrder.orderNumber}</h2>
                <p className="text-sm text-muted-foreground">
                  Placed on {new Date(selectedOrder.createdAt).toLocaleDateString()}
                </p>
              </div>
              <button
                onClick={() => setSelectedOrder(null)}
                className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
              >
                ✕
              </button>
            </div>

            <div className="p-6 space-y-6">
              {/* Customer Information */}
              <div>
                <h3 className="font-bold mb-3">Customer Information</h3>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground">Name</p>
                    <p className="font-medium">{selectedOrder.customerName}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Email</p>
                    <p className="font-medium">{selectedOrder.customerEmail}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Phone</p>
                    <p className="font-medium">{selectedOrder.customerPhone}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Status</p>
                    <p className={`font-medium inline-block px-2 py-1 rounded text-sm ${getStatusColor(selectedOrder.status)}`}>
                      {selectedOrder.status}
                    </p>
                  </div>
                </div>
              </div>

              {/* Order Items */}
              <div>
                <h3 className="font-bold mb-3">Services Ordered</h3>
                <div className="space-y-3">
                  {selectedOrder.items.map(item => (
                    <div key={item.id} className="p-4 bg-slate-50 dark:bg-slate-800 rounded-lg flex justify-between">
                      <div>
                        <p className="font-medium">{item.name}</p>
                        <p className="text-sm text-muted-foreground">{item.description}</p>
                        {item.duration && <p className="text-sm text-muted-foreground">Duration: {item.duration} min</p>}
                      </div>
                      <div className="text-right">
                        <p className="font-bold">${item.price.toFixed(2)}</p>
                        <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Scheduled Items */}
              {selectedOrder.scheduledItems.length > 0 && (
                <div>
                  <h3 className="font-bold mb-3">Scheduled Consultations</h3>
                  <div className="space-y-3">
                    {selectedOrder.scheduledItems.map(schedule => (
                      <div key={schedule.id} className="p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg">
                        <div className="flex justify-between items-start mb-2">
                          <p className="font-medium">{schedule.itemName}</p>
                          <span className={`px-2 py-1 rounded text-sm font-medium ${
                            schedule.status === 'scheduled' ? 'bg-blue-200 text-blue-800 dark:bg-blue-700 dark:text-blue-200' :
                            schedule.status === 'completed' ? 'bg-green-200 text-green-800 dark:bg-green-700 dark:text-green-200' :
                            'bg-red-200 text-red-800 dark:bg-red-700 dark:text-red-200'
                          }`}>
                            {schedule.status}
                          </span>
                        </div>
                        <p className="text-sm text-gray-700 dark:text-gray-300 mb-1">
                          📅 {new Date(schedule.scheduledDate).toLocaleDateString()} at {schedule.scheduledTime}
                        </p>
                        {schedule.customerNotes && (
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            Notes: {schedule.customerNotes}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Order Summary */}
              <div className="border-t border-gray-200 dark:border-gray-700 pt-6">
                <div className="space-y-2 mb-6">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span>${selectedOrder.totalAmount.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-lg font-bold">
                    <span>Total</span>
                    <span className="text-green-600">${selectedOrder.totalAmount.toFixed(2)}</span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                  {selectedOrder.status !== 'cancelled' && (
                    <Button
                      variant="outline"
                      className="flex-1"
                      onClick={() => {
                        updateOrderStatus(selectedOrder.id, 'cancelled')
                        setSelectedOrder(null)
                      }}
                    >
                      Cancel Order
                    </Button>
                  )}
                  <Button
                    className="flex-1 bg-green-600 hover:bg-green-700"
                    onClick={() => setSelectedOrder(null)}
                  >
                    Close
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {/* Quick Links */}
      <section className="py-12 px-6 bg-slate-50 dark:bg-slate-900">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardContent className="py-8 text-center">
                <div className="text-4xl mb-4">📅</div>
                <h3 className="font-bold mb-2">View Schedule</h3>
                <p className="text-muted-foreground text-sm mb-4">See all your upcoming consultations</p>
                <Link href="/schedules">
                  <Button variant="outline" className="w-full">My Schedule</Button>
                </Link>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="py-8 text-center">
                <div className="text-4xl mb-4">🛒</div>
                <h3 className="font-bold mb-2">Shop More</h3>
                <p className="text-muted-foreground text-sm mb-4">Browse additional services</p>
                <Link href="/consult">
                  <Button variant="outline" className="w-full">Explore Services</Button>
                </Link>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="py-8 text-center">
                <div className="text-4xl mb-4">📞</div>
                <h3 className="font-bold mb-2">Need Help?</h3>
                <p className="text-muted-foreground text-sm mb-4">Contact our support team</p>
                <Link href="/support">
                  <Button variant="outline" className="w-full">Contact Support</Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  )
}
