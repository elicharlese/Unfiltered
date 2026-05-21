'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'

type Field = {
  id?: number
  name: string
  type: string
  primary: boolean
  nullable: boolean
}

type Table = {
  id: number
  name: string
  fields: Field[]
}

export default function DatabaseSchemaBuilder() {
  const [tables, setTables] = useState<Table[]>([
    {
      id: 1,
      name: 'users',
      fields: [
        { id: 1, name: 'id', type: 'INTEGER', primary: true, nullable: false },
        { id: 2, name: 'email', type: 'VARCHAR', primary: false, nullable: false },
        { id: 3, name: 'created_at', type: 'TIMESTAMP', primary: false, nullable: false }
      ]
    }
  ])

  const [newTable, setNewTable] = useState<{ name: string }>({ name: '' })
  const [newField, setNewField] = useState<Field>({
    name: '',
    type: 'VARCHAR',
    primary: false,
    nullable: true
  })

  const addTable = () => {
    if (newTable.name) {
      setTables(prev => [...prev, {
        id: Date.now(),
        name: newTable.name.toLowerCase().replace(/\s+/g, '_'),
        fields: []
      }])
      setNewTable({ name: '' })
    }
  }

  const addField = (tableId: number) => {
    if (newField.name) {
      setTables(prev => prev.map(table =>
        table.id === tableId
          ? { ...table, fields: [...table.fields, { ...newField, id: Date.now() }] }
          : table
      ))
      setNewField({ name: '', type: 'VARCHAR', primary: false, nullable: true })
    }
  }

  const generateSQL = () => {
    return tables.map(table => {
      const fields = table.fields.map(field => {
        let fieldDef = `  ${field.name} ${field.type}`
        if (field.primary) fieldDef += ' PRIMARY KEY'
        if (!field.nullable) fieldDef += ' NOT NULL'
        return fieldDef
      }).join(',\n')

      return `CREATE TABLE ${table.name} (\n${fields}\n);`
    }).join('\n\n')
  }

  const generatePrisma = () => {
    return tables.map(table => {
      const fields = table.fields.map(field => {
        let fieldDef = `  ${field.name} `

        const typeMap: { [key: string]: string } = {
          'INTEGER': 'Int',
          'VARCHAR': 'String',
          'TEXT': 'String',
          'BOOLEAN': 'Boolean',
          'TIMESTAMP': 'DateTime',
          'DECIMAL': 'Float'
        }

        fieldDef += typeMap[field.type] || 'String'
        if (field.primary) fieldDef += ' @id'
        if (!field.nullable) fieldDef += ''
        else fieldDef += '?'

        return fieldDef
      }).join('\n')

      return `model ${table.name.charAt(0).toUpperCase() + table.name.slice(1)} {\n${fields}\n}`
    }).join('\n\n')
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
              Database Schema Builder
            </h1>
            <p className="text-xl text-white/80 max-w-3xl mx-auto">
              Visual database schema designer with SQL and Prisma generation.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Schema Builder */}
            <div className="space-y-6">
              {/* Add Table */}
              <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6">
                <h2 className="text-xl font-semibold text-white mb-4">Add Table</h2>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newTable.name}
                    onChange={(e) => setNewTable({ name: e.target.value })}
                    className="flex-1 px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50"
                    placeholder="Table name"
                  />
                  <button
                    onClick={addTable}
                    className="px-6 py-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-lg hover:from-green-600 hover:to-emerald-700 transition-all"
                  >
                    Add Table
                  </button>
                </div>
              </div>

              {/* Tables */}
              {tables.map((table) => (
                <div key={table.id} className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6">
                  <h3 className="text-lg font-semibold text-white mb-4">
                    📋 {table.name}
                  </h3>

                  {/* Add Field */}
                  <div className="space-y-2 mb-4">
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="text"
                        value={newField.name}
                        onChange={(e) => setNewField(prev => ({ ...prev, name: e.target.value }))}
                        className="px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 text-sm"
                        placeholder="Field name"
                      />
                      <select
                        value={newField.type}
                        onChange={(e) => setNewField(prev => ({ ...prev, type: e.target.value }))}
                        className="px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white text-sm"
                      >
                        <option value="INTEGER">INTEGER</option>
                        <option value="VARCHAR">VARCHAR</option>
                        <option value="TEXT">TEXT</option>
                        <option value="BOOLEAN">BOOLEAN</option>
                        <option value="TIMESTAMP">TIMESTAMP</option>
                        <option value="DECIMAL">DECIMAL</option>
                      </select>
                    </div>
                    <div className="flex gap-2">
                      <label className="flex items-center text-white/70 text-sm">
                        <input
                          type="checkbox"
                          checked={newField.primary}
                          onChange={(e) => setNewField(prev => ({ ...prev, primary: e.target.checked }))}
                          className="mr-2"
                        />
                        Primary Key
                      </label>
                      <label className="flex items-center text-white/70 text-sm">
                        <input
                          type="checkbox"
                          checked={!newField.nullable}
                          onChange={(e) => setNewField(prev => ({ ...prev, nullable: !e.target.checked }))}
                          className="mr-2"
                        />
                        Required
                      </label>
                      <button
                        onClick={() => addField(table.id)}
                        className="ml-auto px-4 py-1 bg-green-500/20 text-green-400 rounded-lg hover:bg-green-500/30 transition-all text-sm"
                      >
                        Add Field
                      </button>
                    </div>
                  </div>

                  {/* Fields List */}
                  <div className="space-y-1">
                    {table.fields.map((field) => (
                      <div key={field.id} className="bg-white/10 rounded-lg p-2 flex items-center justify-between">
                        <span className="text-white/80 text-sm font-mono">
                          {field.name}
                        </span>
                        <div className="flex items-center gap-2">
                          <span className="text-white/60 text-xs">{field.type}</span>
                          {field.primary && <span className="text-yellow-400 text-xs">PK</span>}
                          {!field.nullable && <span className="text-red-400 text-xs">!</span>}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Generated Code */}
            <div className="space-y-6">
              {/* SQL Output */}
              <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6">
                <h2 className="text-xl font-semibold text-white mb-4">Generated SQL</h2>
                <div className="bg-black/30 rounded-lg p-4 max-h-64 overflow-y-auto">
                  <pre className="text-green-400 text-sm">
                    {generateSQL()}
                  </pre>
                </div>
              </div>

              {/* Prisma Output */}
              <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6">
                <h2 className="text-xl font-semibold text-white mb-4">Generated Prisma Schema</h2>
                <div className="bg-black/30 rounded-lg p-4 max-h-64 overflow-y-auto">
                  <pre className="text-green-400 text-sm">
                    {generatePrisma()}
                  </pre>
                </div>
              </div>

              {/* Export Options */}
              <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6">
                <h2 className="text-xl font-semibold text-white mb-4">Export Options</h2>
                <div className="grid grid-cols-2 gap-2">
                  <button className="px-4 py-2 bg-green-500/20 text-green-400 rounded-lg hover:bg-green-500/30 transition-all">
                    Download SQL
                  </button>
                  <button className="px-4 py-2 bg-emerald-500/20 text-emerald-400 rounded-lg hover:bg-emerald-500/30 transition-all">
                    Download Prisma
                  </button>
                  <button className="px-4 py-2 bg-green-500/20 text-green-400 rounded-lg hover:bg-green-500/30 transition-all">
                    Export JSON
                  </button>
                  <button className="px-4 py-2 bg-orange-500/20 text-orange-400 rounded-lg hover:bg-orange-500/30 transition-all">
                    Copy to Clipboard
                  </button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
