import { Link, useNavigate } from 'react-router-dom'
import BrokerSidebar from '../components/BrokerSidebar'

const CURRENT_AGENT = { id:'a1', name:'Rahul Shah', designation:'Senior Agent', territory:'Satellite / Prahlad Nagar' }

const ALL_CLIENTS = [
  { agentId:'a1', name:'Rajan Shah', type:'Private Investor', email:'rajan@shahgroup.in', phone:'+91 98254 43210', loc:'Satellite, Prahlad Nagar', budget:'₹1.5Cr – 3Cr', status:'Negotiation', statusC:'bg-blue-900 text-white', activity:'Apr 18 · Docs sent', path:'/broker/recommendations' },
  { agentId:'a1', name:'Priya Desai', type:'Residential – End User', email:'priya.desai@gmail.com', phone:'+91 99040 12345', loc:'Bodakdev, Vastrapur', budget:'₹80L – 1.2Cr', status:'Visit Scheduled', statusC:'bg-blue-100 text-blue-800', activity:'Apr 19 · Confirmed', path:'/broker/recommendations' },
  { agentId:'a1', name:'Neha Joshi', type:'Residential Relocation', email:'neha.j@outlook.com', phone:'+91 95375 88800', loc:'Thaltej, Shilaj', budget:'₹60L – 90L', status:'Inquiry', statusC:'bg-red-100 text-red-700', activity:'Missing Info · Form pending', path:'/broker/intake' },
  { agentId:'a2', name:'Patel Enterprises', type:'Commercial Office', email:'contact@patelent.com', phone:'+91 97240 55511', loc:'SG Road, GIFT City', budget:'₹3Cr – 7Cr', status:'Shortlisting', statusC:'bg-gray-200 text-gray-700', activity:'Apr 17 · 3 props added', path:'/broker/intake' },
  { agentId:'a2', name:'Mahesh Kumar', type:'Plot Investment', email:'m.kumar@techfirm.co', phone:'+91 88660 77123', loc:'Bopal, South Bopal', budget:'₹40L – 65L', status:'Closed ✓', statusC:'bg-green-100 text-green-800', activity:'Apr 15 · Deal done', path:'/broker/property' },
]

const clients = ALL_CLIENTS.filter(c => c.agentId === CURRENT_AGENT.id)

export default function BrokerDashboard() {
  const navigate = useNavigate()
  return (
    <div className="bg-gray-50 text-gray-900 flex">
      <BrokerSidebar />
      <div className="ml-64 flex-1">
        {/* TOPBAR */}
        <header className="bg-white border-b border-gray-200 sticky top-0 z-40 flex items-center justify-between px-8 h-16">
          <h1 className="text-xl font-black text-gray-900 tracking-tight">Dashboard Overview</h1>
          <div className="flex items-center gap-4">
            <div className="relative">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">search</span>
              <input type="text" placeholder="Search clients or projects…" className="border border-gray-200 rounded-lg pl-10 pr-4 py-2.5 text-sm w-72 focus:ring-2 focus:ring-blue-500 focus:border-transparent"/>
            </div>
            <button onClick={()=>alert('3 new notifications')} className="relative p-2 text-gray-500 hover:bg-gray-100 rounded-full transition-colors cursor-pointer">
              <span className="material-symbols-outlined">notifications</span>
              <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-red-500 rounded-full"></span>
            </button>
            <button onClick={()=>alert('Help & Documentation')} className="p-2 text-gray-500 hover:bg-gray-100 rounded-full transition-colors cursor-pointer">
              <span className="material-symbols-outlined">help_outline</span>
            </button>
            <div className="flex items-center gap-3 border-l border-gray-200 pl-4 cursor-pointer hover:bg-gray-50 rounded-lg p-2 transition-colors" onClick={()=>alert('Profile Settings')}>
              <div className="text-right">
                <p className="text-sm font-bold text-gray-900">{CURRENT_AGENT.name}</p>
                <p className="text-xs text-gray-400 uppercase tracking-tight">{CURRENT_AGENT.designation}</p>
              </div>
              <div className="w-10 h-10 bg-blue-900 rounded-full flex items-center justify-center text-white font-bold">{CURRENT_AGENT.name.split(' ').map(n=>n[0]).join('')}</div>
            </div>
          </div>
        </header>

        <main className="p-8 space-y-6 max-w-7xl mx-auto">
          {/* Alert */}
          <div className="bg-blue-50 border-l-4 border-blue-900 rounded-lg p-4 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="bg-blue-900 p-2 rounded"><span className="material-symbols-outlined text-white">pending_actions</span></div>
              <div>
                <p className="font-bold text-blue-900 text-base">Requirement Alerts</p>
                <p className="text-gray-600 text-sm mt-0.5">Complete Requirement Form for{' '}
                  <span className="font-bold underline cursor-pointer hover:text-blue-900" onClick={()=>navigate('/broker/intake')}>Rajan Shah</span> and{' '}
                  <span className="font-bold underline cursor-pointer hover:text-blue-900" onClick={()=>navigate('/broker/intake')}>Patel Enterprises</span> to proceed to shortlisting.
                </p>
              </div>
            </div>
            <Link to="/broker/intake" className="bg-blue-900 text-white text-sm font-bold uppercase tracking-wider px-5 py-2.5 rounded-lg hover:bg-blue-800 transition-colors whitespace-nowrap">Complete Now</Link>
          </div>

          {/* Stat Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {[
              {label:'Total Clients',val:'87',icon:'groups',color:'border-blue-900',hov:'hover:bg-blue-900',sub:'↑ 12% from last month',subC:'text-green-600 group-hover:text-green-300',path:'/broker/intake'},
              {label:'Active Requirements',val:'34',icon:'assignment',color:'border-indigo-600',hov:'hover:bg-indigo-700',sub:'6 awaiting feedback',subC:'text-blue-600 group-hover:text-blue-200',path:null},
              {label:'Site Visits Scheduled',val:'14',icon:'location_city',color:'border-gray-500',hov:'hover:bg-gray-700',sub:'2 scheduled for today',subC:'text-orange-500 group-hover:text-orange-300',path:null},
              {label:'Recently Added',val:'05',icon:'person_add',color:'border-gray-400',hov:'hover:bg-gray-600',sub:'Past 7 days',subC:'text-gray-400 group-hover:text-gray-200',path:null},
            ].map(s=>(
              <div key={s.label}
                onClick={()=>s.path ? navigate(s.path) : alert(`${s.label}: ${s.val}`)}
                className={`stat-card bg-white border-l-4 ${s.color} p-5 rounded-lg shadow-sm group ${s.hov} cursor-pointer transition-all`}>
                <p className="text-sm font-bold uppercase tracking-wider text-gray-500 group-hover:text-blue-200 mb-2">{s.label}</p>
                <div className="flex items-end justify-between">
                  <h3 className="text-4xl font-black text-blue-900 group-hover:text-white">{s.val}</h3>
                  <span className="material-symbols-outlined text-blue-900/20 group-hover:text-white/20 text-4xl">{s.icon}</span>
                </div>
                <p className={`text-sm font-bold mt-3 ${s.subC}`}>{s.sub}</p>
              </div>
            ))}
          </div>

          {/* Quick Actions + Schedule */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-8 bg-gray-100 p-8 rounded-xl">
              <h2 className="text-2xl font-black text-gray-900 tracking-tight mb-1">Operational Command</h2>
              <p className="text-gray-500 text-sm mb-6">Streamline your workflow — access core tools for the Ahmedabad market.</p>
              <div className="grid grid-cols-3 gap-4">
                <Link to="/broker/intake" className="bg-blue-900 text-white p-6 rounded-xl flex flex-col items-start gap-3 hover:bg-blue-800 hover:-translate-y-1 transition-all shadow-md cursor-pointer">
                  <span className="material-symbols-outlined text-3xl">person_add</span>
                  <span className="font-bold uppercase tracking-wide text-sm">Add New Client</span>
                </Link>
                <Link to="/broker/intake" className="bg-white text-gray-800 border border-gray-200 p-6 rounded-xl flex flex-col items-start gap-3 hover:bg-blue-50 hover:-translate-y-1 transition-all shadow-sm cursor-pointer">
                  <span className="material-symbols-outlined text-3xl text-blue-900">description</span>
                  <span className="font-bold uppercase tracking-wide text-sm">Requirement Form</span>
                </Link>
                <Link to="/broker/recommendations" className="bg-white text-gray-800 border border-gray-200 p-6 rounded-xl flex flex-col items-start gap-3 hover:bg-blue-50 hover:-translate-y-1 transition-all shadow-sm cursor-pointer">
                  <span className="material-symbols-outlined text-3xl text-blue-900">map</span>
                  <span className="font-bold uppercase tracking-wide text-sm">Search Projects</span>
                </Link>
                <Link to="/broker/property" className="bg-white text-gray-800 border border-gray-200 p-6 rounded-xl flex flex-col items-start gap-3 hover:bg-blue-50 hover:-translate-y-1 transition-all shadow-sm cursor-pointer">
                  <span className="material-symbols-outlined text-3xl text-blue-900">view_in_ar</span>
                  <span className="font-bold uppercase tracking-wide text-sm">3D BIM Viewer</span>
                </Link>
                <Link to="/broker/recommendations" className="bg-white text-gray-800 border border-gray-200 p-6 rounded-xl flex flex-col items-start gap-3 hover:bg-blue-50 hover:-translate-y-1 transition-all shadow-sm cursor-pointer">
                  <span className="material-symbols-outlined text-3xl text-blue-900">compare_arrows</span>
                  <span className="font-bold uppercase tracking-wide text-sm">Compare Projects</span>
                </Link>
                <button onClick={()=>alert('Site Visit scheduling — select a client and property first!')} className="bg-white text-gray-800 border border-gray-200 p-6 rounded-xl flex flex-col items-start gap-3 hover:bg-blue-50 hover:-translate-y-1 transition-all shadow-sm cursor-pointer w-full text-left">
                  <span className="material-symbols-outlined text-3xl text-blue-900">event_available</span>
                  <span className="font-bold uppercase tracking-wide text-sm">Site Visit</span>
                </button>
              </div>
            </div>

            {/* Schedule */}
            <div className="lg:col-span-4 bg-white border-t-4 border-blue-900 rounded-xl p-6 shadow-sm">
              <h3 className="text-sm font-black uppercase tracking-widest text-gray-400 mb-4">Upcoming Schedule</h3>
              <div className="space-y-4">
                {[
                  {month:'APR',day:'21',title:'Site Visit: Safal Parisar',client:'Client: Rajan Shah',time:'10:30 AM',icon:'schedule',active:true},
                  {month:'APR',day:'23',title:'Requirement Sync',client:'Client: Patel Enterprises',time:'03:00 PM',icon:'video_call',active:false},
                  {month:'APR',day:'26',title:'Project Launch: Savvy Swaraj',client:'Thaltej, Ahmedabad',time:'11:00 AM',icon:'event',active:false},
                ].map((ev,i)=>(
                  <div key={ev.day} className={`flex gap-3 items-start ${i<2?'border-b border-gray-100 pb-4':''} cursor-pointer hover:bg-gray-50 rounded-lg p-1 transition-colors`} onClick={()=>alert(`${ev.title}\n${ev.client} — ${ev.time}`)}>
                    <div className={`${ev.active?'bg-blue-100':'bg-gray-100'} p-2 text-center min-w-[3.5rem] rounded-lg`}>
                      <p className={`text-xs font-bold uppercase leading-tight ${ev.active?'text-blue-800':'text-gray-500'}`}>{ev.month}</p>
                      <p className={`text-xl font-black leading-tight ${ev.active?'text-blue-900':'text-gray-400'}`}>{ev.day}</p>
                    </div>
                    <div>
                      <p className="text-sm font-bold text-gray-900">{ev.title}</p>
                      <p className="text-sm text-gray-500 mt-0.5">{ev.client}</p>
                      <div className="flex items-center gap-1 mt-1.5 text-sm font-bold text-blue-900">
                        <span className="material-symbols-outlined text-sm">{ev.icon}</span> {ev.time}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <button onClick={()=>alert('Full calendar — coming soon!')} className="w-full mt-4 py-2.5 text-sm font-black uppercase tracking-widest text-blue-900 border border-blue-900 rounded-lg hover:bg-blue-900 hover:text-white transition-all cursor-pointer">
                View Full Calendar
              </button>
            </div>
          </div>

          {/* Client Table */}
          <div className="bg-white shadow-sm rounded-xl overflow-hidden">
            <div className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-gray-50 border-b border-gray-200">
              <h2 className="text-lg font-black text-gray-900 tracking-tight">My Clients — {CURRENT_AGENT.territory}</h2>
              <div className="flex flex-wrap items-center gap-3">
                <div className="relative">
                  <input type="text" placeholder="Filter by name…" className="border border-gray-200 rounded-lg text-sm pl-9 pr-4 py-2 w-52 focus:ring-2 focus:ring-blue-500"/>
                  <span className="material-symbols-outlined absolute left-2.5 top-2.5 text-sm text-gray-400">filter_list</span>
                </div>
                <select className="border border-gray-200 rounded-lg text-sm py-2 px-3 focus:ring-2 focus:ring-blue-500">
                  <option>All Statuses</option><option>Shortlisting</option><option>Negotiation</option><option>Site Visit</option><option>Closed</option>
                </select>
                <select className="border border-gray-200 rounded-lg text-sm py-2 px-3 focus:ring-2 focus:ring-blue-500">
                  <option>Budget: Any</option><option>₹50L – 1Cr</option><option>₹1Cr – 2.5Cr</option><option>₹2.5Cr – 5Cr</option><option>₹5Cr+</option>
                </select>
                <Link to="/broker/intake" className="bg-blue-900 text-white text-sm font-bold px-4 py-2 rounded-lg hover:bg-blue-800 transition-colors flex items-center gap-1">
                  <span className="material-symbols-outlined text-base">add</span> New Client
                </Link>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-gray-100 text-sm font-black uppercase tracking-wider text-gray-500">
                    <th className="px-6 py-4">Client Name</th><th className="px-6 py-4">Contact</th>
                    <th className="px-6 py-4">Locality Preference</th><th className="px-6 py-4">Budget</th>
                    <th className="px-6 py-4">Status</th><th className="px-6 py-4">Last Activity</th>
                    <th className="px-6 py-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {clients.map(c=>(
                    <tr key={c.name} className="transition-colors cursor-pointer hover:bg-blue-50" onClick={()=>navigate(c.path)}>
                      <td className="px-6 py-4"><p className="text-sm font-bold text-gray-900">{c.name}</p><p className="text-sm text-gray-400 mt-0.5">{c.type}</p></td>
                      <td className="px-6 py-4"><p className="text-sm">{c.email}</p><p className="text-sm text-gray-400 mt-0.5">{c.phone}</p></td>
                      <td className="px-6 py-4 text-sm text-gray-600">{c.loc}</td>
                      <td className="px-6 py-4 text-sm font-bold text-gray-800">{c.budget}</td>
                      <td className="px-6 py-4"><span className={`${c.statusC} text-xs font-bold px-2.5 py-1 rounded-full uppercase`}>{c.status}</span></td>
                      <td className="px-6 py-4 text-sm text-gray-600">{c.activity}</td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex justify-end gap-1">
                          <button onClick={e=>{e.stopPropagation();navigate('/broker/recommendations')}} title="View Recommendations" className="p-2 hover:bg-blue-900 hover:text-white text-blue-900 rounded-lg transition-all cursor-pointer">
                            <span className="material-symbols-outlined text-base">visibility</span>
                          </button>
                          <button onClick={e=>{e.stopPropagation();navigate('/broker/intake')}} title="Edit Client" className="p-2 hover:bg-blue-900 hover:text-white text-blue-900 rounded-lg transition-all cursor-pointer">
                            <span className="material-symbols-outlined text-base">edit</span>
                          </button>
                          <button onClick={e=>{e.stopPropagation();alert(`Sharing ${c.name}'s profile…`)}} title="Share" className="p-2 hover:bg-blue-900 hover:text-white text-blue-900 rounded-lg transition-all cursor-pointer">
                            <span className="material-symbols-outlined text-base">share</span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="p-4 bg-gray-50 flex items-center justify-between border-t border-gray-200">
              <p className="text-sm font-semibold text-gray-400">Showing {clients.length} of {clients.length} my clients</p>
              <div className="flex gap-2">
                <button className="px-4 py-2 text-sm border border-gray-200 text-gray-400 rounded-lg cursor-not-allowed">Previous</button>
                <button onClick={()=>alert('Loading next page…')} className="px-4 py-2 text-sm border border-blue-900 text-blue-900 font-bold rounded-lg hover:bg-blue-900 hover:text-white transition-all cursor-pointer">Next →</button>
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* FAB */}
      <Link to="/broker/intake" title="New Client Intake" className="fixed bottom-8 right-8 z-50 bg-blue-900 text-white w-16 h-16 rounded-full shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all hover:bg-blue-800">
        <span className="material-symbols-outlined text-3xl">add</span>
      </Link>
    </div>
  )
}
