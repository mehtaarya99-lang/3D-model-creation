import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const FIRM = { name:'Shah Realty Group', city:'Ahmedabad', since:'2011' }

const AGENTS = [
  { id:'a1', name:'Rahul Shah',   initials:'RS', designation:'Senior Agent', territory:'Satellite / Prahlad Nagar', clients:12, visits:8,  conversion:33, revenue:'₹6.2L',  status:'Active',   color:'#0050d0' },
  { id:'a2', name:'Meera Patel',  initials:'MP', designation:'Senior Agent', territory:'Bodakdev / Vastrapur',     clients:18, visits:14, conversion:44, revenue:'₹11.4L', status:'Active',   color:'#7c3aed' },
  { id:'a3', name:'Vikram Joshi', initials:'VJ', designation:'Junior Agent', territory:'Thaltej / Shilaj',         clients:9,  visits:6,  conversion:22, revenue:'₹3.8L',  status:'Active',   color:'#0d7a5f' },
  { id:'a4', name:'Anita Mehta',  initials:'AM', designation:'Team Lead',    territory:'SG Road / GIFT City',      clients:21, visits:16, conversion:52, revenue:'₹18.6L', status:'Inactive', color:'#dc2626' },
]

const ACTIVITY = [
  { agent:'Meera Patel',  action:'Added new client — Sunita Kapoor',     time:'10 min ago',  icon:'person_add',     color:'#7c3aed' },
  { agent:'Rahul Shah',   action:'Scheduled site visit for Rajan Shah',   time:'42 min ago',  icon:'event_available',color:'#0050d0' },
  { agent:'Vikram Joshi', action:'Sent requirement form to Kiran Bhatt',  time:'1 hr ago',    icon:'description',    color:'#0d7a5f' },
  { agent:'Meera Patel',  action:'Closed deal — Patel Enterprises ✓',     time:'3 hrs ago',   icon:'verified',       color:'#16a34a' },
  { agent:'Rahul Shah',   action:'Updated shortlist for Priya Desai',     time:'Yesterday',   icon:'edit_note',      color:'#0050d0' },
]

const EMPTY_AGENT = { name:'', mobile:'', email:'', designation:'Senior Agent', territory:'' }

function FirmSidebar() {
  return (
    <aside className="w-64 min-h-screen bg-[#001e40] fixed left-0 top-0 z-50 flex flex-col py-6 px-3 overflow-y-auto">
      <div className="px-3 mb-8">
        <Link to="/" className="text-white font-black text-2xl tracking-tight">BuildIQ</Link>
        <p className="text-white/40 text-xs mt-1 uppercase tracking-wider">Firm Admin · {FIRM.city}</p>
      </div>
      <p className="text-white/30 text-xs font-bold uppercase tracking-widest px-3 mb-2">Firm Management</p>
      <nav className="flex flex-col gap-0.5">
        <Link to="/broker-firm" className="nav-item active text-white flex items-center gap-3 px-3 py-3 rounded text-sm font-bold uppercase tracking-wider">
          <span className="material-symbols-outlined text-xl" style={{fontVariationSettings:"'FILL' 1"}}>dashboard</span> Dashboard
        </Link>
        <button onClick={()=>document.getElementById('agents-section')?.scrollIntoView({behavior:'smooth'})}
          className="nav-item text-white/70 flex items-center gap-3 px-3 py-3 rounded text-sm font-bold uppercase tracking-wider w-full text-left cursor-pointer">
          <span className="material-symbols-outlined text-xl">groups</span> My Agents
        </button>
        <button onClick={()=>document.getElementById('activity-section')?.scrollIntoView({behavior:'smooth'})}
          className="nav-item text-white/70 flex items-center gap-3 px-3 py-3 rounded text-sm font-bold uppercase tracking-wider w-full text-left cursor-pointer">
          <span className="material-symbols-outlined text-xl">timeline</span> Client Activity
        </button>
        <button onClick={()=>document.getElementById('analytics-section')?.scrollIntoView({behavior:'smooth'})}
          className="nav-item text-white/70 flex items-center gap-3 px-3 py-3 rounded text-sm font-bold uppercase tracking-wider w-full text-left cursor-pointer">
          <span className="material-symbols-outlined text-xl">bar_chart</span> Analytics
        </button>
      </nav>
      <div className="mt-auto border-t border-white/10 pt-4 flex flex-col gap-0.5">
        <button onClick={()=>alert('Settings — coming soon!')}
          className="nav-item text-white/70 flex items-center gap-3 px-3 py-3 rounded text-sm font-bold uppercase tracking-wider w-full text-left cursor-pointer">
          <span className="material-symbols-outlined text-xl">settings</span> Settings
        </button>
        <Link to="/" className="nav-item text-white/70 flex items-center gap-3 px-3 py-3 rounded text-sm font-bold uppercase tracking-wider">
          <span className="material-symbols-outlined text-xl">home</span> Home
        </Link>
        <Link to="/login" className="nav-item text-red-400/80 flex items-center gap-3 px-3 py-3 rounded text-sm font-bold uppercase tracking-wider">
          <span className="material-symbols-outlined text-xl">logout</span> Sign Out
        </Link>
      </div>
    </aside>
  )
}

export default function BrokerFirmDashboard() {
  const navigate = useNavigate()
  const [agents, setAgents]       = useState(AGENTS)
  const [showModal, setShowModal]  = useState(false)
  const [form, setForm]            = useState(EMPTY_AGENT)
  const [viewAgent, setViewAgent]  = useState(null)
  const [formSaved, setFormSaved]  = useState(false)

  const totalClients    = agents.reduce((s,a) => s + a.clients, 0)
  const avgConversion   = Math.round(agents.reduce((s,a) => s + a.conversion, 0) / agents.length)
  const activeAgents    = agents.filter(a => a.status === 'Active').length

  const handleAddAgent = () => {
    if (!form.name || !form.mobile) return
    const initials = form.name.trim().split(' ').map(n=>n[0]).join('').toUpperCase().slice(0,2)
    setAgents(prev => [...prev, {
      id:`a${Date.now()}`, name:form.name, initials, designation:form.designation,
      territory:form.territory || 'Ahmedabad', clients:0, visits:0, conversion:0,
      revenue:'₹0', status:'Active', color:'#0050d0', mobile:form.mobile, email:form.email,
    }])
    setFormSaved(true)
    setTimeout(() => { setShowModal(false); setForm(EMPTY_AGENT); setFormSaved(false) }, 1200)
  }

  return (
    <div className="bg-gray-50 text-gray-900 flex">
      <FirmSidebar />
      <div className="ml-64 flex-1">

        {/* TOPBAR */}
        <header className="bg-white border-b border-gray-200 sticky top-0 z-40 flex items-center justify-between px-8 h-16">
          <div>
            <h1 className="text-xl font-black text-gray-900 tracking-tight">{FIRM.name}</h1>
            <p className="text-xs text-gray-400 uppercase tracking-wider">Firm Command Centre · Est. {FIRM.since}</p>
          </div>
          <div className="flex items-center gap-4">
            <button onClick={()=>alert('3 new notifications')} className="relative p-2 text-gray-500 hover:bg-gray-100 rounded-full transition-colors cursor-pointer">
              <span className="material-symbols-outlined">notifications</span>
              <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-red-500 rounded-full"></span>
            </button>
            <div className="flex items-center gap-3 border-l border-gray-200 pl-4">
              <div className="text-right">
                <p className="text-sm font-bold text-gray-900">Admin</p>
                <p className="text-xs text-gray-400 uppercase tracking-tight">Firm Owner</p>
              </div>
              <div className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm"
                style={{background:'linear-gradient(135deg,#001e40,#0050d0)'}}>SRG</div>
            </div>
          </div>
        </header>

        <main className="p-8 space-y-8 max-w-7xl mx-auto">

          {/* KPI Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {[
              { label:'Total Agents',       val:agents.length,    icon:'badge',           color:'border-blue-900',   bg:'hover:bg-blue-900',   sub:`${activeAgents} active`,              subC:'text-green-600 group-hover:text-green-300' },
              { label:'Total Clients',      val:totalClients,     icon:'groups',          color:'border-indigo-600', bg:'hover:bg-indigo-700', sub:'Firm-wide portfolio',                 subC:'text-blue-600 group-hover:text-blue-200' },
              { label:'Avg Conversion',     val:`${avgConversion}%`, icon:'trending_up',  color:'border-green-600',  bg:'hover:bg-green-700',  sub:'Across all active agents',            subC:'text-green-600 group-hover:text-green-300' },
              { label:'Revenue This Month', val:'₹40L',           icon:'currency_rupee',  color:'border-gray-500',   bg:'hover:bg-gray-700',   sub:'↑ 14% from last month',               subC:'text-orange-500 group-hover:text-orange-300' },
            ].map(s => (
              <div key={s.label}
                className={`bg-white border-l-4 ${s.color} p-5 rounded-lg shadow-sm group ${s.bg} cursor-default transition-all`}>
                <p className="text-sm font-bold uppercase tracking-wider text-gray-500 group-hover:text-blue-200 mb-2">{s.label}</p>
                <div className="flex items-end justify-between">
                  <h3 className="text-4xl font-black text-blue-900 group-hover:text-white">{s.val}</h3>
                  <span className="material-symbols-outlined text-blue-900/20 group-hover:text-white/20 text-4xl">{s.icon}</span>
                </div>
                <p className={`text-sm font-bold mt-3 ${s.subC}`}>{s.sub}</p>
              </div>
            ))}
          </div>

          {/* Agent Management Table */}
          <div id="agents-section" className="bg-white shadow-sm rounded-xl overflow-hidden">
            <div className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-gray-50 border-b border-gray-200">
              <div>
                <h2 className="text-lg font-black text-gray-900 tracking-tight">Agent Management</h2>
                <p className="text-xs text-gray-400 mt-0.5">View performance, manage territories, add new agents</p>
              </div>
              <button onClick={()=>setShowModal(true)}
                className="bg-blue-900 text-white text-sm font-bold px-4 py-2.5 rounded-lg hover:bg-blue-800 transition-colors flex items-center gap-2 cursor-pointer whitespace-nowrap">
                <span className="material-symbols-outlined text-base">person_add</span> Add New Agent
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-gray-100 text-xs font-black uppercase tracking-wider text-gray-500">
                    <th className="px-6 py-4">Agent</th>
                    <th className="px-6 py-4">Territory</th>
                    <th className="px-6 py-4 text-center">Clients</th>
                    <th className="px-6 py-4 text-center">Visits</th>
                    <th className="px-6 py-4 text-center">Conversion</th>
                    <th className="px-6 py-4 text-center">Revenue</th>
                    <th className="px-6 py-4 text-center">Status</th>
                    <th className="px-6 py-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {agents.map(a => (
                    <tr key={a.id} className="hover:bg-blue-50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-full flex items-center justify-center text-white text-xs font-black flex-shrink-0"
                            style={{background:a.color}}>{a.initials}</div>
                          <div>
                            <p className="text-sm font-bold text-gray-900">{a.name}</p>
                            <p className="text-xs text-gray-400">{a.designation}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">{a.territory}</td>
                      <td className="px-6 py-4 text-center">
                        <span className="text-sm font-black text-blue-900">{a.clients}</span>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <span className="text-sm font-bold text-gray-700">{a.visits}</span>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <div className="flex items-center gap-2">
                          <div className="flex-1 bg-gray-100 rounded-full h-1.5">
                            <div className="h-1.5 rounded-full" style={{width:`${a.conversion}%`, background:a.color}}/>
                          </div>
                          <span className="text-xs font-black text-gray-700 w-8">{a.conversion}%</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <span className="text-sm font-bold text-gray-800">{a.revenue}</span>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <span className={`text-xs font-bold px-2.5 py-1 rounded-full uppercase ${
                          a.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-700'}`}>
                          {a.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex justify-end gap-1">
                          <button onClick={()=>setViewAgent(a)} title="View Profile"
                            className="p-2 hover:bg-blue-900 hover:text-white text-blue-900 rounded-lg transition-all cursor-pointer">
                            <span className="material-symbols-outlined text-base">visibility</span>
                          </button>
                          <button onClick={()=>setAgents(prev=>prev.map(x=>x.id===a.id?{...x,status:x.status==='Active'?'Inactive':'Active'}:x))}
                            title={a.status==='Active'?'Deactivate':'Activate'}
                            className="p-2 hover:bg-red-600 hover:text-white text-gray-400 rounded-lg transition-all cursor-pointer">
                            <span className="material-symbols-outlined text-base">{a.status==='Active'?'block':'check_circle'}</span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Analytics + Activity */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

            {/* Per-Agent Bar Chart */}
            <div id="analytics-section" className="lg:col-span-7 bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-base font-black text-gray-900 mb-1">Agent Performance</h3>
              <p className="text-xs text-gray-400 mb-6">Client count and conversion rate per agent</p>
              <div className="space-y-5">
                {agents.filter(a=>a.status==='Active').map(a => (
                  <div key={a.id}>
                    <div className="flex items-center justify-between mb-1.5">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-full flex items-center justify-center text-white text-[10px] font-black"
                          style={{background:a.color}}>{a.initials}</div>
                        <span className="text-sm font-bold text-gray-800">{a.name}</span>
                        <span className="text-xs text-gray-400">{a.designation}</span>
                      </div>
                      <div className="flex items-center gap-4 text-xs font-bold">
                        <span className="text-gray-500">{a.clients} clients</span>
                        <span style={{color:a.color}}>{a.conversion}% conv.</span>
                      </div>
                    </div>
                    <div className="flex gap-1.5 h-3">
                      <div className="rounded-full h-full" style={{width:`${(a.clients/25)*100}%`, background:a.color+'cc', minWidth:'4px'}}/>
                      <div className="rounded-full h-full bg-gray-100" style={{flex:1}}/>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 pt-4 border-t border-gray-100 grid grid-cols-3 gap-4">
                {[
                  { label:'Best Conversion', val:agents.reduce((b,a)=>a.conversion>b.conversion?a:b,agents[0]).name, icon:'emoji_events', color:'#f59e0b' },
                  { label:'Most Clients',    val:agents.reduce((b,a)=>a.clients>b.clients?a:b,agents[0]).name,    icon:'groups',       color:'#0050d0' },
                  { label:'Most Visits',     val:agents.reduce((b,a)=>a.visits>b.visits?a:b,agents[0]).name,     icon:'location_on',  color:'#0d7a5f' },
                ].map(s=>(
                  <div key={s.label} className="text-center p-3 bg-gray-50 rounded-lg">
                    <span className="material-symbols-outlined text-xl mb-1 block" style={{color:s.color}}>{s.icon}</span>
                    <p className="text-xs font-black text-gray-700">{s.val}</p>
                    <p className="text-[10px] text-gray-400 uppercase tracking-wider mt-0.5">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Activity Feed */}
            <div id="activity-section" className="lg:col-span-5 bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-base font-black text-gray-900 mb-1">Firm-Wide Activity</h3>
              <p className="text-xs text-gray-400 mb-5">Recent actions across all agents</p>
              <div className="space-y-4">
                {ACTIVITY.map((ev,i)=>(
                  <div key={i} className="flex gap-3 items-start">
                    <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
                      style={{background:ev.color+'18', border:`1.5px solid ${ev.color}30`}}>
                      <span className="material-symbols-outlined text-sm" style={{color:ev.color}}>{ev.icon}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-bold text-gray-800 truncate">{ev.action}</p>
                      <div className="flex items-center gap-1.5 mt-0.5">
                        <span className="text-xs font-bold" style={{color:ev.color}}>{ev.agent}</span>
                        <span className="text-xs text-gray-400">· {ev.time}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <button onClick={()=>alert('Full activity log — coming soon!')}
                className="w-full mt-5 py-2.5 text-sm font-black uppercase tracking-widest text-blue-900 border border-blue-900 rounded-lg hover:bg-blue-900 hover:text-white transition-all cursor-pointer">
                View Full Log
              </button>
            </div>
          </div>
        </main>
      </div>

      {/* Add Agent Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{background:'rgba(0,0,0,0.5)'}}>
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-8">
            {formSaved ? (
              <div className="text-center py-6">
                <span className="material-symbols-outlined text-5xl text-green-500 block mb-3">check_circle</span>
                <h3 className="text-xl font-black text-gray-900">Agent Added!</h3>
                <p className="text-gray-500 text-sm mt-1">{form.name} has been added to your firm.</p>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-black text-gray-900">Add New Agent</h3>
                  <button onClick={()=>setShowModal(false)} className="p-2 hover:bg-gray-100 rounded-full cursor-pointer transition-colors">
                    <span className="material-symbols-outlined text-gray-400">close</span>
                  </button>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-1.5">Full Name *</label>
                    <input type="text" value={form.name} onChange={e=>setForm(f=>({...f,name:e.target.value}))}
                      placeholder="e.g. Ravi Sharma"
                      className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"/>
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-1.5">Mobile Number *</label>
                    <input type="tel" value={form.mobile} onChange={e=>setForm(f=>({...f,mobile:e.target.value}))}
                      placeholder="+91 98765 43210"
                      className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"/>
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-1.5">Email Address</label>
                    <input type="email" value={form.email} onChange={e=>setForm(f=>({...f,email:e.target.value}))}
                      placeholder="agent@shahrealty.in"
                      className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"/>
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-1.5">Designation</label>
                    <select value={form.designation} onChange={e=>setForm(f=>({...f,designation:e.target.value}))}
                      className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none bg-white">
                      <option>Junior Agent</option>
                      <option>Senior Agent</option>
                      <option>Team Lead</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-1.5">Assigned Territory</label>
                    <input type="text" value={form.territory} onChange={e=>setForm(f=>({...f,territory:e.target.value}))}
                      placeholder="e.g. Bopal / South Bopal"
                      className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"/>
                  </div>
                </div>
                <div className="flex gap-3 mt-6">
                  <button onClick={()=>setShowModal(false)}
                    className="flex-1 py-3 border border-gray-200 rounded-xl text-sm font-bold text-gray-500 hover:bg-gray-50 transition-colors cursor-pointer">
                    Cancel
                  </button>
                  <button onClick={handleAddAgent}
                    disabled={!form.name || !form.mobile}
                    className={`flex-1 py-3 rounded-xl text-sm font-bold transition-colors cursor-pointer
                      ${form.name && form.mobile ? 'bg-blue-900 text-white hover:bg-blue-800' : 'bg-gray-100 text-gray-400 cursor-not-allowed'}`}>
                    Add Agent
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* Agent Profile Drawer */}
      {viewAgent && (
        <div className="fixed inset-0 z-50 flex justify-end" style={{background:'rgba(0,0,0,0.4)'}} onClick={()=>setViewAgent(null)}>
          <div className="w-96 bg-white h-full shadow-2xl p-8 overflow-y-auto" onClick={e=>e.stopPropagation()}>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-black text-gray-900">Agent Profile</h3>
              <button onClick={()=>setViewAgent(null)} className="p-2 hover:bg-gray-100 rounded-full cursor-pointer">
                <span className="material-symbols-outlined text-gray-400">close</span>
              </button>
            </div>
            <div className="text-center mb-6">
              <div className="w-20 h-20 rounded-full flex items-center justify-center text-white text-2xl font-black mx-auto mb-3"
                style={{background:viewAgent.color}}>{viewAgent.initials}</div>
              <h4 className="text-xl font-black text-gray-900">{viewAgent.name}</h4>
              <p className="text-sm text-gray-500">{viewAgent.designation}</p>
              <span className={`inline-block mt-2 text-xs font-bold px-3 py-1 rounded-full uppercase ${
                viewAgent.status==='Active'?'bg-green-100 text-green-800':'bg-red-100 text-red-700'}`}>
                {viewAgent.status}
              </span>
            </div>
            <div className="space-y-4">
              {[
                { label:'Territory',   val:viewAgent.territory,    icon:'location_on' },
                { label:'Clients',     val:viewAgent.clients,      icon:'groups' },
                { label:'Site Visits', val:viewAgent.visits,       icon:'event_available' },
                { label:'Conversion',  val:`${viewAgent.conversion}%`, icon:'trending_up' },
                { label:'Revenue',     val:viewAgent.revenue,      icon:'currency_rupee' },
              ].map(s=>(
                <div key={s.label} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <span className="material-symbols-outlined text-base text-gray-400">{s.icon}</span>
                  <div>
                    <p className="text-xs text-gray-400 uppercase tracking-wider font-bold">{s.label}</p>
                    <p className="text-sm font-black text-gray-800">{s.val}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
