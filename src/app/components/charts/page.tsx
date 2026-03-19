'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'

export default function ChartComponentsLibrary() {
  const [activeTab, setActiveTab] = useState('basic')

  const components = {
    basic: [
      {
        name: 'Line Chart',
        description: 'Time-series data visualization',
        code: `<LineChart data={data} xKey="date" yKey="value" />`
      },
      {
        name: 'Bar Chart',
        description: 'Categorical data comparison',
        code: `<BarChart data={data} xKey="category" yKey="amount" />`
      },
      {
        name: 'Pie Chart',
        description: 'Proportional data representation',
        code: `<PieChart data={data} labelKey="name" valueKey="value" />`
      },
      {
        name: 'Area Chart',
        description: 'Filled area under line chart',
        code: `<AreaChart data={data} xKey="date" yKey="value" fill="blue" />`
      }
    ],
    advanced: [
      {
        name: 'Scatter Plot',
        description: 'Correlation between two variables',
        code: `<ScatterPlot data={data} xKey="x" yKey="y" />`
      },
      {
        name: 'Heatmap',
        description: 'Matrix data visualization',
        code: `<Heatmap data={matrix} colorScale="viridis" />`
      },
      {
        name: 'Radar Chart',
        description: 'Multi-dimensional data comparison',
        code: `<RadarChart data={data} axes={dimensions} />`
      },
      {
        name: 'Treemap',
        description: 'Hierarchical data visualization',
        code: `<Treemap data={hierarchy} valueKey="size" />`
      }
    ],
    interactive: [
      {
        name: 'Zoomable Chart',
        description: 'Chart with zoom and pan capabilities',
        code: `<ZoomableChart data={data} onZoom={handleZoom} />`
      },
      {
        name: 'Interactive Tooltip',
        description: 'Charts with detailed tooltips',
        code: `<InteractiveChart data={data} tooltip={CustomTooltip} />`
      },
      {
        name: 'Real-time Chart',
        description: 'Live data streaming visualization',
        code: `<RealTimeChart dataSource={websocket} />`
      },
      {
        name: 'Drill-down Chart',
        description: 'Hierarchical data exploration',
        code: `<DrillDownChart data={data} onDrillDown={handleDrill} />`
      }
    ],
    dashboards: [
      {
        name: 'KPI Card',
        description: 'Key performance indicator display',
        code: `<KPICard title="Revenue" value="$1.2M" change="+12%" />`
      },
      {
        name: 'Progress Chart',
        description: 'Goal progress visualization',
        code: `<ProgressChart current={75} target={100} />`
      },
      {
        name: 'Gauge Chart',
        description: 'Speedometer-style gauge',
        code: `<GaugeChart value={0.75} min={0} max={1} />`
      },
      {
        name: 'Funnel Chart',
        description: 'Conversion funnel visualization',
        code: `<FunnelChart data={stages} valueKey="count" />`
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
              Chart Components Library
            </h1>
            <p className="text-xl text-white/80 max-w-3xl mx-auto">
              Interactive data visualization components with responsive design and real-time updates.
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
            <h2 className="text-2xl font-bold text-white mb-6">Chart Libraries Supported</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {['Chart.js', 'D3.js', 'Recharts', 'Victory', 'Nivo', 'ApexCharts', 'Plotly.js', 'ECharts'].map((library) => (
                <div key={library} className="bg-white/10 rounded-lg p-3 text-center">
                  <span className="text-white/80 text-sm">{library}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
