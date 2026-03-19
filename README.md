# Unfiltered - Unified Application

A comprehensive unified application combining portfolio showcase, consulting services, booking system, data analytics, GIS services, and communication tools. Built with Next.js 16.2.0, TypeScript, and TailwindCSS featuring modern glassmorphic design with parallax animations.

## 🚀 Features

### Core Functionality
- **Homepage**: Hero section with comprehensive service overview
- **Services Page**: Detailed consulting service offerings
- **Portfolio Showcase**: Interactive portfolio with service tabs
- **Booking System**: Multi-step consultation booking with calendar integration
- **Consultation Forms**: Specialized forms for different consulting types
- **Data Services**: Database management and analytics services
- **App Portal**: Interactive app generator with specifications builder
- **GIS Application**: Spatial analysis and mapping services
- **Communications Hub**: Chat, email, and order management systems

### Design Features
- **Glassmorphic UI**: Modern glass morphism effects with backdrop blur
- **Responsive Navigation**: Conditional layout changes on scroll
- **Animations**: Smooth parallax scrolling and hover effects
- **Motion Design**: Framer Motion powered micro-interactions
- **Dark Mode**: Full dark/light theme support
- **Mobile First**: Fully responsive design across all devices

## 🛠 Technology Stack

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

## 📁 Project Structure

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

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation
```bash
# Clone the repository
git clone <repository-url>
cd pure-consulting

# Install dependencies
npm install

# Start development server
pnpm dev
```

### Available Scripts
- `pnpm dev` - Start development server at http://localhost:3000
- `pnpm build` - Build for production
- `pnpm start` - Start production server
- `pnpm lint` - Run ESLint

## 🌐 Application Pages

### Main Routes
- **/** - Homepage with hero section and service overview
- **/services** - Detailed consulting services
- **/portfolio** - Interactive portfolio showcase
- **/book** - Consultation booking system
- **/consult** - Consultation request forms
- **/data** - Data analytics and management
- **/app** - Application portal and generator
- **/gis** - Geographic Information Systems
- **/communications** - Chat, email, and orders

### Features by Page
- **Homepage**: Glassmorphic hero, service cards, testimonials
- **Services**: Comprehensive service listings with filtering
- **Portfolio**: Interactive service tabs with detailed features
- **Booking**: Multi-step booking process with calendar
- **Consult**: Specialized consultation forms by service type
- **Data**: Analytics dashboard and database services
- **App**: Interactive app specification builder
- **GIS**: Mapping and spatial analysis tools
- **Communications**: Unified communication hub

## 🎨 Design System

### Color Palette
- **Primary**: Blue gradient (blue-600 to blue-700)
- **Secondary**: Purple gradient (purple-600 to purple-700)
- **Accent**: Green for success states
- **Neutral**: Gray scale for text and backgrounds

### Typography
- **Headings**: Geist Sans font family
- **Body**: System font stack for optimal performance
- **Code**: Geist Mono for technical content

### Components
- **Glassmorphic cards** with backdrop blur
- **Gradient buttons** with hover effects
- **Animated sections** with scroll-triggered animations
- **Responsive navigation** with mobile menu
- **Interactive forms** with validation

## 🔧 Configuration

### Next.js Configuration
- React Compiler enabled for optimization
- Image domains configured for local development
- App Router with TypeScript support

### Tailwind CSS Configuration
- Custom glassmorphic utilities
- Extended color palette
- Responsive breakpoints
- Dark mode support

### TypeScript Configuration
- Strict mode enabled
- Path aliases configured (@/*)
- Next.js plugin integration

## 📄 License

This project is proprietary and confidential to Unfiltered.

---

**Unfiltered Unified Application** - Transforming businesses through innovative digital solutions.

## 🎨 Design System

### Glassmorphic Components
- **`.glass`**: Base glassmorphic background with backdrop blur
- **`.glass-card`**: Interactive cards with hover effects and shadows
- **`.glass-button`**: Buttons with glassmorphic styling and animations
- **`.thin-rectangle`**: Decorative thin rectangles for visual hierarchy

### Color Palette
- **Primary**: Blue to Purple gradient (`from-blue-600 to-purple-600`)
- **Background**: White to gray gradients with dark mode variants
- **Accent**: Green for success indicators, orange for CTAs

### Animation System
- **Parallax**: Multi-layer parallax scrolling effects
- **Hover States**: Scale, shadow, and blur transitions
- **Page Transitions**: Smooth fade and slide animations
- **Micro-interactions**: Button states and card hover effects

## 📱 Pages Overview

### 1. Landing Page (`/`)
- **Hero Section**: Gradient background with animated elements
- **What This Is**: Business system overview with feature highlights
- **What We Do**: Service categories with glassmorphic cards
- **How It Works**: 3-step process visualization
- **Who This Is For**: Target audience segments
- **Philosophy**: Company values and approach
- **CTA Section**: Final call-to-action with gradient background

### 2. Services Page (`/services`)
- **Service Categories**: Development, Business, Operations consulting
- **Filtering System**: Dynamic category filtering
- **Service Cards**: Detailed service descriptions with pricing
- **Features Lists**: Comprehensive feature breakdowns
- **CTA Integration**: Direct booking and contact options

### 3. Booking Page (`/book`)
- **Multi-step Form**: 4-step consultation booking process
- **Calendar Integration**: Date and time selection interface
- **Service Selection**: Comprehensive service type options
- **Progress Tracking**: Visual progress indicator
- **Form Validation**: Real-time validation and error handling

### 4. Consultation Page (`/consult`)
- **Consultation Types**: Business, Development, Operations, Application
- **Dynamic Forms**: Context-aware form fields based on selection
- **Specialized Fields**: Industry-specific questions and requirements
- **Contact Information**: Comprehensive contact form integration

### 5. Data Services Page (`/data`)
- **Service Tabs**: Services, Database Management, Tools, Consultation
- **Data Processing**: Pre-processing, analysis, and management services
- **Technology Stack**: Database and analytics tools showcase
- **Consultation Form**: Specialized data services inquiry form

### 6. App Portal (`/app`)
- **App Generator**: Interactive app specification builder
- **Development Services**: Full-cycle development offerings
- **Tools & Templates**: Project templates and component libraries
- **Real-time Pricing**: Dynamic cost and timeline calculations

### 7. GIS Application (`/gis`)
- **GIS Services**: Spatial analysis, mapping, bathymetry, scientific analysis
- **Analysis Types**: Comprehensive spatial analysis methodologies
- **Technology Stack**: GIS tools and programming languages
- **Scientific Applications**: Cross-discipline GIS applications

## 🎯 Key Features Implementation

### Glassmorphic Design
```css
.glass {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(24px);
  -webkit-backdrop-filter: blur(24px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: 0 4px 30px rgba(0, 0, 0, 0.05);
}

.glass-card:hover,
.glass-card:active {
  background: rgba(255, 255, 255, 0.1);
  box-shadow: 0 8px 40px rgba(0, 0, 0, 0.1), 0 0 0 1px rgba(255, 255, 255, 0.2);
  transform: translateY(-2px);
}
```

### Navigation System
- **Conditional Layout**: Changes appearance on scroll
- **Mobile Menu**: Responsive hamburger menu with slide animation
- **Glassmorphic Styling**: Consistent with overall design theme
- **Active States**: Visual feedback for current page

### Animation Framework
```typescript
// Example parallax and motion implementation
<motion.div
  initial={{ opacity: 0, y: 30 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8 }}
  className="parallax-section"
>
  {/* Content */}
</motion.div>
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- pnpm 10+

### Installation
```bash
# Clone the repository
git clone https://github.com/elicharlese/unfiltered-consulting.git
cd unfiltered-consulting

# Install dependencies
pnpm install

# Start development server
pnpm dev
```

### Development
```bash
# Run development server
pnpm dev

# Build for production
pnpm build

# Start production server
pnpm start

# Run linting
pnpm lint
```

## 📊 Performance Considerations

### Optimization Techniques
- **Image Optimization**: Next.js Image component usage
- **Code Splitting**: Automatic route-based code splitting
- **CSS Optimization**: TailwindCSS purging in production
- **Animation Performance**: GPU-accelerated transforms
- **Bundle Size**: Tree-shaking and dependency optimization

### Accessibility
- **Semantic HTML**: Proper heading hierarchy and landmarks
- **Keyboard Navigation**: Full keyboard accessibility
- **Screen Reader Support**: ARIA labels and descriptions
- **Color Contrast**: WCAG AA compliant color schemes
- **Focus Management**: Visible focus indicators

## 🔧 Customization

### Adding New Pages
1. Create new page file in `src/app/[page-name]/page.tsx`
2. Add navigation link in `Navbar.tsx`
3. Update footer links in `Footer.tsx`

### Modifying Styles
- **Colors**: Update `tailwind.config.ts` color palette
- **Glass Effects**: Modify `.glass` classes in `globals.css`
- **Animations**: Adjust Framer Motion variants in components

### Adding New Services
1. Update service arrays in relevant page components
2. Add new form fields if needed
3. Update pricing and feature descriptions

## 📈 Future Enhancements

### Planned Features
- **Order Flow System**: Complete e-commerce integration
- **Testimonials Section**: Client testimonials and case studies
- **Downloadable One-Pager**: PDF generation for service summaries
- **Blog Integration**: Content management system
- **Analytics Dashboard**: Real-time performance metrics
- **API Integration**: Third-party service connections

### Technical Improvements
- **Performance Monitoring**: Real User Monitoring integration
- **SEO Optimization**: Advanced meta tags and structured data
- **Progressive Web App**: PWA capabilities and offline support
- **Internationalization**: Multi-language support
- **Testing Suite**: Comprehensive unit and integration tests

## 🤝 Contributing

### Development Guidelines
- Follow TypeScript strict mode conventions
- Use semantic HTML5 elements
- Implement responsive design principles
- Maintain consistent code formatting
- Add proper error handling and validation

### Pull Request Process
1. Create feature branch from main
2. Implement changes with tests
3. Update documentation as needed
4. Submit pull request with detailed description

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 📞 Contact

- **Website**: [https://unfiltered-consulting.com](https://unfiltered-consulting.com)
- **Email**: info@unfiltered-consulting.com
- **GitHub**: [https://github.com/elicharlese/unfiltered-consulting](https://github.com/elicharlese/unfiltered-consulting)

---

## 🎉 Acknowledgments

Built with modern web technologies and best practices. Special thanks to the open-source community for the amazing tools and libraries that made this project possible.

### Key Dependencies
- [Next.js](https://nextjs.org/) - React framework
- [TailwindCSS](https://tailwindcss.com/) - Utility-first CSS framework
- [Framer Motion](https://www.framer.com/motion/) - Animation library
- [Lucide](https://lucide.dev/) - Icon library

---

**Unfiltered** - Transforming businesses through innovative digital solutions.
