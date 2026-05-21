'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'

export default function GIS() {
  const [activeTab, setActiveTab] = useState('analysis')

  const services = [
    {
      tab: 'analysis',
      title: 'Data Analysis',
      description: 'Advanced geospatial data analysis using cutting-edge tools and techniques',
      icon: '📊',
      features: [
        'Spatial analysis and modeling',
        'Statistical analysis',
        'Predictive modeling',
        'Cluster analysis',
        'Hotspot detection',
        'Trend analysis',
      ],
      price: '$300 - $1,200 per project',
    },
    {
      tab: 'mapping',
      title: 'Data Modeling & Mapping',
      description: 'Professional mapping and geospatial visualization services using R & Python',
      icon: '🗺️',
      features: [
        'Interactive maps',
        'Static map production',
        'Data visualization',
        'Custom symbology',
        '3D visualization',
        'Web mapping',
      ],
      price: '$250 - $1,000 per map',
    },
    {
      tab: 'cartography',
      title: 'Cartography',
      description: 'Professional cartographic design and map production services',
      icon: '🎨',
      features: [
        'Map design and layout',
        'Custom symbology',
        'Color theory and design',
        'Legend creation',
        'Map projection selection',
        'Data classification',
      ],
      price: '$400 - $1,500 per map',
    },
    {
      tab: 'bathymetry',
      title: 'Bathymetry',
      description: 'Marine and underwater mapping services for oceanographic applications',
      icon: '🌊',
      features: [
        'Bathymetric data processing',
        'Seafloor mapping',
        'Depth analysis',
        'Hydrographic surveying',
        'Submarine topography',
        'Marine resource assessment',
      ],
      price: '$500 - $2,000 per survey',
    },
    {
      tab: 'scientific',
      title: 'Scientific Data Analysis',
      description: 'Advanced scientific data analysis and visualization for research purposes',
      icon: '🔬',
      features: [
        'Environmental data analysis',
        'Climate and weather data',
        'Remote sensing analysis',
        'Satellite imagery processing',
        'Lidar data analysis',
        'Scientific visualization',
      ],
      price: '$600 - $2,500 per analysis',
    },
  ]

  const currentService = services.find(s => s.tab === activeTab) || services[0]

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Hero Section */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent"
          >
            GIS & Geospatial Services
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto"
          >
            Comprehensive GIS and geospatial services including data analysis, modeling, mapping, cartography, bathymetry, and scientific data analysis using R, Python, and other advanced tools.
          </motion.p>
        </div>
      </section>

      {/* Service Tabs */}
      <section className="py-8 px-6 border-t border-gray-200 dark:border-gray-800">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {services.map((service) => (
              <button
                key={service.tab}
                onClick={() => setActiveTab(service.tab)}
                className={`flex items-center px-6 py-3 rounded-full font-medium transition-all ${
                  activeTab === service.tab
                    ? 'bg-gradient-to-r from-green-600 to-emerald-600 text-white shadow-lg'
                    : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700 hover:border-green-500 dark:hover:border-green-500'
                }`}
              >
                <span className="text-2xl mr-3">{service.icon}</span>
                {service.title}
              </button>
            ))}
          </div>

          {/* Service Details */}
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="glass-card p-8"
          >
            <div className="flex flex-col md:flex-row gap-8">
              <div className="md:w-1/2">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center text-3xl mb-6">
                  {currentService.icon}
                </div>
                <h2 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white">
                  {currentService.title}
                </h2>
                <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                  {currentService.description}
                </p>
                <div className="mb-6">
                  <div className="text-2xl font-bold text-green-600 dark:text-green-400 mb-2">
                    {currentService.price}
                  </div>
                  <div className="text-sm text-gray-500 dark:text-gray-500">
                    Starting from
                  </div>
                </div>
                <Link
                  href="/book"
                  className="inline-flex items-center px-8 py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-full font-semibold hover:shadow-lg hover:shadow-green-500/50 transition-all"
                >
                  Get Started
                </Link>
              </div>

              <div className="md:w-1/2">
                <h3 className="text-xl font-bold mb-6 text-gray-900 dark:text-white">
                  Key Features
                </h3>
                <ul className="space-y-4">
                  {currentService.features.map((feature, index) => (
                    <li key={index} className="flex items-start">
                      <div className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center text-white text-xs font-bold mr-3 mt-1 flex-shrink-0">
                        ✓
                      </div>
                      <span className="text-gray-700 dark:text-gray-300">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* GIS Technologies */}
      <section className="py-24 px-6 bg-gray-50 dark:bg-gray-950">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
              Technologies We Use
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Our GIS services are powered by state-of-the-art tools and technologies
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { name: 'R', icon: '📊', color: 'blue' },
              { name: 'Python', icon: '🐍', color: 'orange' },
              { name: 'QGIS', icon: '🗺️', color: 'green' },
              { name: 'ArcGIS', icon: '🏛️', color: 'red' },
              { name: 'PostGIS', icon: '🗄️', color: 'blue' },
              { name: 'Leaflet', icon: '🍃', color: 'green' },
              { name: 'Mapbox', icon: '🗺️', color: 'blue' },
              { name: 'GDAL', icon: '🌍', color: 'orange' },
            ].map((tech, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass-card p-6 text-center"
              >
                <div className="text-4xl mb-4">{tech.icon}</div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                  {tech.name}
                </h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Application Areas */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
              Application Areas
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Our GIS services find applications in various industries and domains
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Environmental Science',
                description: 'Environmental monitoring, pollution analysis, climate change studies',
                icon: '🌱',
                projects: 'Environmental impact assessments, habitat mapping',
              },
              {
                title: 'Urban Planning',
                description: 'City planning, transportation analysis, land use management',
                icon: '🏙️',
                projects: 'Urban growth modeling, transportation planning',
              },
              {
                title: 'Natural Resources',
                description: 'Forestry, agriculture, water resources management',
                icon: '🌳',
                projects: 'Forest inventory, crop monitoring, watershed analysis',
              },
              {
                title: 'Oceanography',
                description: 'Marine ecosystems, coastal management, underwater mapping',
                icon: '🐠',
                projects: 'Coral reef mapping, fisheries management, coastal erosion',
              },
              {
                title: 'Emergency Management',
                description: 'Disaster response, risk assessment, emergency planning',
                icon: '🚒',
                projects: 'Flood risk assessment, wildfire prediction, evacuation planning',
              },
              {
                title: 'Business Intelligence',
                description: 'Market analysis, site selection, customer segmentation',
                icon: '📈',
                projects: 'Retail site location, supply chain optimization',
              },
            ].map((area, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="glass-card p-6"
              >
                <div className="text-3xl mb-4">{area.icon}</div>
                <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">
                  {area.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  {area.description}
                </p>
                <div className="text-sm text-gray-500 dark:text-gray-500">
                  {area.projects}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Data Collection Methods */}
      <section className="py-24 px-6 bg-gray-50 dark:bg-gray-950">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
              Data Collection Methods
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              We use various data collection methods to ensure high-quality geospatial data
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                name: 'Remote Sensing',
                description: 'Satellite and aerial imagery analysis',
                icon: '🛰️',
              },
              {
                name: 'GPS',
                description: 'Global Positioning System data collection',
                icon: '📍',
              },
              {
                name: 'LiDAR',
                description: 'Light Detection and Ranging',
                icon: '📡',
              },
              {
                name: 'Sonar',
                description: 'Acoustic underwater mapping',
                icon: '🔊',
              },
              {
                name: 'Field Surveys',
                description: 'Ground-based data collection',
                icon: '🚶',
              },
              {
                name: 'Existing Data',
                description: 'Open data and existing datasets',
                icon: '📚',
              },
              {
                name: 'Sensor Networks',
                description: 'IoT and sensor data collection',
                icon: '🔬',
              },
              {
                name: 'Crowdsourcing',
                description: 'Community-contributed data',
                icon: '👥',
              },
            ].map((method, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="glass-card p-6 text-center"
              >
                <div className="text-3xl mb-4">{method.icon}</div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                  {method.name}
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {method.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 relative overflow-hidden bg-gradient-to-br from-green-600 to-emerald-600">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
        </div>
        
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
            Ready to Leverage GIS for Your Project?
          </h2>
          <p className="text-xl text-green-100 mb-12 max-w-2xl mx-auto">
            Contact us today to discuss how our GIS services can help you with your geospatial projects
          </p>
          <Link
            href="/book"
            className="px-8 py-4 bg-white text-green-600 rounded-full font-semibold hover:shadow-2xl hover:shadow-white/50 transition-all transform hover:-translate-y-1"
          >
            Book a Consultation
          </Link>
        </div>
      </section>
    </div>
  )
}
