import type { Config } from "tailwindcss"

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        // Apple-inspired color palette with aquamarine
        apple: {
          blue: '#0071e3',
          blueDark: '#2997ff',
          aquamarine: '#7fffd4',
          aquamarineDark: '#5fffd0',
          aquamarineLight: '#b3ffe8',
          gray: {
            50: '#f5f5f7',
            100: '#e8e8ed',
            200: '#d2d2d7',
            300: '#86868b',
            400: '#636366',
            500: '#48484a',
            600: '#3a3a3c',
            700: '#2c2c2e',
            800: '#1d1d1f',
            900: '#000000',
          },
          green: '#34c759',
          red: '#ff3b30',
          orange: '#ff9500',
          yellow: '#ffcc02',
          purple: '#af52de',
          pink: '#ff2d92',
        },
      },
      borderRadius: {
        lg: "1.5rem",
        md: "0.75rem",
        sm: "0.5rem",
        xl: "2rem",
        apple: "0.75rem",
        "apple-xl": "1.25rem",
      },
      backdropBlur: {
        xs: "2px",
        apple: "20px",
        "apple-lg": "24px",
      },
      fontFamily: {
        sans: [
          "-apple-system",
          "BlinkMacSystemFont",
          '"SF Pro Display"',
          '"Helvetica Neue"',
          "Helvetica",
          "Arial",
          "sans-serif",
        ],
        display: [
          "-apple-system",
          "BlinkMacSystemFont",
          '"SF Pro Display"',
          '"Helvetica Neue"',
          "sans-serif",
        ],
        body: [
          "-apple-system",
          "BlinkMacSystemFont",
          '"SF Pro Text"',
          '"Helvetica Neue"',
          "sans-serif",
        ],
      },
      fontSize: {
        'apple-xs': ['0.75rem', { lineHeight: '1rem', letterSpacing: '0.02em' }],
        'apple-sm': ['0.875rem', { lineHeight: '1.25rem', letterSpacing: '0.01em' }],
        'apple-base': ['1rem', { lineHeight: '1.5rem', letterSpacing: '0' }],
        'apple-lg': ['1.125rem', { lineHeight: '1.75rem', letterSpacing: '-0.01em' }],
        'apple-xl': ['1.25rem', { lineHeight: '1.75rem', letterSpacing: '-0.01em' }],
        'apple-2xl': ['1.5rem', { lineHeight: '2rem', letterSpacing: '-0.02em' }],
        'apple-3xl': ['1.875rem', { lineHeight: '2.25rem', letterSpacing: '-0.02em' }],
        'apple-4xl': ['2.25rem', { lineHeight: '2.5rem', letterSpacing: '-0.03em' }],
        'apple-5xl': ['3rem', { lineHeight: '1', letterSpacing: '-0.03em' }],
        'apple-6xl': ['3.75rem', { lineHeight: '1', letterSpacing: '-0.04em' }],
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
        'apple': '1.5rem',
        'apple-lg': '2rem',
        'apple-xl': '3rem',
      },
      animation: {
        "fade-in": "fadeIn 0.5s ease-out",
        "slide-up": "slideUp 0.4s ease-out",
        "parallax": "parallax 1s ease-out",
        "click": "click 0.2s ease-out",
        "float": "float 3s ease-in-out infinite",
        "apple-bounce": "appleBounce 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55)",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { transform: "translateY(20px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        click: {
          "0%": { transform: "scale(1)" },
          "50%": { transform: "scale(0.96)" },
          "100%": { transform: "scale(1)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        appleBounce: {
          "0%": { transform: "scale(1)" },
          "50%": { transform: "scale(0.95)" },
          "70%": { transform: "scale(1.02)" },
          "100%": { transform: "scale(1)" },
        },
      },
      boxShadow: {
        'apple-sm': '0 2px 8px rgba(0, 0, 0, 0.04)',
        'apple': '0 4px 24px rgba(0, 0, 0, 0.08)',
        'apple-lg': '0 8px 32px rgba(0, 0, 0, 0.12)',
        'apple-xl': '0 16px 48px rgba(0, 0, 0, 0.16)',
        'apple-button': '0 4px 0 rgba(0, 0, 0, 0.1), 0 2px 4px rgba(0, 0, 0, 0.1)',
        'apple-button-hover': '0 6px 0 rgba(0, 0, 0, 0.12), 0 4px 8px rgba(0, 0, 0, 0.15)',
        'glass': '0 8px 32px rgba(0, 0, 0, 0.04), inset 0 1px 0 rgba(255, 255, 255, 0.4)',
        'glass-hover': '0 8px 32px rgba(0, 0, 0, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.8)',
      },
    },
  },
  plugins: [],
}
export default config
