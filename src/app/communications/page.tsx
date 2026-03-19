'use client'

import { useState } from 'react'
import { Mail, MessageCircle, Bot, ShoppingCart, RefreshCw, RotateCcw, Send, Search, Filter, Bell, User, Clock, CheckCircle, AlertCircle } from 'lucide-react'

interface Message {
  id: string
  type: 'email' | 'chat' | 'bot' | 'order' | 'revision' | 'return'
  sender: string
  subject: string
  content: string
  timestamp: Date
  status: 'unread' | 'read' | 'replied' | 'pending'
  priority: 'low' | 'medium' | 'high'
}

export default function CommunicationsHub() {
  const [activeTab, setActiveTab] = useState<'all' | 'email' | 'chat' | 'bot' | 'orders'>('all')
  const [selectedMessage, setSelectedMessage] = useState<Message | null>(null)
  const [searchQuery, setSearchQuery] = useState('')

  const mockMessages: Message[] = [
    {
      id: '1',
      type: 'email',
      sender: 'john.doe@example.com',
      subject: 'Question about consulting services',
      content: 'I would like to inquire about your business consulting services and pricing.',
      timestamp: new Date(Date.now() - 1000 * 60 * 30),
      status: 'unread',
      priority: 'medium'
    },
    {
      id: '2',
      type: 'chat',
      sender: 'Sarah Johnson',
      subject: 'Live Chat Support',
      content: 'Hi! I need help with placing an order for your premium package.',
      timestamp: new Date(Date.now() - 1000 * 60 * 15),
      status: 'unread',
      priority: 'high'
    },
    {
      id: '3',
      type: 'order',
      sender: 'Mike Wilson',
      subject: 'New Order #12345',
      content: 'Customer placed an order for Business Consulting Package',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2),
      status: 'pending',
      priority: 'high'
    },
    {
      id: '4',
      type: 'revision',
      sender: 'Emily Chen',
      subject: 'Revision Request for Project #789',
      content: 'Client requested revisions to the marketing strategy deliverable.',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 4),
      status: 'read',
      priority: 'medium'
    },
    {
      id: '5',
      type: 'return',
      sender: 'David Brown',
      subject: 'Return Request for Order #67890',
      content: 'Customer wants to return the digital marketing package.',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24),
      status: 'pending',
      priority: 'low'
    }
  ]

  const filteredMessages = mockMessages.filter(message => {
    const matchesTab = activeTab === 'all' || 
      (activeTab === 'email' && message.type === 'email') ||
      (activeTab === 'chat' && message.type === 'chat') ||
      (activeTab === 'bot' && message.type === 'bot') ||
      (activeTab === 'orders' && ['order', 'revision', 'return'].includes(message.type))
    
    const matchesSearch = message.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         message.sender.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         message.content.toLowerCase().includes(searchQuery.toLowerCase())
    
    return matchesTab && matchesSearch
  })

  const getTypeIcon = (type: Message['type']) => {
    switch (type) {
      case 'email': return <Mail className="w-4 h-4" />
      case 'chat': return <MessageCircle className="w-4 h-4" />
      case 'bot': return <Bot className="w-4 h-4" />
      case 'order': return <ShoppingCart className="w-4 h-4" />
      case 'revision': return <RefreshCw className="w-4 h-4" />
      case 'return': return <RotateCcw className="w-4 h-4" />
      default: return <Mail className="w-4 h-4" />
    }
  }

  const getStatusColor = (status: Message['status']) => {
    switch (status) {
      case 'unread': return 'bg-blue-100 text-blue-800'
      case 'read': return 'bg-gray-100 text-gray-800'
      case 'replied': return 'bg-green-100 text-green-800'
      case 'pending': return 'bg-yellow-100 text-yellow-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getPriorityColor = (priority: Message['priority']) => {
    switch (priority) {
      case 'high': return 'text-red-600'
      case 'medium': return 'text-yellow-600'
      case 'low': return 'text-green-600'
      default: return 'text-gray-600'
    }
  }

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="w-80 bg-white border-r border-gray-200 flex flex-col">
        <div className="p-6 border-b border-gray-200">
          <h1 className="text-2xl font-bold text-gray-900">Communications Hub</h1>
          <p className="text-sm text-gray-600 mt-1">Manage all customer interactions</p>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-gray-200">
          {[
            { id: 'all', label: 'All', count: mockMessages.length },
            { id: 'email', label: 'Email', count: mockMessages.filter(m => m.type === 'email').length },
            { id: 'chat', label: 'Chat', count: mockMessages.filter(m => m.type === 'chat').length },
            { id: 'bot', label: 'Bot', count: mockMessages.filter(m => m.type === 'bot').length },
            { id: 'orders', label: 'Orders', count: mockMessages.filter(m => ['order', 'revision', 'return'].includes(m.type)).length }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex-1 px-3 py-2 text-sm font-medium border-b-2 transition-colors ${
                activeTab === tab.id
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              {tab.label}
              {tab.count > 0 && (
                <span className="ml-1 px-2 py-0.5 text-xs bg-gray-100 text-gray-600 rounded-full">
                  {tab.count}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="p-4 border-b border-gray-200">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search messages..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Message List */}
        <div className="flex-1 overflow-y-auto">
          {filteredMessages.map(message => (
            <div
              key={message.id}
              onClick={() => setSelectedMessage(message)}
              className={`p-4 border-b border-gray-200 cursor-pointer hover:bg-gray-50 transition-colors ${
                selectedMessage?.id === message.id ? 'bg-blue-50' : ''
              }`}
            >
              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0 mt-1">
                  {getTypeIcon(message.type)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-gray-900 truncate">
                      {message.sender}
                    </p>
                    <span className="text-xs text-gray-500">
                      {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                  <p className="text-sm text-gray-900 truncate mt-1">
                    {message.subject}
                  </p>
                  <p className="text-xs text-gray-600 truncate mt-1">
                    {message.content}
                  </p>
                  <div className="flex items-center space-x-2 mt-2">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(message.status)}`}>
                      {message.status}
                    </span>
                    <span className={`text-xs font-medium ${getPriorityColor(message.priority)}`}>
                      {message.priority} priority
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {selectedMessage ? (
          <>
            {/* Message Header */}
            <div className="bg-white border-b border-gray-200 p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  {getTypeIcon(selectedMessage.type)}
                  <div>
                    <h2 className="text-lg font-semibold text-gray-900">
                      {selectedMessage.subject}
                    </h2>
                    <p className="text-sm text-gray-600">
                      From: {selectedMessage.sender} • {selectedMessage.timestamp.toLocaleString()}
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <span className={`px-3 py-1 text-sm font-medium rounded-full ${getStatusColor(selectedMessage.status)}`}>
                    {selectedMessage.status}
                  </span>
                  <span className={`text-sm font-medium ${getPriorityColor(selectedMessage.priority)}`}>
                    {selectedMessage.priority} priority
                  </span>
                </div>
              </div>
            </div>

            {/* Message Content */}
            <div className="flex-1 overflow-y-auto p-6 bg-white">
              <div className="max-w-3xl">
                <p className="text-gray-800 whitespace-pre-wrap">
                  {selectedMessage.content}
                </p>
              </div>
            </div>

            {/* Reply Section */}
            <div className="bg-white border-t border-gray-200 p-6">
              <div className="max-w-3xl">
                <h3 className="text-sm font-medium text-gray-900 mb-3">Quick Reply</h3>
                <div className="flex space-x-3">
                  <textarea
                    placeholder="Type your response..."
                    className="flex-1 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                    rows={3}
                  />
                  <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2">
                    <Send className="w-4 h-4" />
                    <span>Send</span>
                  </button>
                </div>
              </div>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center bg-gray-50">
            <div className="text-center">
              <Mail className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">Select a message</h3>
              <p className="text-gray-600">Choose a message from the sidebar to view and respond</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
