'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'

export default function FormComponentsLibrary() {
  const [activeTab, setActiveTab] = useState('inputs')

  const components = {
    inputs: [
      {
        name: 'Text Input',
        description: 'Standard text input with validation',
        code: `<Input type="text" placeholder="Enter text" required />`
      },
      {
        name: 'Email Input',
        description: 'Email input with built-in validation',
        code: `<Input type="email" placeholder="your@email.com" />`
      },
      {
        name: 'Password Input',
        description: 'Password input with toggle visibility',
        code: `<PasswordInput placeholder="Enter password" />`
      },
      {
        name: 'Number Input',
        description: 'Number input with min/max validation',
        code: `<NumberInput min={1} max={100} placeholder="1-100" />`
      }
    ],
    selects: [
      {
        name: 'Single Select',
        description: 'Dropdown selection component',
        code: `<Select options={options} placeholder="Choose option" />`
      },
      {
        name: 'Multi Select',
        description: 'Multi-select with search functionality',
        code: `<MultiSelect options={options} placeholder="Select multiple" />`
      },
      {
        name: 'Async Select',
        description: 'Select with async data loading',
        code: `<AsyncSelect loadOptions={loadOptions} />`
      }
    ],
    textareas: [
      {
        name: 'Textarea',
        description: 'Multi-line text input',
        code: `<Textarea placeholder="Enter message" rows={4} />`
      },
      {
        name: 'Rich Text Editor',
        description: 'WYSIWYG text editor',
        code: `<RichEditor placeholder="Rich text content" />`
      },
      {
        name: 'Code Editor',
        description: 'Syntax-highlighted code input',
        code: `<CodeEditor language="javascript" placeholder="Code here" />`
      }
    ],
    controls: [
      {
        name: 'Checkbox',
        description: 'Single checkbox with label',
        code: `<Checkbox label="I agree to terms" />`
      },
      {
        name: 'Radio Group',
        description: 'Group of radio buttons',
        code: `<RadioGroup options={options} name="choice" />`
      },
      {
        name: 'Toggle Switch',
        description: 'On/off toggle switch',
        code: `<Toggle checked={enabled} onChange={setToggle} />`
      },
      {
        name: 'File Upload',
        description: 'Drag and drop file upload',
        code: `<FileUpload accept="image/*" multiple />`
      }
    ]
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
              Form Components Library
            </h1>
            <p className="text-xl text-white/80 max-w-3xl mx-auto">
              Comprehensive form components with validation, accessibility, and modern design.
            </p>
          </div>

          {/* Tab Navigation */}
          <div className="flex flex-wrap gap-2 mb-8">
            {Object.keys(components).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-3 rounded-full capitalize transition-all ${
                  activeTab === tab
                    ? 'bg-white/20 text-white'
                    : 'bg-white/5 text-white/60 hover:bg-white/10 hover:text-white'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Components Grid */}
          <div className="grid gap-6">
            {components[activeTab as keyof typeof components].map((component, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6"
              >
                <h3 className="text-xl font-semibold text-white mb-2">
                  {component.name}
                </h3>
                <p className="text-white/70 mb-4">
                  {component.description}
                </p>
                <div className="bg-black/30 rounded-lg p-4">
                  <code className="text-green-400 text-sm">
                    {component.code}
                  </code>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Features */}
          <div className="mt-12 bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-8">
            <h2 className="text-2xl font-bold text-white mb-6">Features</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <h3 className="text-lg font-semibold text-white">Validation</h3>
                <ul className="text-white/70 space-y-2">
                  <li>• Built-in form validation</li>
                  <li>• Custom validation rules</li>
                  <li>• Real-time error messages</li>
                  <li>• Accessibility support</li>
                </ul>
              </div>
              <div className="space-y-3">
                <h3 className="text-lg font-semibold text-white">Integration</h3>
                <ul className="text-white/70 space-y-2">
                  <li>• React Hook Form compatible</li>
                  <li>• Zod schema validation</li>
                  <li>• TypeScript support</li>
                  <li>• Theme customization</li>
                </ul>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
