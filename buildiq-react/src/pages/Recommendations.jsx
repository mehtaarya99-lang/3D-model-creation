import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import BrokerSidebar from '../components/BrokerSidebar'

const PROPERTIES = [
  {
    rank:1, name:'Safal Parisar — Block C', loc:'Satellite Road, Ahmedabad', match:94, price:'₹1.80 Cr', config:'3 BHK', area:'1,450 sqft', psf:'₹12,400/sqft',
    tags:['✓ Budget match','✓ Preferred area','✓ 3 BHK available','✓ Pool & Gym'],
    tagC:['bg-green-50 text-green-700 border-green-200','bg-green-50 text-green-700 border-green-200','bg-green-50 text-green-700 border-green-200','bg-green-50 text-green-700 border-green-200'],
    badges:['RERA Verified','Ready to Move'], badgeC:['bg-green-100 text-green-800','bg-blue-100 text-blue-800'],
    bg:'from-blue-900 to-blue-700', matchBorder:'border-blue-900', matchC:'text-blue-900', matchSub:'text-blue-600', btnBg:'bg-blue-900 hover:bg-blue-800',
  },
  {
    rank:2, name:'Savvy Swaraj — Phase 2', loc:'Thaltej, Ahmedabad', match:88, price:'₹2.10 Cr', config:'3 BHK', area:'1,680 sqft', psf:'Possession Dec 2026',
    tags:['✓ Budget match','✓ 3 BHK','~ 2km from Satellite'],
    tagC:['bg-green-50 text-green-700 border-green-200','bg-green-50 text-green-700 border-green-200','bg-yellow-50 text-yellow-700 border-yellow-200'],
    badges:['RERA Verified','Under Construction'], badgeC:['bg-green-100 text-green-800','bg-yellow-100 text-yellow-800'],
    bg:'from-teal-800 to-teal-600', matchBorder:'border-teal-700', matchC:'text-teal-900', matchSub:'text-teal-600', btnBg:'bg-teal-800 hover:bg-teal-700',
  },
  {
    rank:3, name:'Shivalik Sharda — Tower A', loc:'Bodakdev, Ahmedabad', match:81, price:'₹1.65 Cr', config:'2 BHK', area:'1,190 sqft', psf:'₹13,900/sqft',
    tags:['✓ Budget match','✓ Gym + Pool','✗ Only 2 BHK'],
    tagC:['bg-green-50 text-green-700 border-green-200','bg-green-50 text-green-700 border-green-200','bg-red-50 text-red-600 border-red-200'],
    badges:['RERA Verified','Ready to Move'], badgeC:['bg-green-100 text-green-800','bg-green-100 text-green-800'],
    bg:'from-orange-800 to-orange-600', matchBorder:'border-orange-600', matchC:'text-orange-900', matchSub:'text-orange-600', btnBg:'bg-orange-700 hover:bg-orange-600',
  },
]

export default function Recommendations() {
  const navigate = useNavigate()
  const [showCompare, setShowCompare] = useState(false)

  return (
    <div className="bg-gray-50 text-gray-900 flex">
      <BrokerSidebar />
      <div className="ml-64 flex-1">
        <header className="bg-white border-b border-gray-200 sticky top-0 z-40 flex items-center justify-between px-8 h-16">
          <div className="flex items-center gap-3">
            <Link to="/broker/intake" className="text-gray-500 hover:text-gray-900 flex items-center gap-1 text-sm font-semibold transition-colors">
              <span className="material-symbols-outlined text-base">arrow_back</span> Client Intake
            </Link>
            <span className="text-gray-300 text-lg">/</span>
            <h1 className="text-xl font-black text-gray-900">AI Recommendations</h1>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 bg-green-50 border border-green-200 rounded-full px-4 py-2">
              <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse"></span>
              <span className="text-sm font-bold text-green-800">12 Properties Matched</span>
            </div>
            <button onClick={()=>alert('3 notifications')} className="relative p-2 text-gray-500 hover:bg-gray-100 rounded-full cursor-pointer">
              <span className="material-symbols-outlined">notifications</span>
            </button>
            <div className="w-10 h-10 bg-blue-900 rounded-full flex items-center justify-center text-white font-bold cursor-pointer" onClick={()=>alert('Profile')}>AM</div>
          </div>
        </header>

        <main className="p-6 space-y-6">
          {/* Filter Bar */}
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold text-gray-600">Area</span>
              <select className="border border-gray-200 rounded-lg px-3 py-2.5 text-sm font-semibold focus:ring-2 focus:ring-blue-500 cursor-pointer">
                <option>Satellite / Prahlad Nagar</option><option>SG Road / Bodakdev</option><option>Thaltej / Shilaj</option><option>All Ahmedabad</option>
              </select>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold text-gray-600">Type</span>
              <div className="flex bg-gray-100 rounded-lg p-1">
                <button className="bg-white px-4 py-1.5 text-sm font-bold rounded-md shadow-sm cursor-pointer">RESIDENTIAL</button>
                <button className="px-4 py-1.5 text-sm font-bold text-gray-400 hover:text-gray-700 cursor-pointer transition-colors">COMMERCIAL</button>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold text-gray-600">Sort</span>
              <select className="border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 cursor-pointer">
                <option>Match Score (High to Low)</option><option>Price (Low to High)</option><option>Price (High to Low)</option>
              </select>
            </div>
            <div className="flex items-center gap-2 ml-auto">
              <button onClick={()=>alert('Advanced filters panel — more options coming!')} className="flex items-center gap-2 bg-blue-900 text-white px-4 py-2.5 rounded-lg text-sm font-bold hover:bg-blue-800 transition-colors cursor-pointer">
                <span className="material-symbols-outlined text-base">filter_list</span> Advanced Filters
              </button>
              <button onClick={()=>setShowCompare(!showCompare)} className="flex items-center gap-2 border border-gray-200 text-gray-700 px-4 py-2.5 rounded-lg text-sm font-bold hover:bg-gray-50 transition-colors cursor-pointer">
                <span className="material-symbols-outlined text-base">compare_arrows</span> Compare
              </button>
            </div>
          </div>

          {showCompare && (
            <div className="bg-blue-900 text-white rounded-xl p-5 flex items-center justify-between">
              <div>
                <p className="text-base font-bold">Compare Properties Side-by-Side</p>
                <p className="text-blue-200 text-sm mt-0.5">Select 2–3 properties to compare across price, amenities and match score.</p>
              </div>
              <Link to="/broker/property" className="bg-white text-blue-900 text-sm font-black px-5 py-2.5 rounded-lg hover:bg-blue-50 transition-colors cursor-pointer">Compare Now →</Link>
            </div>
          )}

          <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
            {/* MAP */}
            <div className="xl:col-span-5 bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100">
              <div className="p-4 border-b border-gray-100 flex items-center justify-between">
                <h3 className="font-bold text-base text-gray-900">Ahmedabad Map View</h3>
                <div className="flex gap-2">
                  <button onClick={()=>alert('Zoom in')} className="p-1.5 border border-gray-200 rounded-lg text-gray-500 hover:bg-gray-50 cursor-pointer"><span className="material-symbols-outlined text-base">add</span></button>
                  <button onClick={()=>alert('Zoom out')} className="p-1.5 border border-gray-200 rounded-lg text-gray-500 hover:bg-gray-50 cursor-pointer"><span className="material-symbols-outlined text-base">remove</span></button>
                  <button onClick={()=>alert('Toggle layers')} className="p-1.5 border border-blue-900 bg-blue-900 rounded-lg text-white cursor-pointer hover:bg-blue-800"><span className="material-symbols-outlined text-base">layers</span></button>
                </div>
              </div>
              <div className="h-96 relative" style={{background:'linear-gradient(180deg,#e8f0fe 0%,#d4e2f7 100%)'}}>
                <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice">
                  <rect width="400" height="300" fill="#e8f0fe"/>
                  <line x1="0" y1="150" x2="400" y2="150" stroke="#c5d5f5" strokeWidth="3"/>
                  <line x1="200" y1="0" x2="200" y2="300" stroke="#c5d5f5" strokeWidth="2"/>
                  <line x1="0" y1="80" x2="400" y2="80" stroke="#d0daf8" strokeWidth="2"/>
                  <line x1="0" y1="220" x2="400" y2="220" stroke="#d0daf8" strokeWidth="2"/>
                  <line x1="50" y1="280" x2="350" y2="20" stroke="#b8cef5" strokeWidth="4"/>
                  <path d="M0,120 Q100,130 200,125 Q300,120 400,135" stroke="#93c5fd" strokeWidth="8" fill="none" opacity="0.5"/>
                  <rect x="150" y="170" width="60" height="40" fill="#bbf7d0" rx="4" opacity="0.6"/>
                  <text x="10" y="145" fontSize="8" fill="#374151" fontWeight="bold">Satellite</text>
                  <text x="210" y="75" fontSize="8" fill="#374151" fontWeight="bold">Thaltej</text>
                  <text x="290" y="145" fontSize="8" fill="#374151" fontWeight="bold">Bodakdev</text>
                  <text x="80" y="230" fontSize="8" fill="#374151" fontWeight="bold">Navrangpura</text>
                  <text x="200" y="118" fontSize="7" fill="#3b82f6" fontWeight="bold">Sabarmati</text>
                </svg>
                {[
                  {left:'28%',top:'45%',bg:'#1e3a8a',label:'#1  ₹1.8Cr  ★94%'},
                  {left:'55%',top:'30%',bg:'#15803d',label:'#2  ₹2.1Cr  ★88%'},
                  {left:'70%',top:'52%',bg:'#c2410c',label:'#3  ₹1.65Cr  ★81%'},
                  {left:'40%',top:'60%',bg:'#1d4ed8',label:'#4  ₹2.4Cr  ★77%'},
                ].map(pin=>(
                  <div key={pin.label} className="absolute" style={{left:pin.left,top:pin.top,transform:'translate(-50%,-100%)'}}>
                    <div onClick={()=>navigate('/broker/property')}
                      className="text-white text-xs font-black px-2.5 py-1 rounded-lg shadow-lg cursor-pointer hover:opacity-90 transition-opacity"
                      style={{background:pin.bg}}>{pin.label}</div>
                    <div className="w-0 h-0 border-l-4 border-r-4 border-t-8 border-l-transparent border-r-transparent mx-auto" style={{borderTopColor:pin.bg}}></div>
                  </div>
                ))}
                <div className="absolute bottom-3 left-3 bg-white/95 rounded-lg p-3 shadow text-sm space-y-1.5">
                  <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-blue-900 inline-block"></span><span className="font-bold">Top Match</span></div>
                  <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-green-600 inline-block"></span><span>Good Match</span></div>
                  <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-orange-500 inline-block"></span><span>Fair Match</span></div>
                </div>
                <div className="absolute bottom-3 right-3 bg-white/95 rounded-lg p-3 shadow text-sm">
                  <p className="font-black text-gray-900">Satellite Zone</p>
                  <p className="text-blue-600 font-bold">₹6,800/sqft avg</p>
                  <p className="text-green-600 font-semibold">↑ 8.1% YoY</p>
                </div>
              </div>
              <div className="p-4 space-y-2">
                <p className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-3">Zone Insights — Selected Area</p>
                <div className="grid grid-cols-3 gap-3">
                  <div className="bg-gray-50 rounded-lg p-3 text-center"><p className="text-2xl font-black text-gray-900">23</p><p className="text-sm text-gray-500 mt-0.5">Projects</p></div>
                  <div className="bg-gray-50 rounded-lg p-3 text-center"><p className="text-xl font-black text-green-700">↑8.1%</p><p className="text-sm text-gray-500 mt-0.5">YoY Price</p></div>
                  <div className="bg-gray-50 rounded-lg p-3 text-center"><p className="text-2xl font-black text-blue-900">92%</p><p className="text-sm text-gray-500 mt-0.5">RERA OK</p></div>
                </div>
              </div>
            </div>

            {/* PROPERTY LIST */}
            <div className="xl:col-span-7 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-black text-gray-900 text-xl">12 Matched Properties</h3>
                <div className="text-sm text-gray-400 font-semibold">Sorted by Match Score</div>
              </div>

              {PROPERTIES.map(p=>(
                <div key={p.name} className="prop-card bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden cursor-pointer" onClick={()=>navigate('/broker/property')}>
                  <div className="flex">
                    <div className={`w-48 h-44 bg-gradient-to-br ${p.bg} flex items-center justify-center flex-shrink-0 relative`}>
                      <span className="material-symbols-outlined text-white opacity-30" style={{fontSize:'80px'}}>apartment</span>
                      <div className="absolute top-2 left-2 bg-white/25 text-white text-xs font-black px-2 py-0.5 rounded-full">#{p.rank} MATCH</div>
                    </div>
                    <div className="p-5 flex-1 flex flex-col">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <div className="flex items-center gap-2 mb-1.5">
                            {p.badges.map((b,i)=><span key={b} className={`${p.badgeC[i]} text-xs font-bold px-2 py-0.5 rounded-full`}>{b}</span>)}
                          </div>
                          <h4 className="text-lg font-black text-gray-900">{p.name}</h4>
                          <p className="text-sm text-gray-500 flex items-center gap-1 mt-0.5">
                            <span className="material-symbols-outlined text-sm">location_on</span>{p.loc}
                          </p>
                        </div>
                        <div className={`w-16 h-16 rounded-full border-4 ${p.matchBorder} flex items-center justify-center bg-white ml-4 flex-shrink-0`}>
                          <div className="text-center">
                            <p className={`text-base font-black ${p.matchC} leading-none`}>{p.match}%</p>
                            <p className={`text-xs ${p.matchSub} font-semibold`}>match</p>
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-2 mb-3">
                        {[{label:'Price',val:p.price},{label:'Config',val:p.config},{label:'Area',val:p.area},{label:'Per sqft',val:p.psf}].map(d=>(
                          <div key={d.label} className="bg-gray-50 rounded-lg px-3 py-2 text-center">
                            <p className="text-xs text-gray-400 uppercase font-bold">{d.label}</p>
                            <p className="text-sm font-black text-gray-900 mt-0.5">{d.val}</p>
                          </div>
                        ))}
                      </div>
                      <div className="flex flex-wrap gap-1.5 mb-3">
                        {p.tags.map((t,i)=><span key={t} className={`text-xs border px-2.5 py-0.5 rounded-full font-bold ${p.tagC[i]}`}>{t}</span>)}
                      </div>
                      <div className="flex gap-2 mt-auto">
                        <Link to="/broker/property" onClick={e=>e.stopPropagation()}
                          className={`flex-1 text-center ${p.btnBg} text-white font-bold text-sm py-2.5 rounded-lg transition-colors cursor-pointer`}>
                          View Details + 3D
                        </Link>
                        <button onClick={e=>{e.stopPropagation();alert('Added to shortlist!')}}
                          className="border border-gray-200 text-gray-600 font-bold text-sm px-4 py-2.5 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer flex items-center gap-1">
                          <span className="material-symbols-outlined text-base">bookmark_add</span> Save
                        </button>
                        <button onClick={e=>{e.stopPropagation();alert('Visit scheduled! You will receive a confirmation.')}}
                          className={`border ${p.matchBorder} ${p.matchC} font-bold text-sm px-4 py-2.5 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer flex items-center gap-1`}>
                          <span className="material-symbols-outlined text-base">location_on</span> Visit
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              <button onClick={()=>alert('Loading 9 more properties…')} className="w-full bg-white border border-gray-200 text-gray-700 font-bold text-sm py-4 rounded-xl hover:bg-gray-50 transition-colors cursor-pointer">
                Load 9 More Properties ↓
              </button>
            </div>
          </div>

          {/* Bottom CTA */}
          <div className="bg-blue-900 rounded-xl p-6 flex items-center justify-between text-white">
            <div>
              <h3 className="font-black text-xl">Ready to shortlist for Rajan Shah?</h3>
              <p className="text-blue-200 text-sm mt-1">Select properties to compare or schedule a site visit directly.</p>
            </div>
            <div className="flex gap-3">
              <Link to="/broker/property" className="bg-white text-blue-900 font-black text-sm px-6 py-3 rounded-lg hover:bg-blue-50 transition-colors cursor-pointer">Compare Properties</Link>
              <button onClick={()=>alert('Site visit scheduling — select a client and property first!')}
                className="border border-white/40 text-white font-bold text-sm px-6 py-3 rounded-lg hover:bg-white/10 transition-colors cursor-pointer">Schedule Visit</button>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
