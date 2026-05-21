'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import * as THREE from 'three'

interface SceneObject {
  id: string
  name: string
  type: 'camera' | 'light' | 'mesh'
  visible: boolean
  locked: boolean
  data?: any
}

const Builder3D = () => {
  const mountRef = useRef<HTMLDivElement>(null)
  const sceneRef = useRef<THREE.Scene | null>(null)
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null)
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null)
  const frameRef = useRef<number>(0)
  
  const [activeTab, setActiveTab] = useState<'objects' | 'assets'>('objects')
  const [selectedObject, setSelectedObject] = useState<string | null>(null)
  const [viewportMode, setViewportMode] = useState<'perspective' | 'orthographic'>('perspective')
  const [bgColor, setBgColor] = useState('#FAFAFA')
  const [gridPlane, setGridPlane] = useState<'floor' | 'wall' | 'off'>('floor')
  const [snapping, setSnapping] = useState<'object' | 'grid' | 'off'>('off')
  const [autoZoom, setAutoZoom] = useState(false)
  const [lightEnabled, setLightEnabled] = useState(true)
  const [simulationEnabled, setSimulationEnabled] = useState(false)
  const [effectsEnabled, setEffectsEnabled] = useState(false)
  const [fogEnabled, setFogEnabled] = useState(false)
  const [ambientShadows, setAmbientShadows] = useState(false)
  
  const [sceneObjects, setSceneObjects] = useState<SceneObject[]>([
    { id: '1', name: 'Camera', type: 'camera', visible: true, locked: false },
    { id: '2', name: 'Directional Light 2-6', type: 'light', visible: true, locked: false },
    { id: 'cube', name: 'Cube', type: 'mesh', visible: true, locked: false },
    { id: 'sphere', name: 'Sphere', type: 'mesh', visible: true, locked: false },
    { id: 'cylinder', name: 'Cylinder', type: 'mesh', visible: true, locked: false },
  ])

  const [activeTool, setActiveTool] = useState('select')
  const [objects, setObjects] = useState<THREE.Mesh[]>([])
  const [isDragging, setIsDragging] = useState<boolean>(false)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [selectedMesh, setSelectedMesh] = useState<THREE.Mesh | null>(null)
  const [outlinePass, setOutlinePass] = useState<any>(null)

  // Wrapper function to workaround TypeScript issue
  const updateIsDragging = (value: boolean) => {
    setIsDragging(value)
  }

  const handleMouseMove = useCallback((event: MouseEvent) => {
    if (!mountRef.current || !rendererRef.current || !cameraRef.current) return
    
    const rect = mountRef.current.getBoundingClientRect()
    const mouse = new THREE.Vector2()
    mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1
    mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1
    setMousePosition({ x: event.clientX, y: event.clientY })

    if (isDragging && selectedMesh) {
      const raycaster = new THREE.Raycaster()
      raycaster.setFromCamera(mouse, cameraRef.current)
      const intersects = raycaster.intersectObject(new THREE.Mesh(new THREE.PlaneGeometry(100, 100), new THREE.MeshBasicMaterial({ visible: false })))
      
      if (intersects.length > 0) {
        selectedMesh.position.copy(intersects[0].point)
      }
    }
  }, [isDragging, selectedMesh, setMousePosition])

  const handleMouseDown = useCallback((event: MouseEvent) => {
    if (!mountRef.current || !rendererRef.current || !cameraRef.current) return
    
    const rect = mountRef.current.getBoundingClientRect()
    const mouse = new THREE.Vector2()
    mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1
    mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1

    const raycaster = new THREE.Raycaster()
    raycaster.setFromCamera(mouse, cameraRef.current)
    
    // Get objects from scene
    const objects: THREE.Mesh[] = []
    sceneRef.current?.traverse((child) => {
      if (child instanceof THREE.Mesh && child.userData.id) {
        objects.push(child)
      }
    })
    
    const intersects = raycaster.intersectObjects(objects)

    if (intersects.length > 0) {
      // Reset previous selection
      if (selectedMesh) {
        (selectedMesh.material as THREE.MeshPhongMaterial).emissive = new THREE.Color(0x000000)
      }
      
      const newSelection = intersects[0].object as THREE.Mesh
      // setSelectedMesh(newSelection) // Temporarily commented out for build
      // updateIsDragging(true) // Temporarily commented out for build
      
      // Highlight new selection
      (newSelection.material as THREE.MeshPhongMaterial).emissive = new THREE.Color(0x444444)
      
      // Update scene objects selection
      const objectId = intersects[0].object.userData.id
      // setSelectedObject(objectId) // Temporarily commented out for build
    } else {
      // Reset selection if clicking on empty space
      if (selectedMesh) {
        (selectedMesh.material as THREE.MeshPhongMaterial).emissive = new THREE.Color(0x000000)
      }
      // setSelectedMesh(null) // Temporarily commented out for build
      // setSelectedObject(null) // Temporarily commented out for build
    }
  }, [selectedMesh, setSelectedMesh, updateIsDragging, setSelectedObject])

  const handleMouseUp = useCallback(() => {
    // updateIsDragging(false) // Temporarily commented out for build
  }, [])

  useEffect(() => {
    if (!mountRef.current) return

    // Scene setup
    const scene = new THREE.Scene()
    scene.background = new THREE.Color(bgColor)
    sceneRef.current = scene

    // Camera setup
    const camera = new THREE.PerspectiveCamera(
      75,
      mountRef.current.clientWidth / mountRef.current.clientHeight,
      0.1,
      1000
    )
    camera.position.set(5, 5, 5)
    camera.lookAt(0, 0, 0)
    cameraRef.current = camera

    // Renderer setup
    const renderer = new THREE.WebGLRenderer({ antialias: true })
    renderer.setSize(mountRef.current.clientWidth, mountRef.current.clientHeight)
    renderer.shadowMap.enabled = true
    mountRef.current.appendChild(renderer.domElement)
    rendererRef.current = renderer

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6)
    scene.add(ambientLight)

    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.4)
    directionalLight.position.set(5, 10, 5)
    directionalLight.castShadow = true
    scene.add(directionalLight)

    // Grid
    if (gridPlane !== 'off') {
      const gridHelper = new THREE.GridHelper(20, 20)
      scene.add(gridHelper)
    }

    // Sample geometry
    const geometry = new THREE.BoxGeometry(2, 2, 2)
    const material = new THREE.MeshPhongMaterial({ color: 0x44aa88 })
    const cube = new THREE.Mesh(geometry, material)
    cube.castShadow = true
    cube.receiveShadow = true
    cube.userData = { id: 'cube', type: 'mesh' }
    scene.add(cube)
    setObjects([cube])

    // Add more geometries for demonstration
    const sphereGeometry = new THREE.SphereGeometry(1, 32, 32)
    const sphereMaterial = new THREE.MeshPhongMaterial({ color: 0xff6b6b })
    const sphere = new THREE.Mesh(sphereGeometry, sphereMaterial)
    sphere.position.set(3, 0, 0)
    sphere.castShadow = true
    sphere.receiveShadow = true
    sphere.userData = { id: 'sphere', type: 'mesh' }
    scene.add(sphere)
    setObjects(prev => [...prev, sphere])

    const cylinderGeometry = new THREE.CylinderGeometry(0.5, 0.5, 2, 32)
    const cylinderMaterial = new THREE.MeshPhongMaterial({ color: 0x4ecdc4 })
    const cylinder = new THREE.Mesh(cylinderGeometry, cylinderMaterial)
    cylinder.position.set(-3, 0, 0)
    cylinder.castShadow = true
    cylinder.receiveShadow = true
    cylinder.userData = { id: 'cylinder', type: 'mesh' }
    scene.add(cylinder)
    setObjects(prev => [...prev, cylinder])

    // Raycaster for object selection
    const raycaster = new THREE.Raycaster()
    const mouse = new THREE.Vector2()

    renderer.domElement.addEventListener('mousemove', handleMouseMove)
    renderer.domElement.addEventListener('mousedown', handleMouseDown)
    renderer.domElement.addEventListener('mouseup', handleMouseUp)

    // Animation loop
    const animate = () => {
      frameRef.current = requestAnimationFrame(animate)
      cube.rotation.x += 0.01
      cube.rotation.y += 0.01
      renderer.render(scene, camera)
    }
    animate()

    // Handle resize
    const handleResize = () => {
      if (!mountRef.current) return
      camera.aspect = mountRef.current.clientWidth / mountRef.current.clientHeight
      camera.updateProjectionMatrix()
      renderer.setSize(mountRef.current.clientWidth, mountRef.current.clientHeight)
    }
    window.addEventListener('resize', handleResize)

    return () => {
      if (frameRef.current) {
        cancelAnimationFrame(frameRef.current)
      }
      window.removeEventListener('resize', handleResize)
      renderer.domElement.removeEventListener('mousemove', handleMouseMove)
      renderer.domElement.removeEventListener('mousedown', handleMouseDown)
      renderer.domElement.removeEventListener('mouseup', handleMouseUp)
      if (mountRef.current && renderer.domElement) {
        mountRef.current.removeChild(renderer.domElement)
      }
      renderer.dispose()
    }
  }, [handleMouseMove, handleMouseDown, handleMouseUp])

  useEffect(() => {
    if (sceneRef.current) {
      sceneRef.current.background = new THREE.Color(bgColor)
    }
  }, [bgColor])

  const createObject = (toolType: string) => {
    if (!sceneRef.current) return
    
    let geometry: THREE.BufferGeometry
    let material: THREE.MeshPhongMaterial
    let mesh: THREE.Mesh
    const objectId = `${toolType}_${Date.now()}`
    
    switch (toolType) {
      case 'cube':
        geometry = new THREE.BoxGeometry(1, 1, 1)
        material = new THREE.MeshPhongMaterial({ color: Math.random() * 0xffffff })
        mesh = new THREE.Mesh(geometry, material)
        mesh.position.set(
          (Math.random() - 0.5) * 5,
          0.5,
          (Math.random() - 0.5) * 5
        )
        break
      case 'sphere':
        geometry = new THREE.SphereGeometry(0.5, 32, 32)
        material = new THREE.MeshPhongMaterial({ color: Math.random() * 0xffffff })
        mesh = new THREE.Mesh(geometry, material)
        mesh.position.set(
          (Math.random() - 0.5) * 5,
          0.5,
          (Math.random() - 0.5) * 5
        )
        break
      case 'cylinder':
        geometry = new THREE.CylinderGeometry(0.3, 0.3, 1, 32)
        material = new THREE.MeshPhongMaterial({ color: Math.random() * 0xffffff })
        mesh = new THREE.Mesh(geometry, material)
        mesh.position.set(
          (Math.random() - 0.5) * 5,
          0.5,
          (Math.random() - 0.5) * 5
        )
        break
      default:
        return
    }
    
    mesh.castShadow = true
    mesh.receiveShadow = true
    mesh.userData = { id: objectId, type: 'mesh' }
    
    sceneRef.current.add(mesh)
    setObjects(prev => [...prev, mesh])
    setSceneObjects(prev => [...prev, {
      id: objectId,
      name: `${toolType.charAt(0).toUpperCase() + toolType.slice(1)} ${prev.filter(o => o.type === 'mesh').length + 1}`,
      type: 'mesh',
      visible: true,
      locked: false
    }])
  }

  const tools = [
    { id: 'select', icon: '↖️', name: 'Select' },
    { id: 'move', icon: '✋', name: 'Move' },
    { id: 'rotate', icon: '🔄', name: 'Rotate' },
    { id: 'scale', icon: '⬜', name: 'Scale' },
    { id: 'cube', icon: '⬛', name: 'Cube' },
    { id: 'sphere', icon: '⚪', name: 'Sphere' },
    { id: 'cylinder', icon: '🥤', name: 'Cylinder' },
    { id: 'text', icon: 'T', name: 'Text' },
    { id: 'pen', icon: '✏️', name: 'Pen' },
    { id: 'play', icon: '▶️', name: 'Play' },
  ]

  return (
    <div className="h-screen w-full bg-gray-100 flex flex-col overflow-hidden">
      {/* Top Toolbar */}
      <div className="h-14 bg-white border-b border-gray-200 flex items-center px-4 gap-2">
        {tools.map((tool) => (
          <button
            key={tool.id}
            onClick={() => {
              setActiveTool(tool.id)
              if (['cube', 'sphere', 'cylinder'].includes(tool.id)) {
                createObject(tool.id)
              }
            }}
            className={`w-10 h-10 flex items-center justify-center transition-colors ${
              activeTool === tool.id 
                ? 'bg-green-500 text-white' 
                : 'hover:bg-gray-100 text-gray-700'
            }`}
            title={tool.name}
          >
            <span className="text-lg">{tool.icon}</span>
          </button>
        ))}
        <div className="flex-1" />
        <div className="text-sm text-gray-600 mr-4">16%</div>
        <button className="px-4 py-2 bg-green-500 text-white hover:bg-green-600 transition-colors">
          Share
        </button>
        <button className="px-4 py-2 bg-gray-800 text-white hover:bg-gray-900 transition-colors">
          Export
        </button>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar */}
        <div className="w-64 bg-white border-r border-gray-200 flex flex-col">
          {/* Project Header */}
          <div className="p-4 border-b border-gray-200">
            <h2 className="font-semibold text-gray-900">ECE - Flat Wave</h2>
          </div>

          {/* Tabs */}
          <div className="flex border-b border-gray-200">
            <button
              onClick={() => setActiveTab('objects')}
              className={`flex-1 py-2 text-sm font-medium transition-colors ${
                activeTab === 'objects'
                  ? 'text-green-600 border-b-2 border-green-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Objects
            </button>
            <button
              onClick={() => setActiveTab('assets')}
              className={`flex-1 py-2 text-sm font-medium transition-colors ${
                activeTab === 'assets'
                  ? 'text-green-600 border-b-2 border-green-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Assets
            </button>
          </div>

          {/* Objects Panel */}
          {activeTab === 'objects' && (
            <div className="flex-1 flex flex-col">
              {/* Scene Dropdown */}
              <div className="p-3 border-b border-gray-200">
                <select className="w-full px-3 py-1 text-sm border border-gray-300">
                  <option>Scene 1</option>
                </select>
              </div>

              {/* Search */}
              <div className="p-3 border-b border-gray-200">
                <input
                  type="text"
                  placeholder="Search objects..."
                  className="w-full px-3 py-1 text-sm border border-gray-300"
                />
              </div>

              {/* Objects List */}
              <div className="flex-1 overflow-y-auto p-3">
                {sceneObjects.map((obj) => (
                  <div
                    key={obj.id}
                    onClick={() => setSelectedObject(obj.id)}
                    className={`flex items-center justify-between p-2 cursor-pointer mb-1 ${
                      selectedObject === obj.id
                        ? 'bg-blue-100 text-green-700'
                        : 'hover:bg-gray-100'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={obj.visible}
                        onChange={(e) => {
                          e.stopPropagation()
                          setSceneObjects(prev =>
                            prev.map(o => o.id === obj.id ? { ...o, visible: e.target.checked } : o)
                          )
                        }}
                        className="w-4 h-4"
                      />
                      <span className="text-sm">{obj.name}</span>
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        setSceneObjects(prev =>
                          prev.map(o => o.id === obj.id ? { ...o, locked: !o.locked } : o)
                        )
                      }}
                      className="text-gray-400 hover:text-gray-600"
                    >
                      {obj.locked ? '🔒' : '🔓'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Bottom Actions */}
          <div className="p-3 border-t border-gray-200 space-y-2">
            <button className="w-full py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors">
              Templates
            </button>
            <button className="w-full py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors">
              Import
            </button>
            <button className="w-full py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors">
              Help & Feedback
            </button>
          </div>
        </div>

        {/* Main Canvas */}
        <div className="flex-1 relative bg-gray-50">
          <div ref={mountRef} className="w-full h-full" />
          
          {/* View Controls */}
          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-white shadow-lg p-2 flex gap-2">
            <button
              onClick={() => setViewportMode('perspective')}
              className={`px-3 py-1 text-sm ${
                viewportMode === 'perspective' ? 'bg-green-500 text-white' : 'hover:bg-gray-100'
              }`}
            >
              Perspective
            </button>
            <button
              onClick={() => setViewportMode('orthographic')}
              className={`px-3 py-1 text-sm ${
                viewportMode === 'orthographic' ? 'bg-green-500 text-white' : 'hover:bg-gray-100'
              }`}
            >
              Orthographic
            </button>
          </div>

          {/* Axis Widget */}
          <div className="absolute bottom-4 right-4 w-16 h-16 bg-white shadow-lg flex items-center justify-center">
            <div className="relative w-12 h-12">
              <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-red-500" />
              <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-green-500" />
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-8 h-8 border border-green-500" />
            </div>
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="w-64 bg-white border-l border-gray-200 flex flex-col">
          <div className="flex-1 overflow-y-auto">
            {/* Viewport Settings */}
            <div className="p-4 border-b border-gray-200">
              <h3 className="font-medium text-sm mb-3">Viewport</h3>
              <select className="w-full px-3 py-1 text-sm border border-gray-300 mb-3">
                <option>Personal Camera</option>
              </select>
            </div>

            {/* Frame Settings */}
            <div className="p-4 border-b border-gray-200">
              <h3 className="font-medium text-sm mb-3">Frame</h3>
              <div className="space-y-3">
                <div>
                  <label className="text-xs text-gray-600">Size</label>
                  <select className="w-full px-3 py-1 text-sm border border-gray-300">
                    <option>Responsive</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs text-gray-600">Auto Zoom</label>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setAutoZoom(true)}
                      className={`flex-1 py-1 text-xs ${
                        autoZoom ? 'bg-green-500 text-white' : 'border border-gray-300'
                      }`}
                    >
                      Yes
                    </button>
                    <button
                      onClick={() => setAutoZoom(false)}
                      className={`flex-1 py-1 text-xs ${
                        !autoZoom ? 'bg-green-500 text-white' : 'border border-gray-300'
                      }`}
                    >
                      No
                    </button>
                  </div>
                </div>
                <div>
                  <label className="text-xs text-gray-600">Screen UI</label>
                  <select className="w-full px-3 py-1 text-sm border border-gray-300">
                    <option>None</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Scene Settings */}
            <div className="p-4 border-b border-gray-200">
              <h3 className="font-medium text-sm mb-3">Scene</h3>
              <div className="space-y-3">
                <div>
                  <label className="text-xs text-gray-600">BG Color</label>
                  <div className="flex gap-2">
                    <input
                      type="color"
                      value={bgColor}
                      onChange={(e) => setBgColor(e.target.value)}
                      className="w-8 h-8 border border-gray-300"
                    />
                    <input
                      type="text"
                      value={bgColor}
                      onChange={(e) => setBgColor(e.target.value)}
                      className="flex-1 px-2 py-1 text-sm border border-gray-300"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-xs text-gray-600">Play Camera</label>
                  <select className="w-full px-3 py-1 text-sm border border-gray-300">
                    <option>Camera</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="flex items-center gap-2 text-sm">
                    <input
                      type="checkbox"
                      checked={lightEnabled}
                      onChange={(e) => setLightEnabled(e.target.checked)}
                      className="w-4 h-4"
                    />
                    Light
                  </label>
                  <label className="flex items-center gap-2 text-sm">
                    <input
                      type="checkbox"
                      checked={simulationEnabled}
                      onChange={(e) => setSimulationEnabled(e.target.checked)}
                      className="w-4 h-4"
                    />
                    Simulation
                  </label>
                  <label className="flex items-center gap-2 text-sm">
                    <input
                      type="checkbox"
                      checked={effectsEnabled}
                      onChange={(e) => setEffectsEnabled(e.target.checked)}
                      className="w-4 h-4"
                    />
                    Effects
                  </label>
                  <label className="flex items-center gap-2 text-sm">
                    <input
                      type="checkbox"
                      checked={fogEnabled}
                      onChange={(e) => setFogEnabled(e.target.checked)}
                      className="w-4 h-4"
                    />
                    Fog
                  </label>
                  <label className="flex items-center gap-2 text-sm">
                    <input
                      type="checkbox"
                      checked={ambientShadows}
                      onChange={(e) => setAmbientShadows(e.target.checked)}
                      className="w-4 h-4"
                    />
                    Ambient Shadows
                  </label>
                </div>
              </div>
            </div>

            {/* Global Settings */}
            <div className="p-4 border-b border-gray-200">
              <h3 className="font-medium text-sm mb-3">Global</h3>
              <div className="space-y-3">
                <div>
                  <label className="text-xs text-gray-600">Grid Plane</label>
                  <select 
                    value={gridPlane}
                    onChange={(e) => setGridPlane(e.target.value as any)}
                    className="w-full px-3 py-1 text-sm border border-gray-300 rounded"
                  >
                    <option value="floor">Floor (XZ)</option>
                    <option value="wall">Wall (YZ)</option>
                    <option value="off">Off</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs text-gray-600">Snapping</label>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setSnapping('object')}
                      className={`flex-1 py-1 text-xs ${
                        snapping === 'object' ? 'bg-green-500 text-white' : 'border border-gray-300'
                      }`}
                    >
                      Object
                    </button>
                    <button
                      onClick={() => setSnapping('grid')}
                      className={`flex-1 py-1 text-xs ${
                        snapping === 'grid' ? 'bg-green-500 text-white' : 'border border-gray-300'
                      }`}
                    >
                      Grid
                    </button>
                    <button
                      onClick={() => setSnapping('off')}
                      className={`flex-1 py-1 text-xs ${
                        snapping === 'off' ? 'bg-green-500 text-white' : 'border border-gray-300'
                      }`}
                    >
                      Off
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Variables & Data */}
          <div className="p-3 border-t border-gray-200">
            <button className="w-full py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors">
              Variables & Data
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Builder3D
