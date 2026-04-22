import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'

// Animated counter hook
function useCounter(target, duration = 2200) {
  const [val, setVal] = useState(0)
  useEffect(() => {
    let start = null
    const step = ts => {
      if (!start) start = ts
      const p = Math.min((ts - start) / duration, 1)
      const eased = 1 - Math.pow(1 - p, 3)
      setVal(Math.floor(eased * target))
      if (p < 1) requestAnimationFrame(step)
    }
    const raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [target, duration])
  return val
}

// ── 3D ISOMETRIC CITY SVG ────────────────────────────────────────────────────
// Buildings: left face (dark), right face (medium), top face (bright)
// Painter order: back → front
function CityScene() {
  return (
    <svg viewBox="0 30 600 440" className="w-full h-full city-float" style={{filter:'drop-shadow(0 0 40px rgba(0,80,200,0.5))'}}>
      <defs>
        <filter id="glow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="3.5" result="blur"/>
          <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
        <filter id="softglow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="8" result="blur"/>
          <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
        <radialGradient id="groundGrad" cx="50%" cy="50%">
          <stop offset="0%" stopColor="#0040a0" stopOpacity="0.35"/>
          <stop offset="100%" stopColor="#000820" stopOpacity="0"/>
        </radialGradient>
        <linearGradient id="scanGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#00e5ff" stopOpacity="0"/>
          <stop offset="50%" stopColor="#00e5ff" stopOpacity="0.6"/>
          <stop offset="100%" stopColor="#00e5ff" stopOpacity="0"/>
        </linearGradient>
      </defs>

      {/* Ground glow ellipse */}
      <ellipse cx="285" cy="430" rx="220" ry="30" fill="url(#groundGrad)"/>

      {/* Grid lines on ground plane */}
      {[0,1,2,3,4].map(i=>(
        <g key={i} opacity="0.15" stroke="#0080ff" strokeWidth="0.5">
          <line x1={100+i*50} y1={390+i*25} x2={400+i*20} y2={380-i*10}/>
          <line x1={480-i*50} y1={390+i*25} x2={180-i*20} y2={380-i*10}/>
        </g>
      ))}

      {/* ── FAR BACK SKYSCRAPER (tallest, back-right) ── */}
      <polygon points="440,80 490,105 440,130 390,105" fill="#1a3a6a" stroke="#2060a0" strokeWidth="0.8"/>
      <polygon points="390,105 390,370 440,395 440,130" fill="#0a1e3c" stroke="#1040706" strokeWidth="0.5"/>
      <polygon points="440,130 440,395 490,370 490,105" fill="#0d2448" stroke="#1a3a70" strokeWidth="0.5"/>
      {/* Skyscraper windows */}
      {[145,175,205,235,265,295,325,355].map((y,i)=>[0,1,2].map(c=>(
        <rect key={`sf${i}${c}`} x={396+c*14} y={y} width={8} height={12}
          fill={Math.random()>0.3?"#00c8ff":"#00406080"} opacity={i%2===0?0.8:0.5}/>
      )))}
      {/* Antenna */}
      <line x1="440" y1="80" x2="440" y2="52" stroke="#00e5ff" strokeWidth="1.5" filter="url(#glow)"/>
      <circle cx="440" cy="50" r="2.5" fill="#00ffff" filter="url(#glow)"/>

      {/* ── TOWER C (left column) ── */}
      <polygon points="200,120 250,145 200,170 150,145" fill="#1a3a6a" stroke="#2060b0" strokeWidth="0.8"/>
      <polygon points="150,145 150,355 200,380 200,170" fill="#081528" stroke="#0d2040" strokeWidth="0.5"/>
      <polygon points="200,170 200,380 250,355 250,145" fill="#0d2040" stroke="#1a3a60" strokeWidth="0.5"/>
      {[185,220,255,290,325].map((y,i)=>[0,1].map(c=>(
        <rect key={`tc${i}${c}`} x={157+c*16} y={y} width={9} height={13}
          fill={i%3===0?"#00b4ff":"#00406080"} opacity="0.7"/>
      )))}
      {[185,220,255,290,325].map((y,i)=>[0,1].map(c=>(
        <rect key={`tc2${i}${c}`} x={207+c*16} y={y+5} width={9} height={13}
          fill={i%2===0?"#0090cc":"#00304880"} opacity="0.6"/>
      )))}

      {/* ── TOWER B (right of main) ── */}
      <polygon points="350,235 400,260 350,285 300,260" fill="#1e4888" stroke="#2a60b0" strokeWidth="0.8"/>
      <polygon points="300,260 300,410 350,435 350,285" fill="#0a1a30" stroke="#0d2040" strokeWidth="0.5"/>
      <polygon points="350,285 350,435 400,410 400,260" fill="#0e2848" stroke="#1a3a60" strokeWidth="0.5"/>
      {[300,330,360,390].map((y,i)=>[0,1,2].map(c=>(
        <rect key={`tb${i}${c}`} x={307+c*13} y={y} width={8} height={11}
          fill={i%2===0?"#00c0ff":"#00406080"} opacity="0.65"/>
      )))}

      {/* ── SMALL D (front right small) ── */}
      <polygon points="390,240 430,260 390,280 350,260" fill="#142e58" stroke="#1e4070" strokeWidth="0.6"/>
      <polygon points="350,260 350,400 390,425 390,280" fill="#08121e" stroke="#0c1e30" strokeWidth="0.5"/>
      <polygon points="390,280 390,425 430,400 430,260" fill="#0a1828" stroke="#0f2a40" strokeWidth="0.5"/>
      {[295,325,355].map((y,i)=>[0,1].map(c=>(
        <rect key={`sd${i}${c}`} x={356+c*14} y={y} width={9} height={11} fill="#0080b0" opacity="0.6"/>
      )))}

      {/* ── MAIN TOWER (center hero) ── */}
      {/* Left face */}
      <polygon points="230,125 230,385 280,415 280,150" fill="#0d2040" stroke="#1a4070" strokeWidth="1"/>
      {/* Right face */}
      <polygon points="280,150 280,415 330,385 330,125" fill="#162e58" stroke="#2050909" strokeWidth="1"/>
      {/* Top face */}
      <polygon points="280,100 330,125 280,150 230,125" fill="#204888" stroke="#3070c0" strokeWidth="1.5" filter="url(#glow)"/>
      {/* Window glow on left face */}
      {[170,210,250,290,330,370].map((y,i)=>[0,1,2].map(c=>(
        <rect key={`ml${i}${c}`} x={237+c*13} y={y} width={9} height={15}
          fill={i%2===0?'#00d4ff':'#00a0cc'} opacity={i%3===0?0.9:0.55}
          filter={i%3===0?'url(#glow)':undefined}/>
      )))}
      {/* Window glow on right face */}
      {[160,200,240,280,320,360].map((y,i)=>[0,1,2].map(c=>(
        <rect key={`mr${i}${c}`} x={287+c*13} y={y} width={9} height={15}
          fill={i%3===0?'#00c8ff':'#006090'} opacity={i%2===0?0.85:0.5}
          filter={i%3===0?'url(#glow)':undefined}/>
      )))}
      {/* Antenna on main tower */}
      <line x1="280" y1="100" x2="280" y2="65" stroke="#00e5ff" strokeWidth="2" filter="url(#glow)"/>
      <circle cx="280" cy="63" r="3.5" fill="#00ffff" filter="url(#softglow)"/>

      {/* ── SMALL G (front-left small) ── */}
      <polygon points="160,295 200,315 160,335 120,315" fill="#0e2240" stroke="#162e50" strokeWidth="0.6"/>
      <polygon points="120,315 120,420 160,445 160,335" fill="#060f1c" stroke="#0a1828" strokeWidth="0.5"/>
      <polygon points="160,335 160,445 200,420 200,315" fill="#081424" stroke="#0d2038" strokeWidth="0.5"/>

      {/* ── DATA ORBIT RINGS (around main tower) ── */}
      <g style={{transformOrigin:'280px 260px', animation:'orbitCW 10s linear infinite'}}>
        <ellipse cx="280" cy="260" rx="95" ry="22" fill="none"
          stroke="#0060ff" strokeWidth="0.8" strokeDasharray="6 4" opacity="0.5"/>
        <circle cx="375" cy="260" r="3" fill="#00a0ff" filter="url(#glow)"/>
      </g>
      <g style={{transformOrigin:'280px 260px', animation:'orbitCCW 16s linear infinite'}}>
        <ellipse cx="280" cy="260" rx="130" ry="30" fill="none"
          stroke="#004090" strokeWidth="0.6" strokeDasharray="3 6" opacity="0.35"/>
        <circle cx="280" cy="230" r="2.5" fill="#0080ff" filter="url(#glow)"/>
        <circle cx="280" cy="290" r="2" fill="#0080ff"/>
      </g>

      {/* ── DATA CONNECTION LINES ── */}
      <line x1="280" y1="100" x2="440" y2="80" stroke="#0060c0" strokeWidth="0.8"
        strokeDasharray="8 6" opacity="0.4" className="dash-flow"/>
      <line x1="280" y1="100" x2="200" y2="120" stroke="#0060c0" strokeWidth="0.8"
        strokeDasharray="8 6" opacity="0.4"/>
      <line x1="440" y1="80" x2="200" y2="120" stroke="#003060" strokeWidth="0.6"
        strokeDasharray="4 8" opacity="0.25"/>

      {/* ── FLOATING DATA PARTICLES ── */}
      {[
        {x:272,delay:'0s',size:2},{x:288,delay:'0.8s',size:1.5},{x:265,delay:'1.6s',size:2.5},
        {x:295,delay:'2.4s',size:1.8},{x:275,delay:'3.2s',size:2},{x:285,delay:'0.4s',size:1.5},
        {x:440,delay:'1.0s',size:2},{x:448,delay:'2.2s',size:1.5},{x:200,delay:'1.4s',size:2},
      ].map((p,i)=>(
        <circle key={i} cx={p.x} cy="380" r={p.size} fill="#00c8ff" opacity="0.8"
          style={{animation:`floatUp 3.5s ease-in-out ${p.delay} infinite`}} filter="url(#glow)"/>
      ))}

      {/* ── SCAN LINE ── */}
      <rect x="100" y="90" width="420" height="24" fill="url(#scanGrad)" opacity="0.5"
        className="scan-line"/>

      {/* ── GROUND GRID DOTS ── */}
      {[[195,420],[245,435],[295,445],[345,435],[395,420],[445,410],[150,408],[480,400]].map(([x,y],i)=>(
        <circle key={i} cx={x} cy={y} r="2" fill="#0060c0" opacity="0.5"
          style={{animation:`gridFade 3s ease-in-out ${i*0.4}s infinite`}}/>
      ))}

      {/* ── DATA LABELS (floating near buildings) ── */}
      <g filter="url(#glow)" opacity="0.7">
        <text x="455" y="165" fill="#00c8ff" fontSize="8" fontFamily="monospace">GIFT CITY</text>
        <text x="455" y="175" fill="#00a0cc" fontSize="7" fontFamily="monospace">+14.2% ↑</text>
      </g>
      <g opacity="0.6">
        <text x="92" y="225" fill="#00a0ff" fontSize="7" fontFamily="monospace">Satellite</text>
        <text x="92" y="235" fill="#0080cc" fontSize="7" fontFamily="monospace">₹7,200/sqft</text>
      </g>

      {/* ── COORDINATE READOUT ── */}
      <text x="120" y="472" fill="#00406080" fontSize="9" fontFamily="monospace">23.0225°N · 72.5714°E · AHMEDABAD</text>
      <rect x="530" y="460" width="7" height="10" fill="#00c8ff" opacity="0.8" className="blink"
        style={{animation:'blink 1s step-end infinite'}}/>
    </svg>
  )
}

// ── LIVE MAP PREVIEW ──────────────────────────────────────────────────────────
function MapPreview() {
  return (
    <svg viewBox="0 0 460 300" className="w-full h-full" style={{filter:'drop-shadow(0 0 20px rgba(0,100,255,0.3))'}}>
      <defs>
        <filter id="mpGlow">
          <feGaussianBlur stdDeviation="2" result="b"/>
          <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
      </defs>

      {/* Background */}
      <rect width="460" height="300" rx="12" fill="#050d1e"/>
      <rect width="460" height="300" rx="12" fill="none" stroke="#0a3060" strokeWidth="1"/>

      {/* Grid */}
      {[40,80,120,160,200,240,280,320,360,400,440].map(x=>(
        <line key={x} x1={x} y1="0" x2={x} y2="300" stroke="#0a2040" strokeWidth="0.5"/>
      ))}
      {[30,60,90,120,150,180,210,240,270].map(y=>(
        <line key={y} x1="0" y1={y} x2="460" y2={y} stroke="#0a2040" strokeWidth="0.5"/>
      ))}

      {/* Zone fills */}
      <rect x="60" y="80" width="100" height="80" rx="4" fill="#1a3a8020" stroke="#2a5ab0" strokeWidth="1.5"/>
      <rect x="180" y="60" width="90" height="90" rx="4" fill="#0f2e6020" stroke="#1a4a90" strokeWidth="1"/>
      <rect x="280" y="80" width="80" height="70" rx="4" fill="#ef444420" stroke="#ef4444" strokeWidth="1.5" strokeDasharray="4 2"/>
      <rect x="100" y="180" width="110" height="70" rx="4" fill="#10b98120" stroke="#10b981" strokeWidth="1"/>
      <rect x="320" y="170" width="90" height="80" rx="4" fill="#f9731620" stroke="#f97316" strokeWidth="1"/>

      {/* Zone labels */}
      <text x="110" y="125" fill="#3080ff" fontSize="9" fontFamily="monospace" textAnchor="middle">Satellite</text>
      <text x="225" y="110" fill="#2060cc" fontSize="9" fontFamily="monospace" textAnchor="middle">SG Road</text>
      <text x="320" y="118" fill="#ef4444" fontSize="9" fontFamily="monospace" textAnchor="middle" filter="url(#mpGlow)">Thaltej ⚠</text>
      <text x="155" y="222" fill="#10b981" fontSize="9" fontFamily="monospace" textAnchor="middle">Bopal</text>
      <text x="365" y="212" fill="#f97316" fontSize="9" fontFamily="monospace" textAnchor="middle">Chandkheda</text>

      {/* Road lines */}
      <line x1="0" y1="155" x2="460" y2="155" stroke="#0d3060" strokeWidth="2.5"/>
      <line x1="230" y1="0" x2="230" y2="300" stroke="#0d3060" strokeWidth="2"/>
      <line x1="60" y1="0" x2="60" y2="300" stroke="#082040" strokeWidth="1.5"/>
      <line x1="380" y1="0" x2="380" y2="300" stroke="#082040" strokeWidth="1.5"/>

      {/* Animated project pins */}
      {[
        {x:110, y:115, color:'#00c8ff', label:'48 proj'},
        {x:225, y:100, color:'#22d3ee', label:'62 proj'},
        {x:320, y:108, color:'#ef4444', label:'35 proj'},
        {x:155, y:210, color:'#10b981', label:'29 proj'},
        {x:365, y:200, color:'#f97316', label:'41 proj'},
      ].map((pin,i)=>(
        <g key={i}>
          <circle cx={pin.x} cy={pin.y} r="14" fill={pin.color} fillOpacity="0.08"
            style={{animation:`gridFade 2s ease-in-out ${i*0.4}s infinite`}}/>
          <circle cx={pin.x} cy={pin.y} r="5" fill={pin.color} filter="url(#mpGlow)"/>
          <circle cx={pin.x} cy={pin.y} r="8" fill="none" stroke={pin.color} strokeWidth="1"
            style={{animation:`gridFade 2.5s ease-in-out ${i*0.3}s infinite`}}/>
        </g>
      ))}

      {/* Live scan line */}
      <line x1="0" y1="0" x2="460" y2="0" stroke="#00c8ff" strokeWidth="1.5" opacity="0.6"
        className="scan-line" style={{animationDuration:'3s'}}/>

      {/* Corner HUD */}
      <text x="8" y="16"  fill="#00406080" fontSize="8" fontFamily="monospace">GIS · AMC ZONE MAP</text>
      <text x="8" y="294" fill="#00406080" fontSize="7" fontFamily="monospace">© OpenStreetMap · BuildIQ Intelligence</text>
      <text x="420" y="16" fill="#00c8ff90" fontSize="8" fontFamily="monospace">LIVE</text>
      <circle cx="413" cy="12" r="3" fill="#00ff80">
        <animate attributeName="opacity" values="1;0.2;1" dur="1.5s" repeatCount="indefinite"/>
      </circle>
    </svg>
  )
}

// ── MAIN COMPONENT ────────────────────────────────────────────────────────────
export default function Home() {
  const navigate = useNavigate()
  const c1 = useCounter(340)
  const c2 = useCounter(1200)
  const c3 = useCounter(28)
  const [demoOpen, setDemoOpen] = useState(false)

  const scrollTo = (id) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const NAV_ITEMS = [
    { label:'Solutions', action: () => scrollTo('solutions') },
    { label:'About',     action: () => scrollTo('about') },
    { label:'GIS Map',   action: () => navigate('/government', { state: { page: 'gis' } }) },
    { label:'Resources', action: () => scrollTo('resources') },
  ]
  const [demoTab, setDemoTab] = useState('video')   // 'video' | 'book' | 'contact'
  const [bookForm, setBookForm] = useState({name:'',email:'',phone:'',org:'',date:'',time:'',msg:''})
  const [contactForm, setContactForm] = useState({name:'',email:'',phone:'',subject:'',msg:''})
  const [submitted, setSubmitted] = useState(null)  // 'book' | 'contact'

  const handleBook = e => {
    e.preventDefault()
    setSubmitted('book')
    setTimeout(()=>{ setDemoOpen(false); setSubmitted(null); setBookForm({name:'',email:'',phone:'',org:'',date:'',time:'',msg:''}) }, 2800)
  }
  const handleContact = e => {
    e.preventDefault()
    setSubmitted('contact')
    setTimeout(()=>{ setDemoOpen(false); setSubmitted(null); setContactForm({name:'',email:'',phone:'',subject:'',msg:''}) }, 2800)
  }

  return (
    <div className="text-gray-100" style={{background:'#040c18'}}>

      {/* ── NAVBAR ───────────────────────────────────────────────────────── */}
      <nav className="sticky top-0 z-50 border-b border-white/5"
        style={{background:'rgba(4,12,24,0.85)',backdropFilter:'blur(20px)'}}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded" style={{background:'linear-gradient(135deg,#0060ff,#00c8ff)'}}/>
            <span className="text-white font-black text-xl tracking-tight">BuildIQ</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-xs font-bold uppercase tracking-widest">
            {NAV_ITEMS.map(item=>(
              <button key={item.label} onClick={item.action}
                className="text-white/50 hover:text-blue-300 transition-colors cursor-pointer tracking-widest">
                {item.label}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <Link to="/login" className="text-white/60 text-sm font-semibold hover:text-white transition-colors">Sign In</Link>
            <button onClick={()=>setDemoOpen(true)}
              className="text-white text-sm font-bold px-5 py-2 rounded-lg transition-all cursor-pointer"
              style={{background:'linear-gradient(135deg,#0050e0,#0090ff)',boxShadow:'0 0 20px rgba(0,100,255,0.4)'}}>
              Get Demo
            </button>
          </div>
        </div>
      </nav>

      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden" style={{minHeight:'96vh'}}>
        {/* Animated grid background */}
        <div className="absolute inset-0 pointer-events-none">
          <svg width="100%" height="100%" style={{opacity:0.15}}>
            <defs>
              <pattern id="heroGrid" width="60" height="60" patternUnits="userSpaceOnUse">
                <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#0060ff" strokeWidth="0.5"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#heroGrid)"/>
          </svg>
          {/* Radial vignette */}
          <div className="absolute inset-0" style={{background:'radial-gradient(ellipse at 70% 50%, transparent 20%, #040c18 75%)'}}/>
          {/* Top gradient */}
          <div className="absolute inset-0" style={{background:'radial-gradient(ellipse at 50% -10%, rgba(0,80,200,0.3) 0%, transparent 60%)'}}/>
        </div>

        <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center relative z-10" style={{minHeight:'96vh'}}>

          {/* LEFT — copy */}
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-8 text-xs font-bold uppercase tracking-widest fade-in-up"
              style={{background:'rgba(0,100,255,0.12)',border:'1px solid rgba(0,150,255,0.3)',color:'#60b0ff'}}>
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse inline-block"/>
              Urban Intelligence Platform · Ahmedabad, Gujarat
            </div>

            <h1 className="font-black leading-tight mb-6 fade-in-up" style={{fontSize:'clamp(2.4rem,5vw,3.8rem)',animationDelay:'0.1s'}}>
              BuildIQ:<br/>
              Smart Property<br/>
              <span style={{background:'linear-gradient(90deg,#0090ff,#00d4ff,#00ff90)',WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent'}}>
                Decisions Made Easy
              </span>
            </h1>

            <p className="text-white/50 text-lg max-w-lg mb-10 leading-relaxed fade-in-up" style={{animationDelay:'0.2s'}}>
              The definitive GIS-powered urban intelligence platform for brokers, builders, government and citizens. Architecting Ahmedabad's future with real-time data.
            </p>

            <div className="flex flex-wrap gap-4 mb-14 fade-in-up" style={{animationDelay:'0.3s'}}>
              <Link to="/login"
                className="flex items-center gap-2 font-bold px-8 py-3.5 rounded-xl transition-all"
                style={{background:'linear-gradient(135deg,#0050d0,#0090ff)',boxShadow:'0 0 30px rgba(0,100,255,0.4)',color:'#fff'}}>
                Get Started
                <span className="material-symbols-outlined text-base">arrow_forward</span>
              </Link>
              <Link to="/government" state={{page:'gis'}}
                className="flex items-center gap-2 font-bold px-8 py-3.5 rounded-xl border transition-all hover:bg-white/5"
                style={{border:'1px solid rgba(255,255,255,0.15)',color:'rgba(255,255,255,0.8)'}}>
                <span className="material-symbols-outlined text-base">map</span>
                View GIS Map
              </Link>
            </div>

            {/* Animated Stats */}
            <div className="grid grid-cols-3 gap-4 border-t pt-8 fade-in-up" style={{borderColor:'rgba(255,255,255,0.07)',animationDelay:'0.4s'}}>
              {[
                {n: c1, suffix:'+', label:'Projects Listed'},
                {n: c2, suffix:'+', label:'Brokers Active'},
                {n: c3, suffix:'', label:'Ahmedabad Zones'},
              ].map(s=>(
                <div key={s.label}>
                  <p className="text-3xl font-black" style={{color:'#60b0ff'}}>{s.n.toLocaleString()}{s.suffix}</p>
                  <p className="text-xs uppercase tracking-wider mt-1" style={{color:'rgba(255,255,255,0.35)'}}>{s.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT — 3D city */}
          <div className="relative hidden lg:flex items-center justify-center" style={{height:'580px'}}>
            <CityScene />

            {/* Floating data cards */}
            <div className="absolute top-16 -left-4 rounded-xl p-3 text-xs shadow-2xl"
              style={{background:'rgba(5,15,35,0.9)',border:'1px solid rgba(0,150,255,0.3)',animation:'float 5s ease-in-out infinite',boxShadow:'0 0 20px rgba(0,80,255,0.2)'}}>
              <div className="flex items-center gap-2 mb-1">
                <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"/>
                <span style={{color:'#60c0ff'}} className="font-bold">Satellite Zone</span>
              </div>
              <p className="text-green-400 font-black">↑ 8.4% this quarter</p>
              <p style={{color:'rgba(255,255,255,0.4)'}} className="text-[10px] mt-0.5">₹7,200 / sqft · 48 projects</p>
            </div>

            <div className="absolute bottom-24 -right-4 rounded-xl p-3 text-xs shadow-2xl"
              style={{background:'rgba(5,15,35,0.9)',border:'1px solid rgba(0,150,255,0.3)',animation:'float 6s ease-in-out 1s infinite',boxShadow:'0 0 20px rgba(0,80,255,0.2)'}}>
              <div className="flex items-center gap-2 mb-1">
                <span className="material-symbols-outlined text-blue-400 text-sm">analytics</span>
                <span style={{color:'#60c0ff'}} className="font-bold">GIFT City SEZ</span>
              </div>
              <p style={{color:'#fff'}} className="font-black">₹9,400 / sqft</p>
              <p className="text-green-400 font-bold text-[10px]">↑ 14.2% YoY · Premium</p>
            </div>

            <div className="absolute top-1/2 -right-8 -translate-y-1/2 rounded-xl p-3 text-xs"
              style={{background:'rgba(5,15,35,0.9)',border:'1px solid rgba(239,68,68,0.4)',animation:'float 4s ease-in-out 0.5s infinite'}}>
              <div className="flex items-center gap-1.5 mb-1">
                <span className="material-symbols-outlined text-red-400 text-sm">warning</span>
                <span className="text-red-400 font-bold">Thaltej Alert</span>
              </div>
              <p style={{color:'rgba(255,255,255,0.6)'}} className="text-[10px]">Speculative surge +18.3%</p>
            </div>
          </div>
        </div>

        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-24 pointer-events-none"
          style={{background:'linear-gradient(to bottom, transparent, #040c18)'}}/>
      </section>

      {/* ── TRUST STRIP ──────────────────────────────────────────────────── */}
      <div className="border-y py-3" style={{borderColor:'rgba(255,255,255,0.06)',background:'rgba(0,20,50,0.5)'}}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-2 text-xs" style={{color:'rgba(255,255,255,0.35)'}}>
            <span className="material-symbols-outlined text-blue-500 text-sm">verified</span>
            Gujarat RERA Compliant · UDPFI Standards
          </div>
          <div className="flex items-center gap-6 text-xs font-bold uppercase tracking-widest" style={{color:'rgba(255,255,255,0.25)'}}>
            {['ISO 9001:2015','BIM Level 3','GIS Certified','RERA Registered'].map((t,i)=>(
              <span key={t} className="flex items-center gap-4">
                {i>0 && <span style={{color:'rgba(255,255,255,0.1)'}}>|</span>}
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ── CAPABILITIES ─────────────────────────────────────────────────── */}
      <section className="py-24" id="solutions">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{color:'#0080ff'}}>Core Intelligence Stack</p>
            <h2 className="text-4xl font-black text-white mb-4">Built for Urban Decision-Makers</h2>
            <p style={{color:'rgba(255,255,255,0.4)'}} className="max-w-xl mx-auto">
              BuildIQ bridges raw spatial data and actionable property intelligence for the Ahmedabad real estate market.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon:'map', title:'GIS Visualization',
                desc:'Precision geospatial mapping with layered Ahmedabad infrastructure data — zones, roads, utilities and project overlays.',
                color:'#0060ff', glow:'rgba(0,100,255,0.2)' },
              { icon:'view_in_ar', title:'3D BIM Models',
                desc:'High-fidelity Building Information Modeling integrated from Revit for granular structural analysis and digital twin visualization.',
                color:'#00c8ff', glow:'rgba(0,200,255,0.2)', highlight: true },
              { icon:'analytics', title:'Real-time Intelligence',
                desc:'Live Ahmedabad market pulse — traffic scores, RERA compliance, infrastructure density and valuation shifts in real time.',
                color:'#00d080', glow:'rgba(0,200,120,0.2)' },
            ].map(f=>(
              <div key={f.title} className="glass-card rounded-2xl p-8 relative overflow-hidden"
                style={f.highlight ? {border:'1px solid rgba(0,200,255,0.25)',boxShadow:'0 0 40px rgba(0,200,255,0.1)'} : {}}>
                {f.highlight && (
                  <div className="absolute top-4 right-4 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider"
                    style={{background:'rgba(0,200,255,0.15)',color:'#00c8ff',border:'1px solid rgba(0,200,255,0.3)'}}>
                    Core
                  </div>
                )}
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-6"
                  style={{background:`rgba(${f.color==='#0060ff'?'0,100,255':f.color==='#00c8ff'?'0,200,255':'0,200,120'},0.15)`,border:`1px solid ${f.color}30`}}>
                  <span className="material-symbols-outlined text-2xl" style={{color:f.color}}>{f.icon}</span>
                </div>
                <h3 className="text-lg font-black text-white mb-3">{f.title}</h3>
                <p style={{color:'rgba(255,255,255,0.45)'}} className="text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── LIVE INTELLIGENCE SECTION ─────────────────────────────────────── */}
      <section className="py-20" style={{background:'rgba(0,10,30,0.6)'}} id="about">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Left — map viz */}
          <div className="relative" style={{height:'320px'}}>
            <MapPreview/>
            <div className="absolute top-3 left-3 text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded"
              style={{background:'rgba(0,60,150,0.6)',color:'#60a0ff',border:'1px solid rgba(0,100,255,0.3)'}}>
              Live GIS Feed
            </div>
          </div>

          {/* Right — stats & steps */}
          <div>
            <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{color:'#0080ff'}}>Intelligence in Action</p>
            <h2 className="text-3xl font-black text-white mb-4">How BuildIQ Works</h2>
            <p style={{color:'rgba(255,255,255,0.4)'}} className="text-sm mb-10">
              A structured decision-support workflow — not just a listing portal. From raw spatial data to confident investment decisions.
            </p>
            <div className="space-y-4">
              {[
                { step:'01', title:'Client Intake', desc:'Capture buyer requirements, budget, locality preferences and investment goals.', color:'#0080ff' },
                { step:'02', title:'AI Smart Filtering', desc:'Algorithm matches requirements against 340+ projects across 28 Ahmedabad zones.', color:'#00b0ff' },
                { step:'03', title:'GIS Map View', desc:'Interactive map overlays — zones, infrastructure, RERA status, price heatmaps.', color:'#00c8ff' },
                { step:'04', title:'3D BIM Preview', desc:'Navigate the building digitally before a site visit. Full floor plan + unit view.', color:'#00d0a0' },
                { step:'05', title:'Site Visit & Close', desc:'Schedule, confirm and track site visits directly inside the platform.', color:'#00d080' },
              ].map(s=>(
                <div key={s.step} className="flex items-start gap-4 p-4 rounded-xl transition-all hover:bg-white/3"
                  style={{border:'1px solid rgba(255,255,255,0.05)'}}>
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center font-black text-xs"
                    style={{background:`${s.color}18`,color:s.color,border:`1px solid ${s.color}30`}}>
                    {s.step}
                  </div>
                  <div>
                    <p className="font-black text-white text-sm">{s.title}</p>
                    <p style={{color:'rgba(255,255,255,0.35)'}} className="text-xs mt-0.5">{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── PORTAL CARDS ─────────────────────────────────────────────────── */}
      <section className="py-24" id="portals">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-4">
            <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{color:'#0080ff'}}>Access Your Environment</p>
            <h2 className="text-4xl font-black text-white">Choose Your Portal</h2>
          </div>
          <p className="text-center text-xs font-bold uppercase tracking-widest mb-14" style={{color:'rgba(255,255,255,0.2)'}}>Tailored for every Ahmedabad stakeholder</p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title:'Government Portal', sub:'AMC · Policy · RERA',
                icon:'account_balance', to:'/government',
                label:'Enter Secure Gateway',
                color:'#0060d0', iconC:'#60a0ff',
                features:['Zone Intelligence Dashboard','GIS Map Command Center','Policy Simulation Engine','Risk Monitor'],
              },
              { title:'Professional Portal', sub:'Brokers · Builders · Developers',
                icon:'business_center', to:'/broker',
                label:'Launch Workspace',
                color:'#0090ff', iconC:'#00c8ff', highlight:true,
                badge:'Most Used',
                features:['AI Client Matching','3D BIM Property View','Site Visit Scheduling','Revenue Analytics'],
              },
              { title:'Citizen Services', sub:'Property Search · RERA · Tax',
                icon:'groups', to:'/citizen',
                label:'Public Access',
                color:'#00a070', iconC:'#00d0a0',
                features:['RERA Verification','EMI Calculator','Live Market Data','Connect with Broker'],
              },
            ].map(p=>(
              <div key={p.title} className="portal-dark rounded-2xl overflow-hidden relative"
                style={p.highlight?{border:`1px solid ${p.color}60`,boxShadow:`0 0 50px ${p.color}20`}:{}}>
                {p.badge && (
                  <div className="absolute top-4 right-4 text-[10px] font-black px-2 py-1 rounded-full uppercase tracking-wider z-10"
                    style={{background:'rgba(0,150,255,0.2)',color:'#60c0ff',border:'1px solid rgba(0,150,255,0.3)'}}>
                    {p.badge}
                  </div>
                )}
                {/* Icon banner */}
                <div className="p-8 pb-6" style={{background:`linear-gradient(135deg, ${p.color}18, transparent)`}}>
                  <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5"
                    style={{background:`${p.color}20`,border:`1px solid ${p.color}40`}}>
                    <span className="material-symbols-outlined text-3xl" style={{color:p.iconC,fontVariationSettings:"'FILL' 1"}}>{p.icon}</span>
                  </div>
                  <h3 className="text-xl font-black text-white">{p.title}</h3>
                  <p style={{color:'rgba(255,255,255,0.35)'}} className="text-xs font-bold uppercase tracking-wider mt-1">{p.sub}</p>
                </div>

                <div className="px-8 pb-8">
                  <div className="space-y-2 mb-6">
                    {p.features.map(f=>(
                      <div key={f} className="flex items-center gap-2 text-sm" style={{color:'rgba(255,255,255,0.5)'}}>
                        <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{backgroundColor:p.iconC}}/>
                        {f}
                      </div>
                    ))}
                  </div>
                  <Link to={p.to}
                    className="block w-full text-center font-bold text-sm py-3 rounded-xl transition-all"
                    style={{background:p.highlight?`linear-gradient(135deg,${p.color},#00d4ff)`:`${p.color}20`,
                            color:p.highlight?'#fff':p.iconC,
                            border:p.highlight?'none':`1px solid ${p.color}40`}}>
                    {p.label} →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── MARKET SNAPSHOT ──────────────────────────────────────────────── */}
      <section className="py-20 border-t" style={{borderColor:'rgba(255,255,255,0.05)',background:'rgba(0,8,20,0.8)'}} id="resources">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-end mb-12">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest mb-2" style={{color:'#0080ff'}}>Live Intelligence</p>
              <h2 className="text-3xl font-black text-white">Ahmedabad Market Snapshot</h2>
              <p style={{color:'rgba(255,255,255,0.3)'}} className="text-sm mt-1">Updated: April 2026</p>
            </div>
            <Link to="/government" className="text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-lg transition-all"
              style={{border:'1px solid rgba(255,255,255,0.1)',color:'rgba(255,255,255,0.4)'}}>
              Full Dashboard →
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mb-12">
            {[
              { label:'Avg Price / Sqft', val:'₹6,450', sub:'↑ 7.2% YoY', c:'#22d3ee', note:'City-wide average' },
              { label:'Active Projects', val:'342', sub:'↑ 28 new this month', c:'#60b0ff', note:'Across 28 zones' },
              { label:'RERA Compliance', val:'89%', sub:'11% under review', c:'#fbbf24', note:'Gujarat RERA Portal' },
              { label:'Demand Hotspot', val:'Thaltej', sub:'86% absorption rate', c:'#f87171', note:'Critical — Monitor' },
            ].map(s=>(
              <div key={s.label} className="rounded-2xl p-5"
                style={{background:'rgba(255,255,255,0.03)',border:'1px solid rgba(255,255,255,0.07)'}}>
                <p className="text-xs font-bold uppercase tracking-wider mb-2" style={{color:'rgba(255,255,255,0.3)'}}>{s.label}</p>
                <p className="text-3xl font-black" style={{color:s.c}}>{s.val}</p>
                <p className="text-xs font-bold mt-1" style={{color:s.c}}>{s.sub}</p>
                <p className="text-xs mt-2" style={{color:'rgba(255,255,255,0.2)'}}>{s.note}</p>
              </div>
            ))}
          </div>

          {/* Zone bar chart */}
          <div className="rounded-2xl p-6" style={{background:'rgba(255,255,255,0.02)',border:'1px solid rgba(255,255,255,0.05)'}}>
            <p className="text-xs font-bold uppercase tracking-widest mb-5" style={{color:'rgba(255,255,255,0.3)'}}>Price / sqft by Zone</p>
            <div className="flex items-end gap-4" style={{height:'120px'}}>
              {[
                {zone:'Satellite',val:7200,max:9400,c:'#0080ff'},
                {zone:'SG Road',val:6800,max:9400,c:'#10b981'},
                {zone:'Thaltej',val:5900,max:9400,c:'#ef4444'},
                {zone:'Navrangpura',val:8100,max:9400,c:'#8b5cf6'},
                {zone:'Chandkheda',val:4200,max:9400,c:'#f97316'},
                {zone:'Bopal',val:4800,max:9400,c:'#14b8a6'},
                {zone:'GIFT City',val:9400,max:9400,c:'#a855f7'},
              ].map(z=>(
                <div key={z.zone} className="flex flex-col items-center gap-1.5 flex-1 min-w-0">
                  <p className="text-xs font-black" style={{color:z.c}}>₹{(z.val/1000).toFixed(1)}k</p>
                  <div className="w-full rounded-t-lg transition-all bar"
                    style={{height:`${(z.val/z.max)*100}%`,backgroundColor:z.c,opacity:0.8,boxShadow:`0 0 8px ${z.c}60`}}/>
                  <p className="text-[9px] text-center truncate w-full" style={{color:'rgba(255,255,255,0.3)'}}>{z.zone.split(' ')[0]}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────────────────── */}
      <section className="py-24 text-center relative overflow-hidden">
        <div className="absolute inset-0" style={{background:'radial-gradient(ellipse at center, rgba(0,80,200,0.25) 0%, transparent 70%)'}}/>
        <div className="absolute inset-0 pointer-events-none" style={{backgroundImage:'repeating-linear-gradient(0deg,transparent,transparent 59px,rgba(0,80,200,0.05) 60px),repeating-linear-gradient(90deg,transparent,transparent 59px,rgba(0,80,200,0.05) 60px)'}}/>
        <div className="max-w-3xl mx-auto px-6 relative z-10">
          <p className="text-xs font-bold uppercase tracking-widest mb-4" style={{color:'#0080ff'}}>Get Started Today</p>
          <h2 className="text-4xl font-black text-white mb-4">Ready to Transform Your<br/>Urban Vision?</h2>
          <p style={{color:'rgba(255,255,255,0.4)'}} className="text-lg mb-12">
            Join the leading network of Ahmedabad real estate professionals using BuildIQ.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/login"
              className="font-bold px-10 py-4 rounded-xl text-white transition-all"
              style={{background:'linear-gradient(135deg,#0050d0,#0090ff)',boxShadow:'0 0 40px rgba(0,100,255,0.4)'}}>
              Schedule a Consultation
            </Link>
            <Link to="/login"
              className="font-bold px-10 py-4 rounded-xl transition-all hover:bg-white/5"
              style={{border:'1px solid rgba(255,255,255,0.12)',color:'rgba(255,255,255,0.7)'}}>
              View Pricing Plans
            </Link>
          </div>
        </div>
      </section>

      {/* ── FOOTER ───────────────────────────────────────────────────────── */}
      <footer className="border-t py-8" style={{borderColor:'rgba(255,255,255,0.06)',background:'rgba(0,5,15,0.9)'}}>
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <div className="w-5 h-5 rounded" style={{background:'linear-gradient(135deg,#0060ff,#00c8ff)'}}/>
              <span className="text-white font-black">BuildIQ</span>
            </div>
            <p className="text-xs" style={{color:'rgba(255,255,255,0.2)'}}>© 2026 BuildIQ Intelligence Platform, Ahmedabad. All rights reserved.</p>
          </div>
          <div className="flex gap-6 text-xs" style={{color:'rgba(255,255,255,0.25)'}}>
            {['Legal','Privacy Policy','Contact Support','Terms of Service'].map(l=>(
              <button key={l} onClick={()=>alert(`${l} — coming soon!`)}
                className="hover:text-white transition-colors cursor-pointer">{l}</button>
            ))}
          </div>
        </div>
      </footer>

      {/* ── DEMO MODAL ───────────────────────────────────────────────────── */}
      {demoOpen && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4"
          style={{background:'rgba(0,5,18,0.85)',backdropFilter:'blur(12px)'}}
          onClick={()=>setDemoOpen(false)}>
          <div className="w-full max-w-2xl rounded-2xl overflow-hidden shadow-2xl"
            style={{background:'#060e1e',border:'1px solid rgba(0,150,255,0.2)',boxShadow:'0 0 80px rgba(0,100,255,0.25)',animation:'scaleIn 0.25s ease both'}}
            onClick={e=>e.stopPropagation()}>

            {/* Modal header */}
            <div className="flex items-center justify-between px-6 py-4 border-b"
              style={{borderColor:'rgba(255,255,255,0.06)'}}>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center"
                  style={{background:'linear-gradient(135deg,#0050d0,#0090ff)'}}>
                  <span className="material-symbols-outlined text-white text-base">play_circle</span>
                </div>
                <div>
                  <h2 className="text-white font-black text-base">BuildIQ Demo</h2>
                  <p className="text-xs" style={{color:'rgba(255,255,255,0.35)'}}>Watch · Book · Contact</p>
                </div>
              </div>
              <button onClick={()=>setDemoOpen(false)}
                className="text-white/40 hover:text-white transition-colors cursor-pointer p-1 rounded-lg hover:bg-white/5">
                <span className="material-symbols-outlined text-xl">close</span>
              </button>
            </div>

            {/* Tab bar */}
            <div className="flex border-b" style={{borderColor:'rgba(255,255,255,0.06)'}}>
              {[
                {id:'video', icon:'play_circle',   label:'Watch Demo'},
                {id:'book',  icon:'event_available',label:'Book a Demo'},
                {id:'contact',icon:'mail',          label:'Contact Us'},
              ].map(t=>(
                <button key={t.id} onClick={()=>setDemoTab(t.id)}
                  className="flex-1 flex items-center justify-center gap-2 py-3.5 text-sm font-bold transition-all cursor-pointer"
                  style={{
                    color: demoTab===t.id ? '#60b0ff' : 'rgba(255,255,255,0.35)',
                    borderBottom: demoTab===t.id ? '2px solid #0080ff' : '2px solid transparent',
                    background: demoTab===t.id ? 'rgba(0,100,255,0.06)' : 'transparent',
                  }}>
                  <span className="material-symbols-outlined text-base">{t.icon}</span>
                  {t.label}
                </button>
              ))}
            </div>

            {/* ── TAB: Watch Demo ── */}
            {demoTab==='video' && (
              <div className="p-6">
                {/* Video placeholder */}
                <div className="relative rounded-xl overflow-hidden mb-5"
                  style={{background:'#020912',border:'1px solid rgba(0,80,200,0.2)',aspectRatio:'16/9'}}>
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
                    <div className="w-20 h-20 rounded-full flex items-center justify-center cursor-pointer transition-all hover:scale-105"
                      style={{background:'linear-gradient(135deg,#0050d0,#0090ff)',boxShadow:'0 0 40px rgba(0,100,255,0.5)'}}>
                      <span className="material-symbols-outlined text-white text-4xl" style={{marginLeft:'4px',fontVariationSettings:"'FILL' 1"}}>play_arrow</span>
                    </div>
                    <p className="text-white font-black text-lg">BuildIQ Platform Walkthrough</p>
                    <p style={{color:'rgba(255,255,255,0.35)'}} className="text-sm">GIS Map · 3D BIM · AI Matching · Government Dashboard</p>
                    <p className="text-xs px-3 py-1.5 rounded-full font-bold"
                      style={{background:'rgba(0,100,255,0.15)',color:'#60b0ff',border:'1px solid rgba(0,100,255,0.3)'}}>
                      📹 Demo video coming soon — we're recording!
                    </p>
                  </div>
                  {/* Animated grid bg */}
                  <svg className="absolute inset-0 w-full h-full opacity-10" style={{pointerEvents:'none'}}>
                    <defs><pattern id="vg" width="40" height="40" patternUnits="userSpaceOnUse">
                      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#0060ff" strokeWidth="0.5"/>
                    </pattern></defs>
                    <rect width="100%" height="100%" fill="url(#vg)"/>
                  </svg>
                </div>

                {/* Feature highlights */}
                <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{color:'rgba(255,255,255,0.3)'}}>What you'll see in the demo</p>
                <div className="grid grid-cols-2 gap-3 mb-6">
                  {[
                    {icon:'map',         label:'GIS Map Command Center',   desc:'Live zone analysis, layer toggles, heatmaps'},
                    {icon:'view_in_ar',  label:'3D BIM Property Viewer',   desc:'Interactive building model with floor plans'},
                    {icon:'psychology',  label:'AI Client Matching',        desc:'Smart recommendations from 340+ projects'},
                    {icon:'analytics',   label:'Government Intelligence',   desc:'Market trends, RERA tracking, policy sim'},
                  ].map(f=>(
                    <div key={f.label} className="flex items-start gap-3 p-3 rounded-xl"
                      style={{background:'rgba(255,255,255,0.03)',border:'1px solid rgba(255,255,255,0.06)'}}>
                      <span className="material-symbols-outlined text-blue-400 text-lg flex-shrink-0">{f.icon}</span>
                      <div>
                        <p className="text-white font-bold text-xs">{f.label}</p>
                        <p className="text-xs mt-0.5" style={{color:'rgba(255,255,255,0.35)'}}>{f.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex gap-3">
                  <button onClick={()=>setDemoTab('book')}
                    className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-bold text-sm text-white cursor-pointer transition-all"
                    style={{background:'linear-gradient(135deg,#0050d0,#0090ff)',boxShadow:'0 0 20px rgba(0,100,255,0.3)'}}>
                    <span className="material-symbols-outlined text-base">event_available</span>
                    Book a Live Demo
                  </button>
                  <button onClick={()=>setDemoTab('contact')}
                    className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-bold text-sm cursor-pointer transition-all"
                    style={{border:'1px solid rgba(255,255,255,0.1)',color:'rgba(255,255,255,0.7)'}}>
                    <span className="material-symbols-outlined text-base">mail</span>
                    Contact Us
                  </button>
                </div>
              </div>
            )}

            {/* ── TAB: Book a Demo ── */}
            {demoTab==='book' && (
              <div className="p-6 max-h-[70vh] overflow-y-auto">
                {submitted==='book' ? (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
                      style={{background:'rgba(0,200,100,0.15)',border:'1px solid rgba(0,200,100,0.4)'}}>
                      <span className="material-symbols-outlined text-green-400 text-3xl">check_circle</span>
                    </div>
                    <h3 className="text-white font-black text-xl mb-2">Demo Booked!</h3>
                    <p style={{color:'rgba(255,255,255,0.5)'}} className="text-sm">
                      Our team will confirm your slot within 24 hours at <span className="text-blue-400">{bookForm.email}</span>
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleBook} className="space-y-4">
                    <div>
                      <p className="text-white font-black text-base mb-1">Book a Live Demo</p>
                      <p className="text-sm mb-5" style={{color:'rgba(255,255,255,0.4)'}}>
                        Get a 30-minute personalised walkthrough with our team — GIS map, BIM viewer, AI matching and more.
                      </p>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      {[
                        {key:'name',    label:'Full Name *',          type:'text',  ph:'Aryan Mehta',           req:true},
                        {key:'email',   label:'Work Email *',         type:'email', ph:'aryan@company.com',      req:true},
                        {key:'phone',   label:'Phone Number',         type:'tel',   ph:'+91 98765 43210',        req:false},
                        {key:'org',     label:'Organisation / Firm',  type:'text',  ph:'Realty Ahmedabad Pvt Ltd',req:false},
                      ].map(f=>(
                        <div key={f.key}>
                          <label className="text-xs font-bold block mb-1.5" style={{color:'rgba(255,255,255,0.4)'}}>{f.label}</label>
                          <input type={f.type} required={f.req} placeholder={f.ph}
                            value={bookForm[f.key]} onChange={e=>setBookForm(p=>({...p,[f.key]:e.target.value}))}
                            className="w-full rounded-lg px-3 py-2.5 text-sm text-white outline-none transition-all"
                            style={{background:'rgba(255,255,255,0.05)',border:'1px solid rgba(255,255,255,0.1)'}}
                            onFocus={e=>e.target.style.borderColor='rgba(0,150,255,0.5)'}
                            onBlur={e=>e.target.style.borderColor='rgba(255,255,255,0.1)'}/>
                        </div>
                      ))}
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-xs font-bold block mb-1.5" style={{color:'rgba(255,255,255,0.4)'}}>Preferred Date *</label>
                        <input type="date" required min={new Date().toISOString().split('T')[0]}
                          value={bookForm.date} onChange={e=>setBookForm(p=>({...p,date:e.target.value}))}
                          className="w-full rounded-lg px-3 py-2.5 text-sm text-white outline-none"
                          style={{background:'rgba(255,255,255,0.05)',border:'1px solid rgba(255,255,255,0.1)',colorScheme:'dark'}}/>
                      </div>
                      <div>
                        <label className="text-xs font-bold block mb-1.5" style={{color:'rgba(255,255,255,0.4)'}}>Preferred Time *</label>
                        <select required value={bookForm.time} onChange={e=>setBookForm(p=>({...p,time:e.target.value}))}
                          className="w-full rounded-lg px-3 py-2.5 text-sm text-white outline-none cursor-pointer"
                          style={{background:'#0c1a30',border:'1px solid rgba(255,255,255,0.1)'}}>
                          <option value="">Select time</option>
                          {['10:00 AM','11:00 AM','12:00 PM','2:00 PM','3:00 PM','4:00 PM','5:00 PM'].map(t=>(
                            <option key={t} value={t}>{t}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                    <div>
                      <label className="text-xs font-bold block mb-1.5" style={{color:'rgba(255,255,255,0.4)'}}>What would you like to see? (optional)</label>
                      <textarea rows={2} placeholder="e.g. GIS map, AI matching for broker workflow, RERA dashboard…"
                        value={bookForm.msg} onChange={e=>setBookForm(p=>({...p,msg:e.target.value}))}
                        className="w-full rounded-lg px-3 py-2.5 text-sm text-white outline-none resize-none"
                        style={{background:'rgba(255,255,255,0.05)',border:'1px solid rgba(255,255,255,0.1)'}}/>
                    </div>
                    <button type="submit"
                      className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl font-bold text-white text-sm cursor-pointer transition-all hover:opacity-90"
                      style={{background:'linear-gradient(135deg,#0050d0,#0090ff)',boxShadow:'0 0 20px rgba(0,100,255,0.3)'}}>
                      <span className="material-symbols-outlined text-base">event_available</span>
                      Confirm Demo Booking
                    </button>
                    <p className="text-center text-xs" style={{color:'rgba(255,255,255,0.25)'}}>
                      We'll confirm within 24 hours · No obligation · Free consultation
                    </p>
                  </form>
                )}
              </div>
            )}

            {/* ── TAB: Contact Us ── */}
            {demoTab==='contact' && (
              <div className="p-6 max-h-[70vh] overflow-y-auto">
                {submitted==='contact' ? (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
                      style={{background:'rgba(0,200,100,0.15)',border:'1px solid rgba(0,200,100,0.4)'}}>
                      <span className="material-symbols-outlined text-green-400 text-3xl">check_circle</span>
                    </div>
                    <h3 className="text-white font-black text-xl mb-2">Message Sent!</h3>
                    <p style={{color:'rgba(255,255,255,0.5)'}} className="text-sm">
                      We'll get back to you at <span className="text-blue-400">{contactForm.email}</span> within 1 business day.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleContact} className="space-y-4">
                    <div>
                      <p className="text-white font-black text-base mb-1">Get in Touch</p>
                      <div className="flex gap-4 mb-5">
                        {[
                          {icon:'mail',     label:'Email',   val:'contact@buildiq.in'},
                          {icon:'phone',    label:'Phone',   val:'+91 79 2646 0000'},
                          {icon:'location_on',label:'Office',val:'Ahmedabad, Gujarat'},
                        ].map(c=>(
                          <div key={c.label} className="flex items-center gap-2 text-xs" style={{color:'rgba(255,255,255,0.4)'}}>
                            <span className="material-symbols-outlined text-blue-400 text-sm">{c.icon}</span>
                            {c.val}
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      {[
                        {key:'name',  label:'Full Name *',    type:'text',  ph:'Aryan Mehta',          req:true},
                        {key:'email', label:'Email Address *', type:'email', ph:'aryan@company.com',     req:true},
                        {key:'phone', label:'Phone Number',   type:'tel',   ph:'+91 98765 43210',        req:false},
                        {key:'subject',label:'Subject *',     type:'text',  ph:'Broker portal demo',    req:true},
                      ].map(f=>(
                        <div key={f.key}>
                          <label className="text-xs font-bold block mb-1.5" style={{color:'rgba(255,255,255,0.4)'}}>{f.label}</label>
                          <input type={f.type} required={f.req} placeholder={f.ph}
                            value={contactForm[f.key]} onChange={e=>setContactForm(p=>({...p,[f.key]:e.target.value}))}
                            className="w-full rounded-lg px-3 py-2.5 text-sm text-white outline-none"
                            style={{background:'rgba(255,255,255,0.05)',border:'1px solid rgba(255,255,255,0.1)'}}
                            onFocus={e=>e.target.style.borderColor='rgba(0,150,255,0.5)'}
                            onBlur={e=>e.target.style.borderColor='rgba(255,255,255,0.1)'}/>
                        </div>
                      ))}
                    </div>
                    <div>
                      <label className="text-xs font-bold block mb-1.5" style={{color:'rgba(255,255,255,0.4)'}}>Message *</label>
                      <textarea rows={4} required placeholder="Tell us about your use case, team size, or what you're looking to solve with BuildIQ…"
                        value={contactForm.msg} onChange={e=>setContactForm(p=>({...p,msg:e.target.value}))}
                        className="w-full rounded-lg px-3 py-2.5 text-sm text-white outline-none resize-none"
                        style={{background:'rgba(255,255,255,0.05)',border:'1px solid rgba(255,255,255,0.1)'}}/>
                    </div>
                    <button type="submit"
                      className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl font-bold text-white text-sm cursor-pointer transition-all hover:opacity-90"
                      style={{background:'linear-gradient(135deg,#0050d0,#0090ff)',boxShadow:'0 0 20px rgba(0,100,255,0.3)'}}>
                      <span className="material-symbols-outlined text-base">send</span>
                      Send Message
                    </button>
                    <p className="text-center text-xs" style={{color:'rgba(255,255,255,0.25)'}}>
                      We respond within 1 business day · Monday – Saturday, 10 AM – 6 PM IST
                    </p>
                  </form>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
