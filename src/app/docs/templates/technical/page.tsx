'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'

export default function TechnicalDocumentationTemplate() {
  const [projectName, setProjectName] = useState('My Project')
  const [sections, setSections] = useState([
    'Overview',
    'Architecture',
    'Installation',
    'Configuration',
    'API Reference',
    'Contributing'
  ])

  const generateDocumentation = () => {
    return `# ${projectName} Technical Documentation

## Overview

${projectName} is a modern web application built with cutting-edge technologies. This document provides comprehensive technical information for developers working with this project.

## Table of Contents

${sections.map(section => `- [${section}](#${section.toLowerCase().replace(/\s+/g, '-')})`).join('\n')}

## Architecture

### System Architecture

The application follows a modern architecture pattern with the following components:

- **Frontend**: React-based user interface
- **Backend**: RESTful API server
- **Database**: PostgreSQL with Prisma ORM
- **Infrastructure**: Cloud-based deployment

### Technology Stack

- **Frontend Framework**: Next.js 16
- **Language**: TypeScript
- **Styling**: TailwindCSS
- **State Management**: React Context / Zustand
- **Database**: PostgreSQL
- **ORM**: Prisma
- **Authentication**: JWT
- **Deployment**: Vercel / AWS

## Installation

### Prerequisites

- Node.js 18+ 
- npm or yarn
- PostgreSQL 14+

### Setup Instructions

1. Clone the repository:
\`\`\`bash
git clone https://github.com/your-org/${projectName.toLowerCase().replace(/\s+/g, '-')}.git
cd ${projectName.toLowerCase().replace(/\s+/g, '-')}
\`\`\`

2. Install dependencies:
\`\`\`bash
npm install
\`\`\`

3. Set up environment variables:
\`\`\`bash
cp .env.example .env.local
\`\`\`

4. Run database migrations:
\`\`\`bash
npx prisma migrate dev
\`\`\`

5. Start the development server:
\`\`\`bash
npm run dev
\`\`\`

## Configuration

### Environment Variables

Create a \`.env.local\` file with the following variables:

\`\`\`env
# Database
DATABASE_URL="postgresql://username:password@localhost:5432/database"

# Authentication
NEXTAUTH_SECRET="your-secret-key"
NEXTAUTH_URL="http://localhost:3000"

# API Keys
API_KEY="your-api-key"
\`\`\`

### Database Configuration

The project uses Prisma as the ORM. The schema is defined in \`prisma/schema.prisma\`.

#### Schema Overview

\`\`\`prisma
model User {
  id        Int      @id @default(autoincrement())
  email     String   @unique
  name      String?
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}
\`\`\`

## API Reference

### Authentication

All API endpoints require authentication using JWT tokens.

#### Login
\`\`\`http
POST /api/auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password"
}
\`\`\`

#### Response
\`\`\`json
{
  "token": "jwt-token",
  "user": {
    "id": 1,
    "email": "user@example.com",
    "name": "User Name"
  }
}
\`\`\`

### Endpoints

#### Users

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/users | Get all users |
| GET | /api/users/:id | Get user by ID |
| POST | /api/users | Create new user |
| PUT | /api/users/:id | Update user |
| DELETE | /api/users/:id | Delete user |

#### Example Request

\`\`\`bash
curl -X GET http://localhost:3000/api/users \\
  -H "Authorization: Bearer YOUR_TOKEN" \\
  -H "Content-Type: application/json"
\`\`\`

## Development

### Project Structure

\`\`\`
src/
├── app/              # Next.js app router
├── components/       # Reusable components
├── lib/             # Utility functions
├── hooks/           # Custom React hooks
├── types/           # TypeScript type definitions
├── styles/          # Global styles
└── public/          # Static assets
\`\`\`

### Coding Standards

- Use TypeScript for all new code
- Follow ESLint configuration
- Write meaningful commit messages
- Include tests for new features
- Document complex logic

### Testing

Run tests with:
\`\`\`bash
npm test
\`\`\`

Run tests in watch mode:
\`\`\`bash
npm run test:watch
\`\`\`

Generate coverage report:
\`\`\`bash
npm run test:coverage
\`\`\`

## Deployment

### Production Build

\`\`\`bash
npm run build
npm start
\`\`\`

### Environment Setup

1. Set production environment variables
2. Run database migrations: \`npx prisma migrate deploy\`
3. Build the application: \`npm run build\`
4. Start the server: \`npm start\`

### Docker Deployment

\`\`\`dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
\`\`\`

## Contributing

### Development Workflow

1. Fork the repository
2. Create a feature branch: \`git checkout -b feature/amazing-feature\`
3. Commit your changes: \`git commit -m 'Add amazing feature'\`
4. Push to the branch: \`git push origin feature/amazing-feature\`
5. Open a Pull Request

### Code Review Process

- All changes must be reviewed
- Tests must pass
- Documentation must be updated
- Follow coding standards

### Issue Reporting

Use GitHub Issues to report bugs or request features. Include:
- Clear description
- Steps to reproduce
- Expected vs actual behavior
- Environment details

## Troubleshooting

### Common Issues

#### Database Connection Errors
- Check DATABASE_URL in environment variables
- Ensure PostgreSQL is running
- Verify credentials and permissions

#### Build Failures
- Clear node_modules: \`rm -rf node_modules package-lock.json\`
- Reinstall dependencies: \`npm install\`
- Check for TypeScript errors

#### Performance Issues
- Check Next.js analytics
- Monitor database queries
- Optimize images and assets

### Debug Mode

Enable debug logging:
\`\`\`bash
DEBUG=* npm run dev
\`\`\`

## Security

### Best Practices

- Validate all user inputs
- Use parameterized queries
- Implement rate limiting
- Keep dependencies updated
- Use HTTPS in production

### Security Headers

The application includes security headers:
- Content Security Policy (CSP)
- X-Frame-Options
- X-Content-Type-Options
- Referrer Policy

## Monitoring

### Logging

Structured logging is implemented throughout the application:
\`\`\`javascript
logger.info('User action', { userId, action, timestamp })
logger.error('Database error', { error, query })
\`\`\`

### Performance Monitoring

- Core Web Vitals tracking
- API response time monitoring
- Database query performance
- Error rate tracking

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Support

For technical support:
- Create an issue on GitHub
- Contact the development team
- Check the documentation first

---

**Last Updated**: ${new Date().toLocaleDateString()}
**Version**: 1.0.0
`.trim()
  }

  const addSection = () => {
    const newSection = prompt('Enter section name:')
    if (newSection) {
      setSections(prev => [...prev, newSection])
    }
  }

  const removeSection = (index: number) => {
    setSections(prev => prev.filter((_, i) => i !== index))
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
              Technical Documentation Template
            </h1>
            <p className="text-xl text-white/80 max-w-3xl mx-auto">
              Generate comprehensive technical documentation for your projects.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Configuration Panel */}
            <div className="space-y-6">
              {/* Project Info */}
              <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6">
                <h2 className="text-xl font-semibold text-white mb-4">Project Information</h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-white/70 mb-2">Project Name</label>
                    <input
                      type="text"
                      value={projectName}
                      onChange={(e) => setProjectName(e.target.value)}
                      className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50"
                      placeholder="My Project"
                    />
                  </div>
                </div>
              </div>

              {/* Sections */}
              <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-semibold text-white">Documentation Sections</h2>
                  <button
                    onClick={addSection}
                    className="px-4 py-2 bg-green-500/20 text-green-400 rounded-lg hover:bg-green-500/30 transition-all"
                  >
                    Add Section
                  </button>
                </div>
                <div className="space-y-2">
                  {sections.map((section, index) => (
                    <div key={index} className="flex items-center justify-between bg-white/10 rounded-lg p-3">
                      <span className="text-white/80">{section}</span>
                      <button
                        onClick={() => removeSection(index)}
                        className="text-red-400 hover:text-red-300 transition-colors"
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Export Options */}
              <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6">
                <h2 className="text-xl font-semibold text-white mb-4">Export Options</h2>
                <div className="grid grid-cols-2 gap-2">
                  <button className="px-4 py-2 bg-green-500/20 text-green-400 rounded-lg hover:bg-green-500/30 transition-all">
                    Export as Markdown
                  </button>
                  <button className="px-4 py-2 bg-purple-500/20 text-purple-400 rounded-lg hover:bg-purple-500/30 transition-all">
                    Export as PDF
                  </button>
                  <button className="px-4 py-2 bg-green-500/20 text-green-400 rounded-lg hover:bg-green-500/30 transition-all">
                    Copy to Clipboard
                  </button>
                  <button className="px-4 py-2 bg-orange-500/20 text-orange-400 rounded-lg hover:bg-orange-500/30 transition-all">
                    Save to File
                  </button>
                </div>
              </div>
            </div>

            {/* Generated Documentation */}
            <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6">
              <h2 className="text-xl font-semibold text-white mb-4">Generated Documentation</h2>
              <div className="bg-black/30 rounded-lg p-4 max-h-96 overflow-y-auto">
                <pre className="text-green-400 text-sm whitespace-pre-wrap">
                  {generateDocumentation()}
                </pre>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
