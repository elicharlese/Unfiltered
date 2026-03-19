---
description: Main application workspace inspired by Copy.ai's GTM Platform
---

# Main Application (/app) Implementation

## Overview
Create a central workspace hub inspired by Copy.ai's clean, modular design approach.

## Key Features
- **Feature Grid**: Modular cards for different tools/services
- **Quick Actions**: Fast access to common tasks
- **Recent Activity**: Timeline of recent work
- **AI Assistant**: Integrated help and automation
- **Navigation**: Clean sidebar with icon-based menu

## Design Inspiration from Copy.ai
- Clean white space with subtle gradients
- Card-based layout for features
- Consistent button styling (primary/secondary)
- Professional typography hierarchy
- Smooth transitions and micro-interactions

## Implementation Steps

1. **Create app route structure**
   ```bash
   mkdir -p src/app/app
   ```

2. **Build main layout component**
   - Sidebar navigation
   - Top header with user profile
   - Main content area with feature grid

3. **Implement feature cards**
   - Prospecting equivalent (lead management)
   - Content creation tools
   - Data analysis modules
   - GIS integration points

4. **Add AI assistant integration**
   - Floating chat interface
   - Context-aware help
   - Automation suggestions

## Technical Requirements
- Use Tailwind CSS for styling
- Implement with TypeScript
- Add smooth animations with Framer Motion
- Responsive design (mobile-first)

## Components to Create
- `FeatureCard` - Reusable card component
- `Sidebar` - Navigation component  
- `AIAssistant` - Chat interface
- `ActivityFeed` - Recent work timeline