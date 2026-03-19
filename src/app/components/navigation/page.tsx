'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'

export default function NavigationComponentsLibrary() {
  const [activeTab, setActiveTab] = useState('navbars')

  const components = {
    navbars: [
      {
        name: 'Main Navigation',
        description: 'Primary navigation with logo and menu items',
        code: `<Navbar items={navItems} logo="/logo.svg" />`
      },
      {
        name: 'Mobile Navigation',
        description: 'Hamburger menu for mobile devices',
        code: `<MobileNav items={navItems} responsive />`
      },
      {
        name: 'Sidebar Navigation',
        description: 'Collapsible sidebar navigation',
        code: `<SidebarNav items={navItems} collapsible />`
      },
      {
        name: 'Breadcrumb Navigation',
        description: 'Hierarchical breadcrumb trail',
        code: `<Breadcrumb items={breadcrumbItems} />`
      }
    ],
    menus: [
      {
        name: 'Dropdown Menu',
        description: 'Dropdown menu with subitems',
        code: `<DropdownMenu items={menuItems} trigger="Click me" />`
      },
      {
        name: 'Context Menu',
        description: 'Right-click context menu',
        code: `<ContextMenu items={contextItems} />`
      },
      {
        name: 'Mega Menu',
        description: 'Large menu with categories',
        code: `<MegaMenu categories={categories} />`
      },
      {
        name: 'Tab Navigation',
        description: 'Tab-based navigation',
        code: `<TabNav tabs={tabs} activeTab={active} onChange={handleChange} />`
      }
    ],
    pagination: [
      {
        name: 'Basic Pagination',
        description: 'Simple numbered pagination',
        code: `<Pagination currentPage={1} totalPages={10} />`
      },
      {
        name: 'Advanced Pagination',
        description: 'Pagination with page size options',
        code: `<AdvancedPagination page={1} pageSize={20} total={200} />`
      },
      {
        name: 'Infinite Scroll',
        description: 'Load more content on scroll',
        code: `<InfiniteScroll onLoadMore={loadMore} hasMore={hasMore} />`
      }
    ],
    footers: [
      {
        name: 'Standard Footer',
        description: 'Multi-column footer with links',
        code: `<Footer columns={4} links={footerLinks} />`
      },
      {
        name: 'Minimal Footer',
        description: 'Simple footer with copyright',
        code: `<MinimalFooter copyright="© 2024 Company" />`
      },
      {
        name: 'Sticky Footer',
        description: 'Footer that sticks to bottom',
        code: `<StickyFooter content={footerContent} />`
      }
    ]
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
              Navigation Components Library
            </h1>
            <p className="text-xl text-white/80 max-w-3xl mx-auto">
              Complete navigation system with responsive design and accessibility features.
            </p>
          </div>

          {/* Tab Navigation */}
          <div className="flex flex-wrap gap-2 mb-8">
            {Object.keys(components).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-3 rounded-full capitalize transition-all ${
                  activeTab === tab
                    ? 'bg-white/20 text-white'
                    : 'bg-white/5 text-white/60 hover:bg-white/10 hover:text-white'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Components Grid */}
          <div className="grid gap-6">
            {components[activeTab as keyof typeof components].map((component, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6"
              >
                <h3 className="text-xl font-semibold text-white mb-2">
                  {component.name}
                </h3>
                <p className="text-white/70 mb-4">
                  {component.description}
                </p>
                <div className="bg-black/30 rounded-lg p-4">
                  <code className="text-green-400 text-sm">
                    {component.code}
                  </code>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Features */}
          <div className="mt-12 bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-8">
            <h2 className="text-2xl font-bold text-white mb-6">Key Features</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="space-y-3">
                <h3 className="text-lg font-semibold text-white">Responsive</h3>
                <ul className="text-white/70 space-y-2">
                  <li>• Mobile-first design</li>
                  <li>• Adaptive layouts</li>
                  <li>• Touch-friendly</li>
                </ul>
              </div>
              <div className="space-y-3">
                <h3 className="text-lg font-semibold text-white">Accessible</h3>
                <ul className="text-white/70 space-y-2">
                  <li>• ARIA labels</li>
                  <li>• Keyboard navigation</li>
                  <li>• Screen reader support</li>
                </ul>
              </div>
              <div className="space-y-3">
                <h3 className="text-lg font-semibold text-white">Customizable</h3>
                <ul className="text-white/70 space-y-2">
                  <li>• Theme support</li>
                  <li>• Flexible styling</li>
                  <li>• Component variants</li>
                </ul>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
