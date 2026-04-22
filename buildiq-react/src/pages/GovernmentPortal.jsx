import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import GISMap from './GISMap'

const ZONES = [
  {zone:'Satellite / Prahlad Nagar',p:'48',price:'7,200',trend:'↑ 8.1%',tc:'text-green-600',status:'Prime',statusC:'bg-blue-900 text-white'},
  {zone:'SG Road / Bodakdev',p:'62',price:'6,800',trend:'↑ 5.4%',tc:'text-green-600',status:'Stable',statusC:'bg-green-700 text-white'},
  {zone:'Thaltej / Shilaj',p:'35',price:'5,900',trend:'↑ 18.3%',tc:'text-red-600',status:'Alert',statusC:'bg-red-600 text-white',alert:true},
  {zone:'Navrangpura / Ambawadi',p:'28',price:'8,100',trend:'↑ 3.2%',tc:'text-green-600',status:'Prime',statusC:'bg-blue-900 text-white'},
  {zone:'Chandkheda / Motera',p:'41',price:'4,200',trend:'↓ 1.2%',tc:'text-red-600',status:'Oversupply',statusC:'bg-orange-600 text-white'},
  {zone:'Bopal / South Bopal',p:'29',price:'4,800',trend:'↑ 6.8%',tc:'text-green-600',status:'Growing',statusC:'bg-teal-700 text-white'},
  {zone:'GIFT City / Gandhinagar',p:'18',price:'9,400',trend:'↑ 14.2%',tc:'text-green-600',status:'Premium',statusC:'bg-purple-700 text-white'},
]

export default function GovernmentPortal() {
  const { state } = useLocation()
  const [activePage, setActivePage] = useState(state?.page || 'dashboard')

  if (activePage === 'gis') {
    return (
      <div className="bg-gray-50 text-gray-900 flex">
        {/* SIDEBAR */}
        <aside className="w-64 min-h-screen bg-[#001020] fixed left-0 top-0 z-50 flex flex-col py-6 px-3 overflow-y-auto">
          <div className="flex items-center gap-3 px-2 mb-8">
            <div className="w-10 h-10 bg-white rounded flex items-center justify-center">
              <span className="material-symbols-outlined text-blue-900" style={{fontVariationSettings:"'FILL' 1"}}>account_balance</span>
            </div>
            <div>
              <Link to="/" className="text-white font-black text-base leading-tight block">BuildIQ</Link>
              <p className="text-white/40 text-xs uppercase tracking-widest">AMC · Govt Portal</p>
            </div>
          </div>
          <nav className="flex flex-col gap-0.5">
            {[
              {icon:'dashboard',label:'Dashboard',page:'dashboard'},
              {icon:'map',label:'GIS Map',page:'gis'},
              {icon:'trending_up',label:'Market Intel',page:null},
              {icon:'gavel',label:'Policy Hub',page:null},
              {icon:'description',label:'RERA Records',page:null},
              {icon:'bar_chart',label:'Reports',page:null},
            ].map(n=>(
              <button key={n.label} onClick={()=>n.page?setActivePage(n.page):alert(`${n.label} — coming soon!`)}
                className={`nav-item flex items-center gap-3 px-3 py-3 rounded text-sm font-bold uppercase tracking-wider w-full text-left cursor-pointer ${activePage===n.page?'active text-white':'text-white/70'}`}>
                <span className="material-symbols-outlined text-xl" style={activePage===n.page?{fontVariationSettings:"'FILL' 1"}:{}}>{n.icon}</span> {n.label}
              </button>
            ))}
          </nav>
          <div className="mt-auto border-t border-white/10 pt-4 flex flex-col gap-0.5">
            <Link to="/" className="nav-item text-white/70 flex items-center gap-3 px-3 py-3 rounded text-sm font-bold uppercase tracking-wider">
              <span className="material-symbols-outlined text-xl">home</span> Home
            </Link>
            <Link to="/login" className="nav-item text-red-400/70 flex items-center gap-3 px-3 py-3 rounded text-sm font-bold uppercase tracking-wider">
              <span className="material-symbols-outlined text-xl">logout</span> Sign Out
            </Link>
          </div>
        </aside>
        <div className="ml-64 flex-1 h-screen overflow-hidden">
          <GISMap />
        </div>
      </div>
    )
  }

  return (
    <div className="bg-gray-50 text-gray-900 flex">
      {/* SIDEBAR */}
      <aside className="w-64 min-h-screen bg-[#001020] fixed left-0 top-0 z-50 flex flex-col py-6 px-3 overflow-y-auto">
        <div className="flex items-center gap-3 px-2 mb-8">
          <div className="w-10 h-10 bg-white rounded flex items-center justify-center">
            <span className="material-symbols-outlined text-blue-900" style={{fontVariationSettings:"'FILL' 1"}}>account_balance</span>
          </div>
          <div>
            <Link to="/" className="text-white font-black text-base leading-tight block">BuildIQ</Link>
            <p className="text-white/40 text-xs uppercase tracking-widest">AMC · Govt Portal</p>
          </div>
        </div>
        <nav className="flex flex-col gap-0.5">
          {[
            {icon:'dashboard',label:'Dashboard',page:'dashboard'},
            {icon:'map',label:'GIS Map',page:'gis'},
            {icon:'trending_up',label:'Market Intel',page:null},
            {icon:'gavel',label:'Policy Hub',page:null},
            {icon:'description',label:'RERA Records',page:null},
            {icon:'bar_chart',label:'Reports',page:null},
          ].map(n=>(
            <button key={n.label} onClick={()=>n.page?setActivePage(n.page):alert(`${n.label} — coming soon!`)}
              className={`nav-item flex items-center gap-3 px-3 py-3 rounded text-sm font-bold uppercase tracking-wider w-full text-left cursor-pointer ${activePage===n.page?'active text-white':'text-white/70'}`}>
              <span className="material-symbols-outlined text-xl" style={activePage===n.page?{fontVariationSettings:"'FILL' 1"}:{}}>{n.icon}</span> {n.label}
            </button>
          ))}
        </nav>
        <div className="mt-auto border-t border-white/10 pt-4 flex flex-col gap-0.5">
          <Link to="/" className="nav-item text-white/70 flex items-center gap-3 px-3 py-3 rounded text-sm font-bold uppercase tracking-wider">
            <span className="material-symbols-outlined text-xl">home</span> Home
          </Link>
          <Link to="/login" className="nav-item text-red-400/70 flex items-center gap-3 px-3 py-3 rounded text-sm font-bold uppercase tracking-wider">
            <span className="material-symbols-outlined text-xl">logout</span> Sign Out
          </Link>
        </div>
      </aside>

      <div className="ml-64 flex-1">
        {/* TOPBAR */}
        <header className="bg-[#001020] sticky top-0 z-40 flex items-center justify-between px-8 h-16">
          <h1 className="text-xl font-black text-white uppercase tracking-tight">Ahmedabad Urban Intelligence Command</h1>
          <div className="flex items-center gap-4">
            <div className="hidden lg:flex items-center bg-white/10 rounded-lg px-3 py-1.5">
              <span className="material-symbols-outlined text-white/50 text-sm mr-2">search</span>
              <input type="text" placeholder="Search zones, projects, policies..." className="bg-transparent border-none text-white text-sm focus:ring-0 placeholder-white/40 w-56 outline-none"/>
            </div>
            <div className="flex items-center gap-2 bg-white/10 rounded-full px-3 py-1 border border-white/10">
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
              <span className="text-xs font-bold text-white">System: Live</span>
            </div>
            <button className="relative p-2 text-white/60 hover:bg-white/10 rounded-full">
              <span className="material-symbols-outlined">notifications</span>
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            <div className="w-9 h-9 bg-blue-800 rounded-full flex items-center justify-center text-white font-bold text-sm">IAS</div>
          </div>
        </header>

        <main className="p-6 space-y-6 max-w-7xl mx-auto">
          {/* Alert */}
          <div className="bg-red-900/30 border border-red-500/30 rounded-xl p-4 flex items-center gap-4">
            <span className="material-symbols-outlined text-red-400 text-xl">warning</span>
            <div>
              <p className="font-bold text-red-300 text-base">Critical Alert: Overpricing Detected in Thaltej Zone</p>
              <p className="text-red-400 text-sm">Price spike of +18% detected in 21 days. Possible speculative activity — review recommended.</p>
            </div>
            <button onClick={()=>alert('Review panel opened!')} className="ml-auto bg-red-500 text-white text-sm font-bold px-4 py-2 rounded-lg hover:bg-red-400 transition-colors cursor-pointer">Review Now</button>
          </div>

          {/* Filters */}
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold text-gray-500 uppercase tracking-wider">Zone</span>
              <select className="border border-gray-200 rounded-lg px-3 py-2 text-sm font-semibold">
                <option>Ahmedabad Municipal Area</option><option>West Ahmedabad</option><option>East Ahmedabad</option><option>GIFT City SEZ</option>
              </select>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold text-gray-500 uppercase tracking-wider">Asset</span>
              <div className="flex bg-gray-100 rounded-lg p-1">
                <button className="bg-white px-4 py-1 text-sm font-bold rounded shadow-sm cursor-pointer">RESIDENTIAL</button>
                <button className="px-4 py-1 text-sm font-bold text-gray-400 cursor-pointer hover:text-gray-700">COMMERCIAL</button>
                <button className="px-4 py-1 text-sm font-bold text-gray-400 cursor-pointer hover:text-gray-700">INDUSTRIAL</button>
              </div>
            </div>
            <div className="flex items-center gap-2 ml-auto">
              <button onClick={()=>alert('Report exported!')} className="flex items-center gap-2 bg-blue-900 text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-blue-800 cursor-pointer">
                <span className="material-symbols-outlined text-sm">download</span> Export Report
              </button>
              <button onClick={()=>alert('Policy Simulation Engine — running...')} className="flex items-center gap-2 bg-gray-900 text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-gray-700 cursor-pointer">
                <span className="material-symbols-outlined text-sm">science</span> Run Simulation
              </button>
            </div>
          </div>

          {/* KPI Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {[
              {label:'Active Projects',val:'342',sub:'↑ 28 new this month',subC:'text-green-600',note:'Ahmedabad Municipal Area',border:'border-blue-900'},
              {label:'RERA Compliance',val:'89%',sub:'38 projects under review',subC:'text-yellow-600',note:'Gujarat RERA Portal',border:'border-indigo-600'},
              {label:'Demand Index',val:'86%',sub:'Critical High — Q2 2026',subC:'text-red-600',note:'Absorption rate forecast',border:'border-red-600'},
              {label:'Avg Price / sqft',val:'₹6,450',sub:'↑ 7.2% YoY',subC:'text-green-600',note:'City-wide average',border:'border-green-600'},
            ].map(k=>(
              <div key={k.label} className={`bg-white rounded-xl border-l-4 ${k.border} p-5 shadow-sm`}>
                <p className="text-sm font-black uppercase tracking-wider text-gray-400 mb-1">{k.label}</p>
                <h3 className="text-4xl font-black text-gray-900">{k.val}</h3>
                <p className={`${k.subC} text-sm font-bold mt-2`}>{k.sub}</p>
                <p className="text-gray-400 text-sm">{k.note}</p>
              </div>
            ))}
          </div>

          {/* Zone Table + Supply/Demand */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-8 bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100">
              <div className="px-6 py-4 flex justify-between items-center border-b border-gray-100">
                <h3 className="font-bold text-sm uppercase tracking-widest text-gray-900 flex items-center gap-2">
                  <span className="material-symbols-outlined text-blue-700">analytics</span> Zone Intelligence — Ahmedabad
                </h3>
                <span className="text-xs text-gray-400 italic">Updated: 18 Apr 2026, 14:00</span>
              </div>
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-gray-50 text-sm font-black text-gray-500 uppercase tracking-wider">
                    <th className="px-6 py-3">Zone / Area</th><th className="px-6 py-3">Projects</th>
                    <th className="px-6 py-3 text-right">Avg ₹/sqft</th><th className="px-6 py-3 text-center">3M Trend</th><th className="px-6 py-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {ZONES.map(z=>(
                    <tr key={z.zone} className="hover:bg-blue-50 transition-colors cursor-pointer">
                      <td className="px-6 py-4 font-bold text-sm flex items-center gap-2">
                        {z.zone} {z.alert && <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse inline-block"></span>}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">{z.p} units</td>
                      <td className={`px-6 py-4 text-sm font-mono text-right font-bold ${z.alert?'text-red-700':''}`}>{z.price}{z.alert?' ⚠':''}</td>
                      <td className="px-6 py-4 text-center"><span className={`font-bold text-sm ${z.tc}`}>{z.trend}</span></td>
                      <td className="px-6 py-4"><span className={`${z.statusC} text-xs font-black px-2 py-0.5 rounded uppercase`}>{z.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="lg:col-span-4 space-y-4">
              {/* Supply vs Demand */}
              <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
                <h3 className="font-bold text-sm uppercase tracking-widest text-gray-900 mb-4 flex items-center gap-2">
                  <span className="material-symbols-outlined text-blue-700 text-sm">balance</span> Supply vs Demand
                </h3>
                <div className="space-y-3">
                  {[{zone:'Satellite',s:35,d:82},{zone:'Thaltej',s:20,d:94},{zone:'SG Road',s:55,d:70},{zone:'Chandkheda',s:78,d:42}].map(r=>(
                    <div key={r.zone}>
                      <div className="flex justify-between text-xs font-bold text-gray-600 mb-1"><span>{r.zone}</span></div>
                      <div className="flex gap-1 h-2">
                        <div className="rounded-full bg-blue-500" style={{width:`${r.s}%`}} title={`Supply ${r.s}%`}></div>
                        <div className="rounded-full bg-red-400 opacity-60" style={{width:`${r.d/3}%`}} title={`Demand ${r.d}%`}></div>
                      </div>
                      <div className="flex gap-3 text-xs mt-0.5">
                        <span className="text-blue-600">Supply: {r.s}%</span>
                        <span className="text-red-500">Demand: {r.d}%</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Risk Monitor */}
              <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
                <h3 className="font-bold text-sm uppercase tracking-widest text-gray-900 mb-3 flex items-center gap-2">
                  <span className="material-symbols-outlined text-red-600 text-sm">warning</span> Risk Monitor
                </h3>
                <div className="space-y-2">
                  {[{zone:'Thaltej',risk:'HIGH',bg:'bg-red-100',tc:'text-red-700',note:'Speculative price spike'},
                    {zone:'Chandkheda',risk:'MODERATE',bg:'bg-orange-100',tc:'text-orange-700',note:'Oversupply accumulating'},
                    {zone:'GIFT City',risk:'WATCH',bg:'bg-yellow-100',tc:'text-yellow-700',note:'Demand surge Q2'}].map(r=>(
                    <div key={r.zone} className={`${r.bg} rounded-lg px-3 py-2 flex items-center justify-between`}>
                      <div><p className="text-xs font-bold text-gray-900">{r.zone}</p><p className="text-xs text-gray-500">{r.note}</p></div>
                      <span className={`text-xs font-black ${r.tc}`}>{r.risk}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Policy Simulation */}
              <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
                <h3 className="font-bold text-sm uppercase tracking-widest text-gray-900 mb-3 flex items-center gap-2">
                  <span className="material-symbols-outlined text-blue-700 text-sm">science</span> Policy Simulation
                </h3>
                <select className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm mb-3">
                  <option>New Metro Line — West Corridor</option>
                  <option>BRTS Extension — Chandkheda</option>
                  <option>FSI Increase — Thaltej</option>
                </select>
                <div className="mb-3">
                  <label className="text-xs font-bold text-gray-500 block mb-1">Investment Scale (₹Cr)</label>
                  <input type="range" min="100" max="2000" defaultValue="500" className="w-full"/>
                </div>
                <button onClick={()=>alert('Simulation complete!\n\nProjected Impact:\n→ Property values: +12.4%\n→ New units: +840\n→ Absorption rate: 91%')}
                  className="w-full bg-blue-900 text-white font-bold text-sm py-2.5 rounded-lg hover:bg-blue-800 transition-all flex items-center justify-center gap-2">
                  <span className="material-symbols-outlined text-sm">play_arrow</span> Run Simulation
                </button>
              </div>
            </div>
          </div>

          {/* Zone Bar Chart */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <h3 className="font-bold text-sm uppercase tracking-widest text-gray-900 mb-5 flex items-center gap-2">
              <span className="material-symbols-outlined text-blue-700 text-sm">bar_chart</span> Price Distribution — Ahmedabad Zones
            </h3>
            <div className="flex items-end gap-4 h-40">
              {ZONES.map(z=>{
                const h = Math.round((parseInt(z.price.replace(',',''))/9400)*100)
                return (
                  <div key={z.zone} className="flex flex-col items-center gap-1 flex-1 min-w-0">
                    <span className="text-xs font-bold text-gray-600 writing-mode">₹{z.price}</span>
                    <div className="bar bg-blue-900 w-full rounded-t hover:bg-blue-700 transition-colors cursor-pointer" style={{height:`${h}%`}} title={z.zone}></div>
                    <span className="text-xs text-gray-400 truncate w-full text-center">{z.zone.split(' /')[0]}</span>
                  </div>
                )
              })}
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
