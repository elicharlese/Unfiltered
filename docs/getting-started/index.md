# Getting Started

Welcome to Unfiltered Consulting! This guide will help you set up the project on your local machine and get you started with development.

## Prerequisites

Before you begin, ensure you have the following software installed:

### Required Software
- **Node.js**: Version 18 or higher
  - Download from: https://nodejs.org/
  - Verify installation: `node --version`

- **Package Manager**: 
  - pnpm (recommended): Version 10 or higher
  - npm or yarn are also supported
  - Verify installation: `pnpm --version`

### Optional Tools
- **Git**: For version control
  - Download from: https://git-scm.com/
  - Verify installation: `git --version`

- **IDE/Editor**: 
  - Visual Studio Code (recommended): https://code.visualstudio.com/
  - Other options: WebStorm, Sublime Text

## Installation

### Step 1: Clone the Repository

First, clone the repository to your local machine. Open your terminal and run:

```bash
# Using HTTPS
git clone https://github.com/elicharlese/unfiltered-consulting.git

# Or using SSH (if configured)
git clone git@github.com:elicharlese/unfiltered-consulting.git

# Navigate to the project directory
cd unfiltered-consulting
```

### Step 2: Install Dependencies

Install the project dependencies using pnpm (recommended):

```bash
# Install all dependencies
pnpm install
```

If you prefer npm or yarn:

```bash
# Using npm
npm install

# Using yarn
yarn install
```

### Step 3: Start the Development Server

Once dependencies are installed, start the development server:

```bash
# Start development server (recommended)
pnpm dev

# Or using npm
npm run dev

# Or using yarn
yarn dev
```

The development server will start on `http://localhost:3000`

### Step 4: Verify Installation

Open your browser and navigate to `http://localhost:3000`

You should see the Unfiltered Consulting homepage with:
- Hero section with animated elements
- Service cards with glassmorphic design
- Navigation bar with menu items
- Footer with links

## Project Structure Overview

The project follows the Next.js App Router structure:

```
src/
├── app/                    # Next.js App Router pages
│   ├── page.tsx           # Homepage
│   ├── layout.tsx         # Root layout
│   ├── globals.css        # Global styles
│   ├── services/          # Services page
│   ├── portfolio/         # Portfolio showcase
│   ├── book/              # Booking system
│   ├── consult/           # Consultation forms
│   ├── data/              # Data services
│   ├── app/               # App portal
│   ├── gis/               # GIS services
│   └── communications/    # Communication hub
└── components/            # Reusable components
    ├── Navbar.tsx         # Navigation component
    └── Footer.tsx         # Footer component
```

## Available Scripts

The following scripts are available in `package.json`:

```bash
# Start development server
pnpm dev

# Build for production
pnpm build

# Start production server
pnpm start

# Run ESLint for code quality
pnpm lint
```

## First Steps for Development

### 1. Explore the Application

- Navigate through different pages using the navigation bar
- Test the booking system
- Explore consultation forms
- Check out data and GIS services

### 2. Make Changes

- Modify existing pages in `src/app/[page-name]/page.tsx`
- Create new pages by adding new directories with `page.tsx` files
- Update components in `src/components/`
- Customize styles in `src/app/globals.css` or page-specific CSS modules

### 3. Run Build

To ensure your changes work in production:

```bash
# Build the application
pnpm build

# Start the production server
pnpm start
```

## Environment Variables

The project uses environment variables for configuration. Create a `.env.local` file in the root directory and add any necessary variables:

```env
# Example environment variables
NEXT_PUBLIC_API_URL=https://api.unfiltered-consulting.com
NEXT_PUBLIC_GOOGLE_ANALYTICS_ID=G-XXXXXXXXXX
```

## Browser Support

The application supports the following browsers:
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Troubleshooting

If you encounter any issues during installation or development, check the [Troubleshooting](../troubleshooting/index.md) section for solutions to common problems.

## Next Steps

- Read the [Configuration](../configuration/index.md) guide to customize the application
- Explore the [API Reference](../api-reference/index.md) for backend integration
- Check out the [Troubleshooting](../troubleshooting/index.md) section for common issues
- Review the [FAQs](../faqs/index.md) for frequently asked questions
