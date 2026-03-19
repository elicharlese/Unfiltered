'use client'

import { useState, useEffect, useRef } from 'react'
import { Bot, Send, User, Settings, MessageSquare, X, Minimize2, Maximize2, Phone, Mail, Clock } from 'lucide-react'

interface ChatbotMessage {
  id: string
  type: 'bot' | 'user'
  content: string
  timestamp: Date
  options?: string[]
}

interface Conversation {
  id: string
  customerName: string
  customerEmail: string
  status: 'active' | 'waiting' | 'resolved'
  startTime: Date
  messages: ChatbotMessage[]
  summary?: string
}

export default function ChatbotInterface() {
  const [conversations, setConversations] = useState<Conversation[]>([
    {
      id: '1',
      customerName: 'John Doe',
      customerEmail: 'john@example.com',
      status: 'active',
      startTime: new Date(Date.now() - 1000 * 60 * 15),
      messages: [
        {
          id: '1',
          type: 'bot',
          content: 'Hello! Welcome to Pure Consulting. How can I help you today?',
          timestamp: new Date(Date.now() - 1000 * 60 * 15),
          options: ['Business Consulting', 'Marketing Strategy', 'Financial Planning', 'Technical Support']
        },
        {
          id: '2',
          type: 'user',
          content: 'I need help with business consulting',
          timestamp: new Date(Date.now() - 1000 * 60 * 12)
        },
        {
          id: '3',
          type: 'bot',
          content: 'Great! Our business consulting services include strategic planning, operational efficiency, and growth strategies. What specific area are you interested in?',
          timestamp: new Date(Date.now() - 1000 * 60 * 10),
          options: ['Strategic Planning', 'Operational Efficiency', 'Growth Strategies', 'Pricing Information']
        }
      ]
    },
    {
      id: '2',
      customerName: 'Sarah Johnson',
      customerEmail: 'sarah@example.com',
      status: 'waiting',
      startTime: new Date(Date.now() - 1000 * 60 * 30),
      messages: [
        {
          id: '1',
          type: 'bot',
          content: 'Hello! Welcome to Pure Consulting. How can I help you today?',
          timestamp: new Date(Date.now() - 1000 * 60 * 30)
        },
        {
          id: '2',
          type: 'user',
          content: 'What are your pricing packages?',
          timestamp: new Date(Date.now() - 1000 * 60 * 28)
        },
        {
          id: '3',
          type: 'bot',
          content: 'We offer several packages: Basic ($999/month), Professional ($1999/month), and Enterprise (custom pricing). Would you like detailed information about any of these?',
          timestamp: new Date(Date.now() - 1000 * 60 * 25)
        },
        {
          id: '4',
          type: 'user',
          content: 'I need to speak with a human agent',
          timestamp: new Date(Date.now() - 1000 * 60 * 20)
        }
      ]
    }
  ])

  const [selectedConversation, setSelectedConversation] = useState<Conversation | null>(conversations[0])
  const [isMinimized, setIsMinimized] = useState(false)
  const [isLiveChat, setIsLiveChat] = useState(false)
  const [agentMessage, setAgentMessage] = useState('')
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [selectedConversation?.messages])

  const sendAgentMessage = () => {
    if (!agentMessage.trim() || !selectedConversation) return

    const newMessage: ChatbotMessage = {
      id: Date.now().toString(),
      type: isLiveChat ? 'user' : 'bot',
      content: agentMessage,
      timestamp: new Date()
    }

    const updatedConversations = conversations.map(conv => {
      if (conv.id === selectedConversation.id) {
        return {
          ...conv,
          messages: [...conv.messages, newMessage],
          status: isLiveChat ? 'active' : 'active'
        }
      }
      return conv
    })

    setConversations(updatedConversations as any)
    setSelectedConversation({
      ...selectedConversation,
      messages: [...selectedConversation.messages, newMessage]
    } as any)
    setAgentMessage('')
  }

  const escalateToHuman = () => {
    setIsLiveChat(true)
    if (selectedConversation) {
      const updatedConversations = conversations.map(conv => {
        if (conv.id === selectedConversation.id) {
          return {
            ...conv,
            status: 'waiting' as const,
            messages: [...conv.messages, {
              id: Date.now().toString(),
              type: 'bot' as const,
              content: 'Connecting you with a human agent... Please wait a moment.',
              timestamp: new Date()
            }]
          }
        }
        return conv
      })
      setConversations(updatedConversations)
    }
  }

  const getStatusColor = (status: Conversation['status']) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800'
      case 'waiting': return 'bg-yellow-100 text-yellow-800'
      case 'resolved': return 'bg-gray-100 text-gray-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Conversations List */}
      <div className="w-80 bg-white border-r border-gray-200 flex flex-col">
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-xl font-bold text-gray-900">Chatbot Conversations</h1>
            <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
              <Settings className="w-5 h-5" />
            </button>
          </div>
          
          <div className="flex items-center space-x-2 mb-4">
            <div className="flex-1 px-3 py-2 bg-green-50 border border-green-200 rounded-lg">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-sm text-green-700">Bot Online</span>
              </div>
            </div>
            <button className="px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm">
              New Chat
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          {conversations.map(conversation => (
            <div
              key={conversation.id}
              onClick={() => setSelectedConversation(conversation)}
              className={`p-4 border-b border-gray-200 cursor-pointer hover:bg-gray-50 transition-colors ${
                selectedConversation?.id === conversation.id ? 'bg-blue-50' : ''
              }`}
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center space-x-2">
                  <User className="w-4 h-4 text-gray-400" />
                  <h3 className="font-medium text-gray-900">{conversation.customerName}</h3>
                </div>
                <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(conversation.status)}`}>
                  {conversation.status}
                </span>
              </div>
              
              <p className="text-sm text-gray-600 mb-2">{conversation.customerEmail}</p>
              
              <div className="flex items-center justify-between">
                <p className="text-sm text-gray-800 truncate">
                  {conversation.messages[conversation.messages.length - 1]?.content}
                </p>
                <span className="text-xs text-gray-500 ml-2">
                  {conversation.startTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
              
              <div className="flex items-center space-x-2 mt-2">
                <Clock className="w-3 h-3 text-gray-400" />
                <span className="text-xs text-gray-500">
                  Started {conversation.startTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Chat Interface */}
      <div className="flex-1 flex flex-col">
        {selectedConversation ? (
          <>
            {/* Chat Header */}
            <div className="bg-white border-b border-gray-200 p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Bot className="w-6 h-6 text-blue-600" />
                  <div>
                    <h2 className="font-semibold text-gray-900">
                      {selectedConversation.customerName}
                    </h2>
                    <p className="text-sm text-gray-600">
                      {isLiveChat ? 'Live Chat' : 'Chatbot Conversation'} • {selectedConversation.customerEmail}
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <button
                    onClick={escalateToHuman}
                    className={`px-3 py-1.5 text-sm rounded-lg transition-colors ${
                      isLiveChat
                        ? 'bg-gray-100 text-gray-600'
                        : 'bg-blue-600 text-white hover:bg-blue-700'
                    }`}
                  >
                    {isLiveChat ? 'Agent Connected' : 'Escalate to Human'}
                  </button>
                  <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                    <Phone className="w-4 h-4" />
                  </button>
                  <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                    <Mail className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {selectedConversation.messages.map(message => (
                <div
                  key={message.id}
                  className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-xs lg:max-w-md ${message.type === 'user' ? 'order-2' : 'order-1'}`}>
                    <div className="flex items-center space-x-2 mb-1">
                      {message.type === 'bot' ? (
                        <Bot className="w-4 h-4 text-blue-600" />
                      ) : (
                        <User className="w-4 h-4 text-gray-600" />
                      )}
                      <span className="text-xs text-gray-500">
                        {message.type === 'bot' ? 'Assistant' : selectedConversation.customerName}
                      </span>
                      <span className="text-xs text-gray-400">
                        {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                    
                    <div
                      className={`px-4 py-2 rounded-lg ${
                        message.type === 'user'
                          ? 'bg-blue-600 text-white'
                          : 'bg-gray-100 text-gray-900'
                      }`}
                    >
                      <p className="text-sm">{message.content}</p>
                    </div>
                    
                    {message.options && (
                      <div className="mt-2 space-y-1">
                        {message.options.map((option, index) => (
                          <button
                            key={index}
                            className="w-full text-left px-3 py-2 text-sm bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                          >
                            {option}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Agent Input */}
            <div className="bg-white border-t border-gray-200 p-4">
              <div className="flex items-center space-x-3">
                <input
                  type="text"
                  placeholder={isLiveChat ? "Type your message..." : "Type a response as the bot..."}
                  value={agentMessage}
                  onChange={(e) => setAgentMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && sendAgentMessage()}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <button
                  onClick={sendAgentMessage}
                  className="p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  <Send className="w-5 h-5" />
                </button>
              </div>
              
              {!isLiveChat && (
                <div className="mt-3 flex items-center space-x-2">
                  <button className="px-3 py-1 text-sm bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
                    Quick Response: Thank you for contacting us
                  </button>
                  <button className="px-3 py-1 text-sm bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
                    Quick Response: Let me connect you with an expert
                  </button>
                </div>
              )}
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center bg-gray-50">
            <div className="text-center">
              <MessageSquare className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">Select a conversation</h3>
              <p className="text-gray-600">Choose a conversation to view and respond to customer messages</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
