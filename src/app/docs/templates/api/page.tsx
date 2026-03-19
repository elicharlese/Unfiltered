'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'

export default function APIDocumentationTemplate() {
  const [apiInfo, setApiInfo] = useState({
    name: 'My API',
    version: 'v1',
    baseUrl: 'https://api.example.com',
    description: 'A comprehensive RESTful API for managing resources'
  })

  const [endpoints, setEndpoints] = useState([
    {
      method: 'GET',
      path: '/users',
      description: 'Retrieve all users',
      parameters: [],
      responses: {
        '200': 'List of users',
        '401': 'Unauthorized',
        '500': 'Internal server error'
      }
    }
  ])

  const generateAPIDocumentation = () => {
    return `# ${apiInfo.name} API Documentation

## Overview

${apiInfo.description}

**Base URL**: \`${apiInfo.baseUrl}\`
**Version**: ${apiInfo.version}
**Content-Type**: \`application/json\`

## Authentication

### API Key Authentication

Include your API key in the request headers:

\`\`\`http
Authorization: Bearer YOUR_API_KEY
Content-Type: application/json
\`\`\`

### Getting Your API Key

1. Sign up for an account at [Developer Portal](https://developer.example.com)
2. Create a new application
3. Copy your API key from the dashboard

## Base URL Structure

\`\`\`
${apiInfo.baseUrl}/${apiInfo.version}
\`\`\`

## Rate Limiting

- **Rate Limit**: 1000 requests per hour
- **Rate Limit Headers**:
  - \`X-RateLimit-Limit\`: Request limit per hour
  - \`X-RateLimit-Remaining\**: Remaining requests
  - \`X-RateLimit-Reset\`: Time when limit resets

## Response Format

All API responses follow a consistent format:

### Success Response

\`\`\`json
{
  "success": true,
  "data": {
    // Response data here
  },
  "message": "Operation completed successfully",
  "timestamp": "2024-01-01T00:00:00Z"
}
\`\`\`

### Error Response

\`\`\`json
{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "Human-readable error message",
    "details": {
      // Additional error details
    }
  },
  "timestamp": "2024-01-01T00:00:00Z"
}
\`\`\`

## HTTP Status Codes

| Code | Meaning | Description |
|------|---------|-------------|
| 200 | OK | Request successful |
| 201 | Created | Resource created successfully |
| 400 | Bad Request | Invalid request parameters |
| 401 | Unauthorized | Authentication required |
| 403 | Forbidden | Insufficient permissions |
| 404 | Not Found | Resource not found |
| 429 | Too Many Requests | Rate limit exceeded |
| 500 | Internal Server Error | Server error occurred |

## Endpoints

${endpoints.map((endpoint, index) => `
### ${endpoint.method} ${endpoint.path}

${endpoint.description}

#### Request Parameters
${endpoint.parameters.length > 0 ? `
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
${endpoint.parameters.map((param: any) => `| ${param.name} | ${param.type} | ${param.required ? 'Yes' : 'No'} | ${param.description} |`).join('\n')}
` : 'No parameters required.'}

#### Example Request

\`\`\`bash
curl -X ${endpoint.method} "${apiInfo.baseUrl}${apiInfo.version}${endpoint.path}" \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json"
\`\`\`

#### Response Codes

${Object.entries(endpoint.responses).map(([code, description]) => `- **${code}**: ${description}`).join('\n')}

#### Example Response

\`\`\`json
{
  "success": true,
  "data": {
    // Sample response data
  }
}
\`\`\`
`).join('\n')}

## SDKs and Libraries

### JavaScript/Node.js

\`\`\`bash
npm install ${apiInfo.name.toLowerCase().replace(/\s+/g, '-')}-sdk
\`\`\`

\`\`\`javascript
import { ${apiInfo.name.replace(/\s+/g, '')}API } from '${apiInfo.name.toLowerCase().replace(/\s+/g, '-')}-sdk'

const api = new ${apiInfo.name.replace(/\s+/g, '')}API({
  apiKey: 'YOUR_API_KEY',
  baseUrl: '${apiInfo.baseUrl}'
})

// Example usage
const users = await api.users.list()
\`\`\`

### Python

\`\`\`bash
pip install ${apiInfo.name.toLowerCase().replace(/\s+/g, '-')}-python
\`\`\`

\`\`\`python
from ${apiInfo.name.toLowerCase().replace(/\s+/g, '')}_python import ${apiInfo.name.replace(/\s+/g, '')}API

api = ${apiInfo.name.replace(/\s+/g, '')}API(
    api_key='YOUR_API_KEY',
    base_url='${apiInfo.baseUrl}'
)

# Example usage
users = api.users.list()
\`\`\`

## Webhooks

### Setting Up Webhooks

Configure webhook URLs in your developer dashboard to receive real-time notifications.

#### Webhook Events

- \`user.created\` - New user registered
- \`user.updated\` - User information updated
- \`user.deleted\` - User account deleted

#### Webhook Payload

\`\`\`json
{
  "event": "user.created",
  "data": {
    "id": "user_123",
    "email": "user@example.com",
    "created_at": "2024-01-01T00:00:00Z"
  },
  "timestamp": "2024-01-01T00:00:00Z"
}
\`\`\`

#### Verifying Webhooks

Verify webhook signatures using the secret key from your dashboard:

\`\`\`javascript
const crypto = require('crypto')

function verifyWebhook(payload, signature, secret) {
  const expectedSignature = crypto
    .createHmac('sha256', secret)
    .update(payload)
    .digest('hex')
  
  return crypto.timingSafeEqual(
    Buffer.from(signature),
    Buffer.from(expectedSignature)
  )
}
\`\`\`

## Error Handling

### Common Error Codes

| Error Code | Description | Solution |
|------------|-------------|----------|
| INVALID_API_KEY | API key is invalid or missing | Check your API key |
| RATE_LIMIT_EXCEEDED | Too many requests | Wait and retry |
| INVALID_PARAMETERS | Request parameters are invalid | Check request format |
| RESOURCE_NOT_FOUND | Requested resource doesn't exist | Verify resource ID |

### Retry Strategy

Implement exponential backoff for failed requests:

\`\`\`javascript
async function makeRequest(url, options, retries = 3) {
  try {
    const response = await fetch(url, options)
    if (!response.ok) throw new Error(response.statusText)
    return response.json()
  } catch (error) {
    if (retries > 0) {
      await new Promise(resolve => setTimeout(resolve, 1000 * (4 - retries)))
      return makeRequest(url, options, retries - 1)
    }
    throw error
  }
}
\`\`\`

## Testing

### Sandbox Environment

Use the sandbox environment for testing:

- **Base URL**: \`https://sandbox-api.example.com\`
- **Test API Key**: \`test_your_api_key_here\`

### Testing Tools

- **Postman Collection**: [Download Collection](link-to-collection)
- **OpenAPI Specification**: [View Spec](link-to-openapi)
- **API Testing Guide**: [Read Guide](link-to-guide)

## Changelog

### Version ${apiInfo.version}

- Initial release
- Basic CRUD operations
- Authentication system

## Support

- **Documentation**: [Full Docs](https://docs.example.com)
- **Support Email**: support@example.com
- **Status Page**: [API Status](https://status.example.com)
- **Developer Community**: [Forum](https://community.example.com)

## License

This API is provided under the [MIT License](https://opensource.org/licenses/MIT).

---

**Last Updated**: ${new Date().toLocaleDateString()}
**API Version**: ${apiInfo.version}
`.trim()
  }

  const addEndpoint = () => {
    setEndpoints(prev => [...prev, {
      method: 'GET',
      path: '',
      description: '',
      parameters: [],
      responses: { '200': 'Success' }
    }])
  }

  const updateEndpoint = (index: number, field: string, value: any) => {
    setEndpoints(prev => prev.map((endpoint, i) => 
      i === index ? { ...endpoint, [field]: value } : endpoint
    ))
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
              API Documentation Template
            </h1>
            <p className="text-xl text-white/80 max-w-3xl mx-auto">
              Generate professional API documentation with OpenAPI specification.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Configuration Panel */}
            <div className="space-y-6">
              {/* API Info */}
              <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6">
                <h2 className="text-xl font-semibold text-white mb-4">API Information</h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-white/70 mb-2">API Name</label>
                    <input
                      type="text"
                      value={apiInfo.name}
                      onChange={(e) => setApiInfo(prev => ({ ...prev, name: e.target.value }))}
                      className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-full text-white placeholder-white/50"
                      placeholder="My API"
                    />
                  </div>
                  <div>
                    <label className="block text-white/70 mb-2">Version</label>
                    <input
                      type="text"
                      value={apiInfo.version}
                      onChange={(e) => setApiInfo(prev => ({ ...prev, version: e.target.value }))}
                      className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-full text-white placeholder-white/50"
                      placeholder="v1"
                    />
                  </div>
                  <div>
                    <label className="block text-white/70 mb-2">Base URL</label>
                    <input
                      type="text"
                      value={apiInfo.baseUrl}
                      onChange={(e) => setApiInfo(prev => ({ ...prev, baseUrl: e.target.value }))}
                      className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-full text-white placeholder-white/50"
                      placeholder="https://api.example.com"
                    />
                  </div>
                  <div>
                    <label className="block text-white/70 mb-2">Description</label>
                    <textarea
                      value={apiInfo.description}
                      onChange={(e) => setApiInfo(prev => ({ ...prev, description: e.target.value }))}
                      className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-full text-white placeholder-white/50"
                      rows={3}
                      placeholder="Describe your API..."
                    />
                  </div>
                </div>
              </div>

              {/* Endpoints */}
              <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-semibold text-white">Endpoints</h2>
                  <button
                    onClick={addEndpoint}
                    className="px-4 py-2 bg-green-500/20 text-green-400 rounded-full hover:bg-green-500/30 transition-all"
                  >
                    Add Endpoint
                  </button>
                </div>
                <div className="space-y-3">
                  {endpoints.map((endpoint, index) => (
                    <div key={index} className="bg-white/10 rounded-full p-3 space-y-2">
                      <div className="grid grid-cols-2 gap-2">
                        <select
                          value={endpoint.method}
                          onChange={(e) => updateEndpoint(index, 'method', e.target.value)}
                          className="px-3 py-2 bg-white/20 border border-white/30 rounded text-white text-sm"
                        >
                          <option value="GET">GET</option>
                          <option value="POST">POST</option>
                          <option value="PUT">PUT</option>
                          <option value="DELETE">DELETE</option>
                          <option value="PATCH">PATCH</option>
                        </select>
                        <input
                          type="text"
                          value={endpoint.path}
                          onChange={(e) => updateEndpoint(index, 'path', e.target.value)}
                          className="px-3 py-2 bg-white/20 border border-white/30 rounded text-white text-sm placeholder-white/50"
                          placeholder="/endpoint"
                        />
                      </div>
                      <input
                        type="text"
                        value={endpoint.description}
                        onChange={(e) => updateEndpoint(index, 'description', e.target.value)}
                        className="w-full px-3 py-2 bg-white/20 border border-white/30 rounded text-white text-sm placeholder-white/50"
                        placeholder="Endpoint description"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Export Options */}
              <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6">
                <h2 className="text-xl font-semibold text-white mb-4">Export Options</h2>
                <div className="grid grid-cols-2 gap-2">
                  <button className="px-4 py-2 bg-blue-500/20 text-blue-400 rounded-full hover:bg-blue-500/30 transition-all">
                    Export Markdown
                  </button>
                  <button className="px-4 py-2 bg-purple-500/20 text-purple-400 rounded-full hover:bg-purple-500/30 transition-all">
                    Export OpenAPI
                  </button>
                  <button className="px-4 py-2 bg-green-500/20 text-green-400 rounded-full hover:bg-green-500/30 transition-all">
                    Export Postman
                  </button>
                  <button className="px-4 py-2 bg-orange-500/20 text-orange-400 rounded-full hover:bg-orange-500/30 transition-all">
                    Copy to Clipboard
                  </button>
                </div>
              </div>
            </div>

            {/* Generated Documentation */}
            <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6">
              <h2 className="text-xl font-semibold text-white mb-4">Generated Documentation</h2>
              <div className="bg-black/30 rounded-full p-4 max-h-96 overflow-y-auto">
                <pre className="text-green-400 text-sm whitespace-pre-wrap">
                  {generateAPIDocumentation()}
                </pre>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
