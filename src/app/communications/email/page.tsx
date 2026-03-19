'use client'

import { useState } from 'react'
import { Mail, Send, Paperclip, Search, Filter, Star, Archive, Trash2, Reply, Forward, MoreVertical, Clock, User } from 'lucide-react'

interface Email {
  id: string
  from: string
  to: string
  subject: string
  preview: string
  content: string
  timestamp: Date
  isRead: boolean
  isStarred: boolean
  hasAttachment: boolean
  folder: 'inbox' | 'sent' | 'drafts' | 'trash'
}

export default function EmailClient() {
  const [selectedEmail, setSelectedEmail] = useState<Email | null>(null)
  const [activeFolder, setActiveFolder] = useState<'inbox' | 'sent' | 'drafts' | 'trash'>('inbox')
  const [searchQuery, setSearchQuery] = useState('')
  const [composeOpen, setComposeOpen] = useState(false)

  const mockEmails: Email[] = [
    {
      id: '1',
      from: 'john.doe@example.com',
      to: 'contact@pure-consulting.com',
      subject: 'Inquiry about Business Consulting Services',
      preview: 'I am interested in learning more about your business consulting packages...',
      content: `Dear Pure Consulting Team,

I am interested in learning more about your business consulting packages. I run a small e-commerce business and we're looking to scale our operations over the next 12 months.

Could you provide information about:
1. Your consulting methodology
2. Pricing structure
3. Expected timeline for results
4. Case studies from similar businesses

I would appreciate a call to discuss this further at your convenience.

Best regards,
John Doe
CEO, Doe E-commerce Solutions`,
      timestamp: new Date(Date.now() - 1000 * 60 * 30),
      isRead: false,
      isStarred: true,
      hasAttachment: true,
      folder: 'inbox'
    },
    {
      id: '2',
      from: 'sarah@marketingpros.com',
      to: 'contact@pure-consulting.com',
      subject: 'Partnership Opportunity',
      preview: 'We would like to explore a partnership opportunity with Pure Consulting...',
      content: `Hi Team,

We would like to explore a partnership opportunity with Pure Consulting. Our marketing agency works with many businesses that could benefit from your consulting services.

Would you be available for a meeting next week to discuss potential collaboration?

Sarah Johnson
Marketing Pros`,
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2),
      isRead: true,
      isStarred: false,
      hasAttachment: false,
      folder: 'inbox'
    },
    {
      id: '3',
      from: 'contact@pure-consulting.com',
      to: 'client@company.com',
      subject: 'Re: Project Update - Q1 Results',
      preview: 'Thank you for your patience. Here are the Q1 results we discussed...',
      content: `Dear Client,

Thank you for your patience. Here are the Q1 results we discussed in our last meeting.

Key highlights:
- Revenue increased by 23%
- Customer acquisition cost reduced by 15%
- Overall satisfaction score improved to 4.7/5

Please let me know if you need any clarification on these metrics.

Best regards,
Pure Consulting Team`,
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 4),
      isRead: true,
      isStarred: false,
      hasAttachment: true,
      folder: 'sent'
    }
  ]

  const filteredEmails = mockEmails.filter(email => {
    const matchesFolder = email.folder === activeFolder
    const matchesSearch = email.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         email.from.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         email.preview.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesFolder && matchesSearch
  })

  const folders = [
    { id: 'inbox', label: 'Inbox', count: mockEmails.filter(e => e.folder === 'inbox' && !e.isRead).length },
    { id: 'sent', label: 'Sent', count: 0 },
    { id: 'drafts', label: 'Drafts', count: 0 },
    { id: 'trash', label: 'Trash', count: 0 }
  ]

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="w-64 bg-white border-r border-gray-200 flex flex-col">
        <div className="p-4 border-b border-gray-200">
          <button
            onClick={() => setComposeOpen(true)}
            className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2"
          >
            <Mail className="w-4 h-4" />
            <span>Compose</span>
          </button>
        </div>

        <nav className="flex-1 p-4">
          {folders.map(folder => (
            <button
              key={folder.id}
              onClick={() => setActiveFolder(folder.id as any)}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-lg transition-colors ${
                activeFolder === folder.id
                  ? 'bg-blue-50 text-blue-600'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              <span className="font-medium">{folder.label}</span>
              {folder.count > 0 && (
                <span className="px-2 py-0.5 text-xs bg-gray-100 text-gray-600 rounded-full">
                  {folder.count}
                </span>
              )}
            </button>
          ))}
        </nav>
      </div>

      {/* Email List */}
      <div className="w-96 bg-white border-r border-gray-200 flex flex-col">
        <div className="p-4 border-b border-gray-200">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search emails..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          {filteredEmails.map(email => (
            <div
              key={email.id}
              onClick={() => setSelectedEmail(email)}
              className={`p-4 border-b border-gray-200 cursor-pointer hover:bg-gray-50 transition-colors ${
                selectedEmail?.id === email.id ? 'bg-blue-50' : ''
              } ${!email.isRead ? 'bg-blue-50/30' : ''}`}
            >
              <div className="flex items-start justify-between mb-1">
                <span className={`text-sm ${!email.isRead ? 'font-semibold' : 'font-medium'} text-gray-900 truncate`}>
                  {email.from}
                </span>
                <span className="text-xs text-gray-500">
                  {email.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
              <div className="flex items-center space-x-2 mb-1">
                <h3 className={`text-sm ${!email.isRead ? 'font-semibold' : ''} text-gray-900 truncate flex-1`}>
                  {email.subject}
                </h3>
                {email.isStarred && <Star className="w-4 h-4 text-yellow-500 fill-current" />}
                {email.hasAttachment && <Paperclip className="w-4 h-4 text-gray-400" />}
              </div>
              <p className="text-sm text-gray-600 truncate">{email.preview}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Email Content */}
      <div className="flex-1 flex flex-col">
        {selectedEmail ? (
          <>
            <div className="bg-white border-b border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold text-gray-900">
                  {selectedEmail.subject}
                </h2>
                <div className="flex items-center space-x-2">
                  <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                    <Reply className="w-4 h-4" />
                  </button>
                  <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                    <Forward className="w-4 h-4" />
                  </button>
                  <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                    <Archive className="w-4 h-4" />
                  </button>
                  <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                    <Trash2 className="w-4 h-4" />
                  </button>
                  <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                    <MoreVertical className="w-4 h-4" />
                  </button>
                </div>
              </div>
              
              <div className="flex items-center space-x-4 text-sm text-gray-600">
                <div className="flex items-center space-x-2">
                  <User className="w-4 h-4" />
                  <span>From: <strong>{selectedEmail.from}</strong></span>
                </div>
                <div className="flex items-center space-x-2">
                  <Clock className="w-4 h-4" />
                  <span>{selectedEmail.timestamp.toLocaleString()}</span>
                </div>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-6 bg-white">
              <div className="max-w-3xl">
                <div className="prose prose-gray max-w-none">
                  <p className="whitespace-pre-wrap text-gray-800">
                    {selectedEmail.content}
                  </p>
                </div>
                
                {selectedEmail.hasAttachment && (
                  <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                    <h4 className="text-sm font-medium text-gray-900 mb-2">Attachments</h4>
                    <div className="flex items-center space-x-3 p-3 bg-white rounded border border-gray-200">
                      <Paperclip className="w-4 h-4 text-gray-400" />
                      <span className="text-sm text-gray-700">document.pdf</span>
                      <span className="text-xs text-gray-500">(2.3 MB)</span>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="bg-white border-t border-gray-200 p-6">
              <div className="max-w-3xl">
                <div className="mb-4">
                  <h3 className="text-sm font-medium text-gray-900 mb-2">Quick Reply</h3>
                  <textarea
                    placeholder="Type your reply..."
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                    rows={4}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                      <Paperclip className="w-4 h-4" />
                    </button>
                  </div>
                  <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2">
                    <Send className="w-4 h-4" />
                    <span>Send Reply</span>
                  </button>
                </div>
              </div>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center bg-gray-50">
            <div className="text-center">
              <Mail className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">Select an email</h3>
              <p className="text-gray-600">Choose an email from the list to view its contents</p>
            </div>
          </div>
        )}
      </div>

      {/* Compose Modal */}
      {composeOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-[80vh] flex flex-col">
            <div className="flex items-center justify-between p-4 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">New Message</h3>
              <button
                onClick={() => setComposeOpen(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                ×
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-4">
              <div className="space-y-4">
                <div>
                  <input
                    type="email"
                    placeholder="To"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <input
                    type="text"
                    placeholder="Subject"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <textarea
                    placeholder="Message"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                    rows={10}
                  />
                </div>
              </div>
            </div>
            
            <div className="flex items-center justify-between p-4 border-t border-gray-200">
              <div className="flex items-center space-x-2">
                <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                  <Paperclip className="w-4 h-4" />
                </button>
              </div>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setComposeOpen(false)}
                  className="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
                >
                  Cancel
                </button>
                <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2">
                  <Send className="w-4 h-4" />
                  <span>Send</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
