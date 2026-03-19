# Overview

## What is Unfiltered Consulting?

Unfiltered Consulting is a comprehensive unified application combining portfolio showcase, consulting services, booking system, data analytics, GIS services, and communication tools. Built with Next.js 16.2.0, TypeScript, and TailwindCSS featuring modern glassmorphic design with parallax animations.

## Core Features

### 🏠 Homepage
- Hero section with comprehensive service overview
- Glassmorphic service cards with hover effects
- Testimonials from satisfied clients
- Downloadable one-pager PDF
- Parallax scrolling animations

### 🛠️ Services Page
- Detailed consulting service offerings
- Service category filtering (Development, Business, Operations)
- Comprehensive feature breakdowns
- Clear pricing information
- Direct booking integration

### 📅 Booking System
- Multi-step consultation booking with calendar integration
- Service type selection (Consulting, Development, Operations, GIS)
- Date and time slot selection
- Complete order flow with payment integration
- Form validation and error handling

### 💼 Consultation Forms
- Specialized forms for different consulting types
- Dynamic form rendering based on service selection
- Comprehensive project information collection
- Industry-specific questions
- Real-time validation

### 📊 Data Services
- Database management and analytics services
- Data pre-processing, analysis, and visualization
- Technology stack showcase (PostgreSQL, MySQL, MongoDB, Python, R)
- GIS and spatial analysis capabilities
- Specialized data services inquiry form

### 🚀 App Portal
- Interactive app generator with specifications builder
- Real-time cost and timeline calculations
- Development services and tools showcase
- Project templates and component libraries
- Platform support (web, mobile, desktop, enterprise)

### 🗺️ GIS Application
- Spatial analysis and mapping services
- Comprehensive GIS service offerings
- Technology stack showcase (R, Python, QGIS, ArcGIS)
- Scientific data analysis capabilities
- Bathymetry and marine mapping services

### 💬 Communications Hub
- Chat system with real-time messaging
- Email management interface
- Order management system
- Chatbot integration
- Unified communication platform

## Design Philosophy

### Glassmorphic UI
- Modern glassmorphism effects with backdrop blur
- Smooth hover and active states
- Consistent border radius and shadow effects
- Responsive design across all devices

### Motion Design
- Framer Motion powered micro-interactions
- Parallax scrolling effects
- Smooth page transitions
- Scroll-triggered animations
- Performance optimized GPU-accelerated transforms

### Dark Mode Support
- Full dark/light theme support
- Automatic theme detection
- Manual theme toggle
- Consistent styling across both modes

## Technology Stack

### Frontend
- **Framework**: Next.js 16.2.0 with App Router
- **Language**: TypeScript 5
- **Styling**: TailwindCSS 4 with custom glassmorphic utilities
- **Animations**: Framer Motion 12.38.0
- **Icons**: Lucide React 0.344.0
- **Components**: Custom component library with reusable UI elements

### Development Tools
- **Package Manager**: pnpm 10.32.1
- **Linting**: ESLint 9.39.4 with Next.js configuration
- **Code Quality**: TypeScript strict mode enabled

## Project Structure

```
pure-consulting/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── page.tsx           # Homepage
│   │   ├── layout.tsx         # Root layout
│   │   ├── globals.css        # Global styles
│   │   ├── services/          # Services page
│   │   ├── portfolio/         # Portfolio showcase
│   │   ├── book/              # Booking system
│   │   ├── consult/           # Consultation forms
│   │   ├── data/              # Data services
│   │   ├── app/               # App portal
│   │   ├── gis/               # GIS services
│   │   └── communications/    # Communication hub
│   └── components/            # Reusable components
│       ├── Navbar.tsx         # Navigation component
│       └── Footer.tsx         # Footer component
├── public/                    # Static assets
├── package.json              # Dependencies and scripts
├── next.config.js            # Next.js configuration
├── tailwind.config.ts        # Tailwind CSS configuration
├── tsconfig.json             # TypeScript configuration
└── README.md                 # Project documentation
```

## Target Audience

Unfiltered Consulting is designed for:

1. **Business Owners**: Looking for comprehensive consulting services to grow their business
2. **Startups**: Needing assistance with product development and operations
3. **Entrepreneurs**: Seeking guidance on business strategy and execution
4. **Developers**: Looking for development services and tools
5. **Data Professionals**: In need of data management and analytics services
6. **GIS Specialists**: Requiring spatial analysis and mapping capabilities

## Goals and Objectives

- Provide a comprehensive portfolio showcase
- Offer a complete service booking system
- Deliver tailored consultation forms for different service types
- Provide data services and analytics capabilities
- Offer GIS and spatial analysis services
- Create a unified communication platform
- Deliver a modern, visually appealing user experience
- Ensure responsive design across all devices
- Optimize performance and accessibility
