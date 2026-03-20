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

  const mockMessages: Message[] = []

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
      case 'unread': return 'bg-primary/10 text-primary'
      case 'read': return 'bg-muted text-muted-foreground'
      case 'replied': return 'bg-accent/20 text-accent-foreground'
      case 'pending': return 'bg-secondary/20 text-secondary-foreground'
      default: return 'bg-muted text-muted-foreground'
    }
  }

  const getPriorityColor = (priority: Message['priority']) => {
    switch (priority) {
      case 'high': return 'text-destructive'
      case 'medium': return 'text-yellow-600 dark:text-yellow-400'
      case 'low': return 'text-green-600 dark:text-green-400'
      default: return 'text-muted-foreground'
    }
  }

  return (
    <div className="flex h-screen bg-background">
      {/* Sidebar */}
      <div className="w-80 bg-card border-r border-border flex flex-col">
        <div className="p-6 border-b border-border">
          <h1 className="text-2xl font-bold text-foreground">Communications Hub</h1>
          <p className="text-sm text-muted-foreground mt-1">Manage all customer interactions</p>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-border">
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
                  ? 'border-primary text-primary'
                  : 'border-transparent text-muted-foreground hover:text-foreground'
              }`}
            >
              {tab.label}
              {tab.count > 0 && (
                <span className="ml-1 px-2 py-0.5 text-xs bg-muted text-muted-foreground rounded-full">
                  {tab.count}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="p-4 border-b border-border">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <input
              type="text"
              placeholder="Search messages..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-3 py-1.5 border border-input bg-background focus:ring-2 focus:ring-ring focus:border-transparent text-foreground placeholder-muted-foreground"
            />
          </div>
        </div>

        {/* Message List */}
        <div className="flex-1 overflow-y-auto">
          {filteredMessages.map(message => (
            <div
              key={message.id}
              onClick={() => setSelectedMessage(message)}
              className={`p-4 border-b border-border cursor-pointer hover:bg-accent/20 transition-colors ${
                selectedMessage?.id === message.id ? 'bg-accent/30' : ''
              }`}
            >
              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0 mt-1">
                  {getTypeIcon(message.type)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-foreground truncate">
                      {message.sender}
                    </p>
                    <span className="text-xs text-muted-foreground">
                      {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                  <p className="text-sm text-foreground truncate mt-1">
                    {message.subject}
                  </p>
                  <p className="text-xs text-muted-foreground truncate mt-1">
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
            <div className="bg-card border-b border-border p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  {getTypeIcon(selectedMessage.type)}
                  <div>
                    <h2 className="text-lg font-semibold text-foreground">
                      {selectedMessage.subject}
                    </h2>
                    <p className="text-sm text-muted-foreground">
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
            <div className="flex-1 overflow-y-auto p-6 bg-card">
              <div className="max-w-3xl">
                <p className="text-foreground whitespace-pre-wrap">
                  {selectedMessage.content}
                </p>
              </div>
            </div>

            {/* Reply Section */}
            <div className="bg-card border-t border-border p-6">
              <div className="max-w-3xl">
                <h3 className="text-sm font-medium text-foreground mb-3">Quick Reply</h3>
                <div className="flex space-x-3">
                  <textarea
                    placeholder="Type your response..."
                    className="flex-1 p-2 border border-input bg-background focus:ring-2 focus:ring-ring focus:border-transparent resize-none text-foreground placeholder-muted-foreground"
                    rows={3}
                  />
                  <button className="px-3 py-1.5 bg-primary text-primary-foreground hover:bg-primary/90 transition-colors flex items-center space-x-2">
                    <Send className="w-4 h-4" />
                    <span>Send</span>
                  </button>
                </div>
              </div>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center bg-muted">
            <div className="text-center">
              <Mail className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-medium text-foreground mb-2">Select a message</h3>
              <p className="text-muted-foreground">Choose a message from the sidebar to view and respond</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
