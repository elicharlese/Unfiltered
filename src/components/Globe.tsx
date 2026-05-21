'use client'

import { useState, useRef, useEffect } from 'react'
import * as THREE from 'three'
import { useTheme } from '../contexts/ThemeContext'

interface Location {
  name: string
  lat: number
  lng: number
  description: string
  population?: string
  founded?: string
}

const locations: Location[] = [
  { name: 'New York', lat: 40.7128, lng: -74.0060, description: 'Financial capital of the world', population: '8.8 million', founded: '1624' },
  { name: 'London', lat: 51.5074, lng: -0.1278, description: 'Global business hub', population: '9.3 million', founded: '50 AD' },
  { name: 'Tokyo', lat: 35.6762, lng: 139.6503, description: 'Asian financial center', population: '37.4 million', founded: '1457' },
  { name: 'Singapore', lat: 1.3521, lng: 103.8198, description: 'Gateway to Southeast Asia', population: '5.7 million', founded: '1819' },
  { name: 'Dubai', lat: 25.2048, lng: 55.2708, description: 'Middle East business hub', population: '3.4 million', founded: '1833' },
  { name: 'Sydney', lat: -33.8688, lng: 151.2093, description: 'Australian financial center', population: '5.3 million', founded: '1788' },
]

const Globe = () => {
  const { theme } = useTheme()
  const containerRef = useRef<HTMLDivElement>(null)
  const sceneRef = useRef<THREE.Scene | null>(null)
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null)
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null)
  const globeRef = useRef<THREE.Mesh | null>(null)
  const [hoveredLocation, setHoveredLocation] = useState<Location | null>(null)
  const [selectedLocation, setSelectedLocation] = useState<Location | null>(null)
  const [isHovering, setIsHovering] = useState(false)
  const [zoomLevel, setZoomLevel] = useState(2.5)
  const [isDragging, setIsDragging] = useState(false)
  const [previousMousePosition, setPreviousMousePosition] = useState({ x: 0, y: 0 })
  const animationIdRef = useRef<number | null>(null)
  const markersRef = useRef<THREE.Mesh[]>([])

  useEffect(() => {
    if (!containerRef.current) return

    // Scene setup
    const scene = new THREE.Scene()
    sceneRef.current = scene

    const camera = new THREE.PerspectiveCamera(60, containerRef.current.clientWidth / containerRef.current.clientHeight, 0.1, 1000)
    camera.position.z = zoomLevel
    cameraRef.current = camera

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    containerRef.current.appendChild(renderer.domElement)
    rendererRef.current = renderer

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6)
    scene.add(ambientLight)

    const pointLight1 = new THREE.PointLight(0xffffff, 1, 100)
    pointLight1.position.set(10, 10, 10)
    scene.add(pointLight1)

    const pointLight2 = new THREE.PointLight(0x4ade80, 0.5, 100)
    pointLight2.position.set(-10, -10, -10)
    scene.add(pointLight2)

    // Earth geometry and material
    const geometry = new THREE.SphereGeometry(1, 64, 64)
    
    // Create textured green material with theme awareness
    const textureLoader = new THREE.TextureLoader()
    
    // Create a procedural texture for green earth-like appearance
    const canvas = document.createElement('canvas')
    canvas.width = 512
    canvas.height = 256
    const context = canvas.getContext('2d')!
    
    // Theme-aware color schemes
    const isDark = theme === 'dark'
    const colors = isDark ? {
      light: '#22c55e',   // Bright green for dark mode
      medium: '#16a34a',  // Medium green
      dark: '#15803d',    // Dark green
      noise: 'rgba(34, 197, 94, ',  // Noise base
      patch: 'rgba(21, 128, 61, ',  // Patch base
      emissive: 0x0d2818,  // Dark green emissive
      baseColor: 0x22c55e
    } : {
      light: '#86efac',   // Light green for light mode
      medium: '#4ade80',  // Medium green
      dark: '#22c55e',    // Darker green for contrast
      noise: 'rgba(134, 239, 172, ',  // Noise base
      patch: 'rgba(74, 222, 128, ',   // Patch base
      emissive: 0x14532d,  // Very dark green emissive
      baseColor: 0x4ade80
    }
    
    // Create gradient for base green color
    const gradient = context.createLinearGradient(0, 0, 0, canvas.height)
    gradient.addColorStop(0, colors.light)
    gradient.addColorStop(0.5, colors.medium)
    gradient.addColorStop(1, colors.dark)
    context.fillStyle = gradient
    context.fillRect(0, 0, canvas.width, canvas.height)
    
    // Add some texture noise for more realistic appearance
    for (let i = 0; i < 1000; i++) {
      const x = Math.random() * canvas.width
      const y = Math.random() * canvas.height
      const size = Math.random() * 3
      const opacity = Math.random() * 0.3
      
      context.fillStyle = colors.noise + opacity + ')'
      context.fillRect(x, y, size, size)
    }
    
    // Add some darker/lighter patches for texture variation
    for (let i = 0; i < 50; i++) {
      const x = Math.random() * canvas.width
      const y = Math.random() * canvas.height
      const radius = Math.random() * 20 + 5
      
      const patchGradient = context.createRadialGradient(x, y, 0, x, y, radius)
      patchGradient.addColorStop(0, colors.patch + '0.4)')
      patchGradient.addColorStop(1, colors.patch + '0)')
      
      context.fillStyle = patchGradient
      context.fillRect(x - radius, y - radius, radius * 2, radius * 2)
    }
    
    const texture = new THREE.CanvasTexture(canvas)
    texture.wrapS = THREE.RepeatWrapping
    texture.wrapT = THREE.RepeatWrapping
    
    const material = new THREE.MeshPhongMaterial({
      map: texture,
      color: colors.baseColor,
      emissive: colors.emissive,
      shininess: isDark ? 5 : 8, // Slightly more shine in light mode
    })

    const globe = new THREE.Mesh(geometry, material)
    scene.add(globe)
    globeRef.current = globe

    // Add location markers with improved design
    const markers: THREE.Mesh[] = []
    locations.forEach(location => {
      // Create marker geometry with pulsing effect
      const markerGeometry = new THREE.SphereGeometry(0.015, 16, 16)
      const markerMaterial = new THREE.MeshBasicMaterial({ 
        color: 0x22c55e, // Green color for markers
        transparent: true,
        opacity: 0.9
      })
      
      const position = latLngToVector3(location.lat, location.lng, 1.02)
      const marker = new THREE.Mesh(markerGeometry, markerMaterial)
      marker.position.copy(position)
      marker.userData = location
      scene.add(marker)
      markers.push(marker)

      // Add pulsing ring effect
      const ringGeometry = new THREE.RingGeometry(0.02, 0.04, 16)
      const ringMaterial = new THREE.MeshBasicMaterial({
        color: 0x22c55e,
        transparent: true,
        opacity: 0.3,
        side: THREE.DoubleSide
      })
      const ring = new THREE.Mesh(ringGeometry, ringMaterial)
      
      // Position and orient the ring
      ring.position.copy(position)
      ring.lookAt(0, 0, 0)
      ring.rotation.x = Math.PI / 2
      scene.add(ring)
    })
    
    markersRef.current = markers

    // Animation
    const animate = () => {
      animationIdRef.current = requestAnimationFrame(animate)
      
      if (globeRef.current && !isDragging) {
        const spinSpeed = isHovering ? 0.005 : 0.01
        globeRef.current.rotation.y += spinSpeed
      }

      // Animate markers
      markersRef.current.forEach((marker, index) => {
        const pulseScale = 1 + Math.sin(Date.now() * 0.003 + index * 0.5) * 0.1
        marker.scale.set(pulseScale, pulseScale, pulseScale)
      })

      renderer.render(scene, camera)
    }

    animate()

    // Handle window resize
    const handleResize = () => {
      if (!containerRef.current || !cameraRef.current || !rendererRef.current) return

      cameraRef.current.aspect = containerRef.current.clientWidth / containerRef.current.clientHeight
      cameraRef.current.updateProjectionMatrix()
      rendererRef.current.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight)
    }

    window.addEventListener('resize', handleResize)

    // Cleanup
    return () => {
      window.removeEventListener('resize', handleResize)
      if (animationIdRef.current) {
        cancelAnimationFrame(animationIdRef.current)
      }
      if (rendererRef.current) {
        rendererRef.current.dispose()
        if (containerRef.current && rendererRef.current.domElement) {
          containerRef.current.removeChild(rendererRef.current.domElement)
        }
      }
    }
  }, [isHovering, theme, isDragging])

  const latLngToVector3 = (lat: number, lng: number, radius: number) => {
    const phi = (90 - lat) * (Math.PI / 180)
    const theta = (lng + 180) * (Math.PI / 180)
    return new THREE.Vector3(
      -(radius) * Math.sin(phi) * Math.cos(theta),
      radius * Math.cos(phi),
      radius * Math.sin(phi) * Math.sin(theta)
    )
  }

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current || !cameraRef.current || !sceneRef.current) return

    if (isDragging) {
      const deltaX = e.clientX - previousMousePosition.x
      const deltaY = e.clientY - previousMousePosition.y

      // Rotate the globe based on mouse movement
      if (globeRef.current) {
        globeRef.current.rotation.y += deltaX * 0.005
        globeRef.current.rotation.x += deltaY * 0.005
        
        // Limit vertical rotation
        globeRef.current.rotation.x = Math.max(-Math.PI / 2, Math.min(Math.PI / 2, globeRef.current.rotation.x))
      }

      setPreviousMousePosition({ x: e.clientX, y: e.clientY })
    }

    // Convert mouse position to normalized device coordinates
    const rect = containerRef.current.getBoundingClientRect()
    const mouse = new THREE.Vector2()
    mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1
    mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1

    // Raycasting to detect location markers
    const raycaster = new THREE.Raycaster()
    raycaster.setFromCamera(mouse, cameraRef.current)

    // Check which location is under the mouse
    let detectedLocation: Location | null = null
    locations.forEach(location => {
      const position = latLngToVector3(location.lat, location.lng, 1.02)
      const markerDistance = position.distanceTo(raycaster.ray.origin)
      
      // Calculate intersection with sphere around marker
      const markerSphere = new THREE.Sphere(position, 0.05)
      const intersection = new THREE.Vector3()
      if (raycaster.ray.intersectSphere(markerSphere, intersection)) {
        detectedLocation = location
      }
    })

    setHoveredLocation(detectedLocation)
  }

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    setIsDragging(true)
    setPreviousMousePosition({ x: e.clientX, y: e.clientY })
  }

  const handleMouseUp = () => {
    setIsDragging(false)
  }

  const handleMouseLeave = () => {
    setIsHovering(false)
    setHoveredLocation(null)
    setIsDragging(false)
  }

  const handleMouseWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    e.preventDefault()
    
    const zoomSpeed = 0.1
    const newZoomLevel = Math.max(1.5, Math.min(5, zoomLevel - e.deltaY * 0.001 * zoomSpeed))
    
    setZoomLevel(newZoomLevel)
    
    if (cameraRef.current) {
      cameraRef.current.position.z = newZoomLevel
    }
  }

  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (hoveredLocation) {
      setSelectedLocation(hoveredLocation)
    }
  }

  const handleCloseInfo = () => {
    setSelectedLocation(null)
  }

  return (
    <div 
      ref={containerRef} 
      className="w-full h-full relative"
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => handleMouseLeave()}
      onMouseMove={(e) => handleMouseMove(e)}
      onMouseDown={(e) => handleMouseDown(e)}
      onMouseUp={() => handleMouseUp()}
      onWheel={(e) => handleMouseWheel(e)}
      onClick={(e) => handleClick(e)}
      style={{ cursor: isDragging ? 'grabbing' : (hoveredLocation ? 'pointer' : 'grab') }}
    >
      {/* Location Info Display */}
      {hoveredLocation && !selectedLocation && (
        <div className="absolute top-4 left-1/2 transform -translate-x-1/2 bg-background/90 backdrop-blur-sm border border-border rounded-lg p-4 shadow-lg text-center z-10 min-w-[200px]">
          <div className="font-bold text-foreground text-lg">{hoveredLocation.name}</div>
          <div className="text-sm text-foreground/70 mt-1">{hoveredLocation.description}</div>
        </div>
      )}

      {/* Detailed Location Information */}
      {selectedLocation && (
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-background/95 backdrop-blur-sm border border-border rounded-lg p-6 shadow-lg max-w-md z-10">
          <div className="flex justify-between items-start mb-4">
            <div>
              <div className="font-bold text-foreground text-xl">{selectedLocation.name}</div>
              <div className="text-sm text-foreground/70">{selectedLocation.description}</div>
            </div>
            <button
              onClick={handleCloseInfo}
              className="text-foreground/50 hover:text-foreground transition-colors"
            >
              ×
            </button>
          </div>
          
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <div className="text-foreground/50 mb-1">Population</div>
              <div className="text-foreground font-medium">{selectedLocation.population}</div>
            </div>
            <div>
              <div className="text-foreground/50 mb-1">Founded</div>
              <div className="text-foreground font-medium">{selectedLocation.founded}</div>
            </div>
          </div>

          <div className="mt-4 flex gap-2">
            <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm">
              View Details
            </button>
            <button className="px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors text-sm">
              Contact
            </button>
          </div>
        </div>
      )}

      {/* Zoom Controls */}
      <div className="absolute top-4 right-4 flex flex-col gap-2 z-10">
        <button
          onClick={() => setZoomLevel(prev => Math.max(1.5, prev - 0.5))}
          className="w-10 h-10 bg-background/80 backdrop-blur-sm border border-border rounded-lg flex items-center justify-center hover:bg-background/90 transition-colors text-foreground"
          title="Zoom Out"
        >
          −
        </button>
        <button
          onClick={() => setZoomLevel(prev => Math.min(5, prev + 0.5))}
          className="w-10 h-10 bg-background/80 backdrop-blur-sm border border-border rounded-lg flex items-center justify-center hover:bg-background/90 transition-colors text-foreground"
          title="Zoom In"
        >
          +
        </button>
      </div>

      {/* Instructions */}
      <div className="absolute bottom-4 left-4 bg-background/80 backdrop-blur-sm border border-border rounded-lg p-3 z-10">
        <div className="text-xs text-foreground/70">
          <div className="mb-1">🖱️ Drag to rotate | 🖱️ Wheel to zoom</div>
          <div>📍 Click markers for details</div>
        </div>
      </div>
    </div>
  )
}

export default Globe
