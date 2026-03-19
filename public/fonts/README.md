# Fonts Directory

This directory contains custom fonts for the Unfiltered Consulting project.

## Required Fonts

### Main Font: Liana
- **Liana-Regular.woff2** - Regular weight for body text and general use
- **Liana-Bold.woff2** - Bold weight for headings and emphasis

### Secondary Font: Orba Letra  
- **OrbaLetra-Regular.woff2** - Regular weight for secondary text and accents

## Installation Instructions

1. Obtain the Liana font files:
   - Contact the font vendor or designer
   - Ensure you have proper licensing for web use
   - Convert to WOFF2 format for optimal web performance

2. Obtain the Orba Letra font files:
   - Contact the font vendor or designer  
   - Ensure you have proper licensing for web use
   - Convert to WOFF2 format for optimal web performance

3. Place the font files in this directory:
   ```
   public/
   └── fonts/
       ├── Liana-Regular.woff2
       ├── Liana-Bold.woff2
       └── OrbaLetra-Regular.woff2
   ```

## Current Configuration

The project is configured to use these fonts as follows:

- **Primary font**: Liana (used for most text content)
- **Secondary font**: Orba Letra (used for accents and secondary content)
- **Display font**: Liana Bold (used for headings)

## Fallback Fonts

The configuration includes system font fallbacks:
- Apple devices: SF Pro Display/Text
- Other devices: Helvetica Neue, Arial, sans-serif

## Usage in Code

```css
/* Using Liana as main font */
font-family: var(--font-liana), sans-serif;

/* Using Liana Bold for headings */
font-family: var(--font-liana-bold), var(--font-liana), sans-serif;

/* Using Orba Letra for secondary text */
font-family: var(--font-orba-letra), sans-serif;
```

```jsx
/* Using Tailwind classes */
<h1 className="font-display">Heading with Liana Bold</h1>
<p className="font-sans">Body text with Liana</p>
<p className="font-secondary">Secondary text with Orba Letra</p>
```
