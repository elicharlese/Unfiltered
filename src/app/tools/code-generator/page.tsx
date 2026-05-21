'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'

export default function CodeGeneratorTool() {
  const [template, setTemplate] = useState('react-component')
  const [componentName, setComponentName] = useState('MyComponent')
  const [options, setOptions] = useState({
    typescript: true,
    useStyles: true,
    withProps: false,
    withHooks: false,
    withTests: false,
    withStories: false
  })

  const templates = [
    { id: 'react-component', name: 'React Component', description: 'Functional React component' },
    { id: 'api-route', name: 'API Route', description: 'Next.js API endpoint' },
    { id: 'custom-hook', name: 'Custom Hook', description: 'React custom hook' },
    { id: 'utility-function', name: 'Utility Function', description: 'Reusable utility function' },
    { id: 'page-component', name: 'Page Component', description: 'Next.js page component' },
    { id: 'layout-component', name: 'Layout Component', description: 'Layout wrapper component' }
  ]

  const generateCode = () => {
    switch (template) {
      case 'react-component':
        return generateReactComponent()
      case 'api-route':
        return generateAPIRoute()
      case 'custom-hook':
        return generateCustomHook()
      case 'utility-function':
        return generateUtilityFunction()
      case 'page-component':
        return generatePageComponent()
      case 'layout-component':
        return generateLayoutComponent()
      default:
        return '// Select a template to generate code'
    }
  }

  const generateReactComponent = () => {
    const ts = options.typescript ? 'type' : ''
    const props = options.withProps ? `
interface ${componentName}Props {
  // Define your props here
  title?: string;
  children?: React.ReactNode;
}` : ''

    return `${options.typescript ? `'use client'` : ''}

${options.withProps ? props : ''}

${options.withHooks ? `import { useState, useEffect } from 'react'` : ''}
${options.useStyles ? `import styles from './${componentName.toLowerCase()}.module.css'` : ''}

export default function ${componentName}(${options.withProps ? '{ title, children }: ' + ts + ' ' + componentName + 'Props' : ''}) {
  ${options.withHooks ? 'const [state, setState] = useState(null)' : ''}
  
  ${options.withHooks ? `useEffect(() => {
    // Side effects here
  }, [])` : ''}

  return (
    <div className={${options.useStyles ? 'styles.container' : '"container"'}}>
      <h1>${options.withProps ? '{title || ' : ''}'${componentName}'${options.withProps ? '}' : ''}</h1>
      ${options.withProps ? '{children}' : ''}
    </div>
  )
}`.trim()
  }

  const generateAPIRoute = () => {
    return `import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  try {
    // Handle GET request
    const data = {
      message: 'Hello from API',
      timestamp: new Date().toISOString()
    }
    
    return NextResponse.json(data)
  } catch (error) {
    return NextResponse.json(
      { error: 'Internal Server Error' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // Handle POST request
    const result = {
      received: body,
      processed: true
    }
    
    return NextResponse.json(result, { status: 201 })
  } catch (error) {
    return NextResponse.json(
      { error: 'Invalid JSON' },
      { status: 400 }
    )
  }
}`.trim()
  }

  const generateCustomHook = () => {
    return `import { useState, useEffect } from 'react'

export function use${componentName}(initialValue = null) {
  const [data, setData] = useState(initialValue)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const execute = async (...args) => {
    try {
      setLoading(true)
      setError(null)
      
      // Your async logic here
      const result = await fetchYourData(...args)
      setData(result)
      
      return result
    } catch (err) {
      setError(err)
      throw err
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    // Initial data fetch if needed
  }, [])

  return {
    data,
    loading,
    error,
    execute,
    setData
  }
}

// Example usage:
// const { data, loading, error, execute } = use${componentName}()`.trim()
  }

  const generateUtilityFunction = () => {
    return `/**
 * ${componentName} utility function
 * @param {any} param - Description of parameter
 * @returns {any} Description of return value
 */
export function ${componentName.toLowerCase()}(param) {
  // Your utility logic here
  try {
    // Process the parameter
    const result = param
    
    // Validate and return result
    if (!result) {
      throw new Error('Invalid parameter')
    }
    
    return result
  } catch (error) {
    console.error('Error in ${componentName.toLowerCase()}:', error)
    throw error
  }
}

// Alternative implementations
export const ${componentName.toLowerCase()}V2 = (param) => {
  // Alternative implementation
  return param
}

// Constants related to this utility
export const ${componentName.toUpperCase()}_DEFAULTS = {
  timeout: 5000,
  retries: 3
}`.trim()
  }

  const generatePageComponent = () => {
    return `import { Metadata } from 'next'
${options.useStyles ? `import styles from './page.module.css'` : ''}

export const metadata: Metadata = {
  title: '${componentName}',
  description: 'Description for ${componentName} page',
}

export default function ${componentName}Page() {
  return (
    <div className={${options.useStyles ? 'styles.page' : '"page"'}}>
      <main>
        <h1>${componentName}</h1>
        <p>Welcome to the ${componentName} page.</p>
      </main>
    </div>
  )
}`.trim()
  }

  const generateLayoutComponent = () => {
    return `import { ReactNode } from 'react'

export default function ${componentName}Layout({
  children,
}: {
  children: ReactNode
}) {
  return (
    <div className="${componentName.toLowerCase()}-layout">
      <header>
        {/* Header content */}
        <h1>${componentName} Layout</h1>
      </header>
      
      <main>
        {children}
      </main>
      
      <footer>
        {/* Footer content */}
        <p>&copy; 2024 Your Company</p>
      </footer>
    </div>
  )
}`.trim()
  }

  const generateTests = () => {
    return `import { render, screen } from '@testing-library/react'
import ${componentName} from './${componentName}'

describe('${componentName}', () => {
  it('renders without crashing', () => {
    render(<${componentName} />)
  })

  it('displays the correct title', () => {
    render(<${componentName} title="Test Title" />)
    expect(screen.getByText('Test Title')).toBeInTheDocument()
  })

  it('handles user interactions', () => {
    render(<${componentName} />)
    // Add interaction tests here
  })
})`.trim()
  }

  const generateStories = () => {
    return `import type { Meta, StoryObj } from '@storybook/react'
import ${componentName} from './${componentName}'

const meta: Meta<typeof ${componentName}> = {
  title: 'Components/${componentName}',
  component: ${componentName},
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    title: 'Hello World',
  },
}

export const WithChildren: Story = {
  args: {
    title: 'With Children',
    children: <p>This is child content</p>,
  },
}`.trim()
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
              Code Generator Tool
            </h1>
            <p className="text-xl text-white/80 max-w-3xl mx-auto">
              Generate boilerplate code for React, Next.js, and TypeScript projects.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Configuration Panel */}
            <div className="space-y-6">
              {/* Template Selection */}
              <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6">
                <h2 className="text-xl font-semibold text-white mb-4">Template Selection</h2>
                <div className="space-y-2">
                  {templates.map((tpl) => (
                    <button
                      key={tpl.id}
                      onClick={() => setTemplate(tpl.id)}
                      className={`w-full p-4 rounded-lg border transition-all text-left ${
                        template === tpl.id
                          ? 'bg-white/20 border-white/30 text-white'
                          : 'bg-white/5 border-white/10 text-white/60 hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      <div className="font-medium">{tpl.name}</div>
                      <div className="text-sm opacity-70">{tpl.description}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Component Name */}
              <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6">
                <h2 className="text-xl font-semibold text-white mb-4">Component Name</h2>
                <input
                  type="text"
                  value={componentName}
                  onChange={(e) => setComponentName(e.target.value)}
                  className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50"
                  placeholder="MyComponent"
                />
              </div>

              {/* Options */}
              <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6">
                <h2 className="text-xl font-semibold text-white mb-4">Options</h2>
                <div className="space-y-3">
                  <label className="flex items-center text-white/70">
                    <input
                      type="checkbox"
                      checked={options.typescript}
                      onChange={(e) => setOptions(prev => ({ ...prev, typescript: e.target.checked }))}
                      className="mr-2"
                    />
                    Use TypeScript
                  </label>
                  <label className="flex items-center text-white/70">
                    <input
                      type="checkbox"
                      checked={options.useStyles}
                      onChange={(e) => setOptions(prev => ({ ...prev, useStyles: e.target.checked }))}
                      className="mr-2"
                    />
                    Include CSS Modules
                  </label>
                  <label className="flex items-center text-white/70">
                    <input
                      type="checkbox"
                      checked={options.withProps}
                      onChange={(e) => setOptions(prev => ({ ...prev, withProps: e.target.checked }))}
                      className="mr-2"
                    />
                    Include Props Interface
                  </label>
                  <label className="flex items-center text-white/70">
                    <input
                      type="checkbox"
                      checked={options.withHooks}
                      onChange={(e) => setOptions(prev => ({ ...prev, withHooks: e.target.checked }))}
                      className="mr-2"
                    />
                    Include React Hooks
                  </label>
                  <label className="flex items-center text-white/70">
                    <input
                      type="checkbox"
                      checked={options.withTests}
                      onChange={(e) => setOptions(prev => ({ ...prev, withTests: e.target.checked }))}
                      className="mr-2"
                    />
                    Generate Test File
                  </label>
                  <label className="flex items-center text-white/70">
                    <input
                      type="checkbox"
                      checked={options.withStories}
                      onChange={(e) => setOptions(prev => ({ ...prev, withStories: e.target.checked }))}
                      className="mr-2"
                    />
                    Generate Storybook Stories
                  </label>
                </div>
              </div>
            </div>

            {/* Generated Code */}
            <div className="space-y-6">
              <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6">
                <h2 className="text-xl font-semibold text-white mb-4">Generated Code</h2>
                <div className="bg-black/30 rounded-lg p-4 max-h-96 overflow-y-auto">
                  <pre className="text-green-400 text-sm">
                    {generateCode()}
                  </pre>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-2">
                  <button className="px-4 py-2 bg-green-500/20 text-green-400 rounded-lg hover:bg-green-500/30 transition-all">
                    Download Config
                  </button>
                  <button className="px-4 py-2 bg-emerald-500/20 text-emerald-400 rounded-lg hover:bg-emerald-500/30 transition-all">
                    Copy to Clipboard
                  </button>
                  <button className="px-4 py-2 bg-purple-500/20 text-purple-400 rounded-lg hover:bg-purple-500/30 transition-all">
                    Copy to Clipboard
                  </button>
                </div>
              </div>

              {options.withTests && (
                <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6">
                  <h2 className="text-xl font-semibold text-white mb-4">Test File</h2>
                  <div className="bg-black/30 rounded-lg p-4 max-h-64 overflow-y-auto">
                    <pre className="text-green-400 text-sm">
                      {generateTests()}
                    </pre>
                  </div>
                </div>
              )}

              {options.withStories && (
                <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6">
                  <h2 className="text-xl font-semibold text-white mb-4">Storybook Stories</h2>
                  <div className="bg-black/30 rounded-lg p-4 max-h-64 overflow-y-auto">
                    <pre className="text-green-400 text-sm">
                      {generateStories()}
                    </pre>
                  </div>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
