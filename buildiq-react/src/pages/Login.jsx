import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const ROLES = [
  { id:'government',   label:'Government',   sub:'AMC · GDCR · Urban Policy',    note:'Municipal planners & supervisors', icon:'account_balance', color:'#1d4ed8', path:'/government' },
  { id:'professional', label:'Professional', sub:'Broker · Builder · Developer',  note:'Agents & construction firms',      icon:'business_center', color:'#0050d0', path:null },
  { id:'citizen',      label:'Citizen',      sub:'Home Buyer · Investor',         note:'Property buyers & general public', icon:'groups',          color:'#0d7a5f', path:'/citizen' },
]

const SUBROLES = [
  { id:'broker_firm',  label:'Broker Firm (Admin)', sub:'Manage agents & firm analytics',   icon:'corporate_fare',    color:'#0050d0',
    features:['Agent Performance Dashboard','Client Activity Overview','Revenue Analytics','Add & Manage Agents'], path:'/broker-firm' },
  { id:'broker_agent', label:'Broker Agent',         sub:'My clients & property matching',   icon:'real_estate_agent', color:'#7c3aed',
    features:['My Client Pipeline','Client Requirement Forms','Property Recommendations','Site Visit Tracking'], path:'/broker' },
  { id:'builder',      label:'Builder / Developer',  sub:'Project construction & approvals', icon:'construction',      color:'#0d7a5f',
    features:['Project Pipeline Tracker','RERA & NOC Approvals','Unit Inventory Manager','Cost & Timeline Analytics'], path:'/builder' },
]

export default function Login() {
  const navigate = useNavigate()
  const [tab,      setTab]      = useState('login')
  const [selected, setSelected] = useState(null)    // role
  const [subRole,  setSubRole]  = useState(null)    // broker | builder
  const [otpSent,  setOtpSent]  = useState(false)
  const [otp,      setOtp]      = useState(['','','','','',''])
  const [cred,     setCred]     = useState('')

  const handleOtpChange = (i, val) => {
    const digit = val.replace(/\D/g, '').slice(-1)
    const next = [...otp]; next[i] = digit
    setOtp(next)
    if (digit && i < 5) document.getElementById(`otp-${i+1}`)?.focus()
  }
  const handleOtpKey = (i, e) => {
    if (e.key === 'Backspace' && !otp[i] && i > 0) document.getElementById(`otp-${i-1}`)?.focus()
  }

  const handleRoleSelect = (r) => {
    setSelected(r)
    setSubRole(null)
    setOtpSent(false)
    setOtp(['','','','','',''])
    setCred('')
  }

  const handleSubSelect = (s) => {
    setSubRole(s)
    setOtpSent(false)
    setOtp(['','','','','',''])
    setCred('')
  }

  const getDestPath = () => {
    if (selected?.id === 'professional') return subRole?.path ?? '/broker'
    return selected?.path ?? '/'
  }

  const otpFilled = otp.some(v => v !== '')

  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden" style={{background:'linear-gradient(135deg,#040c18 0%,#001e40 60%,#00316e 100%)'}}>

      {/* Back link */}
      <div className="p-5">
        <Link to="/" className="text-white/50 text-sm flex items-center gap-1.5 hover:text-white transition-colors w-fit">
          <span className="material-symbols-outlined text-sm">arrow_back</span> Back to Home
        </Link>
      </div>

      <div className="flex-1 flex items-center justify-center px-4 py-8">
        <div className="w-full max-w-4xl">

          {/* Logo */}
          <div className="text-center mb-10">
            <div className="flex items-center justify-center gap-2 mb-2">
              <div className="w-9 h-9 rounded-xl" style={{background:'linear-gradient(135deg,#0060ff,#00c8ff)'}}/>
              <span className="text-white font-black text-3xl tracking-tight">BuildIQ</span>
            </div>
            <p className="text-white/40 text-sm">Ahmedabad Property Intelligence Platform</p>
          </div>

          <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">

            {/* Tabs */}
            <div className="flex border-b border-gray-200">
              {['login','register'].map(t=>(
                <button key={t} onClick={()=>setTab(t)}
                  className={`flex-1 py-4 text-sm font-black uppercase tracking-widest transition-all cursor-pointer
                    ${tab===t ? 'bg-[#001e40] text-white' : 'text-gray-400 hover:bg-gray-50'}`}>
                  {t === 'login' ? 'Sign In' : 'Register'}
                </button>
              ))}
            </div>

            <div className="p-8 md:p-10">

              {/* ── STEP 1: Role Selection ── */}
              <div className="mb-8">
                <h2 className="text-2xl font-black text-gray-900 mb-1">
                  {selected ? 'Confirm Your Identity' : 'Choose Your Role'}
                </h2>
                <p className="text-gray-500 text-sm mb-6">
                  {selected ? 'Enter your credentials to access the right portal' : 'Select your role to access the right portal'}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {ROLES.map(r=>(
                    <div key={r.id} onClick={()=>handleRoleSelect(r)}
                      className={`rounded-xl p-5 cursor-pointer border-2 transition-all hover:-translate-y-1 select-none
                        ${selected?.id===r.id
                          ? 'border-blue-500 bg-blue-50 shadow-md'
                          : 'border-transparent bg-gray-50 hover:border-blue-300 hover:bg-blue-50/30'}`}>
                      <div className="w-13 h-13 rounded-xl flex items-center justify-center mb-4"
                        style={{width:'52px',height:'52px',background:r.color+'22',border:`1.5px solid ${r.color}40`}}>
                        <span className="material-symbols-outlined text-2xl" style={{color:r.color,fontVariationSettings:"'FILL' 1"}}>{r.icon}</span>
                      </div>
                      <h3 className="font-black text-gray-900 text-base mb-0.5">{r.label}</h3>
                      <p className="text-xs text-gray-500 font-semibold">{r.sub}</p>
                      <p className="text-xs text-gray-400 mt-1.5">{r.note}</p>
                      {selected?.id===r.id && (
                        <div className="mt-3 flex items-center gap-1 text-blue-600 text-xs font-black">
                          <span className="material-symbols-outlined text-sm">check_circle</span> Selected
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* ── STEP 2: Professional sub-role ── */}
              {selected?.id === 'professional' && (
                <div className="mb-6 rounded-xl overflow-hidden border border-gray-100">
                  <div className="bg-[#001e40] px-5 py-3 flex items-center gap-2">
                    <span className="material-symbols-outlined text-white/70 text-sm">arrow_right</span>
                    <span className="text-white font-black text-sm uppercase tracking-widest">Select Your Profession</span>
                  </div>
                  <div className="p-5 bg-gray-50">
                    <p className="text-xs text-gray-500 mb-4">Choose your specific role within the Professional portal</p>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {SUBROLES.map(s=>(
                        <div key={s.id} onClick={()=>handleSubSelect(s)}
                          className={`rounded-xl p-5 cursor-pointer border-2 transition-all hover:-translate-y-0.5 select-none
                            ${subRole?.id===s.id
                              ? 'border-opacity-100 shadow-md bg-white'
                              : 'border-transparent bg-white hover:shadow-sm'}`}
                          style={{borderColor: subRole?.id===s.id ? s.color : 'transparent'}}>
                          <div className="flex items-start gap-4">
                            <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                              style={{background:s.color+'18',border:`1.5px solid ${s.color}35`}}>
                              <span className="material-symbols-outlined text-xl" style={{color:s.color,fontVariationSettings:"'FILL' 1"}}>{s.icon}</span>
                            </div>
                            <div className="flex-1">
                              <div className="flex items-center justify-between mb-0.5">
                                <h4 className="font-black text-gray-900 text-base">{s.label}</h4>
                                {subRole?.id===s.id && (
                                  <span className="material-symbols-outlined text-sm" style={{color:s.color}}>check_circle</span>
                                )}
                              </div>
                              <p className="text-xs text-gray-500 mb-3">{s.sub}</p>
                              <div className="space-y-1">
                                {s.features.map(f=>(
                                  <div key={f} className="flex items-center gap-1.5 text-xs text-gray-400">
                                    <div className="w-1 h-1 rounded-full flex-shrink-0" style={{backgroundColor:s.color}}/>
                                    {f}
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* ── STEP 3: Login form (shown when role+subrole ready) ── */}
              {selected && (selected.id !== 'professional' || subRole) && (
                <div className="border border-gray-200 rounded-xl p-6 mb-6">
                  {/* Active role badge */}
                  <div className="flex items-center gap-2 mb-5 rounded-lg px-4 py-2.5" style={{background:'#f0f4ff',border:'1px solid #c7d6ff'}}>
                    <span className="material-symbols-outlined text-sm" style={{color:'#0050d0',fontVariationSettings:"'FILL' 1"}}>
                      {subRole ? subRole.icon : selected.icon}
                    </span>
                    <div className="flex-1">
                      <span className="text-sm font-black text-gray-900">
                        {subRole ? subRole.label : selected.label}
                      </span>
                      {subRole && (
                        <span className="text-xs text-gray-500 ml-2">via Professional Portal</span>
                      )}
                    </div>
                    <button onClick={()=>{setSelected(null);setSubRole(null);setOtpSent(false)}}
                      className="text-xs text-gray-400 hover:text-gray-700 font-bold cursor-pointer transition-colors">
                      Change
                    </button>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">
                        Mobile Number / Email
                      </label>
                      <input type="text" value={cred} onChange={e=>setCred(e.target.value)}
                        placeholder="+91 98765 43210  or  email@domain.com"
                        className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"/>
                    </div>

                    {otpSent && (
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <label className="text-xs font-bold uppercase tracking-wider text-gray-500">Enter OTP</label>
                          <span className="text-xs text-green-600 font-bold">OTP sent to {cred || 'your mobile'}</span>
                        </div>
                        <div className="flex gap-2">
                          {otp.map((v,i)=>(
                            <input key={i} id={`otp-${i}`} type="text" inputMode="numeric"
                              maxLength="1" value={v}
                              onChange={e=>handleOtpChange(i,e.target.value)}
                              onKeyDown={e=>handleOtpKey(i,e)}
                              className={`flex-1 min-w-0 h-11 border-2 rounded-lg text-center text-lg font-black outline-none transition-all
                                ${v ? 'border-blue-500 bg-blue-50' : 'border-gray-200'} focus:border-blue-500`}/>
                          ))}
                        </div>
                        <button onClick={()=>setOtp(['','','','','',''])}
                          className="text-xs text-gray-400 hover:text-blue-600 mt-2 cursor-pointer transition-colors">
                          Resend OTP
                        </button>
                      </div>
                    )}

                    {!otpSent ? (
                      <button onClick={()=>setOtpSent(true)}
                        className="w-full text-white font-bold py-3.5 rounded-xl hover:opacity-90 transition-all uppercase tracking-widest text-sm cursor-pointer"
                        style={{background:'linear-gradient(135deg,#001e40,#0050d0)'}}>
                        Send OTP
                      </button>
                    ) : (
                      <button
                        onClick={()=>{ if(otpFilled) navigate(getDestPath()) }}
                        className={`w-full font-bold py-3.5 rounded-xl transition-all uppercase tracking-widest text-sm
                          ${otpFilled ? 'text-white cursor-pointer hover:opacity-90' : 'bg-gray-100 text-gray-400 cursor-not-allowed'}`}
                        style={otpFilled ? {background:'linear-gradient(135deg,#14532d,#16a34a)'} : {}}>
                        {otpFilled ? `Enter ${subRole?.label || selected.label} Portal →` : 'Enter 6-digit OTP'}
                      </button>
                    )}
                  </div>

                  <p className="text-center text-xs text-gray-400 mt-4">
                    By continuing you agree to BuildIQ's <span className="underline cursor-pointer">Terms of Service</span> and <span className="underline cursor-pointer">Privacy Policy</span>
                  </p>
                </div>
              )}

              {/* Quick demo access */}
              <div className="border-t border-gray-100 pt-6">
                <p className="text-center text-xs text-gray-400 font-bold uppercase tracking-widest mb-4">Quick Demo Access</p>
                <div className="grid grid-cols-4 gap-3">
                  {[
                    {to:'/broker-firm', icon:'corporate_fare',   label:'Firm Demo',    color:'#0050d0'},
                    {to:'/broker',      icon:'real_estate_agent', label:'Agent Demo',   color:'#7c3aed'},
                    {to:'/government',  icon:'account_balance',   label:'Govt Demo',    color:'#1d4ed8'},
                    {to:'/citizen',     icon:'groups',            label:'Citizen Demo', color:'#0d7a5f'},
                  ].map(d=>(
                    <Link key={d.to} to={d.to}
                      className="text-center border border-gray-100 rounded-xl py-3 px-2 hover:border-blue-300 hover:bg-blue-50/50 transition-all group">
                      <span className="material-symbols-outlined text-gray-300 group-hover:text-blue-600 text-xl block mx-auto mb-1"
                        style={{fontVariationSettings:"'FILL' 1"}}>{d.icon}</span>
                      <p className="text-[11px] font-bold text-gray-400 group-hover:text-blue-700">{d.label}</p>
                    </Link>
                  ))}
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
