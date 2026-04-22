import { useState, useRef, useCallback, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'

const API_BASE = 'http://localhost:8001'

// ── SIDEBAR ────────────────────────────────────────────────────────────────
function BuilderSidebar() {
  const { pathname } = useLocation()
  const nav = (path) =>
    `nav-item flex items-center gap-3 px-3 py-3 rounded text-sm font-bold uppercase tracking-wider w-full text-left cursor-pointer transition-colors
     ${pathname === path ? 'active text-white' : 'text-white/70'}`

  return (
    <aside className="w-64 min-h-screen bg-[#1a0050] fixed left-0 top-0 z-50 flex flex-col py-6 px-3 overflow-y-auto">
      <div className="px-3 mb-8">
        <div className="flex items-center gap-2 mb-1">
          <div className="w-7 h-7 rounded-lg" style={{ background: 'linear-gradient(135deg,#7c3aed,#a855f7)' }} />
          <Link to="/" className="text-white font-black text-xl tracking-tight">BuildIQ</Link>
        </div>
        <p className="text-white/30 text-xs uppercase tracking-wider ml-9">Builder Portal</p>
      </div>

      <p className="text-white/25 text-xs font-bold uppercase tracking-widest px-3 mb-2">Main Menu</p>
      <nav className="flex flex-col gap-0.5">
        <Link to="/builder" className={nav('/builder')}>
          <span className="material-symbols-outlined text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>dashboard</span> Dashboard
        </Link>
        <Link to="/builder/3d-model" className={nav('/builder/3d-model')}>
          <span className="material-symbols-outlined text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>view_in_ar</span> 3D Model
        </Link>
        <button onClick={() => alert('My Projects — coming soon!')} className={nav('')}>
          <span className="material-symbols-outlined text-xl">apartment</span> My Projects
        </button>
        <button onClick={() => alert('Approvals & NOC — coming soon!')} className={nav('')}>
          <span className="material-symbols-outlined text-xl">gavel</span> Approvals & NOC
        </button>
        <button onClick={() => alert('Unit Inventory — coming soon!')} className={nav('')}>
          <span className="material-symbols-outlined text-xl">inventory_2</span> Unit Inventory
        </button>
        <button onClick={() => alert('Cost Tracker — coming soon!')} className={nav('')}>
          <span className="material-symbols-outlined text-xl">account_balance_wallet</span> Cost Tracker
        </button>
        <button onClick={() => alert('Site Reports — coming soon!')} className={nav('')}>
          <span className="material-symbols-outlined text-xl">description</span> Site Reports
        </button>
      </nav>

      <div className="mt-auto border-t border-white/10 pt-4 flex flex-col gap-0.5">
        <button onClick={() => alert('Settings — coming soon!')} className="nav-item text-white/60 flex items-center gap-3 px-3 py-3 rounded text-sm font-bold uppercase tracking-wider w-full text-left cursor-pointer">
          <span className="material-symbols-outlined text-xl">settings</span> Settings
        </button>
        <Link to="/" className="nav-item text-white/60 flex items-center gap-3 px-3 py-3 rounded text-sm font-bold uppercase tracking-wider">
          <span className="material-symbols-outlined text-xl">home</span> Home
        </Link>
        <Link to="/login" className="nav-item text-red-400/80 flex items-center gap-3 px-3 py-3 rounded text-sm font-bold uppercase tracking-wider">
          <span className="material-symbols-outlined text-xl">logout</span> Sign Out
        </Link>
      </div>

      <Link to="/builder" className="mt-4 mx-2 text-white text-sm font-bold uppercase tracking-widest py-3 rounded-lg flex items-center justify-center gap-2 transition-all"
        style={{ background: 'linear-gradient(135deg,#7c3aed,#a855f7)' }}>
        <span className="material-symbols-outlined text-base">add</span> New Project
      </Link>
    </aside>
  )
}

// ── STATUS BADGE ───────────────────────────────────────────────────────────
function StatusBadge({ status }) {
  const map = {
    waiting:    { label: 'Waiting',    bg: 'bg-gray-100',   text: 'text-gray-600',  icon: 'schedule' },
    processing: { label: 'Processing', bg: 'bg-blue-100',   text: 'text-blue-700',  icon: 'sync' },
    done:       { label: 'Ready',      bg: 'bg-green-100',  text: 'text-green-700', icon: 'check_circle' },
    error:      { label: 'Failed',     bg: 'bg-red-100',    text: 'text-red-700',   icon: 'error' },
  }
  const s = map[status] || map.waiting
  return (
    <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold ${s.bg} ${s.text}`}>
      <span className={`material-symbols-outlined text-sm ${status === 'processing' ? 'animate-spin' : ''}`}
        style={{ fontVariationSettings: "'FILL' 1" }}>{s.icon}</span>
      {s.label}
    </span>
  )
}

// ── MAIN PAGE ──────────────────────────────────────────────────────────────
export default function FloorPlan3D() {
  const [jobs, setJobs]           = useState([])
  const [dragging, setDragging]   = useState(false)
  const [serverStatus, setServerStatus] = useState('checking') // 'checking' | 'online' | 'offline'
  const fileInputRef = useRef(null)

  const checkServer = useCallback(async () => {
    try {
      const res = await fetch(`${API_BASE}/health`, { signal: AbortSignal.timeout(3000) })
      setServerStatus(res.ok ? 'online' : 'offline')
    } catch {
      setServerStatus('offline')
    }
  }, [])

  useEffect(() => {
    checkServer()
    const interval = setInterval(checkServer, 10000)
    return () => clearInterval(interval)
  }, [checkServer])

  const updateJob = (id, patch) =>
    setJobs(prev => prev.map(j => j.id === id ? { ...j, ...patch } : j))

  const processFile = useCallback(async (file, jobId) => {
    updateJob(jobId, { status: 'processing' })
    try {
      const form = new FormData()
      form.append('file', file)

      const res = await fetch(`${API_BASE}/generate`, { method: 'POST', body: form })

      if (!res.ok) {
        const err = await res.json().catch(() => ({ detail: res.statusText }))
        throw new Error(err.detail || 'Server error')
      }

      const blob = await res.blob()
      const blobUrl = URL.createObjectURL(blob)

      updateJob(jobId, {
        status:     'done',
        blobUrl,
        wallCount:  res.headers.get('X-Wall-Count')   || '—',
        doorCount:  res.headers.get('X-Door-Count')   || '—',
        windowCount:res.headers.get('X-Window-Count') || '—',
        sizeKb:     res.headers.get('X-GLB-Size-KB')  || '—',
      })
    } catch (e) {
      updateJob(jobId, { status: 'error', error: e.message })
    }
  }, [])

  const addFiles = useCallback((files) => {
    const allowed = ['image/jpeg', 'image/png', 'image/webp', 'image/gif']
    const valid = Array.from(files).filter(f => allowed.includes(f.type))
    if (!valid.length) return

    const newJobs = valid.map(file => ({
      id:         crypto.randomUUID(),
      file,
      status:     'waiting',
      error:      null,
      blobUrl:    null,
      fileName:   file.name,
      wallCount:  null,
      doorCount:  null,
      windowCount:null,
      sizeKb:     null,
    }))

    setJobs(prev => [...prev, ...newJobs])

    // Process each file sequentially to avoid rate limits
    newJobs.reduce((chain, job) => chain.then(() => processFile(job.file, job.id)), Promise.resolve())
  }, [processFile])

  const onDrop = (e) => {
    e.preventDefault()
    setDragging(false)
    addFiles(e.dataTransfer.files)
  }

  const clearDone = () => {
    setJobs(prev => {
      prev.filter(j => j.blobUrl).forEach(j => URL.revokeObjectURL(j.blobUrl))
      return prev.filter(j => j.status === 'processing' || j.status === 'waiting')
    })
  }

  const removeJob = (id) => {
    setJobs(prev => {
      const job = prev.find(j => j.id === id)
      if (job?.blobUrl) URL.revokeObjectURL(job.blobUrl)
      return prev.filter(j => j.id !== id)
    })
  }

  const doneCount = jobs.filter(j => j.status === 'done').length
  const processingCount = jobs.filter(j => j.status === 'processing').length

  return (
    <div className="bg-gray-50 text-gray-900 flex min-h-screen">
      <BuilderSidebar />
      <div className="ml-64 flex-1">

        {/* TOPBAR */}
        <header className="bg-white border-b border-gray-200 sticky top-0 z-40 flex items-center justify-between px-8 h-16">
          <div>
            <h1 className="text-xl font-black text-gray-900 tracking-tight">3D Model Generator</h1>
            <p className="text-xs text-gray-400 font-semibold">Upload floor plan images — get downloadable 3D models</p>
          </div>
          <div className="flex items-center gap-3">
            {processingCount > 0 && (
              <div className="flex items-center gap-2 bg-blue-50 border border-blue-200 rounded-full px-3 py-1.5">
                <span className="material-symbols-outlined text-sm text-blue-600 animate-spin">sync</span>
                <span className="text-xs font-bold text-blue-700">Processing {processingCount} file{processingCount > 1 ? 's' : ''}…</span>
              </div>
            )}
            <div className="flex items-center gap-2 bg-purple-50 border border-purple-200 rounded-full px-3 py-1.5">
              <div className="w-2 h-2 rounded-full bg-purple-500 animate-pulse" />
              <span className="text-xs font-bold text-purple-700">Builder Portal · Live</span>
            </div>
          </div>
        </header>

        <main className="p-8">

          {/* UPLOAD ZONE */}
          <div
            onDragOver={(e) => { e.preventDefault(); setDragging(true) }}
            onDragLeave={() => setDragging(false)}
            onDrop={onDrop}
            onClick={() => fileInputRef.current?.click()}
            className={`relative border-2 border-dashed rounded-2xl p-12 text-center cursor-pointer transition-all duration-200 mb-8
              ${dragging
                ? 'border-purple-500 bg-purple-50 scale-[1.01]'
                : 'border-gray-300 bg-white hover:border-purple-400 hover:bg-purple-50/40'}`}
          >
            <input
              ref={fileInputRef}
              type="file"
              multiple
              accept="image/jpeg,image/png,image/webp,image/gif"
              className="hidden"
              onChange={e => addFiles(e.target.files)}
            />
            <div className="flex flex-col items-center gap-4 pointer-events-none">
              <div className={`w-16 h-16 rounded-2xl flex items-center justify-center transition-colors
                ${dragging ? 'bg-purple-600' : 'bg-purple-100'}`}>
                <span className={`material-symbols-outlined text-4xl ${dragging ? 'text-white' : 'text-purple-600'}`}
                  style={{ fontVariationSettings: "'FILL' 1" }}>upload_file</span>
              </div>
              <div>
                <p className="text-lg font-black text-gray-800 mb-1">
                  {dragging ? 'Drop your floor plans here' : 'Upload Floor Plan Images'}
                </p>
                <p className="text-sm text-gray-500">
                  Drag & drop or <span className="text-purple-600 font-bold">click to browse</span> — JPG, PNG, WEBP
                </p>
                <p className="text-xs text-gray-400 mt-1">Multiple files supported · Each generates a separate 3D model</p>
              </div>
            </div>
          </div>

          {/* JOB LIST */}
          {jobs.length > 0 && (
            <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
              <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-purple-600" style={{ fontVariationSettings: "'FILL' 1" }}>view_in_ar</span>
                  <h2 className="text-sm font-black uppercase tracking-wider text-gray-800">
                    Models — {jobs.length} file{jobs.length > 1 ? 's' : ''}
                  </h2>
                </div>
                <div className="flex items-center gap-2">
                  {doneCount > 0 && (
                    <button
                      onClick={clearDone}
                      className="text-xs font-bold text-gray-400 hover:text-red-500 transition-colors px-3 py-1.5 rounded-lg hover:bg-red-50 cursor-pointer"
                    >
                      Clear completed
                    </button>
                  )}
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="flex items-center gap-1.5 text-xs font-bold text-purple-700 bg-purple-50 hover:bg-purple-100 transition-colors px-3 py-1.5 rounded-lg cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-sm">add</span> Add more
                  </button>
                </div>
              </div>

              <div className="divide-y divide-gray-50">
                {jobs.map(job => (
                  <div key={job.id} className="flex items-center gap-4 px-6 py-4 hover:bg-gray-50/60 transition-colors">

                    {/* File icon */}
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0
                      ${job.status === 'done' ? 'bg-green-100' : job.status === 'error' ? 'bg-red-100' : job.status === 'processing' ? 'bg-blue-100' : 'bg-gray-100'}`}>
                      <span className={`material-symbols-outlined text-xl
                        ${job.status === 'done' ? 'text-green-600' : job.status === 'error' ? 'text-red-500' : job.status === 'processing' ? 'text-blue-600 animate-pulse' : 'text-gray-400'}`}
                        style={{ fontVariationSettings: "'FILL' 1" }}>
                        {job.status === 'done' ? 'view_in_ar' : job.status === 'error' ? 'error' : 'image'}
                      </span>
                    </div>

                    {/* File info */}
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-bold text-gray-800 truncate">{job.fileName}</p>
                      {job.status === 'done' && (
                        <p className="text-xs text-gray-400 mt-0.5">
                          {job.wallCount} walls · {job.doorCount} doors · {job.windowCount} windows · {job.sizeKb} KB
                        </p>
                      )}
                      {job.status === 'processing' && (
                        <p className="text-xs text-blue-500 mt-0.5">Analyzing image and building 3D geometry…</p>
                      )}
                      {job.status === 'waiting' && (
                        <p className="text-xs text-gray-400 mt-0.5">Waiting in queue…</p>
                      )}
                      {job.status === 'error' && (
                        <p className="text-xs text-red-500 mt-0.5 truncate" title={job.error}>{job.error}</p>
                      )}
                    </div>

                    {/* Status badge */}
                    <StatusBadge status={job.status} />

                    {/* Actions */}
                    <div className="flex items-center gap-2 flex-shrink-0">
                      {job.status === 'done' && job.blobUrl && (
                        <a
                          href={job.blobUrl}
                          download={job.fileName.replace(/\.[^.]+$/, '') + '.glb'}
                          className="flex items-center gap-1.5 bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold px-4 py-2 rounded-lg transition-colors"
                        >
                          <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>download</span>
                          Download GLB
                        </a>
                      )}
                      {job.status === 'error' && (
                        <button
                          onClick={() => processFile(job.file, job.id)}
                          className="flex items-center gap-1.5 bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold px-3 py-2 rounded-lg transition-colors cursor-pointer"
                        >
                          <span className="material-symbols-outlined text-sm">refresh</span>
                          Retry
                        </button>
                      )}
                      <button
                        onClick={() => removeJob(job.id)}
                        disabled={job.status === 'processing'}
                        className="p-2 text-gray-300 hover:text-red-400 hover:bg-red-50 rounded-lg transition-colors cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed"
                      >
                        <span className="material-symbols-outlined text-sm">close</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* EMPTY STATE */}
          {jobs.length === 0 && (
            <div className="grid grid-cols-3 gap-4 mt-2">
              {[
                { icon: 'upload',      title: 'Upload',  desc: 'Drop 1 or more floor plan images — JPG, PNG, or WEBP' },
                { icon: 'precision_manufacturing', title: 'Generate', desc: 'AI reads dimensions and Blender builds geometry automatically' },
                { icon: 'download',    title: 'Download', desc: 'Get a GLB file ready for Blender, Unity, or any 3D viewer' },
              ].map(s => (
                <div key={s.icon} className="bg-white rounded-2xl border border-gray-200 p-6 text-center">
                  <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mx-auto mb-3">
                    <span className="material-symbols-outlined text-2xl text-purple-600" style={{ fontVariationSettings: "'FILL' 1" }}>{s.icon}</span>
                  </div>
                  <p className="font-black text-gray-800 text-sm mb-1">{s.title}</p>
                  <p className="text-xs text-gray-400 leading-relaxed">{s.desc}</p>
                </div>
              ))}
            </div>
          )}

          {/* SERVER STATUS — live indicator */}
          {serverStatus === 'online' && (
            <div className="mt-6 flex items-center gap-3 bg-green-50 border border-green-200 rounded-xl px-5 py-4">
              <span className="material-symbols-outlined text-green-500 flex-shrink-0" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
              <div className="flex-1">
                <p className="text-sm font-bold text-green-800">Backend server is online</p>
                <p className="text-xs text-green-700 mt-0.5">Connected to <code className="bg-green-100 px-1.5 py-0.5 rounded font-mono">localhost:8001</code> — ready to process floor plans.</p>
              </div>
              <button onClick={checkServer} title="Re-check" className="p-1.5 hover:bg-green-100 rounded-lg transition-colors cursor-pointer">
                <span className="material-symbols-outlined text-sm text-green-500">refresh</span>
              </button>
            </div>
          )}

          {serverStatus === 'offline' && (
            <div className="mt-6 bg-amber-50 border border-amber-200 rounded-xl px-5 py-4">
              <div className="flex items-start gap-3">
                <span className="material-symbols-outlined text-amber-500 mt-0.5 flex-shrink-0" style={{ fontVariationSettings: "'FILL' 1" }}>warning</span>
                <div className="flex-1">
                  <p className="text-sm font-bold text-amber-800">Backend server is not running</p>
                  <p className="text-xs text-amber-700 mt-0.5 mb-3">Uploads will fail until the server is started. Follow the steps below:</p>
                  <div className="space-y-2">
                    {[
                      { n:1, text:'Open a new terminal / Command Prompt' },
                      { n:2, text:<>Navigate to: <code className="bg-amber-100 px-1.5 py-0.5 rounded font-mono text-amber-800">C:\Users\aryam\Desktop\BuildIQ\AI agents</code></> },
                      { n:3, text:<>Right-click <code className="bg-amber-100 px-1.5 py-0.5 rounded font-mono text-amber-800">Start Backend Server.bat</code> on your Desktop → <strong>Run as administrator</strong></> },
                      { n:4, text:'Wait for "Application startup complete" — then retry your upload' },
                    ].map(s => (
                      <div key={s.n} className="flex items-start gap-2.5">
                        <span className="w-5 h-5 rounded-full bg-amber-200 text-amber-800 text-xs font-black flex items-center justify-center flex-shrink-0 mt-0.5">{s.n}</span>
                        <p className="text-xs text-amber-800">{s.text}</p>
                      </div>
                    ))}
                  </div>
                </div>
                <button onClick={checkServer} title="Check again" className="flex items-center gap-1 text-xs font-bold text-amber-700 hover:bg-amber-100 px-2.5 py-1.5 rounded-lg transition-colors cursor-pointer whitespace-nowrap flex-shrink-0">
                  <span className="material-symbols-outlined text-sm">refresh</span> Retry
                </button>
              </div>
            </div>
          )}

          {serverStatus === 'checking' && (
            <div className="mt-6 flex items-center gap-3 bg-gray-50 border border-gray-200 rounded-xl px-5 py-4">
              <span className="material-symbols-outlined text-gray-400 animate-spin flex-shrink-0">sync</span>
              <p className="text-sm font-bold text-gray-500">Checking server connection…</p>
            </div>
          )}

        </main>
      </div>
    </div>
  )
}
