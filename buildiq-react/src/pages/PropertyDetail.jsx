import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import BrokerSidebar from '../components/BrokerSidebar'

const TABS = ['Overview','Floor Plans','Amenities','Location','Pricing','RERA Docs']
const PRICE_DATA = [
  {yr:'2021',h:60,val:'₹9,200'},{yr:'2022',h:70,val:'₹10,100'},{yr:'2023',h:80,val:'₹10,800'},
  {yr:'2024',h:90,val:'₹11,600'},{yr:'2025',h:100,val:'₹12,400'},
]

export default function PropertyDetail() {
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('Overview')
  const [mode, setMode] = useState('3D BIM View')

  return (
    <div className="bg-gray-50 text-gray-900 flex">
      <BrokerSidebar />
      <div className="ml-64 flex-1">
        <header className="bg-white border-b border-gray-200 sticky top-0 z-40 flex items-center justify-between px-8 h-16">
          <div className="flex items-center gap-3">
            <Link to="/broker/recommendations" className="text-gray-500 hover:text-gray-900 flex items-center gap-1 text-sm font-semibold transition-colors">
              <span className="material-symbols-outlined text-base">arrow_back</span> Recommendations
            </Link>
            <span className="text-gray-300 text-lg">/</span>
            <h1 className="text-xl font-black text-gray-900">Safal Parisar — Block C</h1>
          </div>
          <div className="flex items-center gap-3">
            <span className="bg-green-100 text-green-800 text-sm font-black px-3 py-1.5 rounded-full">94% Match</span>
            <button onClick={()=>alert('PDF report generated!')}
              className="border border-gray-200 text-gray-600 text-sm font-bold px-4 py-2 rounded-lg hover:bg-gray-50 flex items-center gap-1.5 cursor-pointer transition-colors">
              <span className="material-symbols-outlined text-base">download</span> Report
            </button>
            <button onClick={()=>alert('Property link shared with client!')}
              className="border border-blue-900 text-blue-900 text-sm font-bold px-4 py-2 rounded-lg hover:bg-blue-50 flex items-center gap-1.5 cursor-pointer transition-colors">
              <span className="material-symbols-outlined text-base">share</span> Share
            </button>
            <button onClick={()=>alert('Added to shortlist!')}
              className="bg-blue-900 text-white text-sm font-bold px-4 py-2 rounded-lg hover:bg-blue-800 flex items-center gap-1.5 cursor-pointer transition-colors">
              <span className="material-symbols-outlined text-base">bookmark_add</span> Shortlist
            </button>
          </div>
        </header>

        <main className="p-6 max-w-7xl mx-auto space-y-6">
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
            {/* 3D BIM VIEWER */}
            <div className="xl:col-span-7 rounded-xl overflow-hidden relative" style={{height:'480px',background:'radial-gradient(ellipse at center, #0d2045 0%, #040c18 70%)'}}>
              {/* Controls */}
              <div className="absolute top-4 right-4 z-10 flex flex-col gap-2">
                {[{icon:'360',label:'Rotate View'},{icon:'zoom_in',label:'Zoom In'},{icon:'center_focus_strong',label:'Reset View'}].map(b=>(
                  <button key={b.icon} onClick={()=>alert(`${b.label} activated`)}
                    className="bg-white/15 hover:bg-white/30 text-white p-2.5 rounded-lg transition-colors cursor-pointer" title={b.label}>
                    <span className="material-symbols-outlined text-base">{b.icon}</span>
                  </button>
                ))}
              </div>
              {/* Mode Selector */}
              <div className="absolute top-4 left-4 z-10 flex gap-2">
                {['3D BIM View','Floor Plan','Photos'].map(m=>(
                  <button key={m} onClick={()=>setMode(m)}
                    className={`px-4 py-2 rounded-lg text-sm font-bold transition-colors cursor-pointer ${mode===m?'bg-blue-600 text-white':'bg-white/15 text-white hover:bg-white/25'}`}>{m}</button>
                ))}
              </div>
              {/* Building SVG */}
              <div className="flex items-center justify-center h-full">
                <svg className="building-svg" viewBox="0 0 380 380" width="340" height="340">
                  <ellipse cx="190" cy="320" rx="140" ry="25" fill="#0a4080" opacity="0.5"/>
                  <polygon points="120,320 120,100 190,60 260,100 260,320" fill="#0d2850" stroke="#1a5090" strokeWidth="1.5"/>
                  <polygon points="260,100 290,130 290,330 260,320" fill="#0a1e3a" stroke="#1a4070" strokeWidth="1"/>
                  <polygon points="120,100 190,60 260,100 230,110 190,80 150,110" fill="#1a4080" stroke="#2060a0" strokeWidth="1"/>
                  <g fill="#00c8ff" opacity="0.6">
                    {[120,150,180,210,240,270].flatMap(y=>[135,165,195,225].map(x=>(
                      <rect key={`${x}-${y}`} x={x} y={y} width="20" height="15" rx="1"/>
                    )))}
                  </g>
                  <g fill="#006090" opacity="0.5">
                    {[135,160,185,210,235,260,285].map(y=>(
                      <rect key={y} x="268" y={y} width="12" height="10" rx="1"/>
                    ))}
                  </g>
                  <rect x="165" y="285" width="50" height="35" fill="#004070" rx="2"/>
                  <line x1="120" y1="100" x2="120" y2="320" stroke="#00a8ff" strokeWidth="0.5" opacity="0.3"/>
                  <line x1="260" y1="100" x2="260" y2="320" stroke="#00a8ff" strokeWidth="0.5" opacity="0.3"/>
                  <g stroke="#002050" strokeWidth="0.5" opacity="0.5">
                    {[140,170,200,230,260,290].map(y=>(
                      <line key={y} x1="120" y1={y} x2="260" y2={y}/>
                    ))}
                  </g>
                  <ellipse cx="190" cy="320" rx="130" ry="18" fill="#0060ff" opacity="0.15"/>
                  <line x1="190" y1="60" x2="190" y2="30" stroke="#00c8ff" strokeWidth="2"/>
                  <circle cx="190" cy="28" r="3" fill="#00e8ff" opacity="0.9"/>
                  <circle cx="120" cy="100" r="3" fill="#00a8ff" opacity="0.7"/>
                  <circle cx="260" cy="100" r="3" fill="#00a8ff" opacity="0.7"/>
                </svg>
              </div>
              <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end z-10">
                <div className="bg-white/15 backdrop-blur rounded-lg p-3 text-white">
                  <p className="font-black text-base">Safal Parisar, Block C</p>
                  <p className="text-white/70 text-sm">G+12 Residential · RERA: GUJRERA-R-2022-01234</p>
                </div>
                <div className="bg-blue-500/80 backdrop-blur rounded-lg px-3 py-2 text-white text-sm font-bold flex items-center gap-2">
                  <span className="material-symbols-outlined text-base">view_in_ar</span> Interactive BIM Model
                </div>
              </div>
            </div>

            {/* Quick Details */}
            <div className="xl:col-span-5 space-y-4">
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h2 className="text-2xl font-black text-gray-900">Safal Parisar</h2>
                    <p className="text-gray-500 flex items-center gap-1 text-sm mt-1">
                      <span className="material-symbols-outlined text-base">location_on</span>
                      Satellite Road, Near Satellite Cross Roads, Ahmedabad — 380015
                    </p>
                  </div>
                  <span className="bg-green-100 text-green-800 text-sm font-bold px-2.5 py-1 rounded-full whitespace-nowrap">RERA ✓</span>
                </div>
                <div className="text-4xl font-black text-blue-900 mb-1">₹1.80 Cr</div>
                <p className="text-gray-400 text-sm mb-5">₹12,400/sqft · 1,450 sq ft · 3 BHK · 8th Floor of G+12</p>

                <div className="grid grid-cols-3 gap-3 mb-5">
                  {[{l:'Config',v:'3 BHK'},{l:'Floor',v:'8th of 12'},{l:'Status',v:'Ready'},{l:'Builder',v:'Safal Group'},{l:'Possession',v:'Immediate'},{l:'Age',v:'2 Years'}].map(d=>(
                    <div key={d.l} className="bg-gray-50 rounded-lg p-3">
                      <p className="text-xs text-gray-400 uppercase font-bold">{d.l}</p>
                      <p className="text-sm font-black text-gray-900 mt-0.5">{d.v}</p>
                    </div>
                  ))}
                </div>

                {/* Match Breakdown */}
                <div className="space-y-3 mb-5">
                  <p className="text-sm font-bold text-gray-500 uppercase tracking-wider">AI Match Breakdown</p>
                  {[{label:'Budget Fit',pct:100,c:'bg-green-500'},{label:'Location Match',pct:95,c:'bg-blue-500'},{label:'Amenities',pct:80,c:'bg-blue-400'},{label:'Configuration',pct:100,c:'bg-green-500'}].map(m=>(
                    <div key={m.label}>
                      <div className="flex justify-between text-sm mb-1.5"><span className="font-semibold text-gray-700">{m.label}</span><span className="font-black text-gray-900">{m.pct}%</span></div>
                      <div className="h-2 bg-gray-100 rounded-full"><div className={`h-2 ${m.c} rounded-full transition-all`} style={{width:`${m.pct}%`}}></div></div>
                    </div>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="space-y-2">
                  <button onClick={()=>alert('Site visit scheduled for Rajan Shah!\nDate: Apr 21 · 10:30 AM\nYou will receive a confirmation SMS.')}
                    className="w-full bg-blue-900 text-white font-bold py-3.5 rounded-xl hover:bg-blue-800 transition-all flex items-center justify-center gap-2 cursor-pointer text-base">
                    <span className="material-symbols-outlined">location_on</span> Schedule Site Visit
                  </button>
                  <div className="grid grid-cols-2 gap-2">
                    <button onClick={()=>alert('Added to shortlist!')}
                      className="border border-blue-900 text-blue-900 font-bold py-2.5 rounded-xl hover:bg-blue-50 transition-all flex items-center justify-center gap-1.5 text-sm cursor-pointer">
                      <span className="material-symbols-outlined text-base">bookmark_add</span> Shortlist
                    </button>
                    <button onClick={()=>alert('Property link shared with client!')}
                      className="border border-gray-200 text-gray-600 font-bold py-2.5 rounded-xl hover:bg-gray-50 transition-all flex items-center justify-center gap-1.5 text-sm cursor-pointer">
                      <span className="material-symbols-outlined text-base">share</span> Share
                    </button>
                  </div>
                  <button onClick={()=>navigate('/broker/recommendations')}
                    className="w-full border border-gray-200 text-gray-600 font-bold py-2.5 rounded-xl hover:bg-gray-50 transition-all text-sm cursor-pointer">
                    ← Back to All Recommendations
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="flex border-b border-gray-100 overflow-x-auto">
              {TABS.map(t=>(
                <button key={t} onClick={()=>setActiveTab(t)}
                  className={`px-6 py-4 text-sm font-bold whitespace-nowrap border-b-2 transition-all cursor-pointer ${activeTab===t?'border-[#001e40] text-[#001e40]':'border-transparent text-gray-400 hover:text-gray-700 hover:border-gray-200'}`}>{t}</button>
              ))}
            </div>
            <div className="p-6">
              {activeTab==='Overview' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="font-bold text-lg text-gray-900 mb-3">About This Project</h3>
                    <p className="text-sm text-gray-600 leading-relaxed mb-4">Safal Parisar is a premium residential development by Safal Group, located on Satellite Road in Ahmedabad's most sought-after western corridor. The G+12 tower offers 3 BHK configurations with modern amenities and is fully RERA-verified.</p>
                    <div className="space-y-2.5">
                      {['Gymnasium & Swimming Pool','24×7 Security with CCTV','Covered Basement Parking','Landscaped Gardens & Clubhouse','Solar-powered Common Areas','Vastu-compliant Layout'].map(a=>(
                        <div key={a} className="flex items-center gap-2 text-sm text-gray-700">
                          <span className="material-symbols-outlined text-green-600 text-base">check_circle</span>{a}
                        </div>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-gray-900 mb-3">Price Trend 2021–2025</h3>
                    <div className="flex items-end gap-3 h-36">
                      {PRICE_DATA.map(d=>(
                        <div key={d.yr} className="flex flex-col items-center gap-1 flex-1">
                          <span className="text-xs font-bold text-gray-700">{d.val}</span>
                          <div className="bar bg-blue-900 w-full rounded-t hover:bg-blue-700 transition-colors" style={{height:`${d.h}%`}}></div>
                          <span className="text-xs font-semibold text-gray-500">{d.yr}</span>
                        </div>
                      ))}
                    </div>
                    <p className="text-green-600 font-bold text-base mt-4">↑ 34.8% appreciation over 4 years</p>
                    <p className="text-gray-400 text-sm mt-1">Strong long-term investment potential</p>
                  </div>
                </div>
              )}
              {activeTab!=='Overview' && (
                <div className="text-center py-16 text-gray-400">
                  <span className="material-symbols-outlined text-6xl mb-4 block">construction</span>
                  <p className="font-bold text-lg text-gray-600">{activeTab} — Coming Soon</p>
                  <p className="text-sm mt-2">Detailed {activeTab.toLowerCase()} data will be available shortly.</p>
                  <button onClick={()=>alert(`Requesting ${activeTab} data from builder…`)} className="mt-4 bg-blue-900 text-white text-sm font-bold px-6 py-2.5 rounded-lg hover:bg-blue-800 transition-colors cursor-pointer">
                    Request {activeTab} Data
                  </button>
                </div>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
