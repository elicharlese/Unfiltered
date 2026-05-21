'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'

export default function UserGuideTemplate() {
  const [guideInfo, setGuideInfo] = useState({
    productName: 'My Product',
    targetAudience: 'Beginners',
    purpose: 'Help users get started with our product'
  })

  const [sections, setSections] = useState([
    'Getting Started',
    'Basic Features',
    'Advanced Features',
    'Troubleshooting',
    'FAQ'
  ])

  const generateUserGuide = () => {
    return `# ${guideInfo.productName} User Guide

## Welcome to ${guideInfo.productName}!

This guide is designed for ${guideInfo.targetAudience.toLowerCase()} and will help you ${guideInfo.purpose.toLowerCase()}.

## Table of Contents

${sections.map((section, index) => `${index + 1}. [${section}](#${section.toLowerCase().replace(/\s+/g, '-')})`).join('\n')}

---

## 1. Getting Started

### System Requirements

Before you begin, ensure your system meets these requirements:

- **Operating System**: Windows 10+, macOS 10.14+, or Linux (Ubuntu 18.04+)
- **Memory**: Minimum 4GB RAM (8GB recommended)
- **Storage**: 500MB available disk space
- **Internet**: Stable internet connection for cloud features

### Installation

#### Step 1: Download ${guideInfo.productName}

1. Visit [our website](https://example.com/download)
2. Click the download button for your operating system
3. Save the installer to your computer

#### Step 2: Install the Application

**Windows:**
1. Double-click the \`.exe\` file
2. Follow the installation wizard
3. Launch ${guideInfo.productName} from your Start menu

**macOS:**
1. Open the downloaded \`.dmg\` file
2. Drag ${guideInfo.productName} to your Applications folder
3. Launch from your Applications folder

**Linux:**
\`\`\`bash
# Ubuntu/Debian
sudo dpkg -i ${guideInfo.productName.toLowerCase().replace(/\s+/g, '-')}.deb

# Or using snap
sudo snap install ${guideInfo.productName.toLowerCase().replace(/\s+/g, '-')}
\`\`\`

### First Time Setup

When you first launch ${guideInfo.productName}, you'll see the welcome screen:

1. **Create Account**: Sign up for a new account
2. **Sign In**: Use existing credentials
3. **Try Demo**: Explore features without registration

#### Creating Your Account

1. Click "Create Account"
2. Enter your email address
3. Choose a strong password
4. Verify your email address
5. Complete your profile

---

## 2. Basic Features

### Dashboard Overview

The main dashboard provides access to all key features:

- **Navigation Menu**: Left sidebar for quick access
- **Main Workspace**: Central area for your work
- **Toolbar**: Top bar with common actions
- **Status Bar**: Bottom bar showing system status

### Creating Your First Project

1. Click "New Project" in the dashboard
2. Choose a project template
3. Enter project name and description
4. Click "Create Project"

### Basic Navigation

#### Keyboard Shortcuts

| Action | Windows/Linux | macOS |
|--------|---------------|-------|
| New Project | Ctrl+N | Cmd+N |
| Open | Ctrl+O | Cmd+O |
| Save | Ctrl+S | Cmd+S |
| Undo | Ctrl+Z | Cmd+Z |
| Redo | Ctrl+Y | Cmd+Y |
| Find | Ctrl+F | Cmd+F |

#### Mouse Actions

- **Left Click**: Select items
- **Right Click**: Context menu
- **Double Click**: Open/edit items
- **Drag & Drop**: Move items between folders

### Saving Your Work

${guideInfo.productName} automatically saves your work every 5 minutes. You can also save manually:

1. Click "Save" in the toolbar
2. Use keyboard shortcut (Ctrl+S / Cmd+S)
3. Enable auto-save in settings

---

## 3. Advanced Features

### Collaboration Tools

#### Sharing Projects

1. Open your project
2. Click "Share" button
3. Enter collaborator emails
4. Set permission levels (View/Edit/Admin)
5. Click "Send Invitation"

#### Real-time Collaboration

- **Live Cursors**: See team members' cursor positions
- **Comments**: Add comments to specific elements
- **Version History**: Track all changes and revert if needed

### Automation Features

#### Setting Up Workflows

1. Go to Settings > Automation
2. Click "New Workflow"
3. Choose trigger event
4. Configure actions
5. Test and activate workflow

#### Common Automation Examples

- **Auto-save**: Save work every X minutes
- **Email Notifications**: Send updates on project changes
- **Backup**: Create automatic backups to cloud storage

### Integration Options

#### Connecting External Services

1. Navigate to Settings > Integrations
2. Choose service to connect
3. Follow authentication steps
4. Configure integration settings

**Supported Integrations:**
- Google Drive
- Dropbox
- Slack
- Microsoft Teams
- GitHub

---

## 4. Troubleshooting

### Common Issues

#### Installation Problems

**Issue**: Installation fails on Windows
**Solution**: 
1. Run installer as Administrator
2. Temporarily disable antivirus
3. Ensure Windows is up to date

**Issue**: "Cannot verify developer" on macOS
**Solution**:
1. Go to System Preferences > Security & Privacy
2. Click "Open Anyway" for ${guideInfo.productName}
3. Enter your password when prompted

#### Performance Issues

**Issue**: Application running slowly
**Solution**:
1. Check system resources in Task Manager/Activity Monitor
2. Close unnecessary applications
3. Clear cache: Settings > Advanced > Clear Cache
4. Update to latest version

#### Sync Problems

**Issue**: Changes not syncing to cloud
**Solution**:
1. Check internet connection
2. Verify login credentials
3. Manual sync: File > Sync Now
4. Contact support if issue persists

### Error Messages

| Error Code | Description | Solution |
|------------|-------------|----------|
| E001 | Network connection failed | Check internet connection |
| E002 | Invalid credentials | Verify login details |
| E003 | File corrupted | Restore from backup |
| E004 | Storage full | Free up disk space |

### Getting Help

#### Built-in Help System

- Press F1 or click Help menu
- Search for specific topics
- Browse interactive tutorials

#### Contact Support

- **Email**: support@example.com
- **Live Chat**: Available 9 AM - 6 PM EST
- **Phone**: 1-800-SUPPORT
- **Community Forum**: forum.example.com

---

## 5. FAQ

### General Questions

**Q: Is ${guideInfo.productName} free to use?**
A: ${guideInfo.productName} offers a free tier with basic features. Premium features require a subscription.

**Q: Can I use ${guideInfo.productName} offline?**
A: Yes, most features work offline. Changes sync when you reconnect to the internet.

**Q: How do I upgrade to the premium version?**
A: Go to Settings > Account > Upgrade Plan and choose your preferred subscription.

### Technical Questions

**Q: What browsers are supported?**
A: We support Chrome 90+, Firefox 88+, Safari 14+, and Edge 90+.

**Q: Can I import data from other applications?**
A: Yes, we support imports from CSV, JSON, and XML formats.

**Q: Is my data secure?**
A: Yes, we use industry-standard encryption and comply with GDPR and CCPA regulations.

### Account Questions

**Q: How do I reset my password?**
A: Click "Forgot Password" on the login page and follow the instructions.

**Q: Can I change my email address?**
A: Yes, go to Settings > Account > Edit Profile to update your email.

**Q: How do I delete my account?**
A: Contact support or use the deletion option in Settings > Account > Delete Account.

---

## Tips & Best Practices

### Productivity Tips

1. **Use Templates**: Save time with pre-built templates
2. **Keyboard Shortcuts**: Learn shortcuts for faster navigation
3. **Auto-save**: Enable auto-save to prevent data loss
4. **Regular Backups**: Create manual backups before major changes

### Security Best Practices

1. **Strong Passwords**: Use unique, complex passwords
2. **Two-Factor Authentication**: Enable 2FA for added security
3. **Regular Updates**: Keep the application updated
4. **Secure Network**: Avoid using public WiFi for sensitive work

---

## Glossary

| Term | Definition |
|------|------------|
| **Dashboard** | Main interface showing overview of your projects |
| **Workflow** | Automated sequence of actions |
| **Integration** | Connection with external services |
| **Template** | Pre-configured project setup |
| **Cloud Sync** | Automatic synchronization with cloud storage |

---

## What's Next?

### Advanced Tutorials

- [Video Tutorials](https://example.com/tutorials)
- [Webinar Schedule](https://example.com/webinars)
- [Advanced Certification](https://example.com/certification)

### Community Resources

- [User Forum](https://forum.example.com)
- [Discord Community](https://discord.gg/example)
- [YouTube Channel](https://youtube.com/example)

### Updates & News

- [Release Notes](https://example.com/updates)
- [Blog](https://blog.example.com)
- [Newsletter](https://example.com/newsletter)

---

## Need More Help?

We're here to help you succeed with ${guideInfo.productName}!

- **Documentation**: docs.example.com
- **Support Center**: support.example.com
- **Community**: community.example.com
- **Twitter**: @${guideInfo.productName.toLowerCase().replace(/\s+/g, '')}

---

**Thank you for choosing ${guideInfo.productName}!**

*This guide was last updated on ${new Date().toLocaleDateString()}*
`.trim()
  }

  const addSection = () => {
    const newSection = prompt('Enter section name:')
    if (newSection) {
      setSections(prev => [...prev, newSection])
    }
  }

  const removeSection = (index: number) => {
    setSections(prev => prev.filter((_, i) => i !== index))
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-custom-light via-custom-blue to-custom-light dark:from-custom-dark dark:via-custom-blue dark:to-custom-dark">
      <div className="container mx-auto px-6 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-5xl font-bold text-white mb-4">
              User Guide Template
            </h1>
            <p className="text-xl text-white/80 max-w-3xl mx-auto">
              Create comprehensive user guides with step-by-step instructions and troubleshooting.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Configuration Panel */}
            <div className="space-y-6">
              {/* Product Info */}
              <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6">
                <h2 className="text-xl font-semibold text-white mb-4">Product Information</h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-white/70 mb-2">Product Name</label>
                    <input
                      type="text"
                      value={guideInfo.productName}
                      onChange={(e) => setGuideInfo(prev => ({ ...prev, productName: e.target.value }))}
                      className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50"
                      placeholder="My Product"
                    />
                  </div>
                  <div>
                    <label className="block text-white/70 mb-2">Target Audience</label>
                    <select
                      value={guideInfo.targetAudience}
                      onChange={(e) => setGuideInfo(prev => ({ ...prev, targetAudience: e.target.value }))}
                      className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white"
                    >
                      <option value="Beginners">Beginners</option>
                      <option value="Intermediate Users">Intermediate Users</option>
                      <option value="Advanced Users">Advanced Users</option>
                      <option value="All Levels">All Levels</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-white/70 mb-2">Guide Purpose</label>
                    <textarea
                      value={guideInfo.purpose}
                      onChange={(e) => setGuideInfo(prev => ({ ...prev, purpose: e.target.value }))}
                      className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50"
                      rows={2}
                      placeholder="Help users get started with our product"
                    />
                  </div>
                </div>
              </div>

              {/* Sections */}
              <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-semibold text-white">Guide Sections</h2>
                  <button
                    onClick={addSection}
                    className="px-4 py-2 bg-green-500/20 text-green-400 rounded-lg hover:bg-green-500/30 transition-all"
                  >
                    Add Section
                  </button>
                </div>
                <div className="space-y-2">
                  {sections.map((section, index) => (
                    <div key={index} className="flex items-center justify-between bg-white/10 rounded-lg p-3">
                      <span className="text-white/80">{section}</span>
                      <button
                        onClick={() => removeSection(index)}
                        className="text-red-400 hover:text-red-300 transition-colors"
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Export Options */}
              <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6">
                <h2 className="text-xl font-semibold text-white mb-4">Export Options</h2>
                <div className="grid grid-cols-2 gap-2">
                  <button className="px-4 py-2 bg-green-500/20 text-green-400 rounded-lg hover:bg-green-500/30 transition-all">
                    Export as PDF
                  </button>
                  <button className="px-4 py-2 bg-purple-500/20 text-purple-400 rounded-lg hover:bg-purple-500/30 transition-all">
                    Export as HTML
                  </button>
                  <button className="px-4 py-2 bg-green-500/20 text-green-400 rounded-lg hover:bg-green-500/30 transition-all">
                    Export as Word
                  </button>
                  <button className="px-4 py-2 bg-orange-500/20 text-orange-400 rounded-lg hover:bg-orange-500/30 transition-all">
                    Copy to Clipboard
                  </button>
                </div>
              </div>
            </div>

            {/* Generated Guide */}
            <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6">
              <h2 className="text-xl font-semibold text-white mb-4">Generated User Guide</h2>
              <div className="bg-black/30 rounded-lg p-4 max-h-96 overflow-y-auto">
                <pre className="text-green-400 text-sm whitespace-pre-wrap">
                  {generateUserGuide()}
                </pre>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
