import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'

// ── SIDEBAR ────────────────────────────────────────────────────────────────
function BuilderSidebar() {
  const { pathname } = useLocation()
  const nav = (path) =>
    `nav-item flex items-center gap-3 px-3 py-3 rounded text-sm font-bold uppercase tracking-wider w-full text-left cursor-pointer transition-colors
     ${pathname===path ? 'active text-white' : 'text-white/70'}`

  return (
    <aside className="w-64 min-h-screen bg-[#1a0050] fixed left-0 top-0 z-50 flex flex-col py-6 px-3 overflow-y-auto">
      <div className="px-3 mb-8">
        <div className="flex items-center gap-2 mb-1">
          <div className="w-7 h-7 rounded-lg" style={{background:'linear-gradient(135deg,#7c3aed,#a855f7)'}}/>
          <Link to="/" className="text-white font-black text-xl tracking-tight">BuildIQ</Link>
        </div>
        <p className="text-white/30 text-xs uppercase tracking-wider ml-9">Builder Portal</p>
      </div>

      <p className="text-white/25 text-xs font-bold uppercase tracking-widest px-3 mb-2">Main Menu</p>
      <nav className="flex flex-col gap-0.5">
        <Link to="/builder" className={nav('/builder')}>
          <span className="material-symbols-outlined text-xl" style={{fontVariationSettings:"'FILL' 1"}}>dashboard</span> Dashboard
        </Link>
        <button onClick={()=>alert('My Projects — coming soon!')} className={nav('')}>
          <span className="material-symbols-outlined text-xl">apartment</span> My Projects
        </button>
        <button onClick={()=>alert('Approvals & NOC — coming soon!')} className={nav('')}>
          <span className="material-symbols-outlined text-xl">gavel</span> Approvals & NOC
        </button>
        <button onClick={()=>alert('Unit Inventory — coming soon!')} className={nav('')}>
          <span className="material-symbols-outlined text-xl">inventory_2</span> Unit Inventory
        </button>
        <button onClick={()=>alert('Cost Tracker — coming soon!')} className={nav('')}>
          <span className="material-symbols-outlined text-xl">account_balance_wallet</span> Cost Tracker
        </button>
        <button onClick={()=>alert('Site Reports — coming soon!')} className={nav('')}>
          <span className="material-symbols-outlined text-xl">description</span> Site Reports
        </button>
      </nav>

      <div className="mt-auto border-t border-white/10 pt-4 flex flex-col gap-0.5">
        <button onClick={()=>alert('Settings — coming soon!')} className="nav-item text-white/60 flex items-center gap-3 px-3 py-3 rounded text-sm font-bold uppercase tracking-wider w-full text-left cursor-pointer">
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
        style={{background:'linear-gradient(135deg,#7c3aed,#a855f7)'}}>
        <span className="material-symbols-outlined text-base">add</span> New Project
      </Link>
    </aside>
  )
}

// ── DATA ───────────────────────────────────────────────────────────────────
const PROJECTS = [
  { id:'p1', name:'Savvy Swaraj Heights',    loc:'Bodakdev, Ahmedabad',    stage:'Under Construction', units:120, fsi:3.0, rera:'Approved',      progress:65, budget:48,  spent:34, color:'#7c3aed' },
  { id:'p2', name:'Skyline Residency',        loc:'Thaltej, Ahmedabad',     stage:'Planning',           units:80,  fsi:2.5, rera:'Under Review',   progress:15, budget:28,  spent:5,  color:'#f59e0b' },
  { id:'p3', name:'Greens at Satellite',      loc:'Satellite, Ahmedabad',   stage:'Completed',          units:200, fsi:2.7, rera:'Approved',       progress:100,budget:72,  spent:70, color:'#10b981' },
  { id:'p4', name:'Emerald Towers Phase 2',   loc:'SG Road, Ahmedabad',     stage:'Under Construction', units:150, fsi:3.2, rera:'Approved',       progress:40, budget:62,  spent:28, color:'#7c3aed' },
  { id:'p5', name:'Sunrise Villas',           loc:'Bopal, Ahmedabad',       stage:'Planning',           units:60,  fsi:2.0, rera:'Pending',        progress:5,  budget:18,  spent:1,  color:'#ef4444' },
]

const APPROVALS = [
  { label:'RERA Registration',        status:'Approved',     date:'Mar 2024', icon:'verified',       c:'text-green-600',  bg:'bg-green-50',  border:'border-green-200' },
  { label:'Environmental Clearance',  status:'Approved',     date:'Jan 2024', icon:'eco',            c:'text-green-600',  bg:'bg-green-50',  border:'border-green-200' },
  { label:'Building Permit — Phase 2',status:'Under Review', date:'Expected May 2026', icon:'pending',c:'text-amber-600', bg:'bg-amber-50',  border:'border-amber-200' },
  { label:'Fire NOC',                  status:'Pending',      date:'Not applied',icon:'local_fire_department',c:'text-red-500',bg:'bg-red-50',border:'border-red-200' },
  { label:'Lift Installation Cert.',  status:'Approved',     date:'Feb 2024', icon:'elevator',      c:'text-green-600',  bg:'bg-green-50',  border:'border-green-200' },
]

const TIMELINE = [
  { event:'Foundation work completed — Emerald Towers', time:'Today, 9:12 AM',   icon:'foundation',          c:'text-blue-600' },
  { event:'RERA renewal submitted for Savvy Heights',   time:'Yesterday, 3:40 PM',icon:'description',         c:'text-purple-600' },
  { event:'20 units sold — Greens at Satellite Q1',     time:'18 Apr, 11:00 AM', icon:'sell',                c:'text-green-600' },
  { event:'Structural audit passed — Savvy Swaraj',     time:'16 Apr, 2:15 PM',  icon:'engineering',         c:'text-blue-600' },
  { event:'Building permit filed — Skyline Residency',  time:'14 Apr, 10:00 AM', icon:'gavel',               c:'text-amber-600' },
]

const stageColor = s =>
  s==='Completed'          ? 'bg-green-100 text-green-700'  :
  s==='Under Construction' ? 'bg-blue-100 text-blue-700'    :
  s==='Planning'           ? 'bg-amber-100 text-amber-700'  : 'bg-gray-100 text-gray-600'

const reraColor = r =>
  r==='Approved'    ? 'text-green-600' :
  r==='Under Review'? 'text-amber-600' : 'text-red-500'

// ── MAIN COMPONENT ─────────────────────────────────────────────────────────
export default function BuilderDashboard() {
  const navigate = useNavigate()
  const [activeProject, setActiveProject] = useState(null)
  const [filterStage, setFilterStage] = useState('All')

  const filtered = filterStage==='All' ? PROJECTS : PROJECTS.filter(p=>p.stage===filterStage)

  const totalUnits   = PROJECTS.reduce((a,p)=>a+p.units, 0)
  const totalBudget  = PROJECTS.reduce((a,p)=>a+p.budget,0)
  const totalSpent   = PROJECTS.reduce((a,p)=>a+p.spent, 0)
  const approved     = PROJECTS.filter(p=>p.rera==='Approved').length

  return (
    <div className="bg-gray-50 text-gray-900 flex">
      <BuilderSidebar />
      <div className="ml-64 flex-1">

        {/* TOPBAR */}
        <header className="bg-white border-b border-gray-200 sticky top-0 z-40 flex items-center justify-between px-8 h-16">
          <div>
            <h1 className="text-xl font-black text-gray-900 tracking-tight">Builder Command Center</h1>
            <p className="text-xs text-gray-400 font-semibold">Welcome back — Savvy Group, Ahmedabad</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 bg-purple-50 border border-purple-200 rounded-full px-3 py-1.5">
              <div className="w-2 h-2 rounded-full bg-purple-500 animate-pulse"/>
              <span className="text-xs font-bold text-purple-700">Builder Portal · Live</span>
            </div>
            <button onClick={()=>alert('Notifications — 3 new approvals pending!')}
              className="relative p-2 rounded-full hover:bg-gray-100 cursor-pointer transition-colors">
              <span className="material-symbols-outlined text-gray-500">notifications</span>
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full"/>
            </button>
            <div className="w-9 h-9 rounded-full flex items-center justify-center text-white font-black text-sm"
              style={{background:'linear-gradient(135deg,#7c3aed,#a855f7)'}}>SG</div>
          </div>
        </header>

        <main className="p-6 max-w-7xl mx-auto space-y-6">

          {/* KPI CARDS */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {[
              { label:'Active Projects',    val:'5',         sub:'2 under construction',  icon:'apartment',              subC:'text-blue-600',   border:'border-l-purple-600' },
              { label:'Total Units',        val:totalUnits,  sub:'Across all projects',    icon:'meeting_room',           subC:'text-gray-500',   border:'border-l-indigo-500' },
              { label:'Budget Utilized',    val:`${Math.round((totalSpent/totalBudget)*100)}%`, sub:`₹${totalSpent}Cr of ₹${totalBudget}Cr`, icon:'account_balance_wallet', subC:'text-amber-600', border:'border-l-amber-500' },
              { label:'RERA Approvals',     val:`${approved}/5`, sub:'3 projects cleared',icon:'verified',               subC:'text-green-600',  border:'border-l-green-500' },
            ].map(k=>(
              <div key={k.label} className={`bg-white rounded-xl border-l-4 ${k.border} p-5 shadow-sm`}>
                <div className="flex items-start justify-between mb-3">
                  <p className="text-sm font-black uppercase tracking-wider text-gray-400">{k.label}</p>
                  <span className="material-symbols-outlined text-gray-300 text-xl" style={{fontVariationSettings:"'FILL' 1"}}>{k.icon}</span>
                </div>
                <h3 className="text-3xl font-black text-gray-900 mb-1">{k.val}</h3>
                <p className={`text-xs font-bold ${k.subC}`}>{k.sub}</p>
              </div>
            ))}
          </div>

          {/* PROJECT PIPELINE + APPROVALS */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

            {/* Project table */}
            <div className="lg:col-span-8 bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between flex-wrap gap-3">
                <h3 className="font-black text-gray-900 flex items-center gap-2">
                  <span className="material-symbols-outlined text-purple-600">apartment</span>
                  Project Pipeline
                </h3>
                <div className="flex gap-2">
                  {['All','Planning','Under Construction','Completed'].map(s=>(
                    <button key={s} onClick={()=>setFilterStage(s)}
                      className={`px-3 py-1 rounded-lg text-xs font-bold cursor-pointer transition-all
                        ${filterStage===s ? 'bg-purple-700 text-white' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}`}>
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="bg-gray-50 text-xs font-black text-gray-400 uppercase tracking-wider">
                      <th className="px-6 py-3">Project</th>
                      <th className="px-4 py-3">Stage</th>
                      <th className="px-4 py-3 text-center">Units</th>
                      <th className="px-4 py-3 text-center">FSI</th>
                      <th className="px-4 py-3">RERA</th>
                      <th className="px-4 py-3">Progress</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {filtered.map(p=>(
                      <tr key={p.id} className="hover:bg-purple-50/40 cursor-pointer transition-colors"
                        onClick={()=>setActiveProject(p)}>
                        <td className="px-6 py-4">
                          <p className="font-black text-gray-900 text-sm">{p.name}</p>
                          <p className="text-xs text-gray-400 flex items-center gap-1 mt-0.5">
                            <span className="material-symbols-outlined text-xs">location_on</span>{p.loc}
                          </p>
                        </td>
                        <td className="px-4 py-4">
                          <span className={`px-2 py-0.5 rounded-full text-xs font-black ${stageColor(p.stage)}`}>{p.stage}</span>
                        </td>
                        <td className="px-4 py-4 text-center font-black text-gray-700">{p.units}</td>
                        <td className="px-4 py-4 text-center font-bold text-gray-600">{p.fsi}</td>
                        <td className="px-4 py-4">
                          <span className={`text-xs font-black ${reraColor(p.rera)}`}>{p.rera}</span>
                        </td>
                        <td className="px-4 py-4">
                          <div className="flex items-center gap-2">
                            <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                              <div className="h-2 rounded-full transition-all"
                                style={{width:`${p.progress}%`,backgroundColor:p.color}}/>
                            </div>
                            <span className="text-xs font-black text-gray-600 w-8">{p.progress}%</span>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Approval tracker */}
            <div className="lg:col-span-4 space-y-5">
              <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
                <h3 className="font-black text-gray-900 text-sm uppercase tracking-wider flex items-center gap-2 mb-4">
                  <span className="material-symbols-outlined text-amber-500">gavel</span> Approval Tracker
                </h3>
                <div className="space-y-2.5">
                  {APPROVALS.map(a=>(
                    <div key={a.label} className={`flex items-start gap-3 p-3 rounded-lg border ${a.bg} ${a.border}`}>
                      <span className={`material-symbols-outlined text-base flex-shrink-0 mt-0.5 ${a.c}`}
                        style={{fontVariationSettings:"'FILL' 1"}}>{a.icon}</span>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-black text-gray-800 truncate">{a.label}</p>
                        <p className={`text-xs font-bold ${a.c}`}>{a.status}</p>
                      </div>
                      <p className="text-[10px] text-gray-400 flex-shrink-0">{a.date}</p>
                    </div>
                  ))}
                </div>
                <button onClick={()=>alert('All approvals view — coming soon!')}
                  className="mt-4 w-full text-center text-xs font-bold text-purple-700 hover:underline cursor-pointer">
                  View all approvals →
                </button>
              </div>

              {/* Budget doughnut-style */}
              <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
                <h3 className="font-black text-gray-900 text-sm uppercase tracking-wider flex items-center gap-2 mb-4">
                  <span className="material-symbols-outlined text-purple-600">account_balance_wallet</span> Budget Overview
                </h3>
                {PROJECTS.map(p=>(
                  <div key={p.id} className="mb-3">
                    <div className="flex justify-between text-xs mb-1">
                      <span className="font-semibold text-gray-700 truncate pr-2">{p.name.split(' ').slice(0,2).join(' ')}</span>
                      <span className="font-black text-gray-600 flex-shrink-0">₹{p.spent}Cr / ₹{p.budget}Cr</span>
                    </div>
                    <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                      <div className="h-1.5 rounded-full" style={{width:`${(p.spent/p.budget)*100}%`,backgroundColor:p.color}}/>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ACTIVITY TIMELINE */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h3 className="font-black text-gray-900 flex items-center gap-2 mb-5">
              <span className="material-symbols-outlined text-purple-600">update</span> Recent Activity
            </h3>
            <div className="space-y-3">
              {TIMELINE.map((t,i)=>(
                <div key={i} className="flex items-start gap-4 py-2 border-b border-gray-50 last:border-0">
                  <div className="w-9 h-9 rounded-full bg-gray-50 flex items-center justify-center flex-shrink-0">
                    <span className={`material-symbols-outlined text-base ${t.c}`}>{t.icon}</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-gray-800">{t.event}</p>
                    <p className="text-xs text-gray-400 mt-0.5">{t.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>

      {/* Project detail modal */}
      {activeProject && (
        <div className="fixed inset-0 z-[999] bg-black/40 flex items-center justify-center p-4"
          onClick={()=>setActiveProject(null)}>
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden"
            onClick={e=>e.stopPropagation()}>
            <div className="px-6 py-4 flex items-center justify-between"
              style={{background:`${activeProject.color}15`,borderBottom:`2px solid ${activeProject.color}30`}}>
              <div>
                <h2 className="font-black text-gray-900 text-lg">{activeProject.name}</h2>
                <p className="text-sm text-gray-500 flex items-center gap-1 mt-0.5">
                  <span className="material-symbols-outlined text-xs">location_on</span>{activeProject.loc}
                </p>
              </div>
              <button onClick={()=>setActiveProject(null)} className="text-gray-400 hover:text-gray-700 cursor-pointer">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div className="grid grid-cols-3 gap-3">
                {[
                  {l:'Stage',    v:activeProject.stage},
                  {l:'Units',    v:activeProject.units},
                  {l:'FSI',      v:activeProject.fsi},
                  {l:'RERA',     v:activeProject.rera},
                  {l:'Budget',   v:`₹${activeProject.budget}Cr`},
                  {l:'Spent',    v:`₹${activeProject.spent}Cr`},
                ].map(d=>(
                  <div key={d.l} className="bg-gray-50 rounded-xl p-3">
                    <p className="text-xs text-gray-400 font-bold uppercase">{d.l}</p>
                    <p className="text-sm font-black text-gray-900 mt-0.5">{d.v}</p>
                  </div>
                ))}
              </div>
              <div>
                <div className="flex justify-between text-sm font-bold mb-2">
                  <span className="text-gray-600">Construction Progress</span>
                  <span style={{color:activeProject.color}}>{activeProject.progress}%</span>
                </div>
                <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                  <div className="h-3 rounded-full transition-all"
                    style={{width:`${activeProject.progress}%`,backgroundColor:activeProject.color}}/>
                </div>
              </div>
              <div className="flex gap-3 pt-2">
                <button onClick={()=>alert('Full project report — coming soon!')}
                  className="flex-1 font-bold py-2.5 rounded-xl text-sm text-white cursor-pointer"
                  style={{background:`linear-gradient(135deg,#7c3aed,#a855f7)`}}>
                  View Full Report
                </button>
                <button onClick={()=>alert('Site visit scheduled!')}
                  className="flex-1 border border-purple-200 text-purple-700 font-bold py-2.5 rounded-xl text-sm cursor-pointer hover:bg-purple-50 transition-colors">
                  Schedule Inspection
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* FAB */}
      <button onClick={()=>alert('New project wizard — coming soon!')}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full text-white shadow-2xl flex items-center justify-center cursor-pointer hover:scale-105 transition-transform"
        style={{background:'linear-gradient(135deg,#7c3aed,#a855f7)',boxShadow:'0 8px 30px rgba(124,58,237,0.5)'}}>
        <span className="material-symbols-outlined text-2xl">add</span>
      </button>
    </div>
  )
}
