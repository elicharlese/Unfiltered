# Configuration

This section covers the configuration options for the Unfiltered Consulting application.

## Next.js Configuration

The Next.js configuration is stored in `next.config.js`:

```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: ['localhost'],
  },
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },
}

module.exports = nextConfig
```

### Key Configuration Options

1. **reactStrictMode**: Enables React's strict mode for development
2. **images.domains**: Allow images from specific domains
3. **compiler.removeConsole**: Removes console logs in production
4. **App Router**: Enabled by default with Next.js 13+

### Environment Variables

Create a `.env.local` file in the root directory to set environment variables:

```env
# API Configuration
NEXT_PUBLIC_API_URL=https://api.unfiltered-consulting.com
API_KEY=your-api-key-here

# Analytics
NEXT_PUBLIC_GOOGLE_ANALYTICS_ID=G-XXXXXXXXXX
NEXT_PUBLIC_GA4_ID=G-XXXXXXXXXX

# Database
DATABASE_URL=postgresql://user:password@localhost:5432/unfiltered_consulting

# Payment Integration
STRIPE_PUBLIC_KEY=pk_test_XXXXXXXXXX
STRIPE_SECRET_KEY=sk_test_XXXXXXXXXX

# Email Configuration
MAILGUN_API_KEY=key-XXXXXXXXXX
MAILGUN_DOMAIN=mg.unfiltered-consulting.com
```

## Tailwind CSS Configuration

Tailwind CSS configuration is in `tailwind.config.ts`:

```typescript
import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx}',
    './src/components/**/*.{js,ts,jsx,tsx}',
    './src/app/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: 'rgb(37 99 235)', // blue-600
        secondary: 'rgb(124 58 237)', // purple-600
        accent: 'rgb(16 185 129)', // green-500
        'custom-red': 'rgb(248 113 113)', // red-400
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
  darkMode: 'class', // Enables dark mode with class strategy
}

export default config
```

### Customization Options

1. **Colors**: Modify the color palette in `theme.extend.colors`
2. **Fonts**: Update the font family in `theme.extend.fontFamily`
3. **Breakpoints**: Add custom breakpoints for responsive design
4. **Animations**: Add custom animations using `theme.extend.animation`

## TypeScript Configuration

TypeScript configuration is in `tsconfig.json`:

```json
{
  "compilerOptions": {
    "target": "es5",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [
      {
        "name": "next"
      }
    ],
    "paths": {
      "@/*": ["./src/*"]
    }
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}
```

### Key TypeScript Options

1. **strict**: Enables strict type checking
2. **paths**: Configures path aliases (@/* for src directory)
3. **jsx**: Preserves JSX for Next.js compilation
4. **incremental**: Improves compilation speed

## Global Styles

Global styles are defined in `src/app/globals.css`:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

/* Custom glassmorphic styles */
.glass {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(24px);
  -webkit-backdrop-filter: blur(24px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: 0 4px 30px rgba(0, 0, 0, 0.05);
}

.glass:hover,
.glass:active {
  background: rgba(255, 255, 255, 0.1);
  box-shadow: 0 8px 40px rgba(0, 0, 0, 0.1), 0 0 0 1px rgba(255, 255, 255, 0.2);
  transform: translateY(-2px);
}

.glass-card {
  @apply glass rounded-lg p-6 transition-all duration-300;
}

.glass-button {
  @apply glass rounded-lg px-6 py-3 transition-all duration-300 hover:bg-white/10;
}

.thin-rectangle {
  @apply glass rounded-lg p-4 h-32 w-full;
}

/* Custom animations */
@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.fade-in {
  animation: fadeIn 0.8s ease-in-out;
}

.slide-up {
  animation: slideUp 0.8s ease-out;
}

/* Dark mode styles */
@media (prefers-color-scheme: dark) {
  :root {
    --foreground-rgb: 255, 255, 255;
    --background-start-rgb: 0, 0, 0;
    --background-end-rgb: 0, 0, 0;
  }
}

body {
  color: rgb(var(--foreground-rgb));
  background: linear-gradient(
      to bottom,
      transparent,
      rgb(var(--background-end-rgb))
    )
    rgb(var(--background-start-rgb));
}
```

### Customization

1. **Glassmorphic Effects**: Modify the `.glass` class for different blur and transparency levels
2. **Animations**: Add or modify custom animations in the `@keyframes` section
3. **Dark Mode**: Customize dark mode styles using `prefers-color-scheme: dark` media query

## Component Configuration

### Navbar Component (`src/components/Navbar.tsx`)

```typescript
// Configuration options in Navbar component
const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'Services', href: '/services' },
  { name: 'Portfolio', href: '/portfolio' },
  { name: 'Book', href: '/book' },
  { name: 'Consult', href: '/consult' },
  { name: 'Data', href: '/data' },
  { name: 'App', href: '/app' },
  { name: 'GIS', href: '/gis' },
  { name: 'Communications', href: '/communications' },
]

// Glassmorphism configuration
const glassStyle = {
  background: 'rgba(255, 255, 255, 0.1)',
  backdropFilter: 'blur(24px)',
  border: '1px solid rgba(255, 255, 255, 0.1)',
}
```

### Footer Component (`src/components/Footer.tsx`)

```typescript
// Footer configuration
const footerSections = [
  {
    title: 'Quick Links',
    links: [
      { name: 'Home', href: '/' },
      { name: 'Services', href: '/services' },
      { name: 'Portfolio', href: '/portfolio' },
      { name: 'Contact', href: '/contact' },
    ],
  },
  {
    title: 'Services',
    links: [
      { name: 'Web Development', href: '/services/web-development' },
      { name: 'Business Consulting', href: '/services/business-consulting' },
      { name: 'Operations Management', href: '/services/operations-management' },
      { name: 'GIS Services', href: '/services/gis' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { name: 'Blog', href: '/blog' },
      { name: 'Case Studies', href: '/case-studies' },
      { name: 'Documentation', href: '/docs' },
      { name: 'Support', href: '/support' },
    ],
  },
]
```

## Environment-Specific Configuration

### Development Environment (.env.development)

```env
NODE_ENV=development
NEXT_PUBLIC_API_URL=http://localhost:3001
DATABASE_URL=postgresql://localhost/unfiltered_consulting_dev
```

### Production Environment (.env.production)

```env
NODE_ENV=production
NEXT_PUBLIC_API_URL=https://api.unfiltered-consulting.com
DATABASE_URL=postgresql://user:password@db.unfiltered-consulting.com/unfiltered_consulting_prod
```

## Advanced Configuration

### Customizing the App Router

Create custom route handlers in `src/app/api/` directory:

```typescript
// src/app/api/hello/route.ts
import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  return NextResponse.json({
    message: 'Hello from Unfiltered Consulting API',
    timestamp: new Date().toISOString(),
  })
}
```

### Performance Optimization

1. **Image Optimization**: Configure image domains in `next.config.js`
2. **Caching**: Set up proper caching headers in API routes
3. **Code Splitting**: Next.js automatically splits code by route
4. **Lazy Loading**: Use dynamic imports for large components

### Security Configuration

1. **Content Security Policy (CSP)**: Add CSP headers
2. **HTTPS**: Ensure all traffic is HTTPS in production
3. **CORS**: Configure CORS policy for API endpoints
4. **Input Validation**: Validate all user inputs

## Configuration Best Practices

1. **Use Environment Variables**: Store sensitive data in environment variables
2. **Separate Configurations**: Use different config files for each environment
3. **Version Control**: Do not commit sensitive configuration to Git
4. **Documentation**: Document all configuration options
5. **Validation**: Validate configuration values at runtime
