import { Link, useLocation } from 'react-router-dom'

export default function BrokerSidebar() {
  const { pathname } = useLocation()
  const nav = (path) =>
    `nav-item flex items-center gap-3 px-3 py-3 rounded text-sm font-bold uppercase tracking-wider ${pathname === path ? 'active text-white' : 'text-white/70'}`

  return (
    <aside className="w-64 min-h-screen bg-[#001e40] fixed left-0 top-0 z-50 flex flex-col py-6 px-3 overflow-y-auto">
      <div className="px-3 mb-8">
        <Link to="/" className="text-white font-black text-2xl tracking-tight">BuildIQ</Link>
        <p className="text-white/40 text-xs mt-1 uppercase tracking-wider">Broker Portal · Ahmedabad</p>
      </div>
      <p className="text-white/30 text-xs font-bold uppercase tracking-widest px-3 mb-2">Main Menu</p>
      <nav className="flex flex-col gap-0.5">
        <Link to="/broker" className={nav('/broker')}>
          <span className="material-symbols-outlined text-xl" style={{fontVariationSettings:"'FILL' 1"}}>dashboard</span> Dashboard
        </Link>
        <Link to="/broker/intake" className={nav('/broker/intake')}>
          <span className="material-symbols-outlined text-xl">groups</span> Clients
        </Link>
        <Link to="/citizen" className="nav-item text-white/70 flex items-center gap-3 px-3 py-3 rounded text-sm font-bold uppercase tracking-wider">
          <span className="material-symbols-outlined text-xl">architecture</span> Projects
        </Link>
        <Link to="/broker/recommendations" className={nav('/broker/recommendations')}>
          <span className="material-symbols-outlined text-xl">map</span> Map View
        </Link>
        <button onClick={()=>alert('Site Visits — coming soon!')} className="nav-item text-white/70 flex items-center gap-3 px-3 py-3 rounded text-sm font-bold uppercase tracking-wider w-full text-left cursor-pointer">
          <span className="material-symbols-outlined text-xl">location_on</span> Site Visits
        </button>
        <button onClick={()=>alert('Schedule — coming soon!')} className="nav-item text-white/70 flex items-center gap-3 px-3 py-3 rounded text-sm font-bold uppercase tracking-wider w-full text-left cursor-pointer">
          <span className="material-symbols-outlined text-xl">event_available</span> Schedule
        </button>
      </nav>
      <div className="mt-auto border-t border-white/10 pt-4 flex flex-col gap-0.5">
        <button onClick={()=>alert('Settings — coming soon!')} className="nav-item text-white/70 flex items-center gap-3 px-3 py-3 rounded text-sm font-bold uppercase tracking-wider w-full text-left cursor-pointer">
          <span className="material-symbols-outlined text-xl">settings</span> Settings
        </button>
        <button onClick={()=>alert('Support — contact@buildiq.in')} className="nav-item text-white/70 flex items-center gap-3 px-3 py-3 rounded text-sm font-bold uppercase tracking-wider w-full text-left cursor-pointer">
          <span className="material-symbols-outlined text-xl">contact_support</span> Support
        </button>
        <Link to="/" className="nav-item text-white/70 flex items-center gap-3 px-3 py-3 rounded text-sm font-bold uppercase tracking-wider">
          <span className="material-symbols-outlined text-xl">home</span> Home
        </Link>
        <Link to="/login" className="nav-item text-red-400/80 flex items-center gap-3 px-3 py-3 rounded text-sm font-bold uppercase tracking-wider">
          <span className="material-symbols-outlined text-xl">logout</span> Sign Out
        </Link>
      </div>
      <Link to="/broker/intake" className="mt-4 mx-2 bg-blue-500 hover:bg-blue-400 text-white text-sm font-bold uppercase tracking-widest py-3 rounded flex items-center justify-center gap-2 transition-all">
        <span className="material-symbols-outlined text-base">add</span> New Intake
      </Link>
    </aside>
  )
}
