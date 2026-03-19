'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'

export default function ReadmeTemplate() {
  const [projectInfo, setProjectInfo] = useState({
    name: 'My Project',
    description: 'A brief description of your project',
    version: '1.0.0',
    author: 'Your Name',
    license: 'MIT'
  })

  const [sections, setSections] = useState([
    'Installation',
    'Usage',
    'Contributing',
    'License'
  ])

  const [badges, setBadges] = useState([
    { type: 'npm', url: 'npm-version' },
    { type: 'build', url: 'build-status' },
    { type: 'coverage', url: 'coverage' }
  ])

  const generateReadme = () => {
    const badgeUrls = {
      npm: `![npm version](https://img.shields.io/npm/v/${projectInfo.name.toLowerCase().replace(/\s+/g, '-')})`,
      build: `![Build Status](https://img.shields.io/github/workflow/status/username/${projectInfo.name.toLowerCase().replace(/\s+/g, '-')})`,
      coverage: `![Coverage](https://img.shields.io/codecov/c/github/username/${projectInfo.name.toLowerCase().replace(/\s+/g, '-')})`,
      license: `![License](https://img.shields.io/badge/license-${projectInfo.license}-blue.svg)`,
      downloads: `![Downloads](https://img.shields.io/npm/dm/${projectInfo.name.toLowerCase().replace(/\s+/g, '-')})`
    }

    return `${badges.map(badge => badgeUrls[badge.type as keyof typeof badgeUrls] || '').join('\n')}

# ${projectInfo.name}

${projectInfo.description}

## Table of Contents

- [Features](#features)
- [Installation](#installation)
- [Usage](#usage)
- [API Reference](#api-reference)
- [Contributing](#contributing)
- [License](#license)

## Features

- ✨ Feature 1
- 🚀 Feature 2
- 💡 Feature 3
- 🎯 Feature 4

## Installation

### Prerequisites

- Node.js 14+ 
- npm 6+ or yarn 1.22+

### Install

\`\`\`bash
# Using npm
npm install ${projectInfo.name.toLowerCase().replace(/\s+/g, '-')}

# Using yarn
yarn add ${projectInfo.name.toLowerCase().replace(/\s+/g, '-')}
\`\`\`

### Development Setup

\`\`\`bash
# Clone the repository
git clone https://github.com/username/${projectInfo.name.toLowerCase().replace(/\s+/g, '-')}.git
cd ${projectInfo.name.toLowerCase().replace(/\s+/g, '-')}

# Install dependencies
npm install

# Start development server
npm run dev
\`\`\`

## Usage

### Basic Usage

\`\`\`javascript
import { ${projectInfo.name.replace(/\s+/g, '')} } from '${projectInfo.name.toLowerCase().replace(/\s+/g, '-')}'

// Initialize the library
const app = new ${projectInfo.name.replace(/\s+/g, '')}()

// Use the library
app.doSomething()
\`\`\`

### Advanced Usage

\`\`\`javascript
import { ${projectInfo.name.replace(/\s+/g, '')}, Config } from '${projectInfo.name.toLowerCase().replace(/\s+/g, '-')}'

const config = new Config({
  option1: 'value1',
  option2: 'value2'
})

const app = new ${projectInfo.name.replace(/\s+/g, '')}(config)
\`\`\`

### Examples

#### Example 1: Basic Setup

\`\`\`javascript
import { ${projectInfo.name.replace(/\s+/g, '')} } from '${projectInfo.name.toLowerCase().replace(/\s+/g, '-')}'

const app = new ${projectInfo.name.replace(/\s+/g, '')}()
app.init()
\`\`\`

#### Example 2: With Configuration

\`\`\`javascript
import { ${projectInfo.name.replace(/\s+/g, '')} } from '${projectInfo.name.toLowerCase().replace(/\s+/g, '-')}'

const app = new ${projectInfo.name.replace(/\s+/g, '')}({
  apiKey: 'your-api-key',
  timeout: 5000
})
\`\`\`

## API Reference

### Classes

#### ${projectInfo.name.replace(/\s+/g, '')}

The main class for interacting with ${projectInfo.name}.

**Constructor**
\`\`\`typescript
constructor(config?: Config)
\`\`\`

**Parameters**
- \`config\` (optional): Configuration object

**Methods**

##### init()
Initializes the application.

\`\`\`typescript
init(): Promise<void>
\`\`\`

##### doSomething(input)
Performs the main functionality.

\`\`\`typescript
doSomething(input: string): Promise<Result>
\`\`\`

**Parameters**
- \`input\`: Input string to process

**Returns**
- \`Promise<Result>\`: Processed result

### Interfaces

#### Config

Configuration interface for ${projectInfo.name}.

\`\`\`typescript
interface Config {
  apiKey?: string
  timeout?: number
  retries?: number
}
\`\`\`

## Configuration

### Environment Variables

Create a \`.env\` file in your project root:

\`\`\`env
API_KEY=your_api_key_here
TIMEOUT=5000
RETRIES=3
\`\`\`

### Configuration Options

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| \`apiKey\` | string | undefined | Your API key |
| \`timeout\` | number | 5000 | Request timeout in ms |
| \`retries\` | number | 3 | Number of retry attempts |

## Testing

\`\`\`bash
# Run tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage

# Run tests for specific file
npm test -- ${projectInfo.name.toLowerCase().replace(/\s+/g, '-')}.test.js
\`\`\`

## Building

\`\`\`bash
# Build for production
npm run build

# Build for development
npm run build:dev
\`\`\`

## Deployment

### Production

\`\`\`bash
# Build the project
npm run build

# Start production server
npm start
\`\`\`

### Docker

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

\`\`\`bash
# Build Docker image
docker build -t ${projectInfo.name.toLowerCase().replace(/\s+/g, '-')} .

# Run container
docker run -p 3000:3000 ${projectInfo.name.toLowerCase().replace(/\s+/g, '-')}
\`\`\`

## Contributing

Contributions are welcome! Please read our [Contributing Guide](CONTRIBUTING.md) for details.

### Development Workflow

1. Fork the repository
2. Create a feature branch: \`git checkout -b feature/amazing-feature\`
3. Commit your changes: \`git commit -m 'Add amazing feature'\`
4. Push to the branch: \`git push origin feature/amazing-feature\`
5. Open a Pull Request

### Code Style

This project uses ESLint and Prettier for code formatting.

\`\`\`bash
# Check code style
npm run lint

# Fix code style
npm run lint:fix

# Format code
npm run format
\`\`\`

### Commit Messages

We follow [Conventional Commits](https://www.conventionalcommits.org/) specification:

\`\`\`
feat: add new feature
fix: fix bug in existing feature
docs: update documentation
style: format code
refactor: refactor code
test: add tests
chore: update build process
\`\`\`

## Changelog

See [CHANGELOG.md](CHANGELOG.md) for a list of changes and version history.

### [${projectInfo.version}] - ${new Date().toLocaleDateString()}

#### Added
- New feature X
- New feature Y

#### Changed
- Updated dependency Z

#### Fixed
- Fixed bug in feature A
- Fixed performance issue B

## Troubleshooting

### Common Issues

#### Issue: Installation fails

**Solution**: 
\`\`\`bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and package-lock.json
rm -rf node_modules package-lock.json

# Reinstall
npm install
\`\`\`

#### Issue: Build fails

**Solution**:
\`\`\`bash
# Update to latest Node.js
nvm install node
nvm use node

# Clear build cache
npm run clean

# Rebuild
npm run build
\`\`\`

### Getting Help

- [Documentation](https://docs.example.com)
- [Issues](https://github.com/username/${projectInfo.name.toLowerCase().replace(/\s+/g, '-')}/issues)
- [Discussions](https://github.com/username/${projectInfo.name.toLowerCase().replace(/\s+/g, '-')}/discussions)
- [Discord](https://discord.gg/example)

## Related Projects

- [Project A](https://github.com/username/project-a) - Related project A
- [Project B](https://github.com/username/project-b) - Related project B
- [Project C](https://github.com/username/project-c) - Related project C

## Acknowledgments

- [Library A](https://github.com/user/library-a) - Thanks for the inspiration
- [Library B](https://github.com/user/library-b) - Great dependency
- [Contributors](https://github.com/username/${projectInfo.name.toLowerCase().replace(/\s+/g, '-')}/graphs/contributors) - Everyone who contributed

## License

This project is licensed under the ${projectInfo.license} License - see the [LICENSE](LICENSE) file for details.

---

**Author**: ${projectInfo.author}  
**Version**: ${projectInfo.version}  
**Last Updated**: ${new Date().toLocaleDateString()}

### 📧 Contact

- Email: your.email@example.com
- Twitter: [@yourusername](https://twitter.com/yourusername)
- GitHub: [@yourusername](https://github.com/yourusername)

### ⭐ If you like this project, please give it a star!

[⬆ Back to top](#${projectInfo.name.toLowerCase().replace(/\s+/g, '-')})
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

  const addBadge = () => {
    setBadges(prev => [...prev, { type: 'npm', url: '' }])
  }

  const updateBadge = (index: number, type: string) => {
    setBadges(prev => prev.map((badge, i) => 
      i === index ? { ...badge, type } : badge
    ))
  }

  const removeBadge = (index: number) => {
    setBadges(prev => prev.filter((_, i) => i !== index))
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
              README Template
            </h1>
            <p className="text-xl text-white/80 max-w-3xl mx-auto">
              Generate professional README files with badges, installation instructions, and API documentation.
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
                      value={projectInfo.name}
                      onChange={(e) => setProjectInfo(prev => ({ ...prev, name: e.target.value }))}
                      className="w-full px-3 py-1.5 bg-white/10 border border-white/20 text-white placeholder-white/50"
                      placeholder="My Project"
                    />
                  </div>
                  <div>
                    <label className="block text-white/70 mb-2">Description</label>
                    <textarea
                      value={projectInfo.description}
                      onChange={(e) => setProjectInfo(prev => ({ ...prev, description: e.target.value }))}
                      className="w-full px-3 py-1.5 bg-white/10 border border-white/20 text-white placeholder-white/50"
                      rows={2}
                      placeholder="A brief description of your project"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-white/70 mb-2">Version</label>
                      <input
                        type="text"
                        value={projectInfo.version}
                        onChange={(e) => setProjectInfo(prev => ({ ...prev, version: e.target.value }))}
                        className="w-full px-3 py-1.5 bg-white/10 border border-white/20 text-white placeholder-white/50"
                        placeholder="1.0.0"
                      />
                    </div>
                    <div>
                      <label className="block text-white/70 mb-2">License</label>
                      <select
                        value={projectInfo.license}
                        onChange={(e) => setProjectInfo(prev => ({ ...prev, license: e.target.value }))}
                        className="w-full px-3 py-1.5 bg-white/10 border border-white/20 text-white"
                      >
                        <option value="MIT">MIT</option>
                        <option value="Apache-2.0">Apache 2.0</option>
                        <option value="GPL-3.0">GPL 3.0</option>
                        <option value="BSD-3-Clause">BSD 3-Clause</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-white/70 mb-2">Author</label>
                    <input
                      type="text"
                      value={projectInfo.author}
                      onChange={(e) => setProjectInfo(prev => ({ ...prev, author: e.target.value }))}
                      className="w-full px-3 py-1.5 bg-white/10 border border-white/20 text-white placeholder-white/50"
                      placeholder="Your Name"
                    />
                  </div>
                </div>
              </div>

              {/* Badges */}
              <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-semibold text-white">Badges</h2>
                  <button
                    onClick={addBadge}
                    className="px-4 py-2 bg-green-500/20 text-green-400 rounded-lg hover:bg-green-500/30 transition-all"
                  >
                    Add Badge
                  </button>
                </div>
                <div className="space-y-2">
                  {badges.map((badge, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <select
                        value={badge.type}
                        onChange={(e) => updateBadge(index, e.target.value)}
                        className="flex-1 px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white text-sm"
                      >
                        <option value="npm">npm version</option>
                        <option value="build">Build Status</option>
                        <option value="coverage">Coverage</option>
                        <option value="license">License</option>
                        <option value="downloads">Downloads</option>
                      </select>
                      <button
                        onClick={() => removeBadge(index)}
                        className="text-red-400 hover:text-red-300 transition-colors"
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Sections */}
              <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-semibold text-white">README Sections</h2>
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
                  <button className="px-4 py-2 bg-blue-500/20 text-blue-400 rounded-lg hover:bg-blue-500/30 transition-all">
                    Download README.md
                  </button>
                  <button className="px-4 py-2 bg-purple-500/20 text-purple-400 rounded-lg hover:bg-purple-500/30 transition-all">
                    Copy to Clipboard
                  </button>
                  <button className="px-4 py-2 bg-green-500/20 text-green-400 rounded-lg hover:bg-green-500/30 transition-all">
                    Preview HTML
                  </button>
                  <button className="px-4 py-2 bg-orange-500/20 text-orange-400 rounded-lg hover:bg-orange-500/30 transition-all">
                    Save to File
                  </button>
                </div>
              </div>
            </div>

            {/* Generated README */}
            <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6">
              <h2 className="text-xl font-semibold text-white mb-4">Generated README</h2>
              <div className="bg-black/30 rounded-lg p-4 max-h-96 overflow-y-auto">
                <pre className="text-green-400 text-sm whitespace-pre-wrap">
                  {generateReadme()}
                </pre>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
