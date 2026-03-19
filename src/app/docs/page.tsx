'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'

export default function Docs() {
  const [activeSection, setActiveSection] = useState('getting-started')

  const sidebarSections = [
    {
      id: 'getting-started',
      title: 'Getting Started',
      icon: '🚀',
      subsections: ['Installation', 'Quick Start', 'Configuration']
    },
    {
      id: 'components',
      title: 'Components',
      icon: '🧩',
      subsections: ['Navbar', 'Footer', 'Forms', 'Cards']
    },
    {
      id: 'api',
      title: 'API Reference',
      icon: '📡',
      subsections: ['Authentication', 'Endpoints', 'Error Handling']
    },
    {
      id: 'guides',
      title: 'Guides',
      icon: '📚',
      subsections: ['Deployment', 'Customization', 'Best Practices']
    }
  ]

  const content = {
    'getting-started': {
      title: 'Getting Started',
      description: 'Welcome to the Unfiltered Consulting documentation',
      sections: [
        {
          subtitle: 'Installation',
          content: `
            To get started with the project, follow these steps:

            1. Clone the repository:
            \`\`\`bash
            git clone <repository-url>
            cd pure-consulting
            \`\`\`

            2. Install dependencies:
            \`\`\`bash
            npm install
            \`\`\`

            3. Run the development server:
            \`\`\`bash
            npm run dev
            \`\`\`

            4. Open [http://localhost:3000](http://localhost:3000) in your browser.
          `
        },
        {
          subtitle: 'Quick Start',
          content: `
            The Unfiltered Consulting platform is built with Next.js 16.2.0 and includes:

            - **Modern UI**: Glassmorphic design with smooth animations
            - **Responsive Layout**: Mobile-first approach with TailwindCSS
            - **Service Pages**: Complete service offerings and booking system
            - **Interactive Forms**: Dynamic consultation and booking forms

            Key technologies used:
            - Next.js 16.2.0
            - Framer Motion 12.38.0
            - TailwindCSS 4
            - TypeScript
          `
        },
        {
          subtitle: 'Configuration',
          content: `
            Environment variables and configuration:

            \`\`\`env
            NEXT_PUBLIC_APP_URL=http://localhost:3000
            NEXT_PUBLIC_API_URL=http://localhost:3000/api
            \`\`\`

            The project uses:
            - **next.config.js**: Next.js configuration
            - **tailwind.config.ts**: TailwindCSS customization
            - **tsconfig.json**: TypeScript configuration
          `
        }
      ]
    },
    'components': {
      title: 'Components',
      description: 'Reusable components used throughout the application',
      sections: [
        {
          subtitle: 'Navbar',
          content: `
            The Navbar component provides navigation across all pages with glassmorphic design.

            **Features:**
            - Responsive design with mobile hamburger menu
            - Scroll-based appearance changes
            - Active page highlighting
            - Smooth scroll behavior

            **Usage:**
            \`\`\`tsx
            import Navbar from "@/components/Navbar"
            
            <Navbar />
            \`\`\`
          `
        },
        {
          subtitle: 'Footer',
          content: `
            Consistent footer component used across all pages.

            **Features:**
            - Four-column grid layout
            - Quick links and resources
            - Social media integration
            - Professional styling

            **Usage:**
            \`\`\`tsx
            import Footer from "@/components/Footer"
            
            <Footer />
            \`\`\`
          `
        },
        {
          subtitle: 'Forms',
          content: `
            Dynamic form components for consultations and bookings.

            **Features:**
            - Multi-step form progression
            - Service-specific fields
            - Real-time validation
            - Responsive design

            **Available Forms:**
            - Business Consulting
            - Development Consulting
            - Operations Consulting
            - Application Development
          `
        },
        {
          subtitle: 'Cards',
          content: `
            Glassmorphic card components with hover effects.

            **Features:**
            - Blur and transparency effects
            - Hover animations
            - Responsive sizing
            - Consistent styling

            **CSS Classes:**
            - \`glass-card\`: Base glassmorphic style
            - \`glass-card-hover\`: Enhanced hover effects
          `
        }
      ]
    },
    'api': {
      title: 'API Reference',
      description: 'API documentation for backend services',
      sections: [
        {
          subtitle: 'Authentication',
          content: `
            Authentication is handled through JWT tokens.

            **Endpoints:**
            - \`POST /api/auth/login\`: User authentication
            - \`POST /api/auth/register\`: User registration
            - \`POST /api/auth/refresh\`: Token refresh

            **Example:**
            \`\`\`javascript
            const response = await fetch('/api/auth/login', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ email, password })
            })
            \`\`\`
          `
        },
        {
          subtitle: 'Endpoints',
          content: `
            Available API endpoints:

            **Services:**
            - \`GET /api/services\`: List all services
            - \`GET /api/services/:id\`: Get service details

            **Bookings:**
            - \`POST /api/bookings\`: Create booking
            - \`GET /api/bookings\`: List user bookings

            **Consultations:**
            - \`POST /api/consultations\`: Submit consultation
            - \`GET /api/consultations\`: List consultations
          `
        },
        {
          subtitle: 'Error Handling',
          content: `
            Standardized error response format:

            \`\`\`json
            {
              "error": {
                "code": "VALIDATION_ERROR",
                "message": "Invalid input data",
                "details": {
                  "field": "email",
                  "issue": "Invalid format"
                }
              }
            }
            \`\`\`

            **HTTP Status Codes:**
            - 200: Success
            - 400: Bad Request
            - 401: Unauthorized
            - 404: Not Found
            - 500: Internal Server Error
          `
        }
      ]
    },
    'guides': {
      title: 'Guides',
      description: 'Comprehensive guides for development and deployment',
      sections: [
        {
          subtitle: 'Deployment',
          content: `
            Deploy the application to production:

            **Vercel Deployment:**
            1. Connect repository to Vercel
            2. Configure environment variables
            3. Deploy automatically on push to main

            **Manual Deployment:**
            \`\`\`bash
            npm run build
            npm start
            \`\`\`

            **Docker Deployment:**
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
          `
        },
        {
          subtitle: 'Customization',
          content: `
            Customize the application for your needs:

            **Theme Customization:**
            - Modify \`tailwind.config.ts\` for colors
            - Update \`globals.css\` for custom styles
            - Use ThemeContext for dynamic theming

            **Component Customization:**
            - Extend existing components
            - Create new reusable components
            - Maintain consistent styling patterns

            **Color Scheme:**
            - Primary: Blue gradient
            - Glass effect: \`rgba(255, 255, 255, 0.05)\`
            - Dark mode support included
          `
        },
        {
          subtitle: 'Best Practices',
          content: `
            Development best practices:

            **Code Organization:**
            - Keep components modular
            - Use TypeScript for type safety
            - Follow consistent naming conventions
            - Implement proper error handling

            **Performance:**
            - Optimize images with Next.js Image
            - Use lazy loading for components
            - Implement code splitting
            - Monitor Core Web Vitals

            **Security:**
            - Validate all user inputs
            - Use HTTPS in production
            - Implement proper authentication
            - Keep dependencies updated
          `
        }
      ]
    }
  }

  const currentContent = content[activeSection as keyof typeof content]

  return (
    <div className="min-h-screen bg-gradient-to-br from-custom-light via-custom-blue to-custom-light dark:from-custom-dark dark:via-custom-blue dark:to-custom-dark">
      <div className="flex">
        {/* Sidebar */}
        <motion.aside 
          initial={{ x: -300 }}
          animate={{ x: 0 }}
          className="w-80 min-h-screen bg-black/20 backdrop-blur-xl border-r border-white/10 p-6"
        >
          <h1 className="text-2xl font-bold text-white mb-8">Documentation</h1>
          
          <nav className="space-y-6">
            {sidebarSections.map((section) => (
              <div key={section.id}>
                <button
                  onClick={() => setActiveSection(section.id)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all ${
                    activeSection === section.id
                      ? 'bg-white/10 text-white'
                      : 'text-white/70 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <span className="text-xl">{section.icon}</span>
                  <span className="font-medium">{section.title}</span>
                </button>
                
                {activeSection === section.id && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="mt-2 ml-12 space-y-1"
                  >
                    {section.subsections.map((subsection) => (
                      <button
                        key={subsection}
                        className="block w-full text-left px-3 py-2 text-sm text-white/60 hover:text-white hover:bg-white/5 rounded"
                      >
                        {subsection}
                      </button>
                    ))}
                  </motion.div>
                )}
              </div>
            ))}
          </nav>
        </motion.aside>

        {/* Main Content */}
        <main className="flex-1 p-8">
          <motion.div
            key={activeSection}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="max-w-4xl mx-auto"
          >
            <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-8">
              <h2 className="text-3xl font-bold text-white mb-4">
                {currentContent.title}
              </h2>
              <p className="text-white/70 mb-8">
                {currentContent.description}
              </p>

              <div className="space-y-12">
                {currentContent.sections.map((section, index) => (
                  <div key={index}>
                    <h3 className="text-xl font-semibold text-white mb-4">
                      {section.subtitle}
                    </h3>
                    <div className="prose prose-invert max-w-none">
                      <div className="text-white/80 whitespace-pre-wrap">
                        {section.content}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-12 pt-8 border-t border-white/10">
                <div className="flex items-center justify-between">
                  <p className="text-white/60 text-sm">
                    Last updated: {new Date().toLocaleDateString()}
                  </p>
                  <Link 
                    href="/"
                    className="text-white/80 hover:text-white transition-colors"
                  >
                    ← Back to Home
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        </main>
      </div>
    </div>
  )
}
