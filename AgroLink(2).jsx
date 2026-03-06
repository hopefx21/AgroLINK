import { useState, useEffect, useRef, createContext, useContext } from "react";

// ─── THEME ────────────────────────────────────────────────────────────────────
const Ctx = createContext();
const useTheme = () => useContext(Ctx);

// ─── ACTUAL UPLOADED LOGO ────────────────────────────────────────────────────
const LOGO_SRC = "data:image/jpeg;base64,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";

const Logo = ({ height = 38 }) => (
  <img src={LOGO_SRC} alt="AgroLink"
    style={{ height, width:"auto", objectFit:"contain", display:"block",
      filter:"drop-shadow(0 1px 2px rgba(0,0,0,0.25))" }} />
);

// ─── THEME TOGGLE ─────────────────────────────────────────────────────────────
const ThemeToggle = () => {
  const { dark, toggle } = useTheme();
  return (
    <button onClick={toggle} aria-label="Toggle theme" title={dark?"Light mode":"Dark mode"}
      style={{
        position:"relative", display:"flex", alignItems:"center",
        width:52, height:28, borderRadius:999, border:"none", cursor:"pointer",
        background: dark ? "#15803d" : "#d1d5db",
        transition:"background 0.3s", flexShrink:0, padding:0,
        boxShadow: dark ? "0 0 0 2px rgba(21,128,61,0.35)" : "0 0 0 1px rgba(0,0,0,0.1)",
      }}>
      <span style={{
        position:"absolute", display:"flex", alignItems:"center", justifyContent:"center",
        width:22, height:22, borderRadius:"50%", fontSize:13,
        background: dark ? "#0f172a" : "white",
        boxShadow:"0 1px 4px rgba(0,0,0,0.28)",
        left: dark ? "auto" : 3, right: dark ? 3 : "auto",
        transition:"all 0.3s",
      }}>{dark ? "🌙" : "☀️"}</span>
    </button>
  );
};

// ─── ICONS ────────────────────────────────────────────────────────────────────
const Ic = ({ n, s=20, c="currentColor" }) => {
  const base = { fill:"none", stroke:c, strokeWidth:2, strokeLinecap:"round", strokeLinejoin:"round" };
  const map = {
    store:    <svg width={s} height={s} viewBox="0 0 24 24" {...base}><path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7"/><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><path d="M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4"/><path d="M2 7h20"/></svg>,
    bot:      <svg width={s} height={s} viewBox="0 0 24 24" {...base}><path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 13v2"/><path d="M9 13v2"/></svg>,
    phone:    <svg width={s} height={s} viewBox="0 0 24 24" {...base}><rect width="14" height="20" x="5" y="2" rx="2"/><path d="M12 18h.01"/></svg>,
    trending: <svg width={s} height={s} viewBox="0 0 24 24" {...base}><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>,
    send:     <svg width={s} height={s} viewBox="0 0 24 24" {...base}><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>,
    menu:     <svg width={s} height={s} viewBox="0 0 24 24" {...base}><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>,
    x:        <svg width={s} height={s} viewBox="0 0 24 24" {...base}><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>,
    cart:     <svg width={s} height={s} viewBox="0 0 24 24" {...base}><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>,
    star:     <svg width={s} height={s} viewBox="0 0 24 24" fill={c} stroke="none"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>,
    check:    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5"/></svg>,
    arrow:    <svg width={s} height={s} viewBox="0 0 24 24" {...base}><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>,
    play:     <svg width={s} height={s} viewBox="0 0 24 24" fill={c} stroke="none"><polygon points="5 3 19 12 5 21 5 3"/></svg>,
    users:    <svg width={s} height={s} viewBox="0 0 24 24" {...base}><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>,
    leaf:     <svg width={s} height={s} viewBox="0 0 24 24" {...base}><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>,
    shield:   <svg width={s} height={s} viewBox="0 0 24 24" {...base}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
    zap:      <svg width={s} height={s} viewBox="0 0 24 24" {...base}><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>,
  };
  return map[n] ?? null;
};

// ─── DATA ──────────────────────────────────────────────────────────────────────
const PRODUCTS = [
  { id:1, name:"Premium Tomatoes",  farmer:"Kwame Asante",      loc:"Kumasi, Ashanti",       price:45,  unit:"crate",    emoji:"🍅", cat:"Vegetables", rating:4.8, badge:"Fresh"    },
  { id:2, name:"Organic Maize",     farmer:"Abena Farms",       loc:"Tamale, N. Region",     price:120, unit:"50kg bag", emoji:"🌽", cat:"Grains",     rating:4.9, badge:"Organic"  },
  { id:3, name:"Garden Eggs",       farmer:"Kofi Organics",     loc:"Accra, Gr. Accra",      price:30,  unit:"basket",   emoji:"🍆", cat:"Vegetables", rating:4.7, badge:"Fresh"    },
  { id:4, name:"Red Onions",        farmer:"Northern Harvest",  loc:"Bolgatanga",            price:80,  unit:"bag",      emoji:"🧅", cat:"Vegetables", rating:4.6, badge:"Popular"  },
  { id:5, name:"Yam Tubers",        farmer:"Volta Farms",       loc:"Ho, Volta Region",      price:25,  unit:"tuber",    emoji:"🍠", cat:"Tubers",     rating:4.8, badge:"Seasonal" },
  { id:6, name:"Cashew Nuts",       farmer:"Brong Co-op",       loc:"Techiman, Bono",        price:220, unit:"kg",       emoji:"🥜", cat:"Nuts",       rating:5.0, badge:"Premium"  },
  { id:7, name:"Plantain Bunches",  farmer:"Bono Farms",        loc:"Sunyani, Bono",         price:35,  unit:"bunch",    emoji:"🍌", cat:"Fruits",     rating:4.7, badge:"Fresh"    },
  { id:8, name:"Cocoa Beans",       farmer:"Ashanti Co-op",     loc:"Obuasi, Ashanti",       price:680, unit:"bag",      emoji:"🫘", cat:"Cash Crops", rating:4.9, badge:"Premium"  },
];

const REPLIES = {
  default: "I can help with planting schedules, pest control, soil health, crop pricing and best practices. What would you like to know? 🌱",
  tomato:  "🍅 **Tomatoes in Ghana:** Best planted March–June (major) or Oct–Jan (minor). Use well-drained loamy soil pH 6.0–6.8. Space 45cm apart. Watch for early blight — use copper-based fungicides.",
  maize:   "🌽 **Maize Guide:** Plant at start of rains (April). Rows 75cm, plants 25cm apart. Apply NPK 3 weeks after planting. Harvest 90–120 days later.",
  pest:    "🐛 **Pest Control:**\n• Neem oil spray (2 tbsp/litre) repels most insects\n• Companion plant maize with cowpeas\n• Rotate crops every season\n• For severe cases: Cypermax or Fastac",
  soil:    "🌱 **Soil Health:** Test pH yearly. Add compost to sandy soils. Mucuna cover crops fix nitrogen. Avoid over-relying on chemical fertilizers.",
  price:   "💰 **Prices (Accra, 2026):** Tomatoes ~GHS 45/crate · Maize ~GHS 120/bag · Onions ~GHS 80/bag · Yam ~GHS 25/tuber. Prices drop 30–40% post-harvest.",
  rain:    "🌧️ **Rainy Season:** Major rains: April–July. Minor: Sept–Nov. Plant fast-maturing varieties early. Use raised beds against waterlogging.",
};

// ─── THEME TOKENS ─────────────────────────────────────────────────────────────
const t = {
  bg:    d => d ? "#080e08" : "#f9f6f2",
  card:  d => d ? "#101810" : "#ffffff",
  card2: d => d ? "#162116" : "#f4f0ea",
  bdr:   d => d ? "#1d2d1d" : "#e8e2d8",
  txt:   d => d ? "#f0f0ed" : "#1c1714",
  sub:   d => d ? "#9ca3af" : "#79716b",
  mid:   d => d ? "#d1d5db" : "#44403c",
  iBg:   d => d ? "#192419" : "#ffffff",
  iBdr:  d => d ? "#2a3d2a" : "#d0cbc3",
  navBg: (d,s) => s ? (d ? "rgba(6,10,6,0.97)" : "rgba(255,252,248,0.97)") : "transparent",
};

// ─── BADGE ────────────────────────────────────────────────────────────────────
const BADGE_STYLE = {
  Fresh:   { bg:"#d1fae5", fg:"#065f46", bdr:"#a7f3d0" },
  Organic: { bg:"#ecfccb", fg:"#365314", bdr:"#d9f99d" },
  Popular: { bg:"#ffedd5", fg:"#9a3412", bdr:"#fed7aa" },
  Seasonal:{ bg:"#fef9c3", fg:"#854d0e", bdr:"#fde68a" },
  Premium: { bg:"#fef3c7", fg:"#92400e", bdr:"#fde68a" },
};
const Badge = ({ v }) => {
  const s = BADGE_STYLE[v] || BADGE_STYLE.Fresh;
  return <span style={{ fontSize:11, fontWeight:700, padding:"2px 9px", borderRadius:99,
    background:s.bg, color:s.fg, border:`1px solid ${s.bdr}` }}>{v}</span>;
};

const Stars = ({ r }) => (
  <div style={{ display:"flex", alignItems:"center", gap:2 }}>
    {[1,2,3,4,5].map(i => <Ic key={i} n="star" s={11} c={i<=Math.floor(r)?"#f59e0b":"#d1cac0"}/>)}
    <span style={{ fontSize:11, color:"#a09080", marginLeft:3 }}>{r}</span>
  </div>
);

// ─── PRODUCT CARD ─────────────────────────────────────────────────────────────
const ProductCard = ({ p }) => {
  const { dark: d } = useTheme();
  const [added, setAdded] = useState(false);
  const [hover, setHover] = useState(false);
  return (
    <div onMouseEnter={()=>setHover(true)} onMouseLeave={()=>setHover(false)}
      style={{ borderRadius:20, border:`1px solid ${hover?(d?"#4a7c2a":"#86efac"):t.bdr(d)}`,
        background:t.card(d), overflow:"hidden",
        transform:hover?"translateY(-5px)":"translateY(0)",
        boxShadow:hover?(d?"0 20px 48px rgba(0,0,0,0.55)":"0 20px 48px rgba(60,90,30,0.13)"):"none",
        transition:"all 0.25s" }}>
      <div style={{ height:116, display:"flex", alignItems:"center", justifyContent:"center",
        position:"relative", background:d?"linear-gradient(135deg,#0d1f0d,#1a0e04)":"linear-gradient(135deg,#f0fdf0,#fffbeb)" }}>
        <span style={{ fontSize:52, transition:"transform 0.25s", transform:hover?"scale(1.12)":"scale(1)" }}>{p.emoji}</span>
        <div style={{ position:"absolute", top:10, right:10 }}><Badge v={p.badge}/></div>
      </div>
      <div style={{ padding:16 }}>
        <div style={{ fontWeight:700, fontSize:14, color:t.txt(d), marginBottom:3 }}>{p.name}</div>
        <div style={{ fontSize:11, color:t.sub(d), marginBottom:8 }}>{p.farmer} · {p.loc.split(",")[0]}</div>
        <Stars r={p.rating}/>
        <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between",
          marginTop:12, paddingTop:12, borderTop:`1px solid ${t.bdr(d)}` }}>
          <div>
            <span style={{ fontFamily:"Georgia,serif", fontSize:19, fontWeight:900, color:t.txt(d) }}>GHS {p.price}</span>
            <span style={{ fontSize:11, color:t.sub(d), marginLeft:3 }}>/{p.unit}</span>
          </div>
          <button onClick={()=>{ setAdded(true); setTimeout(()=>setAdded(false),2000); }}
            style={{ display:"flex", alignItems:"center", gap:5, padding:"7px 14px",
              background:added?"#15803d":"#16a34a", color:"white", border:"none", borderRadius:10,
              fontSize:12, fontWeight:600, cursor:"pointer", transition:"all 0.2s",
              transform:added?"scale(0.95)":"scale(1)" }}>
            {added ? <><Ic n="check" s={13} c="white"/> Done!</> : <><Ic n="cart" s={13} c="white"/> Add</>}
          </button>
        </div>
      </div>
    </div>
  );
};

// ─── NAVBAR ───────────────────────────────────────────────────────────────────
const Navbar = ({ active, setActive }) => {
  const { dark: d } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const tabs = ["Home","Marketplace","Farmers","About"];

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  const navBg = scrolled ? (d?"rgba(6,10,6,0.97)":"rgba(255,252,248,0.97)") : "transparent";
  const shadow = scrolled ? (d?"0 2px 28px rgba(0,0,0,0.55)":"0 2px 28px rgba(0,0,0,0.07)") : "none";
  const tcol = (scrolled && !d) ? "#292219" : "#ffffff";

  return (
    <nav style={{ position:"fixed", top:0, left:0, right:0, zIndex:50,
      backdropFilter:"blur(20px)", background:navBg, boxShadow:shadow, transition:"all 0.3s" }}>
      <div style={{ maxWidth:1280, margin:"0 auto", padding:"0 20px" }}>
        <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", height:64 }}>

          {/* Logo — actual uploaded image */}
          <div onClick={()=>setActive("Home")} style={{ cursor:"pointer", display:"flex", alignItems:"center" }}>
            <Logo height={scrolled ? 34 : 38}/>
          </div>

          {/* Desktop tabs pill */}
          <div style={{ display:"flex", alignItems:"center", gap:3, padding:"5px 6px",
            borderRadius:999, background:d?"rgba(255,255,255,0.06)":"rgba(0,0,0,0.06)",
            border:`1px solid ${d?"rgba(255,255,255,0.09)":"rgba(0,0,0,0.09)"}` }}
            className="desktop-nav">
            {tabs.map(tab => (
              <button key={tab} onClick={()=>setActive(tab)} style={{
                padding:"6px 18px", borderRadius:999, fontSize:13.5, fontWeight:500,
                border:"none", cursor:"pointer", transition:"all 0.2s",
                background: active===tab ? "#16a34a" : "transparent",
                color: active===tab ? "white" : tcol,
                boxShadow: active===tab ? "0 2px 10px rgba(22,163,74,0.35)" : "none",
              }}>{tab}</button>
            ))}
          </div>

          {/* Right controls */}
          <div style={{ display:"flex", alignItems:"center", gap:10 }}>
            <ThemeToggle/>
            <button onClick={()=>setActive("Marketplace")}
              style={{ position:"relative", padding:8, background:"none", border:"none", cursor:"pointer" }}>
              <Ic n="cart" s={20} c={tcol}/>
              <span style={{ position:"absolute", top:-2, right:-2, width:16, height:16,
                background:"#f59e0b", borderRadius:"50%", fontSize:9, fontWeight:700,
                color:"white", display:"flex", alignItems:"center", justifyContent:"center" }}>3</span>
            </button>
            <button style={{ padding:"8px 18px", background:"#16a34a", color:"white",
              border:"none", borderRadius:11, fontWeight:600, fontSize:13.5, cursor:"pointer",
              boxShadow:"0 4px 14px rgba(22,163,74,0.3)", transition:"all 0.2s" }}
              onMouseOver={e=>{ e.currentTarget.style.background="#15803d"; e.currentTarget.style.transform="translateY(-1px)"; }}
              onMouseOut={e=>{ e.currentTarget.style.background="#16a34a"; e.currentTarget.style.transform="translateY(0)"; }}>
              Get Started
            </button>
            <button onClick={()=>setOpen(!open)} className="mobile-only"
              style={{ background:"none", border:"none", cursor:"pointer", padding:5 }}>
              <Ic n={open?"x":"menu"} s={22} c={tcol}/>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div style={{ background:d?"rgba(6,10,6,0.98)":"rgba(255,252,248,0.98)",
          backdropFilter:"blur(20px)", borderTop:`1px solid ${t.bdr(d)}`, padding:"8px 16px 16px" }}>
          {tabs.map(tab => (
            <button key={tab} onClick={()=>{ setActive(tab); setOpen(false); }} style={{
              display:"block", width:"100%", textAlign:"left", padding:"12px 16px",
              borderRadius:12, fontSize:14, fontWeight:500, border:"none", cursor:"pointer", margin:"2px 0",
              background: active===tab ? (d?"rgba(22,163,74,0.16)":"rgba(22,163,74,0.09)") : "transparent",
              color: active===tab ? "#16a34a" : t.mid(d),
            }}>{tab}</button>
          ))}
          <button style={{ marginTop:8, width:"100%", padding:"12px", background:"#16a34a",
            color:"white", border:"none", borderRadius:12, fontWeight:600, cursor:"pointer" }}>
            Get Started
          </button>
        </div>
      )}
    </nav>
  );
};

// ─── HOME ─────────────────────────────────────────────────────────────────────
const Home = ({ setActive }) => {
  const { dark: d } = useTheme();
  const [cnt, setCnt] = useState({ f:0, p:0, r:0 });
  useEffect(() => {
    let s=0;
    const iv = setInterval(() => {
      s++; const e = 1-Math.pow(1-s/60,3);
      setCnt({ f:Math.floor(2400*e), p:Math.floor(8500*e), r:Math.floor(16*e) });
      if (s>=60) clearInterval(iv);
    }, 33);
    return () => clearInterval(iv);
  }, []);

  const features = [
    { ic:"store",    title:"Live Marketplace",     desc:"Browse thousands of fresh produce listings with real-time prices from verified farmers.", acc:"green" },
    { ic:"bot",      title:"AI Farming Assistant", desc:"Instant expert advice on crops, pests and best practices from AgroBot AI — 24/7.",       acc:"brown" },
    { ic:"phone",    title:"USSD Access",           desc:"Dial *920*11# from any basic feature phone. No smartphone required to use AgroLink.",    acc:"green" },
    { ic:"trending", title:"Market Analytics",      desc:"Price trends, seasonal forecasts and demand insights to sell smarter every season.",     acc:"brown" },
  ];

  const testimonials = [
    { name:"Kwame Asante",  role:"Tomato Farmer, Kumasi",  text:"AgroLink tripled my sales. I now sell directly to Accra buyers without any middlemen.",        av:"👨🏿‍🌾" },
    { name:"Abena Mensah",  role:"Buyer, Accra",            text:"Freshest produce I've ever bought. Prices are fair and the quality is consistently excellent.", av:"👩🏿‍💼" },
    { name:"Kofi Owusu",    role:"Rice Farmer, Tamale",     text:"AgroBot caught a pest problem early. It literally saved my entire harvest this season.",       av:"👨🏿‍🌾" },
  ];

  return (
    <div>
      {/* HERO */}
      <div style={{ position:"relative", minHeight:"100vh", display:"flex", alignItems:"center",
        overflow:"hidden", background:"linear-gradient(135deg,#09190a 0%,#1b0d04 38%,#0c2112 68%,#07140a 100%)" }}>
        <div style={{ position:"absolute", inset:0, opacity:0.04,
          backgroundImage:"radial-gradient(circle at 1px 1px,#fff 1px,transparent 0)",
          backgroundSize:"40px 40px" }}/>
        <div style={{ position:"absolute", top:"22%", left:"16%", width:420, height:420, borderRadius:"50%",
          background:"radial-gradient(circle,#4ade80,transparent)", opacity:0.07 }}/>
        <div style={{ position:"absolute", bottom:"20%", right:"14%", width:340, height:340, borderRadius:"50%",
          background:"radial-gradient(circle,#d97706,transparent)", opacity:0.07 }}/>

        <div style={{ position:"relative", maxWidth:1280, margin:"0 auto", width:"100%",
          padding:"5rem 1.5rem 3rem", display:"grid", gridTemplateColumns:"1fr 1fr",
          gap:"3rem", alignItems:"center" }}>
          <div>
            <div style={{ display:"inline-flex", alignItems:"center", gap:8, marginBottom:24,
              background:"rgba(22,163,74,0.13)", border:"1px solid rgba(22,163,74,0.32)",
              borderRadius:999, padding:"6px 16px" }}>
              <span style={{ width:8, height:8, borderRadius:"50%", background:"#4ade80",
                display:"inline-block", animation:"pulse 2s infinite" }}/>
              <span style={{ color:"#86efac", fontSize:12, fontWeight:500, letterSpacing:"0.05em" }}>
                Ghana's #1 AgriTech Platform
              </span>
            </div>
            <h1 style={{ fontFamily:"Georgia,serif", fontSize:"clamp(2.8rem,5vw,5rem)",
              fontWeight:900, lineHeight:0.93, marginBottom:24, color:"white" }}>
              Farm to
              <span style={{ display:"block", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent",
                backgroundImage:"linear-gradient(135deg,#86efac,#4ade80,#bef264)" }}>Table.</span>
              <span style={{ color:"#F5A623" }}>Direct.</span>
            </h1>
            <p style={{ color:"#d1d5db", fontSize:"1.05rem", lineHeight:1.76, marginBottom:32, maxWidth:480 }}>
              AgroLink connects Ghanaian farmers directly with buyers — cutting out middlemen, boosting farmer income, and delivering fresher produce to your door.
            </p>
            <div style={{ display:"flex", gap:12, flexWrap:"wrap" }}>
              <button onClick={()=>setActive("Marketplace")} style={{
                display:"flex", alignItems:"center", gap:8, padding:"12px 24px",
                background:"#16a34a", color:"white", border:"none", borderRadius:12,
                fontWeight:600, fontSize:15, cursor:"pointer", transition:"all 0.2s",
                boxShadow:"0 6px 24px rgba(22,163,74,0.38)" }}
                onMouseOver={e=>{ e.currentTarget.style.background="#15803d"; e.currentTarget.style.transform="translateY(-2px)"; }}
                onMouseOut={e=>{ e.currentTarget.style.background="#16a34a"; e.currentTarget.style.transform="translateY(0)"; }}>
                Browse Market <Ic n="arrow" s={16} c="white"/>
              </button>
              <button style={{ display:"flex", alignItems:"center", gap:8, padding:"12px 24px",
                background:"transparent", color:"white", border:"1px solid rgba(255,255,255,0.22)",
                borderRadius:12, fontWeight:600, fontSize:15, cursor:"pointer" }}
                onMouseOver={e=>e.currentTarget.style.background="rgba(255,255,255,0.06)"}
                onMouseOut={e=>e.currentTarget.style.background="transparent"}>
                <Ic n="play" s={14} c="#F5A623"/> Watch Demo
              </button>
            </div>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:16, marginTop:40,
              paddingTop:28, borderTop:"1px solid rgba(255,255,255,0.1)" }}>
              {[{v:`${cnt.f.toLocaleString()}+`,l:"Farmers"},{v:`${cnt.p.toLocaleString()}+`,l:"Products"},{v:`${cnt.r}`,l:"Regions"}].map(s=>(
                <div key={s.l}>
                  <div style={{ fontFamily:"Georgia,serif", fontSize:26, fontWeight:900, color:"white" }}>{s.v}</div>
                  <div style={{ fontSize:10, color:"#9ca3af", marginTop:2, textTransform:"uppercase", letterSpacing:"0.1em" }}>{s.l}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Phone mockup */}
          <div style={{ display:"flex", justifyContent:"center" }}>
            <div style={{ position:"relative", width:260 }}>
              <div style={{ borderRadius:32, padding:4,
                background:"linear-gradient(135deg,#2c1a0e,#1a331f)",
                border:"1px solid rgba(255,255,255,0.08)",
                boxShadow:"0 32px 80px rgba(0,0,0,0.55)" }}>
                <div style={{ borderRadius:28, overflow:"hidden", background:"#0d1a0d" }}>
                  {/* Screen top bar with actual logo */}
                  <div style={{ background:"#0f1f0a", padding:"10px 14px", display:"flex",
                    alignItems:"center", justifyContent:"space-between",
                    borderBottom:"1px solid rgba(255,255,255,0.05)" }}>
                    <Logo height={28}/>
                    <div style={{ display:"flex", gap:4 }}>
                      {["#ff5f57","#febc2e","#28c840"].map(c=>(
                        <div key={c} style={{ width:9,height:9,borderRadius:"50%",background:c }}/>
                      ))}
                    </div>
                  </div>
                  <div style={{ padding:14, display:"flex", flexDirection:"column", gap:9 }}>
                    <div style={{ color:"#9ca3af", fontSize:10, textTransform:"uppercase", letterSpacing:"0.12em" }}>Today's Top Picks</div>
                    {PRODUCTS.slice(0,3).map(p=>(
                      <div key={p.id} style={{ display:"flex", alignItems:"center", gap:9,
                        background:"rgba(255,255,255,0.05)", borderRadius:11, padding:9 }}>
                        <span style={{ fontSize:20 }}>{p.emoji}</span>
                        <div style={{ flex:1, minWidth:0 }}>
                          <div style={{ color:"white", fontSize:11, fontWeight:600,
                            overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{p.name}</div>
                          <div style={{ color:"#9ca3af", fontSize:9 }}>{p.loc.split(",")[0]}</div>
                        </div>
                        <div style={{ color:"#F5A623", fontSize:11, fontWeight:700, flexShrink:0 }}>GHS {p.price}</div>
                      </div>
                    ))}
                    <button style={{ width:"100%", padding:"8px", background:"#16a34a",
                      border:"none", borderRadius:11, color:"white", fontSize:11, fontWeight:600, cursor:"pointer" }}>
                      View All Produce →
                    </button>
                  </div>
                </div>
              </div>
              {/* Floating badges */}
              <div style={{ position:"absolute", top:-10, right:-26, background:"white",
                borderRadius:14, padding:"9px 13px", boxShadow:"0 8px 28px rgba(0,0,0,0.14)",
                transform:"rotate(5deg)", border:"1px solid #ede8e0" }}>
                <div style={{ fontSize:18 }}>🌽</div>
                <div style={{ fontSize:11, fontWeight:700, color:"#292219", marginTop:3 }}>New listing</div>
                <div style={{ fontSize:10, color:"#79716b" }}>GHS 120/bag</div>
              </div>
              <div style={{ position:"absolute", bottom:-8, left:-22, background:"#16a34a",
                borderRadius:13, padding:"9px 13px", boxShadow:"0 8px 24px rgba(22,163,74,0.42)",
                transform:"rotate(-4deg)" }}>
                <div style={{ color:"#d1fae5", fontSize:10, fontWeight:600, textTransform:"uppercase", letterSpacing:"0.06em" }}>Order Confirmed</div>
                <div style={{ color:"white", fontSize:11, fontWeight:700, marginTop:2 }}>✓ Payment Received</div>
              </div>
            </div>
          </div>
        </div>

        {/* Wave */}
        <div style={{ position:"absolute", bottom:0, left:0, right:0 }}>
          <svg viewBox="0 0 1440 55" style={{ width:"100%", height:44, display:"block" }} preserveAspectRatio="none">
            <path d="M0 55L1440 55L1440 18C1200 48 960 8 720 28C480 48 240 8 0 18Z" fill={t.bg(d)}/>
          </svg>
        </div>
      </div>

      {/* FEATURES */}
      <div style={{ background:d?"#0a100a":"#f3f0ea", padding:"80px 24px" }}>
        <div style={{ maxWidth:1100, margin:"0 auto" }}>
          <div style={{ textAlign:"center", marginBottom:52 }}>
            <div style={{ color:"#16a34a", fontSize:12, fontWeight:600, textTransform:"uppercase",
              letterSpacing:"0.12em", marginBottom:8 }}>Why AgroLink</div>
            <h2 style={{ fontFamily:"Georgia,serif", fontSize:"clamp(1.8rem,3.5vw,2.8rem)",
              fontWeight:900, color:t.txt(d) }}>Everything you need to grow.</h2>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(240px,1fr))", gap:20 }}>
            {features.map((f,i) => {
              const isG = f.acc==="green";
              const [hov, setHov] = useState(false);
              return (
                <div key={i} onMouseEnter={()=>setHov(true)} onMouseLeave={()=>setHov(false)}
                  style={{ background:t.card(d), borderRadius:20, padding:28,
                    border:`1px solid ${hov?(isG?"#86efac":"#fcd34d"):t.bdr(d)}`,
                    transition:"all 0.25s",
                    transform:hov?"translateY(-4px)":"translateY(0)",
                    boxShadow:hov?(d?"0 16px 40px rgba(0,0,0,0.45)":"0 16px 40px rgba(60,90,30,0.1)"):"none" }}>
                  <div style={{ width:48, height:48, borderRadius:14, display:"flex", alignItems:"center",
                    justifyContent:"center", marginBottom:16, transition:"all 0.2s",
                    background:hov?(isG?"#16a34a":"#92400e"):(isG?(d?"#052e16":"#dcfce7"):(d?"#2d1b0e":"#fef3c7")),
                    color:hov?"white":(isG?"#15803d":"#92400e") }}>
                    <Ic n={f.ic} s={22} c={hov?"white":(isG?"#15803d":"#92400e")}/>
                  </div>
                  <h3 style={{ fontWeight:700, fontSize:17, color:t.txt(d), marginBottom:8 }}>{f.title}</h3>
                  <p style={{ fontSize:14, color:t.sub(d), lineHeight:1.68 }}>{f.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* PRODUCT GRID */}
      <div style={{ background:t.card(d), padding:"80px 24px" }}>
        <div style={{ maxWidth:1100, margin:"0 auto" }}>
          <div style={{ display:"flex", alignItems:"flex-end", justifyContent:"space-between", marginBottom:40, flexWrap:"wrap", gap:16 }}>
            <div>
              <div style={{ color:"#16a34a", fontSize:12, fontWeight:600, textTransform:"uppercase", letterSpacing:"0.12em", marginBottom:6 }}>Fresh Today</div>
              <h2 style={{ fontFamily:"Georgia,serif", fontSize:"clamp(1.8rem,3vw,2.6rem)", fontWeight:900, color:t.txt(d) }}>Latest listings</h2>
            </div>
            <button onClick={()=>setActive("Marketplace")} style={{ display:"flex", alignItems:"center", gap:6,
              background:"none", border:"none", color:"#16a34a", fontWeight:600, fontSize:14, cursor:"pointer" }}
              onMouseOver={e=>e.currentTarget.style.opacity="0.75"}
              onMouseOut={e=>e.currentTarget.style.opacity="1"}>
              View all <Ic n="arrow" s={16} c="#16a34a"/>
            </button>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(220px,1fr))", gap:18 }}>
            {PRODUCTS.map(p=><ProductCard key={p.id} p={p}/>)}
          </div>
        </div>
      </div>

      {/* TESTIMONIALS */}
      <div style={{ padding:"80px 24px", background:"linear-gradient(135deg,#1a0d04,#091a09)" }}>
        <div style={{ maxWidth:1000, margin:"0 auto" }}>
          <div style={{ textAlign:"center", marginBottom:48 }}>
            <div style={{ color:"#f59e0b", fontSize:12, fontWeight:600, textTransform:"uppercase", letterSpacing:"0.12em", marginBottom:8 }}>Testimonials</div>
            <h2 style={{ fontFamily:"Georgia,serif", fontSize:"clamp(1.8rem,3vw,2.6rem)", fontWeight:900, color:"white" }}>Trusted by farmers & buyers.</h2>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(280px,1fr))", gap:18 }}>
            {testimonials.map((item,i)=>(
              <div key={i} style={{ background:"rgba(255,255,255,0.05)", borderRadius:20,
                padding:24, border:"1px solid rgba(255,255,255,0.09)" }}>
                <div style={{ display:"flex", gap:3, marginBottom:14 }}>
                  {[1,2,3,4,5].map(s=><Ic key={s} n="star" s={14} c="#f59e0b"/>)}
                </div>
                <p style={{ color:"#d1d5db", fontSize:14, lineHeight:1.7, marginBottom:16 }}>"{item.text}"</p>
                <div style={{ display:"flex", alignItems:"center", gap:12,
                  paddingTop:14, borderTop:"1px solid rgba(255,255,255,0.08)" }}>
                  <span style={{ fontSize:28 }}>{item.av}</span>
                  <div>
                    <div style={{ color:"white", fontWeight:600, fontSize:14 }}>{item.name}</div>
                    <div style={{ color:"#9ca3af", fontSize:11 }}>{item.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA */}
      <div style={{ background:"#15803d", padding:"80px 24px", textAlign:"center", position:"relative", overflow:"hidden" }}>
        <div style={{ position:"absolute", inset:0, opacity:0.08,
          backgroundImage:"radial-gradient(circle at 2px 2px,white 1px,transparent 0)",
          backgroundSize:"28px 28px" }}/>
        <div style={{ position:"relative", maxWidth:580, margin:"0 auto" }}>
          <h2 style={{ fontFamily:"Georgia,serif", fontSize:"clamp(1.8rem,3.5vw,2.8rem)", fontWeight:900, color:"white", marginBottom:16 }}>
            Ready to grow with AgroLink?
          </h2>
          <p style={{ color:"#bbf7d0", fontSize:16, marginBottom:32, lineHeight:1.7 }}>
            Join 2,400+ farmers and buyers already thriving on Ghana's leading agri-marketplace.
          </p>
          <div style={{ display:"flex", gap:14, justifyContent:"center", flexWrap:"wrap" }}>
            {[["Join as Farmer",true],["Browse Products",false]].map(([label,primary])=>(
              <button key={label} style={{ padding:"12px 28px", borderRadius:12, fontWeight:700, fontSize:15, cursor:"pointer",
                background:primary?"white":"transparent", color:primary?"#15803d":"white",
                border:primary?"none":"2px solid rgba(255,255,255,0.45)", transition:"all 0.2s" }}
                onMouseOver={e=>{ e.currentTarget.style.transform="translateY(-2px)"; e.currentTarget.style.boxShadow="0 8px 24px rgba(0,0,0,0.18)"; }}
                onMouseOut={e=>{ e.currentTarget.style.transform="translateY(0)"; e.currentTarget.style.boxShadow="none"; }}>
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// ─── MARKETPLACE ──────────────────────────────────────────────────────────────
const Marketplace = () => {
  const { dark: d } = useTheme();
  const [search, setSearch] = useState("");
  const [cat, setCat] = useState("All");
  const cats = ["All","Vegetables","Grains","Tubers","Nuts","Fruits","Cash Crops"];
  const shown = PRODUCTS.filter(p =>
    (cat==="All" || p.cat===cat) &&
    (p.name.toLowerCase().includes(search.toLowerCase()) || p.farmer.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div style={{ minHeight:"100vh", background:t.bg(d), paddingTop:64 }}>
      <div style={{ padding:"64px 24px 48px", textAlign:"center",
        background:"linear-gradient(135deg,#091400,#1a0d04)" }}>
        <div style={{ color:"#4ade80", fontSize:12, fontWeight:600, textTransform:"uppercase", letterSpacing:"0.12em", marginBottom:8 }}>Live Listings</div>
        <h1 style={{ fontFamily:"Georgia,serif", fontSize:"clamp(2rem,4vw,3rem)", fontWeight:900, color:"white", marginBottom:12 }}>
          Ghana's Farm Marketplace
        </h1>
        <p style={{ color:"#9ca3af", maxWidth:480, margin:"0 auto 24px", fontSize:15, lineHeight:1.7 }}>
          Browse fresh produce directly from verified farmers across all 16 regions.
        </p>
        <div style={{ maxWidth:420, margin:"0 auto", position:"relative" }}>
          <input value={search} onChange={e=>setSearch(e.target.value)}
            placeholder="Search produce, farmers..."
            style={{ width:"100%", background:"rgba(255,255,255,0.96)", borderRadius:12,
              padding:"12px 16px", fontSize:14, color:"#1c1714", border:"none",
              outline:"none", boxSizing:"border-box" }}/>
        </div>
      </div>

      <div style={{ maxWidth:1100, margin:"0 auto", padding:"28px 20px" }}>
        <div style={{ display:"flex", gap:8, flexWrap:"wrap", marginBottom:28, alignItems:"center" }}>
          {cats.map(c=>(
            <button key={c} onClick={()=>setCat(c)} style={{
              padding:"8px 18px", borderRadius:999, fontSize:13, fontWeight:600,
              border:cat===c?"none":`1px solid ${t.bdr(d)}`, cursor:"pointer", transition:"all 0.2s",
              background:cat===c?"#16a34a":t.card(d),
              color:cat===c?"white":t.mid(d),
              boxShadow:cat===c?"0 3px 12px rgba(22,163,74,0.3)":"none" }}>
              {c}
            </button>
          ))}
          <span style={{ marginLeft:"auto", fontSize:12, color:t.sub(d),
            background:t.card(d), border:`1px solid ${t.bdr(d)}`,
            padding:"8px 14px", borderRadius:999 }}>{shown.length} results</span>
        </div>

        {shown.length ? (
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(215px,1fr))", gap:16 }}>
            {shown.map(p=><ProductCard key={p.id} p={p}/>)}
          </div>
        ) : (
          <div style={{ textAlign:"center", padding:"80px 0", color:t.sub(d) }}>
            <div style={{ fontSize:50, marginBottom:16 }}>🌾</div>
            <p style={{ fontWeight:600 }}>No results for "{search}"</p>
          </div>
        )}
      </div>
    </div>
  );
};

// ─── CHATBOT ──────────────────────────────────────────────────────────────────
const Chatbot = () => {
  const { dark: d } = useTheme();
  const [msgs, setMsgs] = useState([
    { role:"bot", text:"👋 Hello! I'm **AgroBot**, your AI farming assistant. Ask me about planting schedules, pest control, soil health, or market prices." }
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const endRef = useRef(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior:"smooth" }); }, [msgs]);

  const getReply = msg => {
    const l = msg.toLowerCase();
    if (l.includes("tomato")) return REPLIES.tomato;
    if (l.includes("maize")||l.includes("corn")) return REPLIES.maize;
    if (l.includes("pest")||l.includes("insect")) return REPLIES.pest;
    if (l.includes("soil")||l.includes("fertilizer")) return REPLIES.soil;
    if (l.includes("price")||l.includes("cost")||l.includes("market")) return REPLIES.price;
    if (l.includes("rain")||l.includes("season")||l.includes("weather")) return REPLIES.rain;
    return REPLIES.default;
  };

  const send = () => {
    if (!input.trim()) return;
    const msg = input.trim();
    setMsgs(m=>[...m,{role:"user",text:msg}]);
    setInput("");
    setTyping(true);
    setTimeout(()=>{ setTyping(false); setMsgs(m=>[...m,{role:"bot",text:getReply(msg)}]); }, 1200+Math.random()*600);
  };

  const fmt = txt => txt.split("**").map((chunk,i)=> i%2===1 ? <strong key={i}>{chunk}</strong> : chunk);
  const sugg = ["Best time to plant tomatoes?","Organic pest control tips","Current crop prices","Soil health advice"];

  return (
    <div style={{ minHeight:"100vh", paddingTop:64, display:"flex", flexDirection:"column",
      background:d?"linear-gradient(135deg,#070e07,#110b04)":"linear-gradient(135deg,#f0fdf0,#fffbeb)" }}>
      <div style={{ maxWidth:680, margin:"0 auto", width:"100%", flex:1, display:"flex",
        flexDirection:"column", padding:"24px 16px 16px" }}>

        <div style={{ background:"linear-gradient(135deg,#1a0d04,#091a09)", borderRadius:20,
          padding:20, marginBottom:16, display:"flex", alignItems:"center", gap:16 }}>
          <div style={{ width:52, height:52, borderRadius:16, background:"rgba(22,163,74,0.18)",
            border:"1px solid rgba(22,163,74,0.35)", display:"flex", alignItems:"center", justifyContent:"center" }}>
            <Ic n="bot" s={26} c="#4ade80"/>
          </div>
          <div>
            <div style={{ color:"white", fontWeight:700, fontSize:18 }}>AgroBot AI</div>
            <div style={{ display:"flex", alignItems:"center", gap:6, marginTop:2 }}>
              <span style={{ width:7, height:7, borderRadius:"50%", background:"#4ade80",
                animation:"pulse 2s infinite", display:"inline-block" }}/>
              <span style={{ color:"#86efac", fontSize:12 }}>Online — Farming Expert</span>
            </div>
          </div>
        </div>

        <div style={{ display:"flex", gap:8, flexWrap:"wrap", marginBottom:14 }}>
          {sugg.map(s=>(
            <button key={s} onClick={()=>setInput(s)} style={{ fontSize:12, background:t.card(d),
              border:`1px solid ${t.bdr(d)}`, color:t.mid(d), padding:"6px 12px",
              borderRadius:999, cursor:"pointer", transition:"all 0.2s" }}
              onMouseOver={e=>{ e.currentTarget.style.borderColor="#16a34a"; e.currentTarget.style.color="#16a34a"; }}
              onMouseOut={e=>{ e.currentTarget.style.borderColor=t.bdr(d); e.currentTarget.style.color=t.mid(d); }}>
              {s}
            </button>
          ))}
        </div>

        <div style={{ flex:1, background:t.card(d), borderRadius:20, border:`1px solid ${t.bdr(d)}`,
          overflow:"auto", padding:16, display:"flex", flexDirection:"column", gap:14, minHeight:320, maxHeight:420 }}>
          {msgs.map((m,i)=>(
            <div key={i} style={{ display:"flex", justifyContent:m.role==="user"?"flex-end":"flex-start" }}>
              {m.role==="bot" && (
                <div style={{ width:30, height:30, borderRadius:"50%",
                  background:d?"#052e16":"#dcfce7", border:`1px solid ${d?"#14532d":"#bbf7d0"}`,
                  display:"flex", alignItems:"center", justifyContent:"center",
                  marginRight:8, flexShrink:0, marginTop:4 }}>
                  <Ic n="leaf" s={14} c="#16a34a"/>
                </div>
              )}
              <div style={{ maxWidth:"76%", padding:"10px 14px", borderRadius:16, fontSize:14, lineHeight:1.65,
                background:m.role==="user"?"#16a34a":(d?"#1a2a1a":"#f0f7ef"),
                color:m.role==="user"?"white":t.txt(d),
                borderBottomRightRadius:m.role==="user"?4:16,
                borderBottomLeftRadius:m.role==="bot"?4:16 }}>
                {fmt(m.text)}
              </div>
            </div>
          ))}
          {typing && (
            <div style={{ display:"flex", alignItems:"center", gap:8 }}>
              <div style={{ width:30, height:30, borderRadius:"50%",
                background:d?"#052e16":"#dcfce7", border:`1px solid ${d?"#14532d":"#bbf7d0"}`,
                display:"flex", alignItems:"center", justifyContent:"center" }}>
                <Ic n="leaf" s={14} c="#16a34a"/>
              </div>
              <div style={{ background:d?"#1a2a1a":"#f0f7ef",
                borderRadius:"16px 16px 16px 4px", padding:"10px 16px", display:"flex", gap:5 }}>
                {[0,1,2].map(delay=>(
                  <span key={delay} style={{ width:7, height:7, borderRadius:"50%", background:"#9ca3af",
                    display:"inline-block", animation:"bounce 1s infinite", animationDelay:`${delay*0.15}s` }}/>
                ))}
              </div>
            </div>
          )}
          <div ref={endRef}/>
        </div>

        <div style={{ display:"flex", gap:8, marginTop:12 }}>
          <input value={input} onChange={e=>setInput(e.target.value)}
            onKeyDown={e=>e.key==="Enter"&&send()}
            placeholder="Ask about crops, pests, prices..."
            style={{ flex:1, background:t.card(d), border:`1px solid ${t.bdr(d)}`, borderRadius:12,
              padding:"12px 16px", fontSize:14, color:t.txt(d), outline:"none", fontFamily:"inherit",
              transition:"border 0.2s" }}
            onFocus={e=>e.target.style.borderColor="#16a34a"}
            onBlur={e=>e.target.style.borderColor=t.bdr(d)}/>
          <button onClick={send} style={{ width:48, height:48, background:"#16a34a", border:"none",
            borderRadius:12, display:"flex", alignItems:"center", justifyContent:"center",
            cursor:"pointer", boxShadow:"0 4px 14px rgba(22,163,74,0.3)", transition:"all 0.2s", flexShrink:0 }}
            onMouseOver={e=>{ e.currentTarget.style.background="#15803d"; e.currentTarget.style.transform="scale(1.05)"; }}
            onMouseOut={e=>{ e.currentTarget.style.background="#16a34a"; e.currentTarget.style.transform="scale(1)"; }}>
            <Ic n="send" s={18} c="white"/>
          </button>
        </div>
      </div>
    </div>
  );
};

// ─── FARMERS ──────────────────────────────────────────────────────────────────
const Farmers = () => {
  const { dark: d } = useTheme();
  const [tab, setTab] = useState("signup");
  const [form, setForm] = useState({ name:"", phone:"", region:"", password:"" });
  const [ok, setOk] = useState(false);
  const regions = ["Greater Accra","Ashanti","Northern","Western","Eastern","Volta","Central","Upper East","Upper West","Bono","Ahafo","Bono East","Oti","Western North","Savannah","North East"];
  const inp = { width:"100%", background:t.iBg(d), border:`1px solid ${t.iBdr(d)}`, borderRadius:10,
    padding:"11px 14px", fontSize:14, color:t.txt(d), outline:"none", boxSizing:"border-box", fontFamily:"inherit" };

  return (
    <div style={{ minHeight:"100vh", background:t.bg(d), paddingTop:64 }}>
      <div style={{ maxWidth:980, margin:"0 auto", padding:"60px 20px" }}>
        <div style={{ textAlign:"center", marginBottom:48 }}>
          <div style={{ color:"#d97706", fontSize:12, fontWeight:600, textTransform:"uppercase", letterSpacing:"0.12em", marginBottom:8 }}>Farmer Portal</div>
          <h1 style={{ fontFamily:"Georgia,serif", fontSize:"clamp(1.8rem,3.5vw,2.8rem)", fontWeight:900, color:t.txt(d), marginBottom:12 }}>
            Join Ghana's Largest Farm Network
          </h1>
          <p style={{ color:t.sub(d), maxWidth:420, margin:"0 auto", fontSize:15, lineHeight:1.7 }}>
            List your produce, reach more buyers, get fair prices — all from your phone.
          </p>
        </div>

        <div style={{ display:"grid", gridTemplateColumns:"3fr 2fr", gap:32, alignItems:"start" }}>
          <div style={{ background:t.card(d), borderRadius:24, border:`1px solid ${t.bdr(d)}`, overflow:"hidden" }}>
            <div style={{ display:"flex", borderBottom:`1px solid ${t.bdr(d)}` }}>
              {[["signup","📱 Sign Up / Login"],["ussd","📟 USSD Access"]].map(([k,label])=>(
                <button key={k} onClick={()=>setTab(k)} style={{
                  flex:1, padding:"15px 8px", fontSize:14, fontWeight:600, border:"none", cursor:"pointer",
                  background:tab===k?(d?"rgba(22,163,74,0.12)":"rgba(22,163,74,0.06)"):"transparent",
                  color:tab===k?"#16a34a":t.sub(d),
                  borderBottom:tab===k?"2px solid #16a34a":"2px solid transparent", transition:"all 0.2s" }}>
                  {label}
                </button>
              ))}
            </div>
            <div style={{ padding:28 }}>
              {tab==="signup" ? (
                <div style={{ display:"flex", flexDirection:"column", gap:18 }}>
                  {ok && (
                    <div style={{ display:"flex", alignItems:"center", gap:10,
                      background:d?"rgba(22,163,74,0.12)":"#f0fdf4",
                      border:"1px solid #86efac", borderRadius:12, padding:"12px 16px", color:"#15803d" }}>
                      <Ic n="check" s={16} c="#16a34a"/> Account created! Welcome to AgroLink 🎉
                    </div>
                  )}
                  {[{k:"name",l:"Full Name",p:"Kwame Asante",type:"text"},{k:"phone",l:"Phone",p:"0244 000 000",type:"tel"},{k:"password",l:"Password",p:"••••••••",type:"password"}].map(f=>(
                    <div key={f.k}>
                      <label style={{ display:"block", fontSize:11, fontWeight:700, color:t.sub(d),
                        textTransform:"uppercase", letterSpacing:"0.08em", marginBottom:6 }}>{f.l}</label>
                      <input type={f.type} value={form[f.k]} onChange={e=>setForm(prev=>({...prev,[f.k]:e.target.value}))}
                        placeholder={f.p} style={inp}
                        onFocus={e=>e.target.style.borderColor="#16a34a"}
                        onBlur={e=>e.target.style.borderColor=t.iBdr(d)}/>
                    </div>
                  ))}
                  <div>
                    <label style={{ display:"block", fontSize:11, fontWeight:700, color:t.sub(d),
                      textTransform:"uppercase", letterSpacing:"0.08em", marginBottom:6 }}>Region</label>
                    <select value={form.region} onChange={e=>setForm(p=>({...p,region:e.target.value}))} style={inp}>
                      <option value="">Select your region</option>
                      {regions.map(r=><option key={r}>{r}</option>)}
                    </select>
                  </div>
                  <button onClick={()=>{ if(form.name&&form.phone&&form.region){setOk(true);setTimeout(()=>setOk(false),3500);} }}
                    style={{ padding:"13px", background:"#16a34a", color:"white", border:"none",
                      borderRadius:12, fontWeight:700, fontSize:15, cursor:"pointer",
                      boxShadow:"0 4px 16px rgba(22,163,74,0.3)", transition:"all 0.2s" }}
                    onMouseOver={e=>{ e.currentTarget.style.background="#15803d"; e.currentTarget.style.transform="translateY(-1px)"; }}
                    onMouseOut={e=>{ e.currentTarget.style.background="#16a34a"; e.currentTarget.style.transform="translateY(0)"; }}>
                    Create Farmer Account
                  </button>
                  <p style={{ textAlign:"center", fontSize:13, color:t.sub(d) }}>
                    Already have an account? <button style={{ background:"none", border:"none", color:"#16a34a", fontWeight:600, cursor:"pointer" }}>Sign in</button>
                  </p>
                </div>
              ) : (
                <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:20 }}>
                  <div style={{ background:"#111", borderRadius:28, padding:"10px 10px 14px",
                    width:192, boxShadow:"0 24px 60px rgba(0,0,0,0.45)", border:"5px solid #222" }}>
                    <div style={{ background:"#0a1a0a", borderRadius:18, padding:14, fontFamily:"'Courier New',monospace" }}>
                      <div style={{ color:"#F5A623", fontSize:11, fontWeight:700, textAlign:"center", marginBottom:10 }}>★ AGROLINK ★</div>
                      <div style={{ color:"#555", fontSize:10, marginBottom:6 }}>Dial: *920*11#</div>
                      {["1. Sign Up","2. Login","3. List Produce","4. My Sales","5. Market Prices","0. Exit"].map(line=>(
                        <div key={line} style={{ fontSize:11, padding:"2px 0",
                          color:line.startsWith("0")?"#ef4444":"#4ade80" }}>{line}</div>
                      ))}
                      <div style={{ marginTop:10, color:"#555", fontSize:10, borderTop:"1px solid #1a2a1a", paddingTop:8 }}>
                        Enter: <span style={{ color:"white", animation:"pulse 2s infinite" }}>_</span>
                      </div>
                    </div>
                    <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:5, marginTop:8, padding:"0 2px" }}>
                      {["1","2","3","4","5","6","7","8","9","*","0","#"].map(k=>(
                        <div key={k} style={{ background:"#2a2a2a", borderRadius:8, padding:"7px 0",
                          textAlign:"center", color:"#ccc", fontSize:12, fontWeight:500 }}>{k}</div>
                      ))}
                    </div>
                  </div>
                  <p style={{ textAlign:"center", color:t.sub(d), fontSize:14, lineHeight:1.7, maxWidth:280 }}>
                    No smartphone needed. Dial <strong style={{color:t.txt(d)}}>*920*11#</strong> from any phone to access AgroLink's full feature set.
                  </p>
                </div>
              )}
            </div>
          </div>

          <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
            <h3 style={{ fontWeight:700, color:t.txt(d), fontSize:18, marginBottom:4 }}>Why farmers love AgroLink</h3>
            {[
              {ic:"trending",title:"30% More Revenue",   desc:"Sell directly to buyers at better prices — no middlemen."},
              {ic:"users",   title:"10,000+ Buyers",     desc:"Access a nationwide network of verified buyers."},
              {ic:"bot",     title:"AI Support 24/7",    desc:"AgroBot gives instant farming advice any time."},
              {ic:"shield",  title:"Secure Payments",    desc:"Every transaction is tracked and verified on the platform."},
              {ic:"phone",   title:"Works on Any Phone", desc:"USSD ensures every farmer can participate."},
            ].map((b,i)=>(
              <div key={i} style={{ display:"flex", gap:14, background:t.card(d),
                borderRadius:16, padding:16, border:`1px solid ${t.bdr(d)}`, transition:"all 0.2s" }}
                onMouseOver={e=>{ e.currentTarget.style.borderColor="#86efac"; e.currentTarget.style.transform="translateX(4px)"; }}
                onMouseOut={e=>{ e.currentTarget.style.borderColor=t.bdr(d); e.currentTarget.style.transform="translateX(0)"; }}>
                <div style={{ width:40, height:40, borderRadius:12, flexShrink:0,
                  background:d?"rgba(217,119,6,0.12)":"#fef3c7", display:"flex", alignItems:"center", justifyContent:"center" }}>
                  <Ic n={b.ic} s={18} c="#d97706"/>
                </div>
                <div>
                  <div style={{ fontWeight:700, color:t.txt(d), fontSize:14 }}>{b.title}</div>
                  <div style={{ color:t.sub(d), fontSize:12, marginTop:2, lineHeight:1.55 }}>{b.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// ─── ABOUT ────────────────────────────────────────────────────────────────────
const About = () => {
  const { dark: d } = useTheme();
  const team = [
    {name:"Ama Boateng",  role:"CEO & Co-Founder",         emoji:"👩🏿",    desc:"Agricultural economist with 10 years experience in Ghana's farming sector."},
    {name:"Kojo Mensah",  role:"CTO",                      emoji:"👨🏿‍💻", desc:"Full-stack engineer building rural digital infrastructure."},
    {name:"Akosua Darko", role:"Head of Farmer Relations", emoji:"👩🏿‍🌾", desc:"Former farmer turned agri-consultant."},
    {name:"Yaw Owusu",    role:"Lead Product Designer",    emoji:"👨🏿‍🎨", desc:"UX designer focused on inclusive interfaces for rural communities."},
  ];
  return (
    <div style={{ minHeight:"100vh", background:t.bg(d), paddingTop:64 }}>
      <div style={{ padding:"72px 24px 56px", textAlign:"center", background:"linear-gradient(135deg,#091400,#1a0d04)" }}>
        <div style={{ color:"#f59e0b", fontSize:12, fontWeight:600, textTransform:"uppercase", letterSpacing:"0.12em", marginBottom:10 }}>Our Mission</div>
        <h1 style={{ fontFamily:"Georgia,serif", fontSize:"clamp(2rem,4vw,3.2rem)", fontWeight:900, color:"white", maxWidth:680, margin:"0 auto 20px", lineHeight:1.1 }}>
          Empowering Ghana's farmers through technology.
        </h1>
        <p style={{ color:"#d1d5db", maxWidth:560, margin:"0 auto", fontSize:16, lineHeight:1.8 }}>
          AgroLink was born from a simple observation: farmers grow the food, but middlemen take the profit. We're building infrastructure to change that — one trade at a time.
        </p>
      </div>
      <div style={{ maxWidth:1100, margin:"0 auto", padding:"64px 24px" }}>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(260px,1fr))", gap:18, marginBottom:64 }}>
          {[{e:"🌱",t:"Farmer First",d:"Every feature starts with: does this make a farmer's life better?"},
            {e:"🤝",t:"Fair Trade",d:"Farmers deserve fair compensation for the food they grow and the labour they invest."},
            {e:"📡",t:"Connected Ghana",d:"From Bolgatanga to Accra — connecting the whole agricultural value chain."}].map((v,i)=>(
            <div key={i} style={{ background:t.card(d), borderRadius:20, padding:28,
              border:`1px solid ${t.bdr(d)}`, textAlign:"center" }}>
              <div style={{ fontSize:40, marginBottom:16 }}>{v.e}</div>
              <h3 style={{ fontWeight:700, fontSize:18, color:t.txt(d), marginBottom:8 }}>{v.t}</h3>
              <p style={{ fontSize:14, color:t.sub(d), lineHeight:1.68 }}>{v.d}</p>
            </div>
          ))}
        </div>
        <h2 style={{ fontFamily:"Georgia,serif", fontSize:"clamp(1.8rem,3vw,2.4rem)", fontWeight:900,
          color:t.txt(d), textAlign:"center", marginBottom:32 }}>Meet the team</h2>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(220px,1fr))", gap:18 }}>
          {team.map((m,i)=>(
            <div key={i} style={{ background:t.card(d), borderRadius:20, border:`1px solid ${t.bdr(d)}`,
              padding:24, textAlign:"center", transition:"all 0.25s" }}
              onMouseOver={e=>{ e.currentTarget.style.transform="translateY(-4px)"; e.currentTarget.style.boxShadow=d?"0 16px 40px rgba(0,0,0,0.45)":"0 16px 40px rgba(60,90,30,0.1)"; }}
              onMouseOut={e=>{ e.currentTarget.style.transform="translateY(0)"; e.currentTarget.style.boxShadow="none"; }}>
              <div style={{ fontSize:48, marginBottom:12 }}>{m.emoji}</div>
              <div style={{ fontWeight:700, color:t.txt(d), marginBottom:4 }}>{m.name}</div>
              <div style={{ color:"#16a34a", fontSize:11, fontWeight:600, textTransform:"uppercase", letterSpacing:"0.07em", marginBottom:8 }}>{m.role}</div>
              <p style={{ fontSize:12, color:t.sub(d), lineHeight:1.65 }}>{m.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// ─── FOOTER ───────────────────────────────────────────────────────────────────
const Footer = ({ setActive }) => {
  const { dark: d } = useTheme();
  return (
    <footer style={{ background:d?"#050a05":"#111827", borderTop:`1px solid ${d?"#1a2a1a":"#1f2937"}` }}>
      <div style={{ maxWidth:1280, margin:"0 auto", padding:"52px 24px 24px" }}>
        <div style={{ display:"grid", gridTemplateColumns:"2fr 1fr 1fr", gap:36, marginBottom:40 }}>
          <div>
            <div style={{ marginBottom:16 }}><Logo height={44}/></div>
            <p style={{ color:"#6b7280", fontSize:14, lineHeight:1.75, maxWidth:280 }}>
              Connecting Ghanaian farmers and buyers through technology. Fair prices, fresher produce, stronger communities.
            </p>
          </div>
          {[{title:"Platform",links:["Marketplace","Farmers","About"]},{title:"Company",links:["About Us","Our Team","Contact"]}].map(col=>(
            <div key={col.title}>
              <h4 style={{ color:"#6b7280", fontSize:11, textTransform:"uppercase", letterSpacing:"0.1em", fontWeight:600, marginBottom:16 }}>{col.title}</h4>
              {col.links.map(l=>(
                <div key={l} style={{ marginBottom:10 }}>
                  <button onClick={()=>setActive(l.split(" ")[0])} style={{ color:"#4b5563", fontSize:14,
                    background:"none", border:"none", cursor:"pointer", padding:0 }}
                    onMouseOver={e=>e.target.style.color="#d1d5db"}
                    onMouseOut={e=>e.target.style.color="#4b5563"}>{l}</button>
                </div>
              ))}
            </div>
          ))}
        </div>
        <div style={{ paddingTop:20, borderTop:"1px solid #1f2937", display:"flex",
          justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:8 }}>
          <span style={{ color:"#374151", fontSize:12 }}>© 2026 AgroLink. Built for Ghana 🇬🇭</span>
          <span style={{ fontSize:12, color:"#374151" }}>Powered by <strong style={{color:"white"}}>▲ Vercel</strong></span>
        </div>
      </div>
    </footer>
  );
};

// ─── CHAT FAB ─────────────────────────────────────────────────────────────────
const ChatFAB = ({ onClick, active }) => (
  <button onClick={onClick} style={{
    position:"fixed", bottom:24, right:24, zIndex:40,
    width:56, height:56, borderRadius:18, border:"none", cursor:"pointer",
    background:active?"#374151":"#16a34a", color:"white",
    display:"flex", alignItems:"center", justifyContent:"center",
    boxShadow:active?"0 8px 24px rgba(0,0,0,0.3)":"0 8px 28px rgba(22,163,74,0.45)",
    transition:"all 0.25s" }}
    onMouseOver={e=>{ e.currentTarget.style.transform="scale(1.1) translateY(-2px)"; }}
    onMouseOut={e=>{ e.currentTarget.style.transform="scale(1) translateY(0)"; }}>
    <Ic n={active?"x":"bot"} s={24} c="white"/>
  </button>
);

// ─── ROOT APP ─────────────────────────────────────────────────────────────────
export default function AgroLink() {
  const [dark, setDark] = useState(false);
  const [tab, setTab] = useState("Home");
  const [chat, setChat] = useState(false);

  const page = () => {
    if (chat) return <Chatbot/>;
    switch(tab) {
      case "Marketplace": return <Marketplace/>;
      case "Farmers":     return <Farmers/>;
      case "About":       return <About/>;
      default:            return <Home setActive={setTab}/>;
    }
  };

  return (
    <Ctx.Provider value={{ dark, toggle:()=>setDark(x=>!x) }}>
      <div style={{ fontFamily:"'DM Sans',system-ui,sans-serif", minHeight:"100vh",
        background:t.bg(dark), transition:"background 0.3s" }}>
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700;800;900&display=swap');
          *{box-sizing:border-box;margin:0;padding:0;}
          body{-webkit-font-smoothing:antialiased;}
          ::-webkit-scrollbar{width:5px;}
          ::-webkit-scrollbar-track{background:${dark?"#080e08":"#f5f0e8"};}
          ::-webkit-scrollbar-thumb{background:#6b7280;border-radius:3px;}
          @keyframes bounce{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}
          @keyframes pulse{0%,100%{opacity:1}50%{opacity:0.4}}
          button,input,select{cursor:pointer;font-family:inherit;}
          .desktop-nav{display:flex;}
          .mobile-only{display:none;}
          @media(max-width:768px){
            .desktop-nav{display:none!important;}
            .mobile-only{display:flex!important;}
          }
        `}</style>
        <Navbar active={chat?"":tab} setActive={x=>{ setChat(false); setTab(x); }}/>
        <main>{page()}</main>
        {!chat && <Footer setActive={setTab}/>}
        <ChatFAB onClick={()=>setChat(p=>!p)} active={chat}/>
      </div>
    </Ctx.Provider>
  );
}
