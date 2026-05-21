'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'

interface Endpoint {
  id?: number
  method: string
  path: string
  description: string
  parameters: { name: string }[]
  responses: Record<string, unknown>
}

interface ApiConfig {
  name: string
  version: string
  baseUrl: string
  authentication: string
  endpoints: Endpoint[]
}

export default function APIGeneratorTool() {
  const [apiConfig, setApiConfig] = useState<ApiConfig>({
    name: '',
    version: 'v1',
    baseUrl: 'https://api.example.com',
    authentication: 'bearer',
    endpoints: []
  })

  const [newEndpoint, setNewEndpoint] = useState({
    method: 'GET',
    path: '',
    description: '',
    parameters: [],
    responses: {}
  })

  const addEndpoint = () => {
    setApiConfig(prev => ({
      ...prev,
      endpoints: [...prev.endpoints, { ...newEndpoint, id: Date.now() }]
    }))
    setNewEndpoint({
      method: 'GET',
      path: '',
      description: '',
      parameters: [],
      responses: {}
    })
  }

  const generateCode = () => {
    const code = `
// Generated API Client for ${apiConfig.name}
import axios from 'axios'

const api = axios.create({
  baseURL: '${apiConfig.baseUrl}',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': 'Bearer YOUR_TOKEN'
  }
})

${apiConfig.endpoints.map(endpoint => `
// ${endpoint.description}
export const ${endpoint.method.toLowerCase()}${endpoint.path.replace(/\//g, '').replace(/{/g, 'By').replace(/}/g, '')} = (${endpoint.parameters.map(p => p.name).join(', ')}) => {
  return api.${endpoint.method.toLowerCase()}('${endpoint.path}'${endpoint.parameters.length > 0 ? ', { ' + endpoint.parameters.map(p => `${p.name}`).join(', ') + ' }' : ''})
}`).join('')}

export default api
    `.trim()

    return code
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-custom-light via-custom-blue to-custom-light dark:from-custom-dark dark:via-custom-blue dark:to-custom-dark">
      <div className="container mx-auto px-6 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-5xl font-bold text-white mb-4">
              API Generator Tool
            </h1>
            <p className="text-xl text-white/80 max-w-3xl mx-auto">
              Generate complete API clients and documentation from your endpoint definitions.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Configuration Panel */}
            <div className="space-y-6">
              {/* Basic Config */}
              <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6">
                <h2 className="text-xl font-semibold text-white mb-4">API Configuration</h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-white/70 mb-2">API Name</label>
                    <input
                      type="text"
                      value={apiConfig.name}
                      onChange={(e) => setApiConfig(prev => ({ ...prev, name: e.target.value }))}
                      className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50"
                      placeholder="My API"
                    />
                  </div>
                  <div>
                    <label className="block text-white/70 mb-2">Base URL</label>
                    <input
                      type="text"
                      value={apiConfig.baseUrl}
                      onChange={(e) => setApiConfig(prev => ({ ...prev, baseUrl: e.target.value }))}
                      className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50"
                      placeholder="https://api.example.com"
                    />
                  </div>
                  <div>
                    <label className="block text-white/70 mb-2">Authentication</label>
                    <select
                      value={apiConfig.authentication}
                      onChange={(e) => setApiConfig(prev => ({ ...prev, authentication: e.target.value }))}
                      className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white"
                    >
                      <option value="bearer">Bearer Token</option>
                      <option value="apikey">API Key</option>
                      <option value="basic">Basic Auth</option>
                      <option value="none">None</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Endpoint Builder */}
              <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6">
                <h2 className="text-xl font-semibold text-white mb-4">Add Endpoint</h2>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-white/70 mb-2">Method</label>
                      <select
                        value={newEndpoint.method}
                        onChange={(e) => setNewEndpoint(prev => ({ ...prev, method: e.target.value }))}
                        className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white"
                      >
                        <option value="GET">GET</option>
                        <option value="POST">POST</option>
                        <option value="PUT">PUT</option>
                        <option value="DELETE">DELETE</option>
                        <option value="PATCH">PATCH</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-white/70 mb-2">Path</label>
                      <input
                        type="text"
                        value={newEndpoint.path}
                        onChange={(e) => setNewEndpoint(prev => ({ ...prev, path: e.target.value }))}
                        className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50"
                        placeholder="/users/{id}"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-white/70 mb-2">Description</label>
                    <input
                      type="text"
                      value={newEndpoint.description}
                      onChange={(e) => setNewEndpoint(prev => ({ ...prev, description: e.target.value }))}
                      className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50"
                      placeholder="Get user by ID"
                    />
                  </div>
                  <button
                    onClick={addEndpoint}
                    className="w-full px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-lg hover:from-green-600 hover:to-emerald-700 transition-all"
                  >
                    Add Endpoint
                  </button>
                </div>
              </div>

              {/* Endpoints List */}
              <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6">
                <h2 className="text-xl font-semibold text-white mb-4">Endpoints ({apiConfig.endpoints.length})</h2>
                <div className="space-y-2">
                  {apiConfig.endpoints.map((endpoint) => (
                    <div key={endpoint.id} className="bg-white/10 rounded-lg p-3">
                      <div className="flex items-center justify-between">
                        <span className="text-white font-mono">
                          {endpoint.method} {endpoint.path}
                        </span>
                        <span className="text-white/60 text-sm">
                          {endpoint.description}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Generated Code */}
            <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6">
              <h2 className="text-xl font-semibold text-white mb-4">Generated Code</h2>
              <div className="bg-black/30 rounded-lg p-4">
                <pre className="text-green-400 text-sm overflow-x-auto">
                  {generateCode()}
                </pre>
              </div>
              <button className="mt-4 w-full px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-lg hover:from-green-600 hover:to-emerald-700 transition-all">
                Download Code
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
