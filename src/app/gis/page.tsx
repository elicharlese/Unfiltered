'use client'

import { useState, useRef, useMemo } from 'react'

/* ────────────────────────────────── helpers ─────────────────── */
function cn(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(' ')
}

/* ───────────────────────────────── mock data ───────────────── */
const LAYERS = [
  { id: 'base-map',   label: 'Base Map',       icon: '🗺️',  visible: true,  locked: true  },
  { id: 'route-1',    label: 'Route A - North', icon: '🛤️',  visible: true,  locked: false, route: true },
  { id: 'route-2',    label: 'Route B - South', icon: '🛤️',  visible: false, locked: false, route: true },
  { id: 'waypoints',  label: 'Waypoints',       icon: '📍',  visible: true,  locked: false },
  { id: 'heat-map',   label: 'Traffic Density', icon: '🔥', visible: true,  locked: false },
  { id: 'boundaries', label: 'Territory Lines', icon: '📐',  visible: false, locked: false },
  { id: 'buildings',  label: 'Building Footprints', icon: '🏢', visible: true, locked: false },
  { id: 'satellite',  label: 'Satellite Imagery', icon: '🛰️', visible: false, locked: true },
]

const TOOLS = [
  { id: 'select',   label: 'Select',   icon: '🖱️', shortcut: 'V' },
  { id: 'pan',      label: 'Pan',      icon: '✋', shortcut: 'H' },
  { id: 'zoom-in',  label: 'Zoom In',  icon: '🔍+', shortcut: 'Z' },
  { id: 'zoom-out', label: 'Zoom Out', icon: '🔍−', shortcut: 'X' },
  { id: 'measure',  label: 'Measure',  icon: '📏', shortcut: 'M' },
  { id: 'routing',  label: 'Routing',  icon: '🛤️', shortcut: 'R' },
  { id: 'point',    label: 'Add Point',    icon: '📍', shortcut: 'P' },
  { id: 'line',     label: 'Draw Line',    icon: '📐', shortcut: 'L' },
  { id: 'polygon',  label: 'Draw Polygon', icon: '⬡', shortcut: 'G' },
  { id: 'buffer',   label: 'Buffer Zone',  icon: '◎', shortcut: 'B' },
]

/* ─────────────────────── drawing simulation state ──────────── */
const MOCK_VERTICES: { x: number; y: number }[] = [
  { x: 0.20, y: 0.38 }, { x: 0.30, y: 0.22 }, { x: 0.48, y: 0.18 },
  { x: 0.62, y: 0.28 }, { x: 0.70, y: 0.45 }, { x: 0.58, y: 0.64 },
  { x: 0.40, y: 0.72 }, { x: 0.28, y: 0.58 }, { x: 0.20, y: 0.38 },
]

export default function GISRoute() {
  /* preview overlay state */
  const [activeTool, setActiveTool] = useState('routing')
  const [layers, setLayers] = useState(LAYERS)
  const [routeOpacity, setRouteOpacity] = useState(0.8)
  const [waypointList, setWaypointList] = useState([
    { id: 1, name: 'Depot Alpha',  x: 22, y: 38 },
    { id: 2, name: 'Warehouse B',  x: 30, y: 22 },
    { id: 3, name: 'Distribution', x: 70, y: 45 },
  ])
  const [newWpName, setNewWpName] = useState('')
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 })
  const [scale, setScale] = useState('1 : 25 000')
  const [panelCollapsed, setPanelCollapsed] = useState<'layers' | 'props' | null>(null)

  const canvasRef = useRef<HTMLDivElement>(null)

  /* ── active route layer ── */
  const routeLayer = useMemo(() => layers.find(l => l.id === 'route-1'), [layers])

  /* ── layer toggles ── */
  const toggleLayer = (id: string) => {
    setLayers(prev => prev.map(l =>
      l.id === id && !l.locked ? { ...l, visible: !l.visible } : l
    ))
  }

  /* ── waypoint add ── */
  const addWaypoint = () => {
    if (!newWpName.trim()) return
    setWaypointList(wps => [
      ...wps,
      { id: wps.length + 1, name: newWpName, x: 50, y: 50 },
    ])
    setNewWpName('')
  }

  /* ── mouse tracking on canvas ── */
  const handleCanvasMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = canvasRef.current?.getBoundingClientRect()
    if (!r) return
    setCursorPos({
      x: Math.round(((e.clientX - r.left) / r.width)  * 100) / 100,
      y: Math.round(((e.clientY - r.top ) / r.height) * 100) / 100,
    })
  }

  /* ═══════════════════════════════════════════════════════════
     SVG computations – polygon points into %-coords
  ═══════════════════════════════════════════════════════════ */
  const polygonPoints = MOCK_VERTICES.map(v => `${v.x * 100}% ${v.y * 100}%`).join(' ')
  const routeLinePoints = MOCK_VERTICES
    .slice(0, 5)
    .map(v => `${v.x * 100}% ${v.y * 100}%`)
    .join(', ')

  /* ═══════════════════════════════════════════════════════════
     render
  ═══════════════════════════════════════════════════════════ */
  return (
    <div className="flex flex-col h-screen overflow-hidden bg-background">

      {/* ══ TOP TITLE BAR ══════════════════════════════════ */}
      <div className="flex items-center justify-between px-4 h-9 shrink-0
                      bg-secondary/60 border-b border-border select-none">
        <div className="flex items-center gap-2">
          <span className="text-base">🗺️</span>
          <span className="text-sm font-medium text-foreground">
            GeoRoute Pro — Unfiltered GIS
          </span>
        </div>
        <div className="flex items-center gap-3 text-xs text-muted-foreground">
          <button
            onClick={() => setPanelCollapsed(p =>
              p !== 'layers' ? 'layers' : null
            )}
            className={`hover:text-foreground ${panelCollapsed === 'layers' ? 'text-primary' : ''}`}
          >
            {panelCollapsed === 'layers' ? '▸ Layers' : '◂ Layers'}
          </button>
          <button
            onClick={() => setPanelCollapsed(p =>
              p !== 'props' ? 'props' : null
            )}
            className={`hover:text-foreground ${panelCollapsed === 'props' ? 'text-primary' : ''}`}
          >
            {panelCollapsed === 'props' ? '▸ Props' : '◂ Properties'}
          </button>
          <span className="opacity-50">|</span>
          <span>v 2.4.1</span>
        </div>
      </div>

      {/* ══ TOOL BAR ═══════════════════════════════════════ */}
      <div className="flex items-center gap-1 px-3 h-11 shrink-0 border-b border-border
                      bg-card/70 backdrop-blur-sm select-none">

        {/* ── navigation group ── */}
        <div className="flex items-center gap-0.5 pr-2 mr-2 border-r border-border/50">
          {TOOLS.slice(0, 5).map(t => (
            <button
              key={t.id}
              onClick={() => setActiveTool(t.id)}
              title={`${t.label} (${t.shortcut})`}
              className={cn(
                'flex flex-col items-center justify-center gap-0.5 px-2.5 py-1 rounded-apple text-[10px]',
                'transition-colors duration-150 w-12 h-[38px]',
                activeTool === t.id
                  ? 'bg-primary/20 text-primary'
                  : 'text-muted-foreground hover:bg-border/40 hover:text-foreground',
              )}
            >
              <span className="text-sm leading-none">{t.icon}</span>
              <span className="leading-none">{t.label}</span>
            </button>
          ))}
        </div>

        {/* ── draw group ── */}
        <div className="flex items-center gap-0.5 pr-2 mr-2 border-r border-border/50">
          {TOOLS.slice(5, 10).map(t => (
            <button
              key={t.id}
              onClick={() => setActiveTool(t.id)}
              title={`${t.label} (${t.shortcut})`}
              className={cn(
                'flex flex-col items-center justify-center gap-0.5 px-2.5 py-1 rounded-apple text-[10px]',
                'transition-colors duration-150 w-12 h-[38px]',
                activeTool === t.id
                  ? 'bg-primary/20 text-primary'
                  : 'text-muted-foreground hover:bg-border/40 hover:text-foreground',
              )}
            >
              <span className="text-sm leading-none">{t.icon}</span>
              <span className="leading-none">{t.label}</span>
            </button>
          ))}
        </div>

        {/* ── active tool indicator ── */}
        <div className="ml-auto flex items-center gap-2">
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            {TOOLS.find(t => t.id === activeTool)?.label}
          </div>
        </div>
      </div>

      {/* ══ MAIN AREA ════════════════════════════════════════ */}
      <div className="flex flex-1 overflow-hidden">

        {/* ── LAYERS PANEL (left) ── */}
        <div
          className={cn(
            'flex flex-col border-r border-border bg-card/40 backdrop-blur-sm select-none',
            'transition-[width] duration-200 ease-in-out',
            panelCollapsed === 'layers' ? 'w-0 overflow-hidden !border-r-0' : 'w-56 shrink-0',
          )}
        >
          {/* panel header */}
          <div className="flex items-center justify-between px-3 h-9 shrink-0
                          border-b border-border bg-secondary/30 text-xs font-medium text-muted-foreground uppercase tracking-wider">
            <span>Layers &amp; Routing</span>
            <button
              onClick={() => setLayers(l => l.map(l =>
                l.id === 'route-1' || l.id === 'waypoints' || l.id === 'heat-map'
                  ? { ...l, visible: true }
                  : l
              ))}
              className="hover:text-foreground transition-colors"
              title="Show routing components"
            >
              ▶
            </button>
          </div>

          {/* layer tree */}
          <div className="flex-1 overflow-y-auto py-1">
            {layers.map(layer => (
              <LayerRow key={layer.id} layer={layer} onToggle={toggleLayer} />
            ))}
          </div>

          {/* routing card */}
          <div className="mx-2 mb-2 p-2.5 rounded-lg bg-primary/8 border border-primary/20 text-xs">
            <div className="flex items-center gap-1.5 mb-2">
              <span>🛤️</span>
              <span className="font-medium text-foreground">Route A — Active</span>
              <span className="ml-auto w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse shrink-0" />
            </div>
            <div className="flex gap-2 mb-2">
              <button
                onClick={() => {
                  setLayers(l => l.map(l =>
                    l.id === 'route-1' ? { ...l, visible: !l.visible } : l
                  ))
                  setRouteOpacity(o => o === 0 ? 0.8 : 0)
                }}
                className="flex-1 h-6 rounded border border-border text-xs
                           hover:bg-border/40 transition-colors"
              >
                {routeOpacity === 0 ? 'Show Route' : 'Hide Route'}
              </button>
              <button className="flex-1 h-6 rounded border border-border text-xs
                                 hover:bg-border/40 transition-colors">
                Edit
              </button>
            </div>

            <div className="space-y-1">
              {waypointList.map(wp => (
                <WpRow
                  key={wp.id}
                  wp={wp}
                  onRemove={id =>
                    setWaypointList(wps => wps.filter(w => w.id !== id))
                  }
                />
              ))}
            </div>

            <div className="mt-2 flex gap-1">
              <input
                value={newWpName}
                onChange={e => setNewWpName(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && addWaypoint()}
                placeholder="Add waypoint…"
                className="flex-1 min-w-0 h-6 px-2 rounded border border-border
                           bg-background text-xs text-foreground
                           focus:outline-none focus:ring-1 focus:ring-primary/40"
              />
              <button
                onClick={addWaypoint}
                className="h-6 px-2.5 rounded bg-primary text-white text-xs
                           font-medium hover:bg-primary/80 transition-colors shrink-0"
              >
                + Add
              </button>
            </div>
          </div>
        </div>

        {/* ── CANVAS ── */}
        <div
          ref={canvasRef}
          onMouseMove={handleCanvasMove}
          className="flex-1 relative bg-[url('data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22200%22 height=%22200%22><line x1=%22200%22 y1=%220%22 x2=%220%22 y2=%220%22 stroke=%22%23e5e7eb%22 stroke-width=%220.5%22 stroke-dasharray=%224%204%22/><line x1=%220%22 y1=%22200%22 x2=%220%22 y2=%220%22 stroke=%22%23e5e7eb%22 stroke-width=%220.5%22 stroke-dasharray=%224%204%22/></svg>')] dark:bg-[url('data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22200%22 height=%22200%22><line x1=%22200%22 y1=%220%22 x2=%220%22 y2=%220%22 stroke=%22%23234d2b%22 stroke-width=%220.5%22 stroke-dasharray=%224%204%22/><line x1=%220%22 y1=%22200%22 x2=%220%22 y2=%220%22 stroke=%22%23234d2b%22 stroke-width=%220.5%22 stroke-dasharray=%224%204%22/></svg>')] bg-[length:160px_160px] cursor-crosshair overflow-hidden">

          {/* ── simulated map context ── */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">

            {/* land masses – dark green-ish blocks */}
            {[
              'M10 20 Q18 12,28 18 T48 22 Q60 20,72 28 T88 24 Q92 30,88 40 T80 55 Q90 65,80 72 T65 78 Q56 85,48 78 T32 82 Q22 85,18 76 T8 62 Q4 50,10 40 T10 20Z',
              'M30 55 Q36 50,42 54 T58 52 Q65 56,62 65 T52 72 Q44 76,36 70 T30 55Z',
            ].map((d, i) => (
              <path key={i} d={d} fill="var(--muted)" opacity="0.12" />
            ))}

            {/* water bodies */}
            <path d="M2 68 Q12 72,22 66 T40 72 Q50 70,58 74 T78 68 Q84 64,80 56 T88 50 Q72 62,58 56 T38 58 Q22 62,10 56 T2 68Z"
                  fill="var(--accent)" opacity="0.06" />

            {/* heatmap grid */}
            {[...Array(12)].map((_, i) => (
              [...Array(8)].map((_, j) => {
                const intensity = Math.random() * 0.3
                return (
                  <rect
                    key={`hm-${i}-${j}`}
                    x={8 + i * 7}
                    y={15 + j * 9}
                    width="6.5"
                    height="8"
                    rx="1"
                    fill={intensity > 0.2 ? 'var(--accent)' : 'var(--border)'}
                    opacity={intensity}
                  />
                )
              })
            ))}

            {/* building blocks */}
            {[
              [14,30,3,2],[20,28,1,3],[65,48,3,2],[72,42,1,2],[25,60,2,2],[68,65,2,1],
            ].map(([bx,by,bw,bh], i) => (
              <rect
                key={`bld-${i}`}
                x={bx - bw / 2}
                y={by}
                width={bw}
                height={bh}
                rx="0.4"
                fill="var(--muted)"
                opacity="0.35"
              />
            ))}

            {/* ── ACTIVE ROUTE polygon (filled) ── */}
            {routeOpacity > 0 && (
              <>
                <polygon
                  points={polygonPoints}
                  fill="var(--primary)"
                  opacity={routeOpacity * 0.18}
                  stroke="var(--primary)"
                  strokeWidth="0.4"
                  strokeDasharray="0"
                  vectorEffect="non-scaling-stroke"
                />
                {/* route line (first 5 vertices) */}
                <polyline
                  points={polygonPoints
                    .split(' ')
                    .slice(0, 5)
                    .join(' ')
                  }
                  fill="none"
                  stroke="var(--primary)"
                  strokeWidth="0.7"
                  strokeLinejoin="round"
                  opacity={routeOpacity}
                  vectorEffect="non-scaling-stroke"
                />
                {/* direction arrows */}
                {MOCK_VERTICES.slice(0, 4).map((v, i) => {
                  const nxt = MOCK_VERTICES[i + 1]
                  if (!nxt) return null
                  const mx = (v.x + nxt.x) / 2
                  const my = (v.y + nxt.y) / 2
                  const angle = Math.atan2((nxt.y - v.y), (nxt.x - v.x)) * 180 / Math.PI
                  return (
                    <polygon
                      key={`arr-${i}`}
                      points={`${mx*100-0.6}%,${my*100-0.3}% ${mx*100}%,${my*100+0.3}% ${mx*100+0.6}%,${my*100-0.3}%`}
                      fill="var(--primary)"
                      opacity={routeOpacity}
                      transform={`rotate(${angle}, ${mx*100}%, ${my*100}%) translate(0, -50%) scale(1.4)`}
                    />
                  )
                })}
                {/* vertices */}
                {MOCK_VERTICES.map((v, i) => (
                  <circle
                    key={`vtx-${i}`}
                    cx={v.x * 100}
                    cy={v.y * 100}
                    r="0.7"
                    fill="var(--primary)"
                    opacity={routeOpacity * 0.9}
                  />
                ))}
              </>
            )}

            {/* ── waypoint markers ── */}
            {layers.find(l => l.id === 'waypoints')?.visible && waypointList.map(wp => (
              <g key={`wp-${wp.id}`} transform={`translate(${wp.x}, ${wp.y})`}>
                <circle r="1.3" fill="var(--accent)" opacity="0.8" />
                <circle r="0.6" fill="white" />
                {/* ring on hover */}
                <circle r="2" fill="none" stroke="var(--accent)" strokeWidth="0.2"
                  opacity="0.4"
                  className="animate-[ping_1.5s_ease-in-out_infinite]" />
              </g>
            ))}
          </svg>

          {/* ── compass rose ── */}
          <div className="absolute top-4 right-4 w-14 h-14 rounded-full
                          bg-card/80 backdrop-blur-md border border-border
                          flex items-center justify-center shadow-apple">
            <svg viewBox="0 0 40 40" className="w-10 h-10 text-muted-foreground">
              <path d="M20 4 L23 16 L20 14 L17 16 Z" fill="var(--foreground)" />
              <path d="M20 36 L23 24 L20 26 L17 24 Z" fill="var(--border)" />
              <path d="M4 20 L16 17 L14 20 L16 23 Z" fill="var(--border)" />
              <path d="M36 20 L24 17 L26 20 L24 23 Z" fill="var(--border)" />
              <circle cx="20" cy="20" r="1.5" fill="var(--primary)" />
              <text x="20" y="9" textAnchor="middle" fontSize="5" fill="var(--foreground)" fontWeight="bold">N</text>
            </svg>
          </div>

          {/* ── scale bar ── */}
          <div className="absolute bottom-4 right-4 flex flex-col items-end gap-1">
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md
                            bg-card/80 backdrop-blur-md border border-border text-[11px] text-muted-foreground">
              <div className="flex items-center gap-0.5">
                {[0,1,2,3,4].map(i => (
                  <span
                    key={i}
                    className="w-[18px] h-1.5 bg-foreground/40"
                    style={{ opacity: i === 4 ? 0 : undefined }}
                  />
                ))}
              </div>
              <span>≈ 500 m</span>
            </div>
          </div>

          {/* ── coordinate HUD (top-left) ── */}
          <div className="absolute top-3 left-3 flex flex-col gap-1">
            <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-md
                            bg-card/85 backdrop-blur-md border border-border text-[11px] text-muted-foreground font-mono">
              <svg className="w-3 h-3 text-muted-foreground" viewBox="0 0 16 16" fill="currentColor">
                <path d="M8 1A4 4 0 0 0 4 5c0 2.5 1.5 4.5 4 6.09V14H6a1 1 0 100 2h4a1 1 0 100-2H12v-2.91C16.5 9.5 18 7.5 18 5a4 4 0 0 0-4-4" />
              </svg>
              <span>EPSG:3857</span>
            </div>
            <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-md
                            bg-card/85 backdrop-blur-md border border-border text-[11px] font-mono">
              <span className="text-muted-foreground">COORD</span>
              <span className="text-foreground">{cursorPos.x.toFixed(4)}°E</span>
              <span className="text-foreground">{cursorPos.y.toFixed(4)}°N</span>
            </div>
          </div>

          {/* ── zoom controls (right) ── */}
          <div className="absolute right-3 top-1/2 -translate-y-1/2 flex flex-col gap-0.5">
            {[
              { label: '+', action: () => {} },
              { label: '−', action: () => {} },
            ].map((btn, i) => (
              <button
                key={i}
                onClick={btn.action}
                className="w-8 h-8 rounded-md bg-card/85 backdrop-blur-md border border-border
                           flex items-center justify-center text-sm text-muted-foreground
                           hover:text-foreground hover:bg-card transition-colors"
              >
                {btn.label}
              </button>
            ))}
            <button className="w-8 h-8 rounded-md bg-card/85 backdrop-blur-md border border-border
                              flex items-center justify-center text-xs text-muted-foreground
                              hover:text-foreground hover:bg-card transition-colors font-mono">
              ⊙
            </button>
          </div>

          {/* ── empty-state overlay when no routing layer ── */}
          {!routeLayer?.visible && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="px-8 py-4 rounded-xl bg-card/80 backdrop-blur-md border border-border shadow-apple">
                <p className="text-sm text-muted-foreground">
                  Showing layer preview — enable an active route in the Layers panel to begin routing
                </p>
              </div>
            </div>
          )}
        </div>

        {/* ── PROPERTIES PANEL (right) ── */}
        <div
          className={cn(
            'flex flex-col border-l border-border bg-card/40 backdrop-blur-sm transition-[width] duration-200 ease-in-out',
            panelCollapsed === 'props' ? 'w-0 overflow-hidden !border-l-0' : 'w-60 shrink-0',
          )}
        >
          {/* panel header */}
          <div className="flex items-center justify-between px-3 h-9 shrink-0
                          border-b border-border bg-secondary/30 text-xs font-medium text-muted-foreground uppercase tracking-wider">
            <span>Properties</span>
            <button
              onClick={() => setLayers(l => l.map(l =>
                l.id === 'waypoints' || l.id === 'buildings' || l.id === 'boundaries'
                  ? { ...l, visible: true }
                  : l
              ))}
              className="hover:text-foreground transition-colors"
              title="Show layer components"
            >
              ▶
            </button>
          </div>

          {/* ── route a properties ── */}
          <div className="p-3 border-b border-border/60">
            <h3 className="text-xs font-semibold text-foreground uppercase tracking-wider mb-2">Route A – North</h3>
            <PropRow label="Status" value="Active"   ok />
            <PropRow label="Distance" value="24.3 km" />
            <PropRow label="Est. Duration" value="18 min" />
            <PropRow label="Efficiency" value="87 %"   ok />
            <PropSlider label="Opacity" value={routeOpacity}
                        onChange={setRouteOpacity} />
            <PropSelect label="Routing Profile" options={['Car', 'Cycling', 'Walk', 'Heavy Truck']} />
            <PropSelect label="Avoid" options={['Tolls', 'Ferries', 'Traffic']} />
          </div>

          {/* ── waypoint properties ── */}
          <div className="p-3 border-b border-border/60">
            <h3 className="text-xs font-semibold text-foreground uppercase tracking-wider mb-2">Waypoints</h3>
            {waypointList.map(wp => (
              <div key={wp.id} className="flex items-center justify-between py-1 px-1 rounded
                                           hover:bg-border/30 transition-colors group">
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <span className="w-5 h-5 rounded-full bg-primary/20 text-primary flex items-center justify-center text-[10px] font-bold">
                    {wp.id}
                  </span>
                  <span className="text-foreground">{wp.name}</span>
                </div>
                <button
                  onClick={() => setWaypointList(wps => wps.filter(w => w.id !== wp.id))}
                  className="text-muted-foreground hover:text-destructive opacity-0 group-hover:opacity-100 transition-[opacity] text-[10px] leading-none"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>

          {/* ── visible layers info ── */}
          <div className="p-3 flex-1 overflow-y-auto">
            <h3 className="text-xs font-semibold text-foreground uppercase tracking-wider mb-2">Layer Visibility</h3>
            <div className="space-y-1">
              {layers.filter(l => l.visible).map(l => (
                <div key={l.id} className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <span>{l.icon}</span>
                  <span>{l.label}</span>
                </div>
              ))}
            </div>
            <div className="mt-3 pt-2 border-t border-border/60 space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-muted-foreground">Total Layers</span>
                <span className="text-foreground font-mono">{layers.length}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-muted-foreground">Visible</span>
                <span className="text-foreground font-mono">
                  {layers.filter(l => l.visible).length}
                </span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-muted-foreground">Scale</span>
                <span className="text-foreground font-mono">{scale}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ══ STATUS BAR ════════════════════════════════════════ */}
      <div className="flex items-center justify-between h-7 shrink-0 px-4
                      bg-secondary/80 border-t border-border text-[11px]
                      text-muted-foreground select-none">
        <div className="flex items-center gap-5">
          <StatusTag icon="🔋" label="Online" green />
          <StatusTag icon="📡" label="GPS OK" green />
          <span>EPSG:3857</span>
          <span>Scale — {scale}</span>
          <span>Canvas — 1920 × 1080</span>
          <span className="font-mono">
            Cursor 📍 {cursorPos.x.toFixed(4)}°E, {cursorPos.y.toFixed(4)}°N
          </span>
        </div>
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1">
            Layers: {layers.filter(l => l.visible).length} / {layers.length}
          </span>
          <span>
            Waypoints: {waypointList.length}
          </span>
          <span className={routeLayer?.visible ? 'text-green-500' : 'text-muted-foreground'}>
            ● Routing {routeLayer?.visible ? 'Active' : 'Idle'}
          </span>
        </div>
      </div>
    </div>
  )
}

/* ───────────────────────────────── sub-components ──────────────────────────── */

function LayerRow({
                     layer,
                     onToggle,
                   }: {
  layer: typeof LAYERS[number]
  onToggle: (id: string) => void
}) {
  return (
    <button
      onClick={() => onToggle(layer.id)}
      disabled={layer.locked}
      className={cn(
        'flex items-center gap-2 w-full px-3 py-1.5 text-xs transition-colors',
        layer.visible
          ? 'text-foreground'
          : 'text-muted-foreground opacity-55',
        layer.locked
          ? 'cursor-not-allowed opacity-80'
          : 'cursor-pointer hover:bg-border/30',
        layer.route && 'bg-primary/5 border-l-2 border-primary pl-2',
      )}
    >
      <span className="text-sm opacity-70 pointer-events-none">{layer.icon}</span>
      <span className="flex-1 text-left truncate pointer-events-none">{layer.label}</span>
      <span className="pointer-events-none">
        {layer.visible
          ? (layer.locked
            ? '◎'
            : <svg viewBox="0 0 16 16" className="w-3.5 h-3.5 text-foreground" fill="currentColor">
              <path d="M8 1a7 7 0 100 14A7 7 0 008 1zm0 13A6 6 0 112 8a6 6 0 018 0z" />
              <path d="M8 4a1 1 0 011 1v4.586l2.707 2.707a1 1 0 01-1.414 1.414l-3-3A1 1 0 018 9V5a1 1 0 011-1z" />
            </svg>
          )
          : <svg viewBox="0 0 16 16" className="w-3.5 h-3.5 text-muted-foreground" fill="currentColor">
            <path d="M2 4.5A3.5 3.5 0 015.5 1h5A3.5 3.5 0 0114 4.5v7a3.5 3.5 0 01-3.5 3.5h-5A3.5 3.5 0 012 11.5v-7z" />
            <path d="M8 1C4.134 1 1 4.134 1 8s3.134 7 7 7 7-3.134 7-7-3.134-7-7-7zm0 13C5.238 14 2 10.762 2 7S5.238 0 8 0s6 3.238 6 7-3.238 7-6 7z" opacity=".3" />
            <path d="M8 4a1 1 0 011 1v3.586l2.707 2.707a1 1 0 01-1.414 1.414l-3-3A1 1 0 018 8V5a1 1 0 011-1z" />
          </svg>
        }
      </span>
    </button>
  )
}

function PropRow({ label, value, ok }: { label: string; value: string; ok?: boolean }) {
  return (
    <div className="flex items-center justify-between py-0.5 text-[11px]">
      <span className="text-muted-foreground">{label}</span>
      <span className={cn(
        'font-mono',
        ok ? 'text-green-500' : 'text-foreground',
      )}>
        {value}
      </span>
    </div>
  )
}

function PropSlider({
                      label,
                      value,
                      onChange,
                    }: {
  label: string
  value: number
  onChange: (v: number) => void
}) {
  return (
    <div className="flex flex-col gap-1 py-1">
      <div className="flex justify-between text-[11px]">
        <span className="text-muted-foreground">{label}</span>
        <span className="font-mono text-foreground">{Math.round(value * 100)}%</span>
      </div>
      <input
        type="range"
        min="0" max="1" step="0.05"
        value={value}
        onChange={e => onChange(parseFloat(e.target.value))}
        className="w-full h-1 rounded appearance-none accent-primary cursor-pointer bg-border"
      />
    </div>
  )
}

function PropSelect({
                      label,
                      options,
                    }: {
  label: string
  options: string[]
}) {
  return (
    <div className="flex flex-col gap-1 py-0.5">
      <label className="text-[11px] text-muted-foreground">{label}</label>
      <select
        className="h-6 px-2 rounded border border-border bg-background text-xs text-foreground
                   focus:outline-none focus:ring-1 focus:ring-primary/40 cursor-pointer"
      >
        {options.map(o => <option key={o}>{o}</option>)}
      </select>
    </div>
  )
}

function WpRow({
                 wp,
                 onRemove,
               }: {
  wp: { id: number; name: string; x: number; y: number }
  onRemove: (id: number) => void
}) {
  return (
    <div className="flex items-center gap-1.5 py-0.5 px-1 rounded
                    hover:bg-border/30 transition-colors group cursor-default">
      <span className="w-4 h-4 rounded-full bg-primary/20 text-primary flex items-center justify-center text-[9px] font-bold">
        {wp.id}
      </span>
      <span className="flex-1 text-xs text-foreground truncate">{wp.name}</span>
      <span className="text-[10px] text-muted-foreground font-mono">
        {wp.x},{wp.y}
      </span>
      <button
        onClick={() => onRemove(wp.id)}
        className="text-muted-foreground hover:text-destructive opacity-0 group-hover:opacity-100
                   transition-[opacity] text-[10px] leading-none"
      >
        ✕
      </button>
    </div>
  )
}

function StatusTag({ icon, label, green }: { icon: string; label: string; green?: boolean }) {
  return (
    <span className="flex items-center gap-1">
      <span>{icon}</span>
      <span className={green ? 'text-green-500' : ''}>{label}</span>
    </span>
  )
}
