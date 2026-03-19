# Font Implementation Guide

## Overview

This project has been configured to use **Liana** as the main font and **Orba Letra** as the secondary font.

## Font Configuration

### Main Font: Liana
- **Regular (400)**: Used for body text and general content
- **Bold (700)**: Used for headings and emphasis

### Secondary Font: Orba Letra  
- **Regular (400)**: Used for secondary content and accents

## Implementation Details

### 1. Font Loading (layout.tsx)
```typescript
const liana = localFont({
  src: [
    {
      path: "../public/fonts/Liana-Regular.woff2",
      weight: "400",
      style: "normal",
    }
  ],
  variable: "--font-liana",
  display: "swap",
  fallback: ["-apple-system", "BlinkMacSystemFont", "SF Pro Display", "Helvetica Neue", "Arial", "sans-serif"],
});
```

### 2. Tailwind Configuration (tailwind.config.ts)
```typescript
fontFamily: {
  // Main font family - Liana
  sans: ["var(--font-liana)", "-apple-system", "BlinkMacSystemFont", ...],
  
  // Display font family - Liana Bold  
  display: ["var(--font-liana-bold)", "var(--font-liana)", ...],
  
  // Secondary font family - Orba Letra
  secondary: ["var(--font-orba-letra)", "-apple-system", "BlinkMacSystemFont", ...],
  
  // Body font family - Liana
  body: ["var(--font-liana)", "-apple-system", "BlinkMacSystemFont", ...],
}
```

### 3. CSS Variables (globals.css)
```css
:root {
  --font-sans: var(--font-liana), -apple-system, BlinkMacSystemFont, ...;
}
```

### 4. Utility Classes
```css
.text-display {
  font-family: var(--font-liana-bold), var(--font-liana), ...;
  font-weight: 700;
}

.text-body {
  font-family: var(--font-liana), ...;
  font-weight: 400;
}

.text-secondary {
  font-family: var(--font-orba-letra), ...;
  font-weight: 400;
}
```

## Usage Examples

### Tailwind Classes
```jsx
// Headings with Liana Bold
<h1 className="font-display text-3xl">Main Heading</h1>

// Body text with Liana
<p className="font-sans text-base">Body paragraph text</p>

// Secondary text with Orba Letra
<p className="font-secondary text-sm">Secondary content</p>

// Using custom utility classes
<h2 className="text-display text-2xl">Display Text</h2>
<p className="text-body">Body content</p>
<p className="text-secondary">Secondary content</p>
```

### Inline Styles
```jsx
<div style={{ fontFamily: 'var(--font-liana)' }}>
  Content with Liana font
</div>

<div style={{ fontFamily: 'var(--font-orba-letra)' }}>
  Content with Orba Letra font
</div>
```

## Font File Requirements

Place the following files in `public/fonts/`:
- `Liana-Regular.woff2`
- `Liana-Bold.woff2` 
- `OrbaLetra-Regular.woff2`

## Fallback Strategy

The implementation includes robust fallback fonts:
1. **Apple devices**: SF Pro Display/Text
2. **Other devices**: Helvetica Neue, Arial, sans-serif
3. **Generic**: sans-serif

## Performance Considerations

- **WOFF2 format**: Used for optimal compression and loading speed
- **Font display: swap**: Ensures text is visible immediately while fonts load
- **Local loading**: Fonts are served from the public directory for faster loading

## Next Steps

1. **Obtain font files**: Get the actual Liana and Orba Letra font files
2. **Convert to WOFF2**: Ensure fonts are in WOFF2 format for web optimization
3. **Test loading**: Verify fonts load correctly across different browsers
4. **Performance audit**: Check font loading impact on page load times

## Troubleshooting

### Fonts not loading
- Check that font files exist in `public/fonts/`
- Verify file paths in layout.tsx
- Ensure proper file permissions

### Fallback fonts showing
- Font files may be missing or corrupted
- Check browser console for font loading errors
- Verify MIME types for WOFF2 files

### Performance issues
- Ensure fonts are properly compressed
- Consider font subsetting for reduced file size
- Monitor font loading times in browser dev tools
