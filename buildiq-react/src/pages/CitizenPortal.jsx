import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const QUICK_FILTERS = ['2 BHK','3 BHK','Ready to Move','Under ₹1Cr','RERA Verified','Satellite Zone','With Pool','Near BRT']
const MARKET_DATA = [
  {area:'Satellite / Prahlad Nagar',note:'West Ahmedabad · Prime',price:'₹7,200',trend:'↑ 8.1%',up:true},
  {area:'SG Road / Bodakdev',note:'West · Commercial Hub',price:'₹6,800',trend:'↑ 5.4%',up:true},
  {area:'Thaltej / Shilaj',note:'North-West · Growing',price:'₹5,900',trend:'↑ 12.3%',up:true},
  {area:'Chandkheda / Motera',note:'North · Upcoming',price:'₹4,200',trend:'↓ 1.2%',up:false},
]

export default function CitizenPortal() {
  const navigate = useNavigate()
  const [activeFilters, setActiveFilters] = useState([])
  const [emiPrice, setEmiPrice] = useState('')
  const [emiRate, setEmiRate] = useState('8.5')
  const [emiTenure, setEmiTenure] = useState('20')
  const [emiResult, setEmiResult] = useState(null)

  const calcEMI = () => {
    const P = parseFloat(emiPrice) || 18000000
    const r = (parseFloat(emiRate) || 8.5) / 100 / 12
    const n = (parseFloat(emiTenure) || 20) * 12
    const emi = (P * r * Math.pow(1+r,n)) / (Math.pow(1+r,n) - 1)
    setEmiResult(Math.round(emi).toLocaleString('en-IN'))
  }

  const toggleFilter = (f) => activeFilters.includes(f) ? setActiveFilters(activeFilters.filter(x=>x!==f)) : setActiveFilters([...activeFilters,f])

  const PROPERTIES = [
    {name:'Safal Parisar — Block C',loc:'Satellite Road, Ahmedabad — 380015',price:'₹1.80 Cr',psf:'₹12,400/sqft',rera:'GUJRERA-R-2022-01234',badge:'Verified Authority · Ready to Move',badgeC:'bg-blue-100 text-blue-800',tag:'RERA Verified',tagC:'bg-green-500',
      details:[{l:'Config',v:'2, 3 BHK'},{l:'Status',v:'Ready'},{l:'Area',v:'1,100–1,600 sqft'},{l:'Builder',v:'Safal Group'}],
      bg:'from-blue-800 to-blue-950',btnC:'border-blue-900 text-blue-900 hover:bg-blue-50',btnBg:'bg-blue-900 hover:bg-blue-800'},
    {name:'Arvind Uplands — Phase 2',loc:'Shilaj Road, Thaltej, Ahmedabad — 380059',price:'₹85L – 1.6Cr',psf:'₹7,200–9,400/sqft',rera:'GUJRERA-R-2023-00891',badge:'City Initiative · Under Construction',badgeC:'bg-teal-100 text-teal-800',tag:'RERA Verified',tagC:'bg-green-500',
      details:[{l:'Config',v:'1, 2, 3 BHK'},{l:'Status',v:'Dec 2026'},{l:'Area',v:'650–1,600 sqft'},{l:'Builder',v:'Arvind SmartSpaces'}],
      bg:'from-teal-800 to-teal-950',btnC:'border-teal-700 text-teal-700 hover:bg-teal-50',btnBg:'bg-teal-800 hover:bg-teal-700'},
    {name:'GIFT City — Emerald Towers',loc:'GIFT City, Gandhinagar — 382355',price:'₹1.5Cr – 4.2Cr',psf:'₹9,400–12,000/sqft',rera:'GUJRERA-R-2024-00102',badge:'SEZ Premium · Pre-Launch',badgeC:'bg-purple-100 text-purple-800',tag:'GIFT City SEZ',tagC:'bg-purple-500',
      details:[{l:'Config',v:'2, 3, 4 BHK'},{l:'Status',v:'Pre-Launch'},{l:'Area',v:'1,200–3,500 sqft'},{l:'Builder',v:'GIFT SEZ Dev.'}],
      bg:'from-purple-800 to-purple-950',btnC:'border-purple-700 text-purple-700 hover:bg-purple-50',btnBg:'bg-purple-800 hover:bg-purple-700'},
  ]

  return (
    <div className="bg-gray-50 text-gray-900">
      {/* TOPBAR */}
      <header className="hero-bg sticky top-0 z-50 shadow-md">
        <div className="flex items-center justify-between px-8 h-16 max-w-7xl mx-auto">
          <div className="flex items-center gap-10">
            <Link to="/" className="text-white font-black text-xl tracking-tight">BuildIQ</Link>
            <nav className="hidden md:flex gap-6 items-center text-sm font-semibold">
              <a href="#marketplace" className="text-white border-b-2 border-blue-400 pb-1">Marketplace</a>
              <button onClick={()=>alert('Zoning Maps — coming soon!')} className="text-white/60 hover:text-white transition-colors cursor-pointer">Zoning Maps</button>
              <button onClick={()=>alert('Planning Notices — coming soon!')} className="text-white/60 hover:text-white transition-colors cursor-pointer">Planning Notices</button>
              <button onClick={()=>alert('RERA Records — coming soon!')} className="text-white/60 hover:text-white transition-colors cursor-pointer">RERA Records</button>
              <button onClick={()=>alert('Property Tax — coming soon!')} className="text-white/60 hover:text-white transition-colors cursor-pointer">Property Tax</button>
            </nav>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative hidden lg:block">
              <input type="text" placeholder="Search properties, areas..." className="bg-white/10 border-none rounded-lg py-2 pl-10 pr-4 text-sm text-white placeholder-white/40 w-60 focus:ring-1 focus:ring-blue-400 outline-none"/>
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-white/40 text-sm">search</span>
            </div>
            <Link to="/login" className="text-white/70 hover:text-white text-sm font-semibold transition-colors">Sign In</Link>
            <Link to="/" className="text-white/60 hover:text-white text-sm flex items-center gap-1 transition-colors">
              <span className="material-symbols-outlined text-sm">home</span> Home
            </Link>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* SIDEBAR */}
        <aside className="hidden md:flex bg-white border-r border-gray-200 fixed left-0 top-16 bottom-0 w-60 flex-col py-6 pl-4 pr-3 overflow-y-auto z-40">
          <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-100">
            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
              <span className="material-symbols-outlined text-blue-900">person</span>
            </div>
            <div>
              <p className="font-black text-gray-900 text-sm">Citizen Portal</p>
              <p className="text-xs text-gray-400">Ahmedabad Municipal Corp.</p>
            </div>
          </div>
          <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 px-2">Navigation</p>
          <nav className="flex flex-col gap-0.5">
            <button onClick={()=>alert('Overview — coming soon!')} className="flex items-center gap-3 px-3 py-2.5 text-gray-500 hover:bg-gray-100 rounded-lg text-sm font-semibold transition-colors w-full text-left cursor-pointer">
              <span className="material-symbols-outlined text-lg">dashboard</span> Overview
            </button>
            <a href="#marketplace" className="flex items-center gap-3 px-3 py-2.5 bg-blue-50 text-blue-900 rounded-lg text-sm font-bold" style={{borderLeft:'3px solid #001e40'}}>
              <span className="material-symbols-outlined text-lg" style={{fontVariationSettings:"'FILL' 1"}}>search_insights</span> Property Search
            </a>
            {[{icon:'architecture',label:'Development Pipeline'},{icon:'receipt_long',label:'Property Tax'},{icon:'gavel',label:'RERA Verify'},{icon:'group',label:'Community Board'}].map(n=>(
              <button key={n.label} onClick={()=>alert(`${n.label} — coming soon!`)} className="flex items-center gap-3 px-3 py-2.5 text-gray-500 hover:bg-gray-100 rounded-lg text-sm font-semibold transition-colors w-full text-left cursor-pointer">
                <span className="material-symbols-outlined text-lg">{n.icon}</span> {n.label}
              </button>
            ))}
          </nav>
          <div className="mt-auto border-t border-gray-100 pt-4 flex flex-col gap-1">
            <Link to="/broker" className="flex items-center gap-3 px-3 py-2 text-blue-700 hover:bg-blue-50 rounded-lg text-xs font-bold transition-colors">
              <span className="material-symbols-outlined text-sm">business_center</span> Broker Portal
            </Link>
            <Link to="/government" className="flex items-center gap-3 px-3 py-2 text-gray-400 hover:bg-gray-100 rounded-lg text-xs font-semibold transition-colors">
              <span className="material-symbols-outlined text-sm">account_balance</span> Government Portal
            </Link>
            <Link to="/" className="flex items-center gap-3 px-3 py-2 text-gray-400 hover:bg-gray-100 rounded-lg text-xs font-semibold transition-colors">
              <span className="material-symbols-outlined text-sm">home</span> Main Home
            </Link>
          </div>
        </aside>

        {/* MAIN */}
        <main className="flex-1 md:ml-60 p-8 max-w-6xl">
          <div className="mb-8">
            <h1 className="text-4xl font-black text-gray-900 tracking-tight mb-2">Ahmedabad Property Marketplace</h1>
            <p className="text-gray-500 max-w-2xl">Transparent access to RERA-verified real estate data for Ahmedabad. Find, verify, and monitor developments across AMC zones.</p>
          </div>

          {/* Search */}
          <section id="marketplace" className="bg-white rounded-2xl p-6 mb-8 shadow-sm border border-gray-100">
            <div className="flex flex-wrap gap-4 items-end">
              <div className="flex-1 min-w-[180px]">
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">Property Type</label>
                <select className="w-full bg-white border border-gray-200 rounded-lg py-3 px-4 text-sm focus:ring-2 focus:ring-blue-500">
                  <option>All Residential</option><option>Apartments</option><option>Villas</option><option>Row Houses</option><option>Commercial</option><option>Plots</option>
                </select>
              </div>
              <div className="flex-1 min-w-[180px]">
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">Area / Locality</label>
                <div className="relative">
                  <input type="text" placeholder="Satellite, SG Road, Thaltej..." className="w-full bg-white border border-gray-200 rounded-lg py-3 pl-10 pr-4 text-sm focus:ring-2 focus:ring-blue-500"/>
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">location_on</span>
                </div>
              </div>
              <div className="flex-1 min-w-[180px]">
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">Budget (INR)</label>
                <div className="flex items-center gap-2">
                  <input type="text" placeholder="Min (50L)" className="flex-1 bg-white border border-gray-200 rounded-lg py-3 px-4 text-sm focus:ring-2 focus:ring-blue-500"/>
                  <span className="text-gray-400 font-bold">–</span>
                  <input type="text" placeholder="Max (2Cr)" className="flex-1 bg-white border border-gray-200 rounded-lg py-3 px-4 text-sm focus:ring-2 focus:ring-blue-500"/>
                </div>
              </div>
              <button onClick={()=>alert('Filters applied! Showing 248 matching properties.')} className="bg-blue-900 text-white px-8 py-3 rounded-lg font-bold text-sm hover:bg-blue-800 transition-all flex items-center gap-2 shadow-md">
                <span className="material-symbols-outlined text-lg">filter_alt</span> Search Properties
              </button>
            </div>
            <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-gray-100">
              <span className="text-xs font-bold text-gray-400 uppercase tracking-wider self-center mr-2">Quick:</span>
              {QUICK_FILTERS.map(f=>(
                <button key={f} onClick={()=>toggleFilter(f)}
                  className={`border rounded-full px-3 py-1 text-xs font-bold hover:border-blue-900 transition-colors ${activeFilters.includes(f)?'bg-blue-900 text-white border-blue-900':'border-gray-200'}`}>{f}</button>
              ))}
            </div>
          </section>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Property List */}
            <div className="lg:col-span-8 space-y-4">
              <div className="flex justify-between items-center">
                <h2 className="font-bold text-gray-800 text-lg">248 Matching Properties</h2>
                <div className="flex items-center gap-2 text-xs font-bold text-gray-500">Sort by: <span className="text-blue-900 cursor-pointer border-b border-blue-900">Latest First</span></div>
              </div>

              {PROPERTIES.map(p=>(
                <div key={p.name} className="prop-card bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 group flex flex-col md:flex-row cursor-pointer" onClick={()=>navigate('/broker/property')}>
                  <div className={`md:w-56 h-48 md:h-auto bg-gradient-to-br ${p.bg} flex items-center justify-center overflow-hidden relative flex-shrink-0`}>
                    <span className="material-symbols-outlined text-white opacity-30" style={{fontSize:'100px'}}>apartment</span>
                    <div className={`absolute top-3 left-3 ${p.tagC} text-white text-xs font-bold px-2 py-0.5 rounded`}>{p.tag}</div>
                  </div>
                  <div className="p-5 flex-1 flex flex-col">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <span className={`inline-block px-2 py-0.5 ${p.badgeC} text-xs font-bold rounded mb-2`}>{p.badge}</span>
                        <h3 className="text-xl font-black text-gray-900">{p.name}</h3>
                        <p className="text-sm text-gray-500 flex items-center gap-1">
                          <span className="material-symbols-outlined text-xs">location_on</span>{p.loc}
                        </p>
                      </div>
                      <div className="text-right ml-4 flex-shrink-0">
                        <p className="text-2xl font-black text-blue-900">{p.price}</p>
                        <p className="text-xs text-gray-400">{p.psf}</p>
                        <p className="text-xs text-gray-400 uppercase font-bold mt-1">RERA: {p.rera}</p>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-3 mt-3 mb-4">
                      {p.details.map(d=>(
                        <div key={d.l} className="bg-gray-50 px-3 py-2 rounded-lg text-center">
                          <p className="text-xs text-gray-400 uppercase font-bold">{d.l}</p>
                          <p className="text-sm font-bold text-gray-900">{d.v}</p>
                        </div>
                      ))}
                    </div>
                    <div className="flex gap-3 mt-auto">
                      <Link to="/broker/property" onClick={e=>e.stopPropagation()} className={`flex-1 text-center border ${p.btnC} font-bold text-sm py-2 rounded-lg transition-colors flex items-center justify-center gap-1`}>
                        <span className="material-symbols-outlined text-sm">view_in_ar</span> 3D View
                      </Link>
                      <Link to="/broker/property" onClick={e=>e.stopPropagation()} className={`flex-1 text-center ${p.btnBg} text-white font-bold text-sm py-2 rounded-lg transition-colors`}>View Details</Link>
                    </div>
                  </div>
                </div>
              ))}

              <button onClick={()=>alert('Loading more properties...')} className="w-full bg-white border border-gray-200 text-gray-600 font-bold text-sm py-4 rounded-xl hover:bg-gray-50 transition-colors">
                Load More Properties (245 remaining) ↓
              </button>
            </div>

            {/* Right Sidebar */}
            <div className="lg:col-span-4 space-y-5">
              {/* RERA Verify */}
              <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
                <h3 className="font-bold text-sm uppercase tracking-wider text-gray-900 mb-3 flex items-center gap-2">
                  <span className="material-symbols-outlined text-green-600 text-lg">verified</span> Quick RERA Verify
                </h3>
                <input type="text" placeholder="Enter RERA Number (e.g. GUJRERA-R-...)" className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 mb-3"/>
                <button onClick={()=>alert('RERA Verified! Project status: Active. Developer: Safal Group. Completion: December 2023. All compliances met.')}
                  className="w-full bg-green-700 text-white font-bold text-sm py-2.5 rounded-lg hover:bg-green-600 transition-colors">Verify Project</button>
              </div>

              {/* Market Snapshot */}
              <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
                <h3 className="font-bold text-sm uppercase tracking-wider text-gray-900 mb-3">Ahmedabad Market</h3>
                <div className="space-y-3">
                  {MARKET_DATA.map(m=>(
                    <div key={m.area} className="flex justify-between items-center py-2 border-b border-gray-50 last:border-0">
                      <div>
                        <p className="text-sm font-bold text-gray-800">{m.area}</p>
                        <p className="text-xs text-gray-400">{m.note}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-black text-gray-900">{m.price}</p>
                        <p className={`text-xs font-bold ${m.up?'text-green-600':'text-red-500'}`}>{m.trend}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <Link to="/government" className="block text-center mt-4 text-xs font-bold text-blue-900 underline hover:text-blue-700">View Full Market Intelligence →</Link>
              </div>

              {/* Connect with Broker */}
              <div className="bg-blue-900 rounded-2xl p-5 text-white">
                <h3 className="font-bold text-sm uppercase tracking-wider mb-2">Talk to a Broker</h3>
                <p className="text-blue-200 text-xs mb-4">Get personalized property recommendations from verified Ahmedabad brokers.</p>
                <Link to="/broker" className="block w-full text-center bg-white text-blue-900 font-black text-sm py-3 rounded-lg hover:bg-blue-50 transition-colors">Connect with Broker →</Link>
                <p className="text-blue-300 text-xs text-center mt-2">Free consultation · No obligations</p>
              </div>

              {/* EMI Calculator */}
              <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
                <h3 className="font-bold text-sm uppercase tracking-wider text-gray-900 mb-3 flex items-center gap-2">
                  <span className="material-symbols-outlined text-blue-700">calculate</span> EMI Calculator
                </h3>
                <div className="space-y-3">
                  <div>
                    <label className="text-xs font-bold text-gray-500 block mb-1">Property Price (₹)</label>
                    <input type="number" value={emiPrice} onChange={e=>setEmiPrice(e.target.value)} placeholder="1,80,00,000" className="w-full border border-gray-200 rounded px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500"/>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-xs font-bold text-gray-500 block mb-1">Interest Rate %</label>
                      <input type="number" value={emiRate} onChange={e=>setEmiRate(e.target.value)} className="w-full border border-gray-200 rounded px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500"/>
                    </div>
                    <div>
                      <label className="text-xs font-bold text-gray-500 block mb-1">Tenure (Years)</label>
                      <input type="number" value={emiTenure} onChange={e=>setEmiTenure(e.target.value)} className="w-full border border-gray-200 rounded px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500"/>
                    </div>
                  </div>
                  <button onClick={calcEMI} className="w-full bg-blue-900 text-white font-bold text-sm py-2.5 rounded-lg hover:bg-blue-800 transition-colors">Calculate EMI</button>
                  {emiResult && (
                    <div className="bg-blue-50 rounded-lg p-3 text-center">
                      <p className="text-xs text-gray-500">Monthly EMI</p>
                      <p className="text-2xl font-black text-blue-900">₹{emiResult}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
