import { useState, useEffect, useCallback } from 'react'
import { MapContainer, TileLayer, Polygon, Marker, Popup, useMap, Circle } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

// Fix default marker icons for Vite/Webpack
delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
})

// ── DATA ──────────────────────────────────────────────────────────────────────
// Strict schema: id, geometry, area_name, tp_scheme, project_count,
//                infra_score, traffic_score, zoning, approvals
const ZONES = [
  { id:'z1', area_name:'Satellite / Prahlad Nagar', tp_scheme:'TP-45', project_count:48, infra_score:88,
    traffic_score:72, zoning:'Residential-Commercial Mix', approvals:44,
    geometry:[[23.030,72.520],[23.030,72.565],[22.995,72.565],[22.995,72.520]],
    color:'#3b82f6', status:'Prime', price:'₹7,200', trend:'+8.1%' },
  { id:'z2', area_name:'SG Road / Bodakdev', tp_scheme:'TP-38', project_count:62, infra_score:82,
    traffic_score:55, zoning:'Commercial-High Density', approvals:58,
    geometry:[[23.068,72.490],[23.068,72.540],[23.035,72.540],[23.035,72.490]],
    color:'#10b981', status:'Stable', price:'₹6,800', trend:'+5.4%' },
  { id:'z3', area_name:'Thaltej / Shilaj', tp_scheme:'TP-62', project_count:35, infra_score:65,
    traffic_score:88, zoning:'Residential-Low Density', approvals:28,
    geometry:[[23.098,72.460],[23.098,72.505],[23.060,72.505],[23.060,72.460]],
    color:'#ef4444', status:'Alert', price:'₹5,900', trend:'+18.3%' },
  { id:'z4', area_name:'Navrangpura / Ambawadi', tp_scheme:'TP-12', project_count:28, infra_score:91,
    traffic_score:68, zoning:'Mixed-Use Premium', approvals:26,
    geometry:[[23.052,72.550],[23.052,72.595],[23.025,72.595],[23.025,72.550]],
    color:'#8b5cf6', status:'Prime', price:'₹8,100', trend:'+3.2%' },
  { id:'z5', area_name:'Chandkheda / Motera', tp_scheme:'TP-71', project_count:41, infra_score:58,
    traffic_score:45, zoning:'Residential-Mid Density', approvals:33,
    geometry:[[23.150,72.570],[23.150,72.625],[23.110,72.625],[23.110,72.570]],
    color:'#f97316', status:'Oversupply', price:'₹4,200', trend:'-1.2%' },
  { id:'z6', area_name:'Bopal / South Bopal', tp_scheme:'TP-55', project_count:29, infra_score:72,
    traffic_score:38, zoning:'Residential-Suburban', approvals:25,
    geometry:[[23.010,72.450],[23.010,72.500],[22.975,72.500],[22.975,72.450]],
    color:'#14b8a6', status:'Growing', price:'₹4,800', trend:'+6.8%' },
  { id:'z7', area_name:'GIFT City / Gandhinagar', tp_scheme:'TP-SEZ-01', project_count:18, infra_score:95,
    traffic_score:30, zoning:'SEZ-Premium', approvals:18,
    geometry:[[23.190,72.668],[23.190,72.718],[23.152,72.718],[23.152,72.668]],
    color:'#a855f7', status:'Premium', price:'₹9,400', trend:'+14.2%' },
]

const PROJECTS = [
  { id:'p1', name:'Safal Parisar Block C', lat:23.015, lng:72.545, status:'Ready', fsi:2.7, approval:'Approved', zone_id:'z1', type:'approved' },
  { id:'p2', name:'Savvy Swaraj Heights', lat:23.048, lng:72.508, status:'Under Construction', fsi:3.0, approval:'Approved', zone_id:'z2', type:'construction' },
  { id:'p3', name:'Arvind Uplands Phase 2', lat:23.080, lng:72.482, status:'Under Construction', fsi:2.5, approval:'Approved', zone_id:'z3', type:'construction' },
  { id:'p4', name:'GIFT Emerald Towers', lat:23.170, lng:72.690, status:'Pre-Launch', fsi:4.0, approval:'Under Review', zone_id:'z7', type:'approved' },
  { id:'p5', name:'Pride Bopal Residency', lat:22.990, lng:72.472, status:'Ready', fsi:2.2, approval:'Approved', zone_id:'z6', type:'approved' },
  { id:'p6', name:'Adani Shantigram East', lat:23.120, lng:72.595, status:'Under Construction', fsi:2.8, approval:'Approved', zone_id:'z5', type:'construction' },
]

const LAYER_GROUPS = [
  { id:'planning', label:'Planning', icon:'layers', items:[
    { id:'tp_schemes', label:'TP Schemes', color:'#6366f1' },
    { id:'zoning', label:'Zoning Overlay', color:'#8b5cf6' },
  ]},
  { id:'infrastructure', label:'Infrastructure', icon:'alt_route', items:[
    { id:'roads', label:'Major Roads', color:'#94a3b8' },
    { id:'transport', label:'Public Transport', color:'#0ea5e9' },
    { id:'schools', label:'Schools / Hospitals', color:'#22c55e' },
  ]},
  { id:'projects', label:'Projects', icon:'apartment', items:[
    { id:'approved', label:'Approved Projects', color:'#10b981' },
    { id:'construction', label:'Under Construction', color:'#f59e0b' },
  ]},
  { id:'analytics', label:'Analytics', icon:'analytics', items:[
    { id:'traffic_heat', label:'Traffic Heatmap', color:'#ef4444' },
    { id:'infra_heat', label:'Infrastructure Score', color:'#3b82f6' },
  ]},
]

// Simulated road/infrastructure markers for Ahmedabad
const INFRA_POINTS = [
  { id:'s1', lat:23.023, lng:72.535, type:'schools', icon:'school', label:'DPS Satellite' },
  { id:'s2', lat:23.045, lng:72.518, type:'schools', icon:'local_hospital', label:'Sterling Hospital' },
  { id:'s3', lat:23.082, lng:72.495, type:'transport', icon:'directions_bus', label:'BRTS Thaltej' },
  { id:'s4', lat:23.062, lng:72.525, type:'transport', icon:'directions_bus', label:'AMTS Bodakdev' },
]

// ── HELPERS ───────────────────────────────────────────────────────────────────
function ScoreBar({ score, color = '#3b82f6' }) {
  return (
    <div className="flex items-center gap-2">
      <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
        <div className="h-2 rounded-full transition-all duration-500" style={{ width:`${score}%`, backgroundColor: color }} />
      </div>
      <span className="text-xs font-black text-gray-700 w-8 text-right">{score}</span>
    </div>
  )
}

function MiniChart({ data, label }) {
  const max = Math.max(...data.map(d => d.v))
  return (
    <div>
      <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">{label}</p>
      <div className="flex items-end gap-1.5 h-16">
        {data.map(d => (
          <div key={d.y} className="flex flex-col items-center gap-0.5 flex-1">
            <div className="bg-blue-900 w-full rounded-t transition-all hover:bg-blue-700"
              style={{ height: `${(d.v / max) * 100}%` }} title={`${d.y}: ${d.v}`} />
            <span className="text-[9px] text-gray-400 font-bold">{String(d.y).slice(2)}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

// Component to handle map resets and programmatic controls
function MapController({ resetTrigger }) {
  const map = useMap()
  useEffect(() => {
    if (resetTrigger > 0) {
      map.setView([23.033, 72.563], 12, { animate: true })
    }
  }, [resetTrigger, map])
  return null
}

// Custom icon factory
function makeIcon(color) {
  return L.divIcon({
    className: '',
    html: `<div style="width:14px;height:14px;background:${color};border:2px solid white;border-radius:50%;box-shadow:0 2px 6px rgba(0,0,0,0.35)"></div>`,
    iconSize: [14, 14],
    iconAnchor: [7, 7],
  })
}

// ── MAIN COMPONENT ────────────────────────────────────────────────────────────
export default function GISMap() {
  const [activeLayers, setActiveLayers] = useState(['tp_schemes','approved','construction'])
  const [expandedGroups, setExpandedGroups] = useState(['planning','projects'])
  const [selectedZone, setSelectedZone] = useState(null)
  const [selectedProject, setSelectedProject] = useState(null)
  const [compareMode, setCompareMode] = useState(false)
  const [compareZones, setCompareZones] = useState([])
  const [searchQuery, setSearchQuery] = useState('')
  const [filterStatus, setFilterStatus] = useState('All')
  const [filterArea, setFilterArea] = useState('All')
  const [resetTrigger, setResetTrigger] = useState(0)
  const [mapState, setMapState] = useState('idle') // idle | loading | error

  const toggleLayer = (id) => setActiveLayers(p => p.includes(id) ? p.filter(x=>x!==id) : [...p, id])
  const toggleGroup = (id) => setExpandedGroups(p => p.includes(id) ? p.filter(x=>x!==id) : [...p, id])

  const handleZoneClick = useCallback((zone) => {
    if (compareMode) {
      setCompareZones(prev => {
        if (prev.find(z => z.id === zone.id)) return prev
        if (prev.length >= 2) return [prev[1], zone]
        return [...prev, zone]
      })
      return
    }
    setSelectedProject(null)
    setSelectedZone(zone)
  }, [compareMode])

  const handleProjectClick = (proj) => {
    if (compareMode) return
    setSelectedZone(null)
    setSelectedProject(proj)
  }

  const handleReset = () => {
    setSelectedZone(null)
    setSelectedProject(null)
    setCompareZones([])
    setSearchQuery('')
    setFilterStatus('All')
    setFilterArea('All')
    setResetTrigger(t => t + 1)
  }

  // Zone opacity based on active layers
  const getZoneOpacity = (zone) => {
    if (activeLayers.includes('infra_heat')) return 0.65
    if (activeLayers.includes('traffic_heat')) return 0.55
    return 0.35
  }

  // Traffic color overlay: red = high traffic
  const getZoneColor = (zone) => {
    if (activeLayers.includes('traffic_heat')) {
      const t = zone.traffic_score
      if (t >= 80) return '#ef4444'
      if (t >= 60) return '#f97316'
      return '#22c55e'
    }
    if (activeLayers.includes('infra_heat')) {
      const s = zone.infra_score
      if (s >= 85) return '#1d4ed8'
      if (s >= 70) return '#3b82f6'
      return '#93c5fd'
    }
    return zone.color
  }

  const filteredProjects = PROJECTS.filter(p => {
    const matchSearch = !searchQuery || p.name.toLowerCase().includes(searchQuery.toLowerCase())
    const matchStatus = filterStatus === 'All' || p.status === filterStatus
    const matchZone = filterArea === 'All' || ZONES.find(z=>z.id===p.zone_id)?.area_name.startsWith(filterArea.split(' ')[0])
    return matchSearch && matchStatus && matchZone
  })

  const closedZone = compareZones.length === 2

  // Generate mock growth data for chart
  const growthData = (count) => [
    { y: 2021, v: Math.round(count * 0.55) },
    { y: 2022, v: Math.round(count * 0.68) },
    { y: 2023, v: Math.round(count * 0.80) },
    { y: 2024, v: Math.round(count * 0.92) },
    { y: 2025, v: count },
  ]

  const bottomOpen = !!selectedZone || !!selectedProject

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-gray-100 font-sans">

      {/* ── TOP BAR ──────────────────────────────────────────────────────── */}
      <div className="bg-[#001020] border-b border-white/10 flex items-center gap-3 px-4 h-14 flex-shrink-0 z-50">
        {/* Search */}
        <div className="flex items-center bg-white/10 rounded-lg px-3 py-1.5 gap-2 w-64">
          <span className="material-symbols-outlined text-white/40 text-base">search</span>
          <input value={searchQuery} onChange={e=>setSearchQuery(e.target.value)}
            type="text" placeholder="Search area, project, TP scheme…"
            className="bg-transparent text-white text-sm placeholder-white/30 outline-none w-full" />
          {searchQuery && (
            <button onClick={()=>setSearchQuery('')} className="text-white/40 hover:text-white">
              <span className="material-symbols-outlined text-sm">close</span>
            </button>
          )}
        </div>

        {/* Filters */}
        <div className="flex items-center gap-1.5">
          <span className="text-white/40 text-xs font-bold uppercase tracking-wider">Area:</span>
          <select value={filterArea} onChange={e=>setFilterArea(e.target.value)}
            className="bg-white/10 text-white text-xs font-bold rounded-lg px-2 py-1.5 border-none outline-none cursor-pointer">
            <option value="All">All Zones</option>
            {ZONES.map(z=><option key={z.id} value={z.area_name}>{z.area_name.split(' /')[0]}</option>)}
          </select>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="text-white/40 text-xs font-bold uppercase tracking-wider">Status:</span>
          <select value={filterStatus} onChange={e=>setFilterStatus(e.target.value)}
            className="bg-white/10 text-white text-xs font-bold rounded-lg px-2 py-1.5 border-none outline-none cursor-pointer">
            {['All','Ready','Under Construction','Pre-Launch'].map(s=><option key={s}>{s}</option>)}
          </select>
        </div>

        <div className="flex items-center gap-2 ml-auto">
          {/* Compare toggle */}
          <button onClick={()=>{ setCompareMode(m=>!m); setCompareZones([]) }}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${compareMode?'bg-blue-500 text-white':'bg-white/10 text-white/70 hover:bg-white/20'}`}>
            <span className="material-symbols-outlined text-sm">compare</span>
            {compareMode ? (compareZones.length < 2 ? `Select ${2-compareZones.length} zone` : 'Comparing') : 'Compare'}
          </button>

          {/* Reset */}
          <button onClick={handleReset}
            className="flex items-center gap-1.5 bg-white/10 text-white/70 hover:bg-white/20 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer">
            <span className="material-symbols-outlined text-sm">refresh</span> Reset
          </button>

          {/* Export */}
          <button onClick={()=>alert('Exporting zone data as CSV…\n\nFile: buildiq_gis_export_2026.csv\nZones: 7 | Projects: 6')}
            className="flex items-center gap-1.5 bg-blue-600 hover:bg-blue-500 text-white px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer">
            <span className="material-symbols-outlined text-sm">download</span> Export
          </button>
        </div>

        {/* Live badge */}
        <div className="flex items-center gap-2 bg-white/10 rounded-full px-3 py-1">
          <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"/>
          <span className="text-xs font-bold text-white">OpenStreetMap</span>
        </div>
      </div>

      {/* ── BODY ─────────────────────────────────────────────────────────── */}
      <div className="flex flex-1 overflow-hidden">

        {/* ── LEFT PANEL — LAYER CONTROL ───────────────────────────────── */}
        <aside className="w-56 bg-white border-r border-gray-200 flex flex-col overflow-y-auto flex-shrink-0 z-40">
          <div className="px-4 py-3 border-b border-gray-100">
            <p className="text-xs font-black text-gray-900 uppercase tracking-widest">Map Layers</p>
          </div>

          {LAYER_GROUPS.map(group => (
            <div key={group.id} className="border-b border-gray-100">
              <button onClick={()=>toggleGroup(group.id)}
                className="w-full flex items-center justify-between px-4 py-2.5 hover:bg-gray-50 transition-colors cursor-pointer">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-blue-700 text-base">{group.icon}</span>
                  <span className="text-xs font-black text-gray-800 uppercase tracking-wider">{group.label}</span>
                </div>
                <span className="material-symbols-outlined text-gray-400 text-sm">
                  {expandedGroups.includes(group.id) ? 'expand_less' : 'expand_more'}
                </span>
              </button>

              {expandedGroups.includes(group.id) && (
                <div className="pb-2">
                  {group.items.map(item => (
                    <label key={item.id} className="flex items-center gap-2.5 px-5 py-1.5 hover:bg-gray-50 cursor-pointer group">
                      <input type="checkbox" checked={activeLayers.includes(item.id)}
                        onChange={()=>toggleLayer(item.id)}
                        className="w-3.5 h-3.5 rounded accent-blue-900 cursor-pointer" />
                      <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{backgroundColor: item.color}} />
                      <span className="text-xs font-semibold text-gray-700 group-hover:text-gray-900">{item.label}</span>
                    </label>
                  ))}
                </div>
              )}
            </div>
          ))}

          {/* Legend */}
          <div className="mt-auto px-4 py-4 border-t border-gray-100">
            <p className="text-xs font-black text-gray-500 uppercase tracking-wider mb-3">Legend</p>
            {activeLayers.includes('traffic_heat') ? (
              <div className="space-y-1.5">
                <div className="flex items-center gap-2"><div className="w-3 h-3 rounded bg-red-500"/><span className="text-xs text-gray-600">High Traffic (80+)</span></div>
                <div className="flex items-center gap-2"><div className="w-3 h-3 rounded bg-orange-500"/><span className="text-xs text-gray-600">Medium (60–79)</span></div>
                <div className="flex items-center gap-2"><div className="w-3 h-3 rounded bg-green-500"/><span className="text-xs text-gray-600">Low (&lt;60)</span></div>
              </div>
            ) : activeLayers.includes('infra_heat') ? (
              <div className="space-y-1.5">
                <div className="flex items-center gap-2"><div className="w-3 h-3 rounded bg-blue-800"/><span className="text-xs text-gray-600">High Score (85+)</span></div>
                <div className="flex items-center gap-2"><div className="w-3 h-3 rounded bg-blue-500"/><span className="text-xs text-gray-600">Medium (70–84)</span></div>
                <div className="flex items-center gap-2"><div className="w-3 h-3 rounded bg-blue-300"/><span className="text-xs text-gray-600">Low (&lt;70)</span></div>
              </div>
            ) : (
              <div className="space-y-1.5">
                {['Prime','Stable','Alert','Oversupply','Growing','Premium'].map(s => {
                  const z = ZONES.find(z=>z.status===s)
                  if (!z) return null
                  return <div key={s} className="flex items-center gap-2"><div className="w-3 h-3 rounded" style={{backgroundColor:z.color}}/><span className="text-xs text-gray-600">{s}</span></div>
                })}
              </div>
            )}
            <p className="text-[10px] text-gray-400 mt-3">Map data © OpenStreetMap contributors</p>
          </div>
        </aside>

        {/* ── CENTER — MAP + BOTTOM PANEL ──────────────────────────────── */}
        <div className="flex-1 flex flex-col relative overflow-hidden">

          {/* Map area */}
          <div className={`flex-1 relative transition-all duration-300 ${bottomOpen ? 'h-[55%]' : 'h-full'}`}
            style={{ minHeight: 0 }}>

            {/* Compare hint banner */}
            {compareMode && (
              <div className="absolute top-3 left-1/2 -translate-x-1/2 z-[500] bg-blue-900 text-white text-xs font-bold px-4 py-2 rounded-full shadow-lg flex items-center gap-2">
                <span className="material-symbols-outlined text-sm">info</span>
                {compareZones.length === 0 ? 'Click 2 zones on the map to compare'
                  : compareZones.length === 1 ? `${compareZones[0].area_name.split(' /')[0]} selected — click another zone`
                  : `Comparing: ${compareZones[0].area_name.split(' /')[0]} vs ${compareZones[1].area_name.split(' /')[0]}`}
              </div>
            )}

            <MapContainer
              center={[23.033, 72.563]} zoom={12}
              style={{ height: '100%', width: '100%' }}
              zoomControl={true}
              attributionControl={true}
            >
              <TileLayer
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                attribution='&copy; <a href="https://openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                maxZoom={19}
              />
              <MapController resetTrigger={resetTrigger} />

              {/* Zone polygons */}
              {ZONES.map(zone => (
                <Polygon
                  key={zone.id}
                  positions={zone.geometry}
                  pathOptions={{
                    color: getZoneColor(zone),
                    fillColor: getZoneColor(zone),
                    fillOpacity: compareZones.find(z=>z.id===zone.id) ? 0.6 : getZoneOpacity(zone),
                    weight: compareZones.find(z=>z.id===zone.id) ? 3 : selectedZone?.id===zone.id ? 2.5 : 1.5,
                    dashArray: activeLayers.includes('zoning') ? '6 4' : null,
                  }}
                  eventHandlers={{
                    click: () => handleZoneClick(zone),
                  }}
                >
                  <Popup>
                    <div className="text-xs font-bold" style={{minWidth:'160px'}}>
                      <p className="text-base font-black text-gray-900 mb-1">{zone.area_name}</p>
                      <p className="text-gray-500 mb-2">TP Scheme: {zone.tp_scheme} · {zone.zoning}</p>
                      <div className="grid grid-cols-2 gap-1">
                        <div><span className="text-gray-400">Projects:</span> <b>{zone.project_count}</b></div>
                        <div><span className="text-gray-400">Approvals:</span> <b>{zone.approvals}</b></div>
                        <div><span className="text-gray-400">Infra:</span> <b>{zone.infra_score}/100</b></div>
                        <div><span className="text-gray-400">Traffic:</span> <b>{zone.traffic_score}/100</b></div>
                      </div>
                      <button
                        onClick={() => handleZoneClick(zone)}
                        className="mt-2 w-full bg-blue-900 text-white text-xs font-bold py-1 rounded cursor-pointer">
                        View Details ↓
                      </button>
                    </div>
                  </Popup>
                </Polygon>
              ))}

              {/* Approved project markers */}
              {activeLayers.includes('approved') && filteredProjects.filter(p=>p.type==='approved').map(proj => (
                <Marker key={proj.id} position={[proj.lat, proj.lng]} icon={makeIcon('#10b981')}
                  eventHandlers={{ click: ()=>handleProjectClick(proj) }}>
                  <Popup>
                    <div style={{minWidth:'140px'}}>
                      <p className="font-black text-gray-900 text-sm">{proj.name}</p>
                      <p className="text-xs text-gray-500 mt-0.5">{proj.status}</p>
                      <p className="text-xs mt-1"><b>FSI:</b> {proj.fsi} · <b>RERA:</b> {proj.approval}</p>
                    </div>
                  </Popup>
                </Marker>
              ))}

              {/* Under construction markers */}
              {activeLayers.includes('construction') && filteredProjects.filter(p=>p.type==='construction').map(proj => (
                <Marker key={proj.id} position={[proj.lat, proj.lng]} icon={makeIcon('#f59e0b')}
                  eventHandlers={{ click: ()=>handleProjectClick(proj) }}>
                  <Popup>
                    <div style={{minWidth:'140px'}}>
                      <p className="font-black text-gray-900 text-sm">{proj.name}</p>
                      <p className="text-xs text-gray-500 mt-0.5">{proj.status}</p>
                      <p className="text-xs mt-1"><b>FSI:</b> {proj.fsi} · <b>RERA:</b> {proj.approval}</p>
                    </div>
                  </Popup>
                </Marker>
              ))}

              {/* School / Hospital markers */}
              {activeLayers.includes('schools') && INFRA_POINTS.filter(p=>p.type==='schools').map(pt => (
                <Marker key={pt.id} position={[pt.lat, pt.lng]} icon={makeIcon('#22c55e')}>
                  <Popup><p className="text-xs font-bold">{pt.label}</p></Popup>
                </Marker>
              ))}

              {/* Transport markers */}
              {activeLayers.includes('transport') && INFRA_POINTS.filter(p=>p.type==='transport').map(pt => (
                <Marker key={pt.id} position={[pt.lat, pt.lng]} icon={makeIcon('#0ea5e9')}>
                  <Popup><p className="text-xs font-bold">{pt.label}</p></Popup>
                </Marker>
              ))}

              {/* Traffic heatmap — circles on zone centroids */}
              {activeLayers.includes('traffic_heat') && ZONES.map(zone => {
                const center = [
                  (zone.geometry[0][0] + zone.geometry[2][0]) / 2,
                  (zone.geometry[0][1] + zone.geometry[1][1]) / 2,
                ]
                const col = zone.traffic_score >= 80 ? '#ef444480' : zone.traffic_score >= 60 ? '#f9731680' : '#22c55e80'
                return <Circle key={zone.id+'h'} center={center} radius={2400} pathOptions={{ color:'transparent', fillColor:col, fillOpacity:0.45 }} />
              })}
            </MapContainer>
          </div>

          {/* ── BOTTOM PANEL ───────────────────────────────────────────── */}
          {bottomOpen && (
            <div className="border-t-2 border-blue-900 bg-white overflow-y-auto flex-shrink-0"
              style={{ height: '45%' }}>
              <div className="flex items-center justify-between px-5 py-2 bg-[#001e40] sticky top-0 z-10">
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-white text-base">analytics</span>
                  <span className="text-white font-black text-sm uppercase tracking-wider">
                    {selectedZone ? selectedZone.area_name : selectedProject?.name}
                  </span>
                  {selectedZone && (
                    <span className="bg-white/10 text-white text-xs font-bold px-2 py-0.5 rounded">
                      {selectedZone.status}
                    </span>
                  )}
                </div>
                <button onClick={()=>{ setSelectedZone(null); setSelectedProject(null) }}
                  className="text-white/60 hover:text-white cursor-pointer">
                  <span className="material-symbols-outlined text-xl">close</span>
                </button>
              </div>

              {selectedZone && (
                <div className="p-5 grid grid-cols-12 gap-5">

                  {/* Summary */}
                  <div className="col-span-3">
                    <p className="text-xs font-black text-gray-400 uppercase tracking-widest mb-3">Summary</p>
                    <div className="space-y-2.5">
                      {[
                        { l:'Area Name', v: selectedZone.area_name },
                        { l:'Zone Type', v: selectedZone.zoning },
                        { l:'TP Scheme', v: selectedZone.tp_scheme },
                        { l:'Total Projects', v: selectedZone.project_count },
                        { l:'Approvals', v: selectedZone.approvals },
                        { l:'Avg Price', v: `${selectedZone.price}/sqft` },
                        { l:'3M Trend', v: selectedZone.trend },
                      ].map(r=>(
                        <div key={r.l} className="flex justify-between items-center py-1 border-b border-gray-50">
                          <span className="text-xs text-gray-500 font-semibold">{r.l}</span>
                          <span className="text-xs font-black text-gray-900">{r.v}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Metrics */}
                  <div className="col-span-3">
                    <p className="text-xs font-black text-gray-400 uppercase tracking-widest mb-3">Scores</p>
                    <div className="space-y-3">
                      <div>
                        <div className="flex justify-between text-xs font-semibold text-gray-600 mb-1">
                          <span>Infrastructure Score</span>
                        </div>
                        <ScoreBar score={selectedZone.infra_score} color="#1d4ed8" />
                      </div>
                      <div>
                        <div className="flex justify-between text-xs font-semibold text-gray-600 mb-1">
                          <span>Traffic Congestion</span>
                        </div>
                        <ScoreBar score={selectedZone.traffic_score} color="#ef4444" />
                      </div>
                      <div>
                        <div className="flex justify-between text-xs font-semibold text-gray-600 mb-1">
                          <span>Approval Rate</span>
                        </div>
                        <ScoreBar score={Math.round((selectedZone.approvals/selectedZone.project_count)*100)} color="#10b981" />
                      </div>
                      <div>
                        <div className="flex justify-between text-xs font-semibold text-gray-600 mb-1">
                          <span>Density Index</span>
                        </div>
                        <ScoreBar score={Math.round((selectedZone.project_count/68)*100)} color="#8b5cf6" />
                      </div>
                    </div>
                  </div>

                  {/* Charts */}
                  <div className="col-span-2">
                    <MiniChart data={growthData(selectedZone.project_count)} label="Project Growth 2021–2025" />
                    <div className="mt-4">
                      <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Infra Distribution</p>
                      <div className="space-y-1">
                        {[
                          { l:'Roads', pct:85 },
                          { l:'Schools', pct:selectedZone.infra_score - 10 },
                          { l:'Transport', pct:selectedZone.infra_score - 25 },
                        ].map(d=>(
                          <div key={d.l} className="flex items-center gap-2">
                            <span className="text-[10px] text-gray-500 w-14 font-semibold">{d.l}</span>
                            <div className="flex-1 h-1.5 bg-gray-100 rounded-full">
                              <div className="h-1.5 bg-blue-600 rounded-full" style={{width:`${Math.max(0,d.pct)}%`}}/>
                            </div>
                            <span className="text-[10px] text-gray-600 font-bold w-6">{Math.max(0,d.pct)}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Projects table */}
                  <div className="col-span-4">
                    <p className="text-xs font-black text-gray-400 uppercase tracking-widest mb-3">Projects in Zone</p>
                    <div className="overflow-auto" style={{maxHeight:'180px'}}>
                      <table className="w-full text-left text-xs border-collapse">
                        <thead className="sticky top-0">
                          <tr className="bg-gray-50">
                            <th className="px-2 py-2 font-black text-gray-500 uppercase tracking-wider">Project Name</th>
                            <th className="px-2 py-2 font-black text-gray-500 uppercase tracking-wider">Status</th>
                            <th className="px-2 py-2 font-black text-gray-500 uppercase tracking-wider text-center">FSI</th>
                            <th className="px-2 py-2 font-black text-gray-500 uppercase tracking-wider">Approval</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                          {PROJECTS.filter(p=>p.zone_id===selectedZone.id).map(p=>(
                            <tr key={p.id} className="hover:bg-blue-50 cursor-pointer" onClick={()=>handleProjectClick(p)}>
                              <td className="px-2 py-2 font-semibold text-gray-800">{p.name}</td>
                              <td className="px-2 py-2">
                                <span className={`px-1.5 py-0.5 rounded text-[10px] font-black ${p.status==='Ready'?'bg-green-100 text-green-700':p.status==='Under Construction'?'bg-amber-100 text-amber-700':'bg-purple-100 text-purple-700'}`}>
                                  {p.status}
                                </span>
                              </td>
                              <td className="px-2 py-2 text-center font-bold text-gray-700">{p.fsi}</td>
                              <td className="px-2 py-2">
                                <span className={`text-[10px] font-black ${p.approval==='Approved'?'text-green-600':'text-amber-600'}`}>{p.approval}</span>
                              </td>
                            </tr>
                          ))}
                          {PROJECTS.filter(p=>p.zone_id===selectedZone.id).length === 0 && (
                            <tr><td colSpan={4} className="px-2 py-4 text-center text-gray-400 text-xs">No projects in this zone</td></tr>
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}

              {selectedProject && !selectedZone && (
                <div className="p-5">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                    {[
                      { l:'Project', v: selectedProject.name },
                      { l:'Status', v: selectedProject.status },
                      { l:'FSI Allowed', v: selectedProject.fsi },
                      { l:'Approval', v: selectedProject.approval },
                    ].map(d=>(
                      <div key={d.l} className="bg-gray-50 rounded-lg p-3">
                        <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">{d.l}</p>
                        <p className="text-sm font-black text-gray-900 mt-0.5">{d.v}</p>
                      </div>
                    ))}
                  </div>
                  <button onClick={()=>{
                    const z = ZONES.find(z=>z.id===selectedProject.zone_id)
                    if(z) { setSelectedProject(null); setSelectedZone(z) }
                  }} className="text-xs font-bold text-blue-700 hover:underline cursor-pointer">
                    ← View full zone: {ZONES.find(z=>z.id===selectedProject.zone_id)?.area_name}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* ── COMPARE PANEL ────────────────────────────────────────────────── */}
      {compareMode && compareZones.length === 2 && (
        <div className="fixed inset-0 z-[9999] bg-black/50 flex items-center justify-center p-6" onClick={()=>setCompareZones([])}>
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl max-h-[80vh] overflow-y-auto" onClick={e=>e.stopPropagation()}>
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 sticky top-0 bg-white">
              <h2 className="font-black text-gray-900 text-lg uppercase tracking-wider">Zone Comparison</h2>
              <button onClick={()=>setCompareZones([])} className="text-gray-400 hover:text-gray-700 cursor-pointer">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <div className="p-6 grid grid-cols-2 gap-8">
              {compareZones.map(zone=>(
                <div key={zone.id}>
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-3 h-3 rounded-full" style={{backgroundColor:zone.color}}/>
                    <h3 className="font-black text-gray-900 text-base">{zone.area_name}</h3>
                  </div>
                  <div className="space-y-2.5">
                    {[
                      { l:'TP Scheme', v: zone.tp_scheme },
                      { l:'Zoning', v: zone.zoning },
                      { l:'Projects', v: zone.project_count },
                      { l:'Approvals', v: zone.approvals },
                      { l:'Price/sqft', v: zone.price },
                      { l:'3M Trend', v: zone.trend },
                    ].map(r=>(
                      <div key={r.l} className="flex justify-between py-1 border-b border-gray-50">
                        <span className="text-xs text-gray-500 font-semibold">{r.l}</span>
                        <span className="text-xs font-black text-gray-900">{r.v}</span>
                      </div>
                    ))}
                    <div className="pt-2 space-y-2">
                      <div>
                        <p className="text-xs text-gray-500 font-semibold mb-1">Infra Score</p>
                        <ScoreBar score={zone.infra_score} color="#1d4ed8"/>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 font-semibold mb-1">Traffic Score</p>
                        <ScoreBar score={zone.traffic_score} color="#ef4444"/>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="px-6 pb-6">
              <button onClick={()=>setCompareZones([])}
                className="w-full bg-blue-900 text-white font-bold py-3 rounded-xl hover:bg-blue-800 transition-colors cursor-pointer text-sm">
                Close Comparison
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
