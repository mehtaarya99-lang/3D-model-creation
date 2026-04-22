import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import BrokerSidebar from '../components/BrokerSidebar'

const LOCALITIES = ['Bodakdev','Vastrapur','Thaltej','SG Road','Navrangpura','Maninagar','Chandkheda','Bopal','GIFT City']
const BUILDERS = ['Safal','Savvy','Adani Realty','Shivalik','Iscon','Arvind SmartSpaces']
const BUDGET_VALS = ['20L','40L','60L','80L','1Cr','1.25Cr','1.5Cr','1.75Cr','2Cr','2.5Cr','3Cr','3.5Cr','4Cr','5Cr','6Cr','7Cr+']

export default function ClientIntake() {
  const navigate = useNavigate()
  const [localities, setLocalities] = useState(['Satellite','Prahlad Nagar'])
  const [customLoc, setCustomLoc] = useState('')
  const [showCustom, setShowCustom] = useState(false)
  const [purpose, setPurpose] = useState('Living').
  const [propType, setPropType] = useState('Apartment')
  const [bhk, setBhk] = useState(['2','3'])
  const [stage, setStage] = useState(['Ready'])
  const [vastu, setVastu] = useState('No Preference')
  const [amenities, setAmenities] = useState(['Pool','Parking'])
  const [selectedBuilders, setSelectedBuilders] = useState([])
  const [budgetMin, setBudgetMin] = useState(25)
  const [budgetMax, setBudgetMax] = useState(70)

  const getBudget = (v) => BUDGET_VALS[Math.min(Math.floor(v/6.25), BUDGET_VALS.length-1)]
  const addLocality = (name) => { if (!localities.includes(name)) setLocalities([...localities, name]) }
  const removeLocality = (name) => setLocalities(localities.filter(l=>l!==name))
  const toggleArr = (arr, setArr, val) => arr.includes(val) ? setArr(arr.filter(v=>v!==val)) : setArr([...arr, val])

  const AMENITY_OPTS = [
    {icon:'fitness_center',label:'Gym'},{icon:'pool',label:'Pool'},{icon:'security',label:'Security'},
    {icon:'local_parking',label:'Parking'},{icon:'sports_tennis',label:'Clubhouse'},{icon:'elevator',label:'Elevator'},
    {icon:'solar_power',label:'Solar'},{icon:'park',label:'Garden'},{icon:'wifi',label:'Wi-Fi'},{icon:'directions_bus',label:'BRT Near'},
  ]

  return (
    <div className="bg-gray-50 text-gray-900 flex">
      <BrokerSidebar />
      <div className="ml-64 flex-1">
        <header className="bg-white border-b border-gray-200 sticky top-0 z-40 flex items-center justify-between px-8 h-16">
          <div className="flex items-center gap-3">
            <Link to="/broker" className="text-gray-500 hover:text-gray-900 flex items-center gap-1 text-sm font-semibold transition-colors">
              <span className="material-symbols-outlined text-base">arrow_back</span> Dashboard
            </Link>
            <span className="text-gray-300 text-lg">/</span>
            <h1 className="text-xl font-black text-gray-900">New Client Intake</h1>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">search</span>
              <input type="text" placeholder="Search clients or properties…" className="border border-gray-200 rounded-lg pl-10 pr-4 py-2.5 text-sm w-72 focus:ring-2 focus:ring-blue-500 focus:border-transparent"/>
            </div>
            <button onClick={()=>alert('3 notifications')} className="relative p-2 text-gray-500 hover:bg-gray-100 rounded-full cursor-pointer transition-colors">
              <span className="material-symbols-outlined">notifications</span>
            </button>
            <div className="w-10 h-10 bg-blue-900 rounded-full flex items-center justify-center text-white font-bold border-l border-gray-200 ml-2 cursor-pointer" onClick={()=>alert('Profile settings')}>AM</div>
          </div>
        </header>

        <main className="p-8 max-w-7xl mx-auto">
          <div className="mb-8">
            <h2 className="text-3xl font-black text-gray-900 tracking-tight">New Client Intake</h2>
            <p className="text-sm font-semibold text-gray-400 mt-1 uppercase tracking-widest">Metropolitan Housing & Urban Planning Form — Ahmedabad</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* LEFT: Client Information */}
            <div className="bg-white rounded-xl shadow-sm p-8 border border-gray-100">
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-100">
                <div className="w-9 h-9 bg-blue-900 rounded-lg flex items-center justify-center">
                  <span className="material-symbols-outlined text-white" style={{fontVariationSettings:"'FILL' 1"}}>person</span>
                </div>
                <h3 className="font-black text-gray-900 uppercase tracking-widest text-base">Client Information</h3>
              </div>
              <div className="flex justify-end mb-4">
                <div className="w-24 h-24 bg-gray-100 rounded-xl border-2 border-dashed border-gray-300 flex flex-col items-center justify-center cursor-pointer hover:bg-gray-50 hover:border-blue-400 transition-colors">
                  <span className="material-symbols-outlined text-gray-400 text-2xl">photo_camera</span>
                  <span className="text-sm text-gray-400 mt-1 font-semibold">Add Photo</span>
                </div>
              </div>
              <div className="space-y-5">
                <div>
                  <label className="block text-sm font-semibold text-gray-600 mb-2">Full Name *</label>
                  <input type="text" placeholder="e.g. Rajan Shah" className="w-full border border-gray-200 rounded-lg px-4 py-3 text-base focus:ring-2 focus:ring-blue-500 focus:border-transparent"/>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-600 mb-2">Mobile Number *</label>
                  <div className="flex gap-2">
                    <select className="border border-gray-200 rounded-lg px-3 py-3 text-base w-24 focus:ring-2 focus:ring-blue-500"><option>+91</option></select>
                    <input type="tel" placeholder="98765 43210" className="flex-1 border border-gray-200 rounded-lg px-4 py-3 text-base focus:ring-2 focus:ring-blue-500 focus:border-transparent"/>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-600 mb-2">Email Address</label>
                  <input type="email" placeholder="client@example.com" className="w-full border border-gray-200 rounded-lg px-4 py-3 text-base focus:ring-2 focus:ring-blue-500 focus:border-transparent"/>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-600 mb-2">Current Address</label>
                  <textarea placeholder="Enter full address…" rows="3" className="w-full border border-gray-200 rounded-lg px-4 py-3 text-base focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"></textarea>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-600 mb-3">Primary Purpose</label>
                  <div className="flex gap-2">
                    {['Living','Investment','Commercial'].map(p=>(
                      <button key={p} onClick={()=>setPurpose(p)}
                        className={`flex-1 py-3 px-3 text-center border-2 rounded-lg text-sm font-bold transition-all cursor-pointer ${purpose===p?'bg-[#001e40] text-white border-[#001e40]':'border-gray-200 hover:border-blue-400 hover:bg-blue-50'}`}>{p}</button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-600 mb-2">Profession</label>
                  <select className="w-full border border-gray-200 rounded-lg px-4 py-3 text-base focus:ring-2 focus:ring-blue-500 cursor-pointer">
                    <option>Select profession…</option>
                    <option>Salaried Professional</option><option>Business Owner</option>
                    <option>NRI</option><option>Government Employee</option><option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-600 mb-2">Source / Referral</label>
                  <select className="w-full border border-gray-200 rounded-lg px-4 py-3 text-base focus:ring-2 focus:ring-blue-500 cursor-pointer">
                    <option>Select source…</option>
                    <option>Walk-in</option><option>Referral</option><option>99acres / MagicBricks</option>
                    <option>Social Media</option><option>Builder Event</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-600 mb-2">Notes</label>
                  <textarea placeholder="Any additional notes about this client…" rows="3" className="w-full border border-gray-200 rounded-lg px-4 py-3 text-base focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"></textarea>
                </div>
              </div>
            </div>

            {/* RIGHT: Property Requirements */}
            <div className="bg-white rounded-xl shadow-sm p-8 border border-gray-100">
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-100">
                <div className="w-9 h-9 bg-blue-700 rounded-lg flex items-center justify-center">
                  <span className="material-symbols-outlined text-white" style={{fontVariationSettings:"'FILL' 1"}}>tune</span>
                </div>
                <h3 className="font-black text-gray-900 uppercase tracking-widest text-base">Property Requirements</h3>
              </div>
              <div className="space-y-6">
                {/* Localities */}
                <div>
                  <label className="block text-sm font-semibold text-gray-600 mb-3">Preferred Localities</label>
                  <div className="flex flex-wrap gap-2 mb-3 min-h-[36px]">
                    {localities.map(l=>(
                      <span key={l} className="tag text-sm px-3 py-1">{l}
                        <button onClick={()=>removeLocality(l)} className="ml-1 text-white/80 hover:text-white text-base leading-none cursor-pointer">×</button>
                      </span>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-2 mb-2">
                    {LOCALITIES.map(l=>(
                      <span key={l} onClick={()=>addLocality(l)}
                        className={`locality-chip text-sm cursor-pointer ${localities.includes(l)?'selected':''}`}>{l}</span>
                    ))}
                  </div>
                  <button onClick={()=>setShowCustom(!showCustom)} className="text-sm font-bold text-blue-700 underline cursor-pointer hover:text-blue-900 transition-colors">+ Add Custom Area</button>
                  {showCustom && (
                    <div className="mt-2 flex gap-2">
                      <input type="text" value={customLoc} onChange={e=>setCustomLoc(e.target.value)} placeholder="Enter area name…" className="flex-1 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500"/>
                      <button onClick={()=>{if(customLoc.trim()){addLocality(customLoc.trim());setCustomLoc('')}}} className="bg-blue-900 text-white text-sm px-4 py-2 rounded-lg font-bold cursor-pointer hover:bg-blue-800 transition-colors">Add</button>
                    </div>
                  )}
                </div>

                {/* Budget Range */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-sm font-semibold text-gray-600">Budget Range (INR)</label>
                    <span className="text-base font-black text-gray-900">₹ {getBudget(budgetMin)} — ₹ {getBudget(budgetMax)}</span>
                  </div>
                  <input type="range" min="0" max="100" value={budgetMin} onChange={e=>setBudgetMin(+e.target.value)} className="w-full mb-2 cursor-pointer"/>
                  <input type="range" min="0" max="100" value={budgetMax} onChange={e=>setBudgetMax(+e.target.value)} className="w-full cursor-pointer"/>
                  <div className="flex gap-2 mt-3">
                    {['50L–1Cr','1Cr–2.5Cr','2.5Cr–5Cr','5Cr+'].map(b=>(
                      <button key={b} className="config-btn text-sm cursor-pointer" style={{padding:'8px 14px'}}>{b}</button>
                    ))}
                  </div>
                </div>

                {/* Property Type */}
                <div>
                  <label className="block text-sm font-semibold text-gray-600 mb-3">Property Type</label>
                  <div className="grid grid-cols-4 gap-2">
                    {[{icon:'apartment',label:'Apartment'},{icon:'villa',label:'Villa'},{icon:'home',label:'Independent'},{icon:'landscape',label:'Plot'}].map(t=>(
                      <div key={t.label} onClick={()=>setPropType(t.label)}
                        className={`type-btn cursor-pointer ${propType===t.label?'selected':''}`}>
                        <span className="material-symbols-outlined text-2xl">{t.icon}</span>
                        <p className="text-sm font-bold mt-1 uppercase">{t.label}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* BHK */}
                <div>
                  <label className="block text-sm font-semibold text-gray-600 mb-3">Configuration (BHK)</label>
                  <div className="flex gap-2">
                    {['1','2','3','4+'].map(b=>(
                      <button key={b} onClick={()=>toggleArr(bhk,setBhk,b)}
                        className={`config-btn text-base cursor-pointer ${bhk.includes(b)?'selected':''}`}>{b}</button>
                    ))}
                  </div>
                </div>

                {/* Secondary Filters */}
                <details className="border border-gray-200 rounded-xl" open>
                  <summary className="flex items-center gap-2 px-4 py-3.5 cursor-pointer font-bold text-sm uppercase tracking-widest text-gray-700 list-none hover:bg-gray-50 rounded-xl transition-colors">
                    <span className="material-symbols-outlined text-base">tune</span> Secondary Filters
                    <span className="ml-auto material-symbols-outlined text-base text-gray-400">expand_more</span>
                  </summary>
                  <div className="px-4 pb-5 space-y-4 border-t border-gray-100">
                    <div className="grid grid-cols-2 gap-6 mt-4">
                      <div>
                        <label className="block text-sm font-semibold text-gray-600 mb-2">Construction Stage</label>
                        <div className="flex flex-wrap gap-2">
                          {['Ready','Under Construction','Upcoming'].map(s=>(
                            <button key={s} onClick={()=>toggleArr(stage,setStage,s)}
                              className={`stage-btn cursor-pointer text-sm ${stage.includes(s)?'selected':''}`}>{s}</button>
                          ))}
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-600 mb-2">Vastu Preference</label>
                        <div className="flex flex-wrap gap-2">
                          {['Preferred','No Preference'].map(v=>(
                            <button key={v} onClick={()=>setVastu(v)}
                              className={`vastu-btn cursor-pointer text-sm ${vastu===v?'selected':''}`}>{v}</button>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-600 mb-2">Required Amenities</label>
                      <div className="grid grid-cols-5 gap-2">
                        {AMENITY_OPTS.map(a=>(
                          <div key={a.label} onClick={()=>toggleArr(amenities,setAmenities,a.label)}
                            className={`amenity-btn cursor-pointer ${amenities.includes(a.label)?'selected':''}`}>
                            <span className="material-symbols-outlined text-xl">{a.icon}</span>
                            <p className="text-xs font-bold mt-1">{a.label}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-600 mb-2">Preferred Builders (optional)</label>
                      <div className="flex flex-wrap gap-2">
                        {BUILDERS.map(b=>(
                          <span key={b} onClick={()=>toggleArr(selectedBuilders,setSelectedBuilders,b)}
                            className={`locality-chip text-sm cursor-pointer ${selectedBuilders.includes(b)?'selected':''}`}>{b}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </details>
              </div>
            </div>
          </div>

          {/* Action Bar */}
          <div className="mt-8 flex items-center justify-between bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="flex gap-4">
              <button onClick={()=>window.confirm('Reset all fields?')&&window.location.reload()} className="text-sm font-bold text-gray-500 hover:text-gray-700 transition-colors cursor-pointer underline">Reset Form</button>
              <Link to="/broker" className="text-sm font-bold text-red-500 hover:text-red-700 transition-colors">Cancel</Link>
            </div>
            <div className="flex gap-3">
              <button onClick={()=>alert('Client saved to drafts!')} className="border border-gray-300 text-gray-700 font-bold text-sm px-6 py-3 rounded-lg hover:bg-gray-50 transition-all cursor-pointer">
                Save Draft
              </button>
              <Link to="/broker/recommendations" className="bg-blue-900 text-white font-bold text-sm px-8 py-3 rounded-lg hover:bg-blue-800 transition-all flex items-center gap-2 cursor-pointer">
                Next: View Recommendations <span className="material-symbols-outlined text-base">arrow_forward</span>
              </Link>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
