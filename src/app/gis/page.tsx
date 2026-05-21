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
      description: 'Advanced geospatial data analysis using cutting-edge tools and techniques. Our services include spatial modeling, statistical analysis, predictive modeling, cluster analysis, hotspot detection, and trend analysis. We help you extract meaningful insights from complex geospatial datasets.',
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
      detailedFeatures: [
        'Spatial interpolation (Kriging, IDW)',
        'Network analysis (shortest path, service areas)',
        'Spatial regression',
        'Time series analysis',
        'Pattern recognition',
        'Decision tree analysis',
      ],
      codeExamples: [
        {
          title: 'Python Spatial Analysis',
          language: 'python',
          code: `import geopandas as gpd
from shapely.geometry import Point
from scipy.spatial import distance

# Load spatial data
data = gpd.read_file('spatial_data.shp')

# Calculate distance matrix
coords = list(zip(data['X'], data['Y']))
dist_matrix = distance.cdist(coords, coords, 'euclidean')

# Find nearest neighbors
nearest = []
for i in range(len(data)):
    distances = dist_matrix[i]
    nearest_i = distances.argsort()[1:6]
    nearest.append(nearest_i)

# Spatial statistics
from esda.moran import Moran
moran = Moran(data['value'], data.spatial_weights)
print(f"Moran's I: {moran.I}")`,
        },
        {
          title: 'R Spatial Analysis',
          language: 'r',
          code: `library(sp)
library(spdep)

# Load spatial data
data <- readOGR(dsn = ".", layer = "spatial_data")

# Create spatial weights matrix
nb <- poly2nb(data)
weights <- nb2listw(nb)

# Calculate Moran's I
moran <- moran.test(data$value, weights)
print(moran)

# Local Moran's I
local_moran <- localmoran(data$value, weights)
data$lisa <- ifelse(local_moran[, 4] < 0.05, 
                     ifelse(local_moran[, 1] > 0, "High-High", "Low-Low"),
                     "Not Significant")`,
        },
      ],
    },
    {
      tab: 'mapping',
      title: 'Data Modeling & Mapping',
      description: 'Professional mapping and geospatial visualization services using R & Python. We create interactive maps, static map production, data visualization, custom symbology, 3D visualization, and web mapping solutions.',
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
      detailedFeatures: [
        'Interactive dashboards with Plotly and Bokeh',
        'Web map integration with Leaflet and Mapbox',
        '3D visualization with Three.js and Cesium',
        'Custom legend and map element design',
        'Automated map generation',
      ],
      codeExamples: [
        {
          title: 'Python Interactive Map',
          language: 'python',
          code: `import folium
from folium.plugins import MarkerCluster

# Create map centered on NY
m = folium.Map(location=[40.7128, -74.0060], zoom_start=10)

# Add marker cluster
marker_cluster = MarkerCluster().add_to(m)

# Add markers from data
for idx, row in data.iterrows():
    folium.Marker(
        location=[row['lat'], row['lon']],
        popup=folium.Popup(f"<strong>{row['name']}</strong><br>{row['description']}", 
                        max_width=300),
        tooltip=row['name']
    ).add_to(marker_cluster)

# Save map
m.save('interactive_map.html')`,
        },
        {
          title: 'R Static Map',
          language: 'r',
          code: `library(ggplot2)
library(sf)

# Load spatial data
map_data <- st_read("map_data.shp")
points <- st_read("points.shp")

# Create static map
ggplot() +
  geom_sf(data = map_data, aes(fill = value)) +
  geom_sf(data = points, aes(color = category), size = 2) +
  scale_fill_viridis_c() +
  scale_color_brewer(palette = "Set2") +
  theme_minimal() +
  theme(
    legend.position = "bottom",
    panel.grid = element_blank(),
    axis.text = element_blank(),
    axis.title = element_blank()
  ) +
  labs(
    title = "Spatial Distribution Analysis",
    fill = "Value",
    color = "Category"
  )

# Save plot
ggsave("static_map.png", width = 12, height = 8, dpi = 300)`,
        },
      ],
    },
    {
      tab: 'cartography',
      title: 'Cartography',
      description: 'Professional cartographic design and map production services. We specialize in map design and layout, custom symbology, color theory and design, legend creation, map projection selection, and data classification.',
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
      detailedFeatures: [
        'Custom color ramp development',
        'Map layout and composition',
        'Typography and label placement',
        'Georeferencing and coordinate system handling',
        'Map production workflows',
      ],
      codeExamples: [
        {
          title: 'QGIS Cartography Styles',
          language: 'qgis',
          code: `# Style definition for QGIS
# Create custom color ramp for temperature
import qgis
from qgis.core import QgsGraduatedSymbolRenderer

# Load layer
layer = iface.activeLayer()

# Create renderer
renderer = QgsGraduatedSymbolRenderer()
renderer.setClassAttribute('temperature')

# Create color ramp
ramp = QgsGradientColorRamp()
ramp.setColor1(QColor(0, 0, 255))  # Blue
ramp.setColor2(QColor(255, 0, 0))  # Red
ramp.setStops([
    QgsGradientStop(0, QColor(0, 0, 255)),
    QgsGradientStop(0.5, QColor(255, 255, 0)),
    QgsGradientStop(1, QColor(255, 0, 0))
])

# Apply renderer
layer.setRenderer(renderer)
layer.triggerRepaint()`,
        },
      ],
    },
    {
      tab: 'bathymetry',
      title: 'Bathymetry',
      description: 'Marine and underwater mapping services for oceanographic applications. Our services include bathymetric data processing, seafloor mapping, depth analysis, hydrographic surveying, submarine topography, and marine resource assessment.',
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
      detailedFeatures: [
        'Sonar data processing and cleanup',
        'Digital elevation model (DEM) creation',
        'Tidal correction',
        'Seafloor classification',
        'Marine habitat mapping',
      ],
      codeExamples: [
        {
          title: 'Bathymetry Data Processing',
          language: 'python',
          code: `import numpy as np
import matplotlib.pyplot as plt

# Load bathymetry data
bathymetry = np.genfromtxt('bathymetry.txt', delimiter=',')

# Apply tidal correction
tidal_offset = 1.2  # meters
corrected_bathymetry = bathymetry - tidal_offset

# Create grid
x = np.linspace(0, 1000, bathymetry.shape[1])
y = np.linspace(0, 1000, bathymetry.shape[0])
X, Y = np.meshgrid(x, y)

# Plot bathymetry
plt.figure(figsize=(12, 8))
plt.contourf(X, Y, corrected_bathymetry, cmap='viridis')
plt.colorbar(label='Depth (m)')
plt.title('Bathymetric Map')
plt.xlabel('Easting (m)')
plt.ylabel('Northing (m)')
plt.grid(True, alpha=0.3)
plt.show()`,
        },
      ],
    },
    {
      tab: 'scientific',
      title: 'Scientific Data Analysis',
      description: 'Advanced scientific data analysis and visualization for research purposes. We specialize in environmental data analysis, climate and weather data, remote sensing analysis, satellite imagery processing, lidar data analysis, and scientific visualization.',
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
      detailedFeatures: [
        'MODIS, Landsat, and Sentinel satellite image processing',
        'NDVI and vegetation index calculation',
        'Change detection',
        'Atmospheric correction',
        'LiDAR point cloud processing',
        'DEM and DSM creation',
      ],
      codeExamples: [
        {
          title: 'Remote Sensing Analysis',
          language: 'python',
          code: `import rasterio
from rasterio.plot import show
import numpy as np
import matplotlib.pyplot as plt

# Open satellite image
with rasterio.open('landsat_image.tif') as src:
    red = src.read(4)
    nir = src.read(5)
    
# Calculate NDVI
ndvi = (nir - red) / (nir + red + 1e-8)

# Create NDVI mask
ndvi_mask = np.where(ndvi > 0.3, 1, 0)

# Plot results
fig, axes = plt.subplots(1, 3, figsize=(15, 5))
show(red, ax=axes[0], cmap='gray', title='Red Band')
show(nir, ax=axes[1], cmap='gray', title='NIR Band')
show(ndvi, ax=axes[2], cmap='RdYlGn', title='NDVI')
plt.tight_layout()
plt.show()

# Calculate statistics
mean_ndvi = np.mean(ndvi[ndvi > -1])
max_ndvi = np.max(ndvi[ndvi > -1])
min_ndvi = np.min(ndvi[ndvi > -1])
print(f"Mean NDVI: {mean_ndvi:.3f}")
print(f"Max NDVI: {max_ndvi:.3f}")
print(f"Min NDVI: {min_ndvi:.3f}")`,
        },
      ],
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
                className={`flex items-center px-4 py-2 font-medium transition-all ${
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
                  href="/auth"
                  className="inline-flex items-center px-6 py-2 bg-gradient-to-r from-green-600 to-emerald-600 text-white font-semibold hover:shadow-lg hover:shadow-green-500/50 transition-all"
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

            {/* Detailed Features */}
            {currentService.detailedFeatures && (
              <div className="mt-12">
                <h3 className="text-xl font-bold mb-6 text-gray-900 dark:text-white">
                  Detailed Capabilities
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {currentService.detailedFeatures.map((feature, index) => (
                    <div key={index} className="flex items-center p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                      <div className="w-4 h-4 rounded-full bg-green-500 mr-3 flex-shrink-0"></div>
                      <span className="text-gray-700 dark:text-gray-300 text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Code Examples */}
            {currentService.codeExamples && currentService.codeExamples.length > 0 && (
              <div className="mt-12">
                <h3 className="text-xl font-bold mb-6 text-gray-900 dark:text-white">
                  Code Examples
                </h3>
                <div className="space-y-6">
                  {currentService.codeExamples.map((example, index) => (
                    <div key={index} className="bg-gray-100 dark:bg-gray-800 rounded-lg overflow-hidden">
                      <div className="bg-gray-200 dark:bg-gray-700 px-4 py-2 flex justify-between items-center">
                        <span className="font-medium text-gray-700 dark:text-gray-300 text-sm">{example.title}</span>
                        <span className="text-xs text-gray-600 dark:text-gray-400">{example.language}</span>
                      </div>
                      <pre className="p-4 overflow-x-auto text-sm text-gray-800 dark:text-gray-200">
                        <code>{example.code}</code>
                      </pre>
                    </div>
                  ))}
                </div>
              </div>
            )}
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
