'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { useECommerce, ScheduledItem } from '@/contexts/ECommerceContext'

export default function Schedules() {
  const { schedules, updateSchedule, removeSchedule } = useECommerce()
  const [selectedSchedule, setSelectedSchedule] = useState<ScheduledItem | null>(null)
  const [filter, setFilter] = useState<'all' | 'scheduled' | 'completed' | 'cancelled'>('all')

  const filteredSchedules = filter === 'all' 
    ? schedules 
    : schedules.filter(schedule => schedule.status === filter)

  const upcomingSchedules = filteredSchedules.filter(s => 
    new Date(s.scheduledDate) > new Date() && s.status === 'scheduled'
  ).sort((a, b) => new Date(a.scheduledDate).getTime() - new Date(b.scheduledDate).getTime())

  const pastSchedules = filteredSchedules.filter(s => 
    new Date(s.scheduledDate) <= new Date() || s.status !== 'scheduled'
  ).sort((a, b) => new Date(b.scheduledDate).getTime() - new Date(a.scheduledDate).getTime())

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'scheduled': return 'bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200'
      case 'completed': return 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200'
      case 'cancelled': return 'bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200'
      default: return 'bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-gray-200'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'scheduled': return '⏳'
      case 'completed': return '✓'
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
              Your Schedule
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl">
              Manage your upcoming consultations and scheduled services in one place.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Schedules Section */}
      <section className="py-12 px-6 bg-white dark:bg-[#051F13]">
        <div className="max-w-7xl mx-auto">
          {schedules.length === 0 ? (
            <Card>
              <CardContent className="py-12 text-center">
                <div className="text-6xl mb-4">📅</div>
                <h2 className="text-2xl font-bold mb-2">No Scheduled Consultations</h2>
                <p className="text-muted-foreground mb-6">Schedule your first consultation by purchasing a service.</p>
                <Link href="/consult">
                  <Button size="lg">Browse Consultation Services</Button>
                </Link>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-6">
              {/* Filter Tabs */}
              <div className="flex flex-wrap gap-2">
                {['all', 'scheduled', 'completed', 'cancelled'].map(f => (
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

              {/* Upcoming Schedules */}
              {upcomingSchedules.length > 0 && (
                <div>
                  <h2 className="text-2xl font-bold mb-4">Upcoming Consultations</h2>
                  <div className="space-y-4">
                    {upcomingSchedules.map((schedule, index) => (
                      <motion.div
                        key={schedule.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <Card className="border-l-4 border-l-green-600 hover:shadow-lg transition-shadow">
                          <CardContent className="p-6">
                            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                              <div className="flex-1">
                                <div className="flex items-center gap-3 mb-3">
                                  <h3 className="text-lg font-bold">{schedule.itemName}</h3>
                                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(schedule.status)}`}>
                                    {getStatusIcon(schedule.status)} {schedule.status}
                                  </span>
                                </div>

                                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm mb-3">
                                  <div>
                                    <p className="text-muted-foreground">📅 Date</p>
                                    <p className="font-medium">{new Date(schedule.scheduledDate).toLocaleDateString()}</p>
                                  </div>
                                  <div>
                                    <p className="text-muted-foreground">🕐 Time</p>
                                    <p className="font-medium">{schedule.scheduledTime}</p>
                                  </div>
                                  <div>
                                    <p className="text-muted-foreground">ID</p>
                                    <p className="font-medium text-xs">{schedule.id}</p>
                                  </div>
                                </div>

                                {schedule.customerNotes && (
                                  <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-lg">
                                    <p className="text-sm text-muted-foreground">Notes:</p>
                                    <p className="text-sm text-gray-700 dark:text-gray-300">{schedule.customerNotes}</p>
                                  </div>
                                )}
                              </div>

                              <Button 
                                onClick={() => setSelectedSchedule(schedule)}
                                className="bg-green-600 hover:bg-green-700"
                              >
                                Manage
                              </Button>
                            </div>
                          </CardContent>
                        </Card>
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}

              {/* Past Schedules */}
              {pastSchedules.length > 0 && (
                <div>
                  <h2 className="text-2xl font-bold mb-4">Past Consultations</h2>
                  <div className="space-y-4">
                    {pastSchedules.map((schedule, index) => (
                      <motion.div
                        key={schedule.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <Card className="opacity-75 hover:opacity-100 transition-opacity">
                          <CardContent className="p-6">
                            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                              <div className="flex-1">
                                <div className="flex items-center gap-3 mb-3">
                                  <h3 className="text-lg font-bold">{schedule.itemName}</h3>
                                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(schedule.status)}`}>
                                    {getStatusIcon(schedule.status)} {schedule.status}
                                  </span>
                                </div>

                                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm mb-3">
                                  <div>
                                    <p className="text-muted-foreground">📅 Date</p>
                                    <p className="font-medium">{new Date(schedule.scheduledDate).toLocaleDateString()}</p>
                                  </div>
                                  <div>
                                    <p className="text-muted-foreground">🕐 Time</p>
                                    <p className="font-medium">{schedule.scheduledTime}</p>
                                  </div>
                                  <div>
                                    <p className="text-muted-foreground">ID</p>
                                    <p className="font-medium text-xs">{schedule.id}</p>
                                  </div>
                                </div>

                                {schedule.customerNotes && (
                                  <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-lg">
                                    <p className="text-sm text-muted-foreground">Notes:</p>
                                    <p className="text-sm text-gray-700 dark:text-gray-300">{schedule.customerNotes}</p>
                                  </div>
                                )}
                              </div>

                              <Button 
                                onClick={() => setSelectedSchedule(schedule)}
                                variant="outline"
                              >
                                View
                              </Button>
                            </div>
                          </CardContent>
                        </Card>
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}

              {filteredSchedules.length === 0 && (
                <Card>
                  <CardContent className="py-12 text-center">
                    <p className="text-muted-foreground">No {filter !== 'all' ? filter : ''} schedules found.</p>
                  </CardContent>
                </Card>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Schedule Details Modal */}
      {selectedSchedule && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white dark:bg-slate-900 rounded-lg max-w-md w-full"
          >
            <div className="p-6 border-b border-gray-200 dark:border-gray-700 flex justify-between items-start">
              <div>
                <h2 className="text-2xl font-bold mb-2">{selectedSchedule.itemName}</h2>
                <p className="text-sm text-muted-foreground">
                  {selectedSchedule.id}
                </p>
              </div>
              <button
                onClick={() => setSelectedSchedule(null)}
                className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
              >
                ✕
              </button>
            </div>

            <div className="p-6 space-y-6">
              {/* Schedule Details */}
              <div>
                <h3 className="font-bold mb-3">Consultation Details</h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">📅</span>
                    <div>
                      <p className="text-sm text-muted-foreground">Date</p>
                      <p className="font-medium">{new Date(selectedSchedule.scheduledDate).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">🕐</span>
                    <div>
                      <p className="text-sm text-muted-foreground">Time</p>
                      <p className="font-medium">{selectedSchedule.scheduledTime}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">✓</span>
                    <div>
                      <p className="text-sm text-muted-foreground">Status</p>
                      <p className="font-medium capitalize">{selectedSchedule.status}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Notes */}
              {selectedSchedule.customerNotes && (
                <div>
                  <h3 className="font-bold mb-3">Your Notes</h3>
                  <p className="text-gray-700 dark:text-gray-300 p-3 bg-slate-50 dark:bg-slate-800 rounded-lg">
                    {selectedSchedule.customerNotes}
                  </p>
                </div>
              )}

              {/* Status Badge */}
              <div className={`p-4 rounded-lg ${getStatusColor(selectedSchedule.status)}`}>
                <p className="font-medium">{getStatusIcon(selectedSchedule.status)} {selectedSchedule.status.charAt(0).toUpperCase() + selectedSchedule.status.slice(1)}</p>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3">
                {selectedSchedule.status === 'scheduled' && (
                  <Button
                    variant="outline"
                    className="flex-1"
                    onClick={() => {
                      updateSchedule(selectedSchedule.id, { status: 'cancelled' })
                      setSelectedSchedule(null)
                    }}
                  >
                    Cancel Consultation
                  </Button>
                )}
                <Button
                  className="flex-1 bg-green-600 hover:bg-green-700"
                  onClick={() => setSelectedSchedule(null)}
                >
                  Close
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {/* Quick Links */}
      <section className="py-12 px-6 bg-slate-50 dark:bg-slate-900">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardContent className="py-8 text-center">
                <div className="text-4xl mb-4">🛒</div>
                <h3 className="font-bold mb-2">Schedule More Services</h3>
                <p className="text-muted-foreground text-sm mb-4">Browse and book additional consultations</p>
                <Link href="/consult">
                  <Button className="w-full">Browse Services</Button>
                </Link>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="py-8 text-center">
                <div className="text-4xl mb-4">📦</div>
                <h3 className="font-bold mb-2">View Orders</h3>
                <p className="text-muted-foreground text-sm mb-4">See all your purchased services</p>
                <Link href="/orders">
                  <Button variant="outline" className="w-full">My Orders</Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  )
}
