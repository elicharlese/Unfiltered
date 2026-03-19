# Fonts Directory

This directory contains custom fonts for the Unfiltered Consulting project.

## Current Implementation

**Currently using Google Fonts alternatives:**
- **Liana → Dancing Script**: Elegant script font for main text
- **Obra Letra → Glass Antiqua**: Decorative serif for stylistic elements

## Required Fonts (Original)

### Main Font: Liana
- **Liana-Regular.woff2** - Regular weight for body text and general use
- **Liana-Bold.woff2** - Bold weight for headings and emphasis

### Stylistic Font: Obra Letra  
- **OrbaLetra-Regular.woff2** - Regular weight for decorative text and accents

## How to Switch to Original Fonts

1. **Obtain the font files:**
   - Download Liana and Obra Letra from font vendors
   - Ensure proper licensing for web use
   - Convert to WOFF2 format for optimal performance

2. **Add font files to this directory:**
   ```
   public/
   └── fonts/
       ├── Liana-Regular.woff2
       ├── Liana-Bold.woff2
       └── OrbaLetra-Regular.woff2
   ```

3. **Update the font configuration:**
   - Uncomment font-face declarations in `src/app/fonts.css`
   - Update CSS variables in `src/app/globals.css` (see instructions in fonts.css)
   - Remove Google Fonts imports from `src/app/layout.tsx`

## Current Font Usage

### Google Fonts Implementation (Current)
```jsx
// In layout.tsx
import { Dancing_Script, Glass_Antiqua } from "next/font/google";

// Usage in components
<h1 className="font-liana text-3xl">Main heading</h1>
<p className="font-obra-letra text-xl">Stylistic text</p>
```

### Original Fonts Implementation (When obtained)
```jsx
// Usage in components (same classes)
<h1 className="font-liana text-3xl">Main heading</h1>
<p className="font-obra-letra text-xl">Stylistic text</p>
```

## Available CSS Classes

- `.font-liana` - Main font (currently Dancing Script, will be Liana)
- `.font-obra-letra` - Stylistic font (currently Glass Antiqua, will be Obra Letra)
- `.font-stylistic` - Alternative stylistic class
- `.text-display` - Display typography with font stack
- `.text-body` - Body typography with font stack

## Font Sources Found

### Liana Font
- Available on Adobe Fonts (subscription)
- Alternative sources: OnlineWebFonts, BestFonts.pro
- Categories: Handwritten, Script

### Obra Letra Font  
- Available as "KC Obra Letra" on various font sites
- Categories: Serif, Decorative
- Note: Verify licensing for web use

## Performance Notes

- Using Google Fonts currently for optimal performance and licensing
- Original fonts will require self-hosting and proper font optimization
- WOFF2 format recommended for best compression and browser support
