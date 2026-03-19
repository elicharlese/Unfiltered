'use client'

import { useState, useEffect, useRef } from 'react'
import { MessageCircle, Send, Search, Users, Settings, Phone, Video, MoreVertical, Circle, Check, CheckCheck } from 'lucide-react'

interface ChatMessage {
  id: string
  chatId: string
  senderId: string
  senderName: string
  content: string
  timestamp: Date
  isOwn: boolean
  status: 'sending' | 'sent' | 'delivered' | 'read'
}

interface Chat {
  id: string
  name: string
  avatar?: string
  lastMessage: string
  lastMessageTime: Date
  unreadCount: number
  isOnline: boolean
  isTyping: boolean
}

export default function DirectMessaging() {
  const [selectedChat, setSelectedChat] = useState<Chat | null>(null)
  const [message, setMessage] = useState('')
  const [searchQuery, setSearchQuery] = useState('')
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const mockChats: Chat[] = [
    {
      id: '1',
      name: 'John Doe',
      lastMessage: 'Thanks for the quick response!',
      lastMessageTime: new Date(Date.now() - 1000 * 60 * 5),
      unreadCount: 2,
      isOnline: true,
      isTyping: false
    },
    {
      id: '2',
      name: 'Sarah Johnson',
      lastMessage: 'Can we schedule a call for tomorrow?',
      lastMessageTime: new Date(Date.now() - 1000 * 60 * 30),
      unreadCount: 0,
      isOnline: true,
      isTyping: true
    },
    {
      id: '3',
      name: 'Marketing Team',
      lastMessage: 'The campaign results are ready',
      lastMessageTime: new Date(Date.now() - 1000 * 60 * 60 * 2),
      unreadCount: 5,
      isOnline: false,
      isTyping: false
    },
    {
      id: '4',
      name: 'Emily Chen',
      lastMessage: 'I\'ve reviewed the proposal',
      lastMessageTime: new Date(Date.now() - 1000 * 60 * 60 * 24),
      unreadCount: 0,
      isOnline: false,
      isTyping: false
    }
  ]

  const mockMessages: ChatMessage[] = [
    {
      id: '1',
      chatId: '1',
      senderId: 'user1',
      senderName: 'John Doe',
      content: 'Hi! I wanted to ask about the consulting services you offer.',
      timestamp: new Date(Date.now() - 1000 * 60 * 60),
      isOwn: false,
      status: 'read'
    },
    {
      id: '2',
      chatId: '1',
      senderId: 'me',
      senderName: 'You',
      content: 'Hello John! I\'d be happy to help. What type of consulting are you interested in?',
      timestamp: new Date(Date.now() - 1000 * 60 * 50),
      isOwn: true,
      status: 'read'
    },
    {
      id: '3',
      chatId: '1',
      senderId: 'user1',
      senderName: 'John Doe',
      content: 'We need help with business strategy and scaling our operations.',
      timestamp: new Date(Date.now() - 1000 * 60 * 40),
      isOwn: false,
      status: 'read'
    },
    {
      id: '4',
      chatId: '1',
      senderId: 'me',
      senderName: 'You',
      content: 'That\'s one of our specialties! We offer comprehensive business strategy consulting. Would you like to schedule a consultation call?',
      timestamp: new Date(Date.now() - 1000 * 60 * 30),
      isOwn: true,
      status: 'read'
    },
    {
      id: '5',
      chatId: '1',
      senderId: 'user1',
      senderName: 'John Doe',
      content: 'Thanks for the quick response!',
      timestamp: new Date(Date.now() - 1000 * 60 * 5),
      isOwn: false,
      status: 'read'
    }
  ]

  const [messages, setMessages] = useState<ChatMessage[]>(mockMessages)

  const filteredChats = mockChats.filter(chat =>
    chat.name.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const currentMessages = messages.filter(msg => msg.chatId === selectedChat?.id)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [currentMessages])

  const sendMessage = () => {
    if (!message.trim() || !selectedChat) return

    const newMessage: ChatMessage = {
      id: Date.now().toString(),
      chatId: selectedChat.id,
      senderId: 'me',
      senderName: 'You',
      content: message,
      timestamp: new Date(),
      isOwn: true,
      status: 'sent'
    }

    setMessages([...messages, newMessage])
    setMessage('')
  }

  const getStatusIcon = (status: ChatMessage['status']) => {
    switch (status) {
      case 'sending': return <Circle className="w-3 h-3 text-gray-400" />
      case 'sent': return <Check className="w-3 h-3 text-gray-400" />
      case 'delivered': return <CheckCheck className="w-3 h-3 text-gray-400" />
      case 'read': return <CheckCheck className="w-3 h-3 text-blue-500" />
      default: return null
    }
  }

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Chat List Sidebar */}
      <div className="w-80 bg-white border-r border-gray-200 flex flex-col">
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-xl font-bold text-gray-900">Messages</h1>
            <div className="flex items-center space-x-2">
              <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                <Users className="w-5 h-5" />
              </button>
              <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                <Settings className="w-5 h-5" />
              </button>
            </div>
          </div>
          
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search conversations..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          {filteredChats.map(chat => (
            <div
              key={chat.id}
              onClick={() => setSelectedChat(chat)}
              className={`p-4 border-b border-gray-200 cursor-pointer hover:bg-gray-50 transition-colors ${
                selectedChat?.id === chat.id ? 'bg-blue-50' : ''
              }`}
            >
              <div className="flex items-center space-x-3">
                <div className="relative">
                  <div className="w-12 h-12 bg-gray-300 rounded-full flex items-center justify-center">
                    <span className="text-gray-600 font-medium">
                      {chat.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  {chat.isOnline && (
                    <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
                  )}
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h3 className="font-medium text-gray-900 truncate">
                      {chat.name}
                    </h3>
                    <span className="text-xs text-gray-500">
                      {chat.lastMessageTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                  
                  <div className="flex items-center justify-between mt-1">
                    <p className="text-sm text-gray-600 truncate">
                      {chat.isTyping ? 'Typing...' : chat.lastMessage}
                    </p>
                    {chat.unreadCount > 0 && (
                      <span className="px-2 py-0.5 text-xs bg-blue-600 text-white rounded-full">
                        {chat.unreadCount}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Chat Window */}
      <div className="flex-1 flex flex-col">
        {selectedChat ? (
          <>
            {/* Chat Header */}
            <div className="bg-white border-b border-gray-200 p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="relative">
                    <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center">
                      <span className="text-gray-600 font-medium">
                        {selectedChat.name.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    {selectedChat.isOnline && (
                      <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-white"></div>
                    )}
                  </div>
                  <div>
                    <h2 className="font-semibold text-gray-900">{selectedChat.name}</h2>
                    <p className="text-sm text-gray-600">
                      {selectedChat.isOnline ? 'Active now' : 'Offline'}
                      {selectedChat.isTyping && ' • Typing...'}
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                    <Phone className="w-5 h-5" />
                  </button>
                  <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                    <Video className="w-5 h-5" />
                  </button>
                  <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                    <MoreVertical className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {currentMessages.map(msg => (
                <div
                  key={msg.id}
                  className={`flex ${msg.isOwn ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-xs lg:max-w-md ${msg.isOwn ? 'order-2' : 'order-1'}`}>
                    <div
                      className={`px-4 py-2 rounded-lg ${
                        msg.isOwn
                          ? 'bg-blue-600 text-white'
                          : 'bg-gray-100 text-gray-900'
                      }`}
                    >
                      <p className="text-sm">{msg.content}</p>
                    </div>
                    <div className={`flex items-center space-x-1 mt-1 text-xs text-gray-500 ${
                      msg.isOwn ? 'justify-end' : 'justify-start'
                    }`}>
                      <span>{msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                      {msg.isOwn && getStatusIcon(msg.status)}
                    </div>
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Message Input */}
            <div className="bg-white border-t border-gray-200 p-4">
              <div className="flex items-center space-x-3">
                <input
                  type="text"
                  placeholder="Type a message..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <button
                  onClick={sendMessage}
                  className="p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  <Send className="w-5 h-5" />
                </button>
              </div>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center bg-gray-50">
            <div className="text-center">
              <MessageCircle className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">Select a conversation</h3>
              <p className="text-gray-600">Choose a chat from the sidebar to start messaging</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
