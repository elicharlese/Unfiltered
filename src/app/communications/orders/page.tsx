'use client'

import { useState } from 'react'
import { ShoppingCart, RefreshCw, RotateCcw, Plus, Search, Filter, Download, Eye, CheckCircle, XCircle, Clock, Package, DollarSign, User, Calendar } from 'lucide-react'

interface OrderRequest {
  id: string
  type: 'order' | 'revision' | 'return'
  customerName: string
  customerEmail: string
  status: 'pending' | 'processing' | 'completed' | 'cancelled'
  priority: 'low' | 'medium' | 'high'
  amount?: number
  description: string
  createdAt: Date
  updatedAt: Date
  items?: string[]
  reason?: string
}

export default function OrderManagement() {
  const [selectedRequest, setSelectedRequest] = useState<OrderRequest | null>(null)
  const [activeTab, setActiveTab] = useState<'all' | 'orders' | 'revisions' | 'returns'>('all')
  const [searchQuery, setSearchQuery] = useState('')

  const mockRequests: OrderRequest[] = [
    {
      id: 'ORD-001',
      type: 'order',
      customerName: 'John Doe',
      customerEmail: 'john@example.com',
      status: 'pending',
      priority: 'high',
      amount: 2999,
      description: 'Business Consulting Package - Premium tier with 6 months support',
      createdAt: new Date(Date.now() - 1000 * 60 * 30),
      updatedAt: new Date(Date.now() - 1000 * 60 * 30),
      items: ['Business Strategy Consultation', 'Market Analysis', 'Growth Planning']
    },
    {
      id: 'REV-001',
      type: 'revision',
      customerName: 'Sarah Johnson',
      customerEmail: 'sarah@example.com',
      status: 'processing',
      priority: 'medium',
      description: 'Revision requested for marketing strategy deliverable',
      reason: 'Client wants to focus more on digital channels',
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2),
      updatedAt: new Date(Date.now() - 1000 * 60 * 60)
    },
    {
      id: 'RET-001',
      type: 'return',
      customerName: 'Mike Wilson',
      customerEmail: 'mike@example.com',
      status: 'pending',
      priority: 'low',
      amount: 999,
      description: 'Return request for Basic Marketing Package',
      reason: 'Services not meeting expectations',
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 4),
      updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 4)
    },
    {
      id: 'ORD-002',
      type: 'order',
      customerName: 'Emily Chen',
      customerEmail: 'emily@example.com',
      status: 'completed',
      priority: 'medium',
      amount: 1999,
      description: 'Professional Consulting Package with custom modules',
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24),
      updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 12),
      items: ['Operational Efficiency Audit', 'Team Training', 'Process Optimization']
    }
  ]

  const filteredRequests = mockRequests.filter(request => {
    const matchesTab = activeTab === 'all' || 
      (activeTab === 'orders' && request.type === 'order') ||
      (activeTab === 'revisions' && request.type === 'revision') ||
      (activeTab === 'returns' && request.type === 'return')
    
    const matchesSearch = request.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         request.customerEmail.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         request.description.toLowerCase().includes(searchQuery.toLowerCase())
    
    return matchesTab && matchesSearch
  })

  const getTypeIcon = (type: OrderRequest['type']) => {
    switch (type) {
      case 'order': return <ShoppingCart className="w-4 h-4" />
      case 'revision': return <RefreshCw className="w-4 h-4" />
      case 'return': return <RotateCcw className="w-4 h-4" />
      default: return <Package className="w-4 h-4" />
    }
  }

  const getStatusColor = (status: OrderRequest['status']) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800'
      case 'processing': return 'bg-blue-100 text-blue-800'
      case 'completed': return 'bg-green-100 text-green-800'
      case 'cancelled': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getPriorityColor = (priority: OrderRequest['priority']) => {
    switch (priority) {
      case 'high': return 'text-red-600'
      case 'medium': return 'text-yellow-600'
      case 'low': return 'text-green-600'
      default: return 'text-gray-600'
    }
  }

  const updateStatus = (newStatus: OrderRequest['status']) => {
    if (!selectedRequest) return
    // In a real app, this would update the backend
    console.log(`Updating ${selectedRequest.id} to ${newStatus}`)
  }

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="w-80 bg-white border-r border-gray-200 flex flex-col">
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-xl font-bold text-gray-900">Order Management</h1>
            <button className="p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              <Plus className="w-4 h-4" />
            </button>
          </div>
          
          <div className="relative mb-4">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search requests..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* Tabs */}
          <div className="flex space-x-1">
            {[
              { id: 'all', label: 'All', count: mockRequests.length },
              { id: 'orders', label: 'Orders', count: mockRequests.filter(r => r.type === 'order').length },
              { id: 'revisions', label: 'Revisions', count: mockRequests.filter(r => r.type === 'revision').length },
              { id: 'returns', label: 'Returns', count: mockRequests.filter(r => r.type === 'return').length }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex-1 px-2 py-1.5 text-xs font-medium rounded-lg transition-colors ${
                  activeTab === tab.id
                    ? 'bg-blue-100 text-blue-700'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                {tab.label}
                {tab.count > 0 && (
                  <span className="ml-1 px-1.5 py-0.5 text-xs bg-gray-200 text-gray-600 rounded-full">
                    {tab.count}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          {filteredRequests.map(request => (
            <div
              key={request.id}
              onClick={() => setSelectedRequest(request)}
              className={`p-4 border-b border-gray-200 cursor-pointer hover:bg-gray-50 transition-colors ${
                selectedRequest?.id === request.id ? 'bg-blue-50' : ''
              }`}
            >
              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0 mt-1">
                  {getTypeIcon(request.type)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h3 className="font-medium text-gray-900 truncate">
                      {request.id}
                    </h3>
                    <span className="text-xs text-gray-500">
                      {request.createdAt.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                  
                  <p className="text-sm text-gray-900 truncate mt-1">
                    {request.customerName}
                  </p>
                  
                  <p className="text-sm text-gray-600 truncate mt-1">
                    {request.description}
                  </p>
                  
                  <div className="flex items-center justify-between mt-2">
                    <div className="flex items-center space-x-2">
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(request.status)}`}>
                        {request.status}
                      </span>
                      <span className={`text-xs font-medium ${getPriorityColor(request.priority)}`}>
                        {request.priority}
                      </span>
                    </div>
                    {request.amount && (
                      <span className="text-sm font-medium text-gray-900">
                        ${request.amount}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {selectedRequest ? (
          <>
            {/* Header */}
            <div className="bg-white border-b border-gray-200 p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  {getTypeIcon(selectedRequest.type)}
                  <div>
                    <h2 className="text-xl font-semibold text-gray-900">
                      {selectedRequest.id} - {selectedRequest.type.charAt(0).toUpperCase() + selectedRequest.type.slice(1)}
                    </h2>
                    <p className="text-sm text-gray-600">
                      Created {selectedRequest.createdAt.toLocaleString()}
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <span className={`px-3 py-1 text-sm font-medium rounded-full ${getStatusColor(selectedRequest.status)}`}>
                    {selectedRequest.status}
                  </span>
                  <span className={`text-sm font-medium ${getPriorityColor(selectedRequest.priority)}`}>
                    {selectedRequest.priority} priority
                  </span>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-6">
              <div className="max-w-3xl space-y-6">
                {/* Customer Information */}
                <div className="bg-white p-6 rounded-lg border border-gray-200">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Customer Information</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-center space-x-2">
                      <User className="w-4 h-4 text-gray-400" />
                      <div>
                        <p className="text-sm text-gray-600">Name</p>
                        <p className="font-medium text-gray-900">{selectedRequest.customerName}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Package className="w-4 h-4 text-gray-400" />
                      <div>
                        <p className="text-sm text-gray-600">Email</p>
                        <p className="font-medium text-gray-900">{selectedRequest.customerEmail}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Request Details */}
                <div className="bg-white p-6 rounded-lg border border-gray-200">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Request Details</h3>
                  <div className="space-y-4">
                    <div>
                      <p className="text-sm text-gray-600 mb-1">Description</p>
                      <p className="text-gray-900">{selectedRequest.description}</p>
                    </div>
                    
                    {selectedRequest.reason && (
                      <div>
                        <p className="text-sm text-gray-600 mb-1">Reason</p>
                        <p className="text-gray-900">{selectedRequest.reason}</p>
                      </div>
                    )}
                    
                    {selectedRequest.items && selectedRequest.items.length > 0 && (
                      <div>
                        <p className="text-sm text-gray-600 mb-2">Items</p>
                        <ul className="space-y-1">
                          {selectedRequest.items.map((item, index) => (
                            <li key={index} className="flex items-center space-x-2">
                              <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                              <span className="text-gray-900">{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                    
                    {selectedRequest.amount && (
                      <div className="flex items-center space-x-2">
                        <DollarSign className="w-4 h-4 text-gray-400" />
                        <div>
                          <p className="text-sm text-gray-600">Amount</p>
                          <p className="text-lg font-semibold text-gray-900">${selectedRequest.amount}</p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Timeline */}
                <div className="bg-white p-6 rounded-lg border border-gray-200">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Timeline</h3>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">Request Created</p>
                        <p className="text-xs text-gray-600">{selectedRequest.createdAt.toLocaleString()}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className={`w-2 h-2 rounded-full ${
                        selectedRequest.status !== 'pending' ? 'bg-blue-600' : 'bg-gray-300'
                      }`}></div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">Last Updated</p>
                        <p className="text-xs text-gray-600">{selectedRequest.updatedAt.toLocaleString()}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="bg-white border-t border-gray-200 p-6">
              <div className="max-w-3xl">
                <h3 className="text-sm font-medium text-gray-900 mb-3">Actions</h3>
                <div className="flex items-center space-x-3">
                  <select
                    value={selectedRequest.status}
                    onChange={(e) => updateStatus(e.target.value as OrderRequest['status'])}
                    className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="pending">Pending</option>
                    <option value="processing">Processing</option>
                    <option value="completed">Completed</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                  
                  <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2">
                    <Eye className="w-4 h-4" />
                    <span>View Details</span>
                  </button>
                  
                  <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors flex items-center space-x-2">
                    <Download className="w-4 h-4" />
                    <span>Export</span>
                  </button>
                </div>
              </div>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center bg-gray-50">
            <div className="text-center">
              <ShoppingCart className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">Select a request</h3>
              <p className="text-gray-600">Choose an order, revision, or return request to view details</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
