'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'

export default function DeploymentConfigTool() {
  const [config, setConfig] = useState({
    projectName: 'my-app',
    platform: 'vercel',
    nodeVersion: '18',
    buildCommand: 'npm run build',
    startCommand: 'npm start',
    environmentVariables: [
      { key: 'NODE_ENV', value: 'production' },
      { key: 'PORT', value: '3000' }
    ],
    domains: [''],
    ssl: true,
    redirects: []
  })

  const platforms = [
    { id: 'vercel', name: 'Vercel', description: 'Serverless deployment platform' },
    { id: 'netlify', name: 'Netlify', description: 'JAMstack deployment platform' },
    { id: 'heroku', name: 'Heroku', description: 'Platform as a Service' },
    { id: 'aws', name: 'AWS', description: 'Amazon Web Services' },
    { id: 'docker', name: 'Docker', description: 'Container deployment' },
    { id: 'railway', name: 'Railway', description: 'Modern deployment platform' }
  ]

  const generateConfig = () => {
    switch (config.platform) {
      case 'vercel':
        return {
          vercel: {
            buildCommand: config.buildCommand,
            outputDirectory: 'dist',
            installCommand: 'npm install',
            devCommand: 'npm run dev',
            functions: {},
            redirects: config.redirects,
            rewrites: [],
            headers: []
          }
        }
      case 'netlify':
        return {
          build: {
            command: config.buildCommand,
            publish: 'dist'
          },
          functions: {},
          redirects: config.redirects,
          headers: []
        }
      case 'docker':
        return `FROM node:${config.nodeVersion}-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN ${config.buildCommand}
EXPOSE 3000
CMD ["${config.startCommand}"]`
      default:
        return {}
    }
  }

  const addEnvironmentVariable = () => {
    setConfig(prev => ({
      ...prev,
      environmentVariables: [...prev.environmentVariables, { key: '', value: '' }]
    }))
  }

  const updateEnvironmentVariable = (index: number, field: 'key' | 'value', value: string) => {
    setConfig(prev => ({
      ...prev,
      environmentVariables: prev.environmentVariables.map((env, i) =>
        i === index ? { ...env, [field]: value } : env
      )
    }))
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
              Deployment Config Tool
            </h1>
            <p className="text-xl text-white/80 max-w-3xl mx-auto">
              Generate deployment configurations for multiple platforms and hosting providers.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Configuration Panel */}
            <div className="space-y-6">
              {/* Project Settings */}
              <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6">
                <h2 className="text-xl font-semibold text-white mb-4">Project Settings</h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-white/70 mb-2">Project Name</label>
                    <input
                      type="text"
                      value={config.projectName}
                      onChange={(e) => setConfig(prev => ({ ...prev, projectName: e.target.value }))}
                      className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50"
                      placeholder="my-awesome-app"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-white/70 mb-2">Deployment Platform</label>
                    <div className="grid grid-cols-2 gap-2">
                      {platforms.map((platform) => (
                        <button
                          key={platform.id}
                          onClick={() => setConfig(prev => ({ ...prev, platform: platform.id }))}
                          className={`p-3 rounded-lg border transition-all ${
                            config.platform === platform.id
                              ? 'bg-white/20 border-white/30 text-white'
                              : 'bg-white/5 border-white/10 text-white/60 hover:bg-white/10 hover:text-white'
                          }`}
                        >
                          <div className="font-medium">{platform.name}</div>
                          <div className="text-xs opacity-70">{platform.description}</div>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-white/70 mb-2">Node Version</label>
                      <select
                        value={config.nodeVersion}
                        onChange={(e) => setConfig(prev => ({ ...prev, nodeVersion: e.target.value }))}
                        className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white"
                      >
                        <option value="16">Node 16</option>
                        <option value="18">Node 18</option>
                        <option value="20">Node 20</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-white/70 mb-2">Build Command</label>
                      <input
                        type="text"
                        value={config.buildCommand}
                        onChange={(e) => setConfig(prev => ({ ...prev, buildCommand: e.target.value }))}
                        className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Environment Variables */}
              <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-semibold text-white">Environment Variables</h2>
                  <button
                    onClick={addEnvironmentVariable}
                    className="px-4 py-2 bg-green-500/20 text-green-400 rounded-lg hover:bg-green-500/30 transition-all"
                  >
                    Add Variable
                  </button>
                </div>
                <div className="space-y-2">
                  {config.environmentVariables.map((env, index) => (
                    <div key={index} className="grid grid-cols-2 gap-2">
                      <input
                        type="text"
                        value={env.key}
                        onChange={(e) => updateEnvironmentVariable(index, 'key', e.target.value)}
                        className="px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50"
                        placeholder="Variable name"
                      />
                      <input
                        type="text"
                        value={env.value}
                        onChange={(e) => updateEnvironmentVariable(index, 'value', e.target.value)}
                        className="px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50"
                        placeholder="Variable value"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* SSL & Domains */}
              <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6">
                <h2 className="text-xl font-semibold text-white mb-4">SSL & Domains</h2>
                <div className="space-y-4">
                  <label className="flex items-center text-white/70">
                    <input
                      type="checkbox"
                      checked={config.ssl}
                      onChange={(e) => setConfig(prev => ({ ...prev, ssl: e.target.checked }))}
                      className="mr-2"
                    />
                    Enable SSL Certificate
                  </label>
                  <div>
                    <label className="block text-white/70 mb-2">Custom Domains</label>
                    <input
                      type="text"
                      value={config.domains[0]}
                      onChange={(e) => setConfig(prev => ({ 
                        ...prev, 
                        domains: [e.target.value] 
                      }))}
                      className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50"
                      placeholder="yourdomain.com"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Generated Configuration */}
            <div className="space-y-6">
              <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6">
                <h2 className="text-xl font-semibold text-white mb-4">
                  Generated {config.platform.charAt(0).toUpperCase() + config.platform.slice(1)} Configuration
                </h2>
                <div className="bg-black/30 rounded-lg p-4 max-h-96 overflow-y-auto">
                  <pre className="text-green-400 text-sm">
                    {JSON.stringify(generateConfig(), null, 2)}
                  </pre>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-2">
                  <button className="px-4 py-2 bg-green-500/20 text-green-400 rounded-lg hover:bg-green-500/30 transition-all">
                    Download Config
                  </button>
                  <button className="px-4 py-2 bg-emerald-500/20 text-emerald-400 rounded-lg hover:bg-emerald-500/30 transition-all">
                    Copy to Clipboard
                  </button>
                </div>
              </div>

              {/* Deployment Commands */}
              <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6">
                <h2 className="text-xl font-semibold text-white mb-4">Deployment Commands</h2>
                <div className="space-y-3">
                  {config.platform === 'vercel' && (
                    <div className="bg-black/30 rounded-lg p-3">
                      <code className="text-green-400 text-sm">
                        npx vercel --prod
                      </code>
                    </div>
                  )}
                  {config.platform === 'netlify' && (
                    <div className="bg-black/30 rounded-lg p-3">
                      <code className="text-green-400 text-sm">
                        netlify deploy --prod --dir=dist
                      </code>
                    </div>
                  )}
                  {config.platform === 'heroku' && (
                    <div className="bg-black/30 rounded-lg p-3">
                      <code className="text-green-400 text-sm">
                        git push heroku main
                      </code>
                    </div>
                  )}
                  {config.platform === 'docker' && (
                    <div className="bg-black/30 rounded-lg p-3">
                      <code className="text-green-400 text-sm">
                        docker build -t {config.projectName} .<br/>
                        docker run -p 3000:3000 {config.projectName}
                      </code>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
