'use client'

import { motion } from 'framer-motion'
import { useTheme } from '@/contexts/ThemeContext'

export default function CartographicBackground() {
  const { theme } = useTheme()

  // Helper function to generate hexagon points
  const getHexagonPoints = (cx: number, cy: number, radius: number) => {
    const points = []
    for (let i = 0; i < 6; i++) {
      const angle = (Math.PI / 3) * i
      const x = cx + radius * Math.cos(angle)
      const y = cy + radius * Math.sin(angle)
      points.push(`${x},${y}`)
    }
    return points.join(' ')
  }

  const mapPaths = [
    // Continental outlines and geographic features
    "M 100 200 Q 200 150 300 200 T 500 200 Q 600 250 700 200 L 800 300 Q 750 400 650 350 L 500 400 Q 400 450 300 400 L 150 350 Q 50 300 100 200",
    "M 200 100 Q 300 50 400 100 T 600 100 Q 650 150 600 200 L 500 250 Q 400 300 300 250 L 200 200 Q 150 150 200 100",
    "M 50 300 Q 150 250 250 300 T 450 300 Q 500 350 450 400 L 350 450 Q 250 500 150 450 L 50 400 Q 0 350 50 300",
    "M 300 150 Q 400 100 500 150 T 700 150 Q 750 200 700 250 L 600 300 Q 500 350 400 300 L 300 250 Q 250 200 300 150",
    // Grid lines for latitude/longitude
    "M 0 100 L 1000 100",
    "M 0 200 L 1000 200", 
    "M 0 300 L 1000 300",
    "M 0 400 L 1000 400",
    "M 100 0 L 100 600",
    "M 300 0 L 300 600",
    "M 500 0 L 500 600",
    "M 700 0 L 700 600",
    "M 900 0 L 900 600"
  ]

  const dotPositions = [
    { x: 150, y: 180 }, { x: 280, y: 220 }, { x: 420, y: 160 },
    { x: 550, y: 280 }, { x: 680, y: 200 }, { x: 180, y: 350 },
    { x: 320, y: 380 }, { x: 480, y: 320 }, { x: 620, y: 360 },
    { x: 750, y: 300 }, { x: 120, y: 120 }, { x: 380, y: 120 },
    { x: 580, y: 140 }, { x: 820, y: 180 }, { x: 220, y: 450 },
    { x: 420, y: 480 }, { x: 620, y: 420 }, { x: 880, y: 380 }
  ]

  // Connection lines between major points
  const connectionPaths = [
    "M 150 180 Q 215 200 280 220",
    "M 280 220 Q 350 190 420 160",
    "M 420 160 Q 485 170 550 280",
    "M 550 280 Q 615 240 680 200",
    "M 180 350 Q 250 365 320 380",
    "M 320 380 Q 400 350 480 320",
    "M 480 320 Q 550 340 620 360",
    "M 620 360 Q 685 330 750 300"
  ]

  // Animated flow lines
  const flowLines = [
    "M 0 300 Q 250 250 500 300 T 1000 300",
    "M 0 200 Q 250 150 500 200 T 1000 200",
    "M 0 400 Q 250 450 500 400 T 1000 400"
  ]

  // Pulsing regions
  const regions = [
    { cx: 250, cy: 200, r: 80 },
    { cx: 650, cy: 300, r: 100 },
    { cx: 450, cy: 400, r: 70 }
  ]

  const strokeColor = theme === 'dark' ? 'rgba(59, 130, 246, 0.15)' : 'rgba(59, 130, 246, 0.08)'
  const fillColor = theme === 'dark' ? 'rgba(59, 130, 246, 0.05)' : 'rgba(59, 130, 246, 0.02)'
  const dotColor = theme === 'dark' ? 'rgba(59, 130, 246, 0.4)' : 'rgba(59, 130, 246, 0.3)'

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none">
      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 1000 600"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <pattern
            id="gridPattern"
            width="100"
            height="100"
            patternUnits="userSpaceOnUse"
          >
            <circle
              cx="50"
              cy="50"
              r="1"
              fill={dotColor}
            />
          </pattern>
          
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
          
          <filter id="pulseGlow">
            <feGaussianBlur stdDeviation="5" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* Background grid pattern */}
        <rect width="1000" height="600" fill="url(#gridPattern)" opacity="0.3"/>

        {/* Animated map paths */}
        {mapPaths.map((path, index) => (
          <motion.path
            key={index}
            d={path}
            stroke={strokeColor}
            strokeWidth={index < 4 ? "2" : "0.5"}
            fill={index < 4 ? fillColor : "none"}
            filter="url(#glow)"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ 
              pathLength: 1, 
              opacity: [0, 0.6, 0.3],
              strokeDasharray: ["0 1000", "1000 0"],
              strokeDashoffset: ["1000", "0"]
            }}
            transition={{ 
              duration: 3 + index * 0.5,
              delay: index * 0.2,
              ease: "easeInOut",
              repeat: Infinity,
              repeatType: "reverse"
            }}
          />
        ))}

        {/* Animated connection lines */}
        {connectionPaths.map((path, index) => (
          <motion.path
            key={`connection-${index}`}
            d={path}
            stroke={theme === 'dark' ? 'rgba(147, 51, 234, 0.3)' : 'rgba(147, 51, 234, 0.2)'}
            strokeWidth="1"
            fill="none"
            strokeDasharray="5 5"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ 
              pathLength: 1, 
              opacity: [0, 0.5, 0.3],
              strokeDashoffset: ["0", "10"]
            }}
            transition={{ 
              duration: 2 + index * 0.3,
              delay: 1 + index * 0.2,
              ease: "linear",
              repeat: Infinity
            }}
          />
        ))}

        {/* Animated flow lines */}
        {flowLines.map((path, index) => (
          <motion.path
            key={`flow-${index}`}
            d={path}
            stroke={theme === 'dark' ? 'rgba(59, 130, 246, 0.2)' : 'rgba(59, 130, 246, 0.15)'}
            strokeWidth="2"
            fill="none"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ 
              pathLength: [0, 1],
              opacity: [0, 0.4, 0]
            }}
            transition={{ 
              duration: 4,
              delay: index * 1.5,
              ease: "easeInOut",
              repeat: Infinity
            }}
          />
        ))}

        {/* Animated location dots */}
        {dotPositions.map((pos, index) => (
          <g key={index}>
            <motion.circle
              cx={pos.x}
              cy={pos.y}
              r="3"
              fill={dotColor}
              filter="url(#glow)"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ 
                scale: [0, 1, 1.5, 1],
                opacity: [0, 0.8, 0.4, 0.8]
              }}
              transition={{
                duration: 2 + index * 0.1,
                delay: index * 0.1,
                repeat: Infinity,
                repeatDelay: 3
              }}
            />
            <motion.circle
              cx={pos.x}
              cy={pos.y}
              r="8"
              fill="none"
              stroke={dotColor}
              strokeWidth="1"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ 
                scale: [0, 2, 4],
                opacity: [0, 0.4, 0]
              }}
              transition={{
                duration: 2 + index * 0.1,
                delay: index * 0.1,
                repeat: Infinity,
                repeatDelay: 3
              }}
            />
          </g>
        ))}

        {/* Pulsing regions */}
        {regions.map((region, index) => (
          <g key={`region-${index}`}>
            <motion.circle
              cx={region.cx}
              cy={region.cy}
              r={region.r}
              fill="none"
              stroke={theme === 'dark' ? 'rgba(59, 130, 246, 0.2)' : 'rgba(59, 130, 246, 0.1)'}
              strokeWidth="1"
              filter="url(#pulseGlow)"
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.2, 0.4, 0.2]
              }}
              transition={{
                duration: 3 + index,
                delay: index * 0.5,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
            <motion.circle
              cx={region.cx}
              cy={region.cy}
              r={region.r * 0.6}
              fill={theme === 'dark' ? 'rgba(147, 51, 234, 0.1)' : 'rgba(147, 51, 234, 0.05)'}
              filter="url(#pulseGlow)"
              animate={{
                scale: [1, 1.3, 1],
                opacity: [0.3, 0.1, 0.3]
              }}
              transition={{
                duration: 2.5 + index * 0.5,
                delay: index * 0.7,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
          </g>
        ))}

        {/* Floating particles */}
        {[...Array(15)].map((_, index) => (
          <motion.circle
            key={`particle-${index}`}
            cx={Math.random() * 1000}
            cy={Math.random() * 600}
            r="1"
            fill={dotColor}
            initial={{ opacity: 0 }}
            animate={{
              y: [0, -50, 0],
              x: [0, Math.random() * 40 - 20, 0],
              opacity: [0, 0.6, 0]
            }}
            transition={{
              duration: 4 + Math.random() * 2,
              delay: Math.random() * 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        ))}

        {/* Rotating hexagonal grid */}
        {[...Array(8)].map((_, index) => (
          <motion.polygon
            key={`hex-${index}`}
            points={getHexagonPoints(200 + index * 100, 300, 30 + index * 5)}
            fill="none"
            stroke={theme === 'dark' ? 'rgba(59, 130, 246, 0.1)' : 'rgba(59, 130, 246, 0.05)'}
            strokeWidth="0.5"
            animate={{
              rotate: [0, 360],
              scale: [1, 1.1, 1]
            }}
            transition={{
              duration: 20 + index * 2,
              repeat: Infinity,
              ease: "linear"
            }}
          />
        ))}
      </svg>
    </div>
  )
}
