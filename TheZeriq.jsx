import { useState, useEffect } from "react";

// ─── Brand Logo ───────────────────────────────────────────────────────────────

function VerdiqLogo({ size = 36 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="40" height="40" rx="11" fill="url(#vlg)"/>
      {/* Left leaf arm */}
      <path d="M10 9 C10 14 14 22 20 30" stroke="white" strokeWidth="2.8" strokeLinecap="round"/>
      {/* Right leaf arm */}
      <path d="M30 9 C30 14 26 22 20 30" stroke="white" strokeWidth="2.8" strokeLinecap="round"/>
      {/* Left dewdrop / neural node */}
      <circle cx="11.5" cy="15" r="2.2" fill="white" fillOpacity="0.45"/>
      {/* Right dewdrop / neural node */}
      <circle cx="28.5" cy="15" r="2.2" fill="white" fillOpacity="0.45"/>
      {/* Root / AI core dot */}
      <circle cx="20" cy="30" r="2.4" fill="white"/>
      {/* Tiny stem below */}
      <line x1="20" y1="32.2" x2="20" y2="35.5" stroke="white" strokeWidth="2" strokeLinecap="round" opacity="0.6"/>
      <defs>
        <linearGradient id="vlg" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
          <stop stopColor="#10b981"/>
          <stop offset="1" stopColor="#0d9488"/>
        </linearGradient>
      </defs>
    </svg>
  );
}

// ─── Demo Accounts ─────────────────────────────────────────────────────────────

const DEMO_ACCOUNTS = [
  { email:"jotin@verdiq.ae",    password:"Eco@1234",   name:"Jotin Singh",   avatar:"😊", city:"Dubai",       level:3, xp:420,  dhs:13.75, streak:3  },
  { email:"priya@verdiq.ae",    password:"Green#2025", name:"Priya S.",      avatar:"👩‍💻", city:"Abu Dhabi",    level:5, xp:2840, dhs:284,   streak:22 },
  { email:"carlos@verdiq.ae",   password:"Planet$99",  name:"Carlos M.",     avatar:"👨‍🎨", city:"Sharjah",     level:4, xp:2610, dhs:261,   streak:14 },
  { email:"aisha@verdiq.ae",    password:"Water@567",  name:"Aisha K.",      avatar:"👩‍🔬", city:"Dubai",       level:4, xp:1980, dhs:198,   streak:9  },
  { email:"admin@verdiq.ae",    password:"Admin#2025", name:"Admin Panel",   avatar:"⚙️",  city:"UAE",         level:5, xp:9999, dhs:999,   streak:60 },
];

// ─── App Data ─────────────────────────────────────────────────────────────────

const CAT = {
  food:      { label:"Food",      color:"bg-emerald-100 text-emerald-700", dot:"bg-emerald-500" },
  transport: { label:"Transport", color:"bg-sky-100 text-sky-700",         dot:"bg-sky-500"     },
  energy:    { label:"Energy",    color:"bg-amber-100 text-amber-700",     dot:"bg-amber-500"   },
  water:     { label:"Water",     color:"bg-cyan-100 text-cyan-700",       dot:"bg-cyan-500"    },
  shopping:  { label:"Shopping",  color:"bg-violet-100 text-violet-700",   dot:"bg-violet-500"  },
};

const HABITS = [
  { id:1,  cat:"food",      icon:"🥗", label:"Eat a plant-based meal",        xp:30, co2:1.8, water:0,    dhs:1.50, tip:"Swapping one meal saves ~1.8 kg CO₂ — same as not driving 7 km. The average meat-based meal costs 10× more in environmental resources." },
  { id:2,  cat:"food",      icon:"♻️", label:"Use a reusable container",       xp:15, co2:0.3, water:0,    dhs:0.75, tip:"Single-use plastic takes 400 years to break down. UAE discards over 11 billion plastic bags annually." },
  { id:3,  cat:"food",      icon:"🛒", label:"Buy local produce",              xp:20, co2:0.5, water:0,    dhs:1.00, tip:"Local food travels <160 km vs 2,400 km for imports, reducing transport emissions by 94%." },
  { id:4,  cat:"transport", icon:"🚲", label:"Cycle or walk instead of drive", xp:40, co2:2.6, water:0,    dhs:2.50, tip:"One avoided car trip = energy to charge 40 phones. UAE has 400+ km of dedicated cycling tracks." },
  { id:5,  cat:"transport", icon:"🚌", label:"Take public transit",            xp:25, co2:1.5, water:0,    dhs:1.50, tip:"Buses emit 4× less CO₂ per passenger than cars. Dubai Metro alone saves 100,000 tonnes of CO₂/year." },
  { id:6,  cat:"transport", icon:"🚗", label:"Carpool with someone",           xp:20, co2:1.2, water:0,    dhs:1.00, tip:"Carpooling 2 people halves your transport footprint and saves both drivers fuel money." },
  { id:7,  cat:"energy",    icon:"💡", label:"Turn off unused lights",         xp:10, co2:0.2, water:0,    dhs:0.50, tip:"10 bulbs off for 1 hr saves ~0.6 kWh. UAE electricity costs ~0.38 AED/kWh for residential users." },
  { id:8,  cat:"energy",    icon:"🌡️", label:"Lower thermostat by 1°C",        xp:20, co2:0.7, water:0,    dhs:1.00, tip:"Every 1°C reduction saves ~10% on A/C bills. A/C accounts for up to 70% of UAE household energy use." },
  { id:9,  cat:"energy",    icon:"🔌", label:"Unplug idle electronics",        xp:10, co2:0.1, water:0,    dhs:0.50, tip:"Standby power (phantom load) wastes 10% of household electricity — AED 400–800/year on average." },
  { id:10, cat:"water",     icon:"🚿", label:"Keep shower under 5 minutes",   xp:20, co2:0.1, water:60,   dhs:1.00, tip:"5-min shower = 40 L vs 15-min = 120 L. Water in UAE costs ~AED 6.65 per 1,000 gallons." },
  { id:11, cat:"water",     icon:"🪥", label:"Turn off tap while brushing",   xp:10, co2:0,   water:12,   dhs:0.50, tip:"A running tap wastes 6 L/min. Do this twice daily and save 4,380 L/year per person." },
  { id:12, cat:"shopping",  icon:"👗", label:"Skip a fast fashion purchase",  xp:35, co2:3.0, water:2700, dhs:3.00, tip:"One cotton T-shirt uses 2,700 L of water — 2.5 years of drinking water for one person." },
  { id:13, cat:"shopping",  icon:"🛍️", label:"Refuse a single-use bag",       xp:10, co2:0.1, water:0,    dhs:0.50, tip:"UAE banned single-use plastics in 2024. Reusable bags pay for themselves after just 4 uses." },
];

const DAILY_CHALLENGES = [
  { id:"c1", icon:"🌱", title:"Zero Plastic Day",     desc:"Get through the entire day without accepting any single-use plastic — bags, bottles, straws, cutlery.", xp:150, co2:1.2, dhs:12.00, difficulty:"Medium", fact:"UAE produces 5.5 million tonnes of plastic waste annually." },
  { id:"c2", icon:"🥦", title:"Full Plant-Based Day",  desc:"Every meal today is plant-based. Breakfast, lunch, and dinner all count toward this challenge.",         xp:200, co2:5.4, dhs:18.00, difficulty:"Hard",   fact:"Going plant-based for one day saves more CO₂ than not showering for 6 months." },
  { id:"c3", icon:"⚡", title:"Energy Audit Hour",     desc:"Walk through your home and unplug or switch off everything not actively in use.",                        xp:80,  co2:0.5, dhs:7.00,  difficulty:"Easy",   fact:"The average UAE home wastes AED 1,200/year on phantom electrical loads." },
  { id:"c4", icon:"🚶", title:"Car-Free Commute",      desc:"Complete your entire commute today with zero personal car use — walk, cycle, or take public transit.",     xp:120, co2:2.6, dhs:10.00, difficulty:"Medium", fact:"If 10% of Dubai's drivers switched to transit for 1 day, it'd save 2,000 tonnes of CO₂." },
  { id:"c5", icon:"💧", title:"5-Min Shower Sprint",   desc:"Set a timer for every shower today. Each one must stay at or under 5 minutes.",                          xp:60,  co2:0.1, dhs:5.00,  difficulty:"Easy",   fact:"UAE per-capita water use is 550 L/day vs. global average of 185 L." },
  { id:"c6", icon:"🛒", title:"Local-Only Shopping",   desc:"Every food purchase today must come from a local or regional source. Check labels before buying.",        xp:100, co2:1.0, dhs:8.00,  difficulty:"Medium", fact:"90% of UAE's food is imported — making local buying one of the highest-impact choices." },
];

const TASKS = [
  { id:"t1",  cat:"setup",     icon:"📍", label:"Set your daily habit goal",         desc:"Choose how many habits you'll complete each day.",                xp:50,  dhs:5.00,  done:true  },
  { id:"t2",  cat:"setup",     icon:"🔔", label:"Enable a morning nudge",            desc:"Let Verdiq remind you at 8 AM with a personalised AI nudge.",   xp:30,  dhs:3.00,  done:true  },
  { id:"t3",  cat:"setup",     icon:"👤", label:"Complete your eco-profile",         desc:"Add your lifestyle details so Verdiq can personalise nudges.",   xp:40,  dhs:4.00,  done:false },
  { id:"t4",  cat:"habit",     icon:"🌿", label:"Complete 5 habits in one day",      desc:"Hit 5 logged habits before midnight.",                            xp:100, dhs:10.00, done:false },
  { id:"t5",  cat:"habit",     icon:"🔥", label:"Build a 7-day streak",              desc:"Log at least one habit every day for a full week.",               xp:200, dhs:20.00, done:false },
  { id:"t6",  cat:"habit",     icon:"🏆", label:"Complete every category once",      desc:"Log one habit each from Food, Transport, Energy, Water, Shopping.",xp:150, dhs:15.00, done:false },
  { id:"t7",  cat:"challenge", icon:"⚡", label:"Complete 3 daily challenges",       desc:"Accept and complete any 3 daily challenges.",                     xp:180, dhs:18.00, done:false },
  { id:"t8",  cat:"challenge", icon:"🌟", label:"Finish a Hard-level challenge",     desc:"Take on and complete one of the Hard-difficulty challenges.",      xp:250, dhs:25.00, done:false },
  { id:"t9",  cat:"social",    icon:"👥", label:"Invite a friend or neighbour",      desc:"Get one person in your community to join Verdiq.",              xp:150, dhs:15.00, done:false },
  { id:"t10", cat:"social",    icon:"🤝", label:"Join a group challenge",            desc:"Participate in any of the active community group challenges.",     xp:80,  dhs:8.00,  done:false },
  { id:"t11", cat:"impact",    icon:"🌍", label:"Save 10 kg of CO₂",                desc:"Accumulate 10 kg of CO₂ savings through habit tracking.",          xp:250, dhs:25.00, done:false },
  { id:"t12", cat:"impact",    icon:"💧", label:"Save 500 L of water",              desc:"Reach 500 L saved through your water habits.",                    xp:200, dhs:20.00, done:false },
  { id:"t13", cat:"learning",  icon:"📖", label:"Read 5 habit science tips",         desc:"Tap ℹ on 5 different habits to read the science behind them.",     xp:40,  dhs:4.00,  done:false },
  { id:"t14", cat:"learning",  icon:"🧠", label:"Discover 3 UAE eco-facts",          desc:"Found in habit tips and challenge descriptions.",                  xp:30,  dhs:3.00,  done:false },
];

const REWARDS = [
  { id:"r1", icon:"☕", title:"Free Coffee",         partner:"Costa Coffee UAE",   value:"AED 18", cost:15,  category:"Food & Drink",  desc:"Redeem for any medium hot drink at participating Costa Coffee locations across the UAE." },
  { id:"r2", icon:"🛒", title:"10% Off Groceries",   partner:"Carrefour UAE",      value:"AED 30", cost:25,  category:"Shopping",      desc:"Get 10% off your next grocery shop at any Carrefour UAE outlet. Max discount AED 30." },
  { id:"r3", icon:"🚇", title:"Metro Day Pass",       partner:"RTA Dubai",          value:"AED 22", cost:18,  category:"Transport",     desc:"One free all-day metro pass in Dubai. Valid on Red and Green lines including Expo City." },
  { id:"r4", icon:"🌱", title:"Plant a Tree",         partner:"Verdiq × GoGreen UAE", value:"1 Tree", cost:10,  category:"Impact",        desc:"We plant a native UAE mangrove tree in your name along the Abu Dhabi coastline." },
  { id:"r5", icon:"💆", title:"Spa Discount",         partner:"Talise Spa",         value:"AED 75", cost:50,  category:"Wellness",      desc:"15% off any 60-minute or longer spa treatment at Talise Wellness across UAE properties." },
  { id:"r6", icon:"🍃", title:"Eco Product Hamper",   partner:"Goodies UAE",        value:"AED 90", cost:60,  category:"Shopping",      desc:"A curated hamper of sustainable home products — bamboo toothbrushes, natural soaps & more." },
  { id:"r7", icon:"🎟️", title:"Cinema Ticket",        partner:"Reel Cinemas",       value:"AED 45", cost:35,  category:"Entertainment", desc:"One free standard ticket at any Reel Cinemas screen across UAE malls." },
  { id:"r8", icon:"🥗", title:"Healthy Meal Voucher", partner:"Kcal UAE",           value:"AED 35", cost:28,  category:"Food & Drink",  desc:"One free meal of your choice at any Kcal healthy restaurant branch in Dubai or Abu Dhabi." },
];

const BADGES = [
  { id:"first_step",   icon:"🌱", label:"First Step",     desc:"Complete your first habit",   req:(s)=> s.totalDone >= 1         },
  { id:"plant_lover",  icon:"🥦", label:"Plant Lover",    desc:"5 plant-based meals",          req:(s)=> s.cat.food >= 5          },
  { id:"road_warrior", icon:"🚴", label:"Road Warrior",   desc:"Use eco-transport 5 times",    req:(s)=> s.cat.transport >= 5     },
  { id:"energy_ninja", icon:"⚡", label:"Energy Ninja",   desc:"10 energy habits",             req:(s)=> s.cat.energy >= 10       },
  { id:"week_streak",  icon:"🔥", label:"Week Streak",    desc:"7-day streak",                 req:(s)=> s.streak >= 7            },
  { id:"carbon_5",     icon:"🌍", label:"Carbon Crusher", desc:"Save 5 kg CO₂",               req:(s)=> s.co2 >= 5               },
  { id:"water_hero",   icon:"💧", label:"Water Hero",     desc:"Save 500 L water",             req:(s)=> s.water >= 500           },
  { id:"earner",       icon:"💰", label:"First Dirham",   desc:"Earn your first AED",          req:(s)=> s.dhs >= 1               },
  { id:"centurion",    icon:"💯", label:"Centurion",      desc:"Reach 1,000 XP",               req:(s)=> s.xp >= 1000             },
  { id:"big_earner",   icon:"💎", label:"Diamond Earner", desc:"Earn AED 100 in rewards",      req:(s)=> s.dhs >= 100             },
];

const LEVELS = [
  { level:1, title:"Seedling",    min:0    },
  { level:2, title:"Sprouter",    min:200  },
  { level:3, title:"Green Guard", min:500  },
  { level:4, title:"Eco Ranger",  min:1000 },
  { level:5, title:"Planet Hero", min:2000 },
];

const NUDGES = [
  { msg:"Lunchtime! A plant-based swap saves as much CO₂ as not driving 7 km — and earns you AED 1.50.", icon:"🥗" },
  { msg:"Cycling today offsets 2.6 kg CO₂ and puts AED 2.50 in your Verdiq wallet.", icon:"🚲" },
  { msg:"Unplug idle electronics tonight — saves 10% on your bill and earns AED 0.50.", icon:"🔌" },
  { msg:"You're building a great streak! Hit 7 days and unlock AED 20 bonus.", icon:"🔥" },
  { msg:"Turn off the tap while brushing — saves 12 L in 2 minutes.", icon:"🚿" },
  { msg:"Your neighbourhood saved 847 kg CO₂ this month. You're part of that!", icon:"🌍" },
  { msg:"You're only AED 12 away from a free Costa Coffee. Keep it up!", icon:"☕" },
];

const LEADERBOARD = [
  { name:"Priya S.",  xp:2840, dhs:284, avatar:"👩‍💻", city:"Abu Dhabi" },
  { name:"Carlos M.", xp:2610, dhs:261, avatar:"👨‍🎨", city:"Sharjah"   },
  { name:"You",       xp:0,    dhs:0,   avatar:"😊",  city:"Dubai", isYou:true },
  { name:"Aisha K.",  xp:1980, dhs:198, avatar:"👩‍🔬", city:"Dubai"     },
  { name:"Tom W.",    xp:1740, dhs:174, avatar:"👨‍🚀", city:"Dubai"     },
];

// live user count seed (animates up from this)
const BASE_USERS = { total:18423, active:4271, uae:12894, habitsToday:34872 };

// ─── Helpers ──────────────────────────────────────────────────────────────────

function getLevel(xp) {
  let lvl = LEVELS[0];
  for (const l of LEVELS) { if (xp >= l.min) lvl = l; }
  const next = LEVELS.find(l => l.min > xp);
  return { ...lvl, next, pct: next ? ((xp-lvl.min)/(next.min-lvl.min))*100 : 100 };
}

function useCountdown() {
  const [secs, setSecs] = useState(()=>{ const n=new Date(),m=new Date(n); m.setHours(24,0,0,0); return Math.floor((m-n)/1000); });
  useEffect(()=>{ const t=setInterval(()=>setSecs(s=>Math.max(0,s-1)),1000); return()=>clearInterval(t); },[]);
  return `${String(Math.floor(secs/3600)).padStart(2,"0")}:${String(Math.floor((secs%3600)/60)).padStart(2,"0")}:${String(secs%60).padStart(2,"0")}`;
}

function useLiveCount(base, interval=4000) {
  const [count, setCount] = useState(base);
  useEffect(()=>{ const t=setInterval(()=>setCount(c=>c + Math.floor(Math.random()*3)), interval); return()=>clearInterval(t); },[]);
  return count;
}

function reducer(state, action) {
  switch(action.type) {
    case "CHECK":   { const h=action.h; return {...state,checked:{...state.checked,[h.id]:true},xp:state.xp+h.xp,co2:Math.round((state.co2+h.co2)*10)/10,water:state.water+h.water,dhs:Math.round((state.dhs+h.dhs)*100)/100,totalDone:state.totalDone+1,cat:{...state.cat,[h.cat]:(state.cat[h.cat]||0)+1}}; }
    case "UNCHECK": { const h=action.h; return {...state,checked:{...state.checked,[h.id]:false},xp:Math.max(0,state.xp-h.xp),co2:Math.max(0,Math.round((state.co2-h.co2)*10)/10),water:Math.max(0,state.water-h.water),dhs:Math.max(0,Math.round((state.dhs-h.dhs)*100)/100),totalDone:Math.max(0,state.totalDone-1),cat:{...state.cat,[h.cat]:Math.max(0,(state.cat[h.cat]||1)-1)}}; }
    case "DO_CHALLENGE":   { const c=action.c; return {...state,challengeDone:{...state.challengeDone,[c.id]:true},xp:state.xp+c.xp,co2:Math.round((state.co2+c.co2)*10)/10,dhs:Math.round((state.dhs+c.dhs)*100)/100}; }
    case "UNDO_CHALLENGE": { const c=action.c; return {...state,challengeDone:{...state.challengeDone,[c.id]:false},xp:Math.max(0,state.xp-c.xp),co2:Math.max(0,Math.round((state.co2-c.co2)*10)/10),dhs:Math.max(0,Math.round((state.dhs-c.dhs)*100)/100)}; }
    case "DOTASK":   { const t=state.tasks.find(t=>t.id===action.id); return {...state,tasks:state.tasks.map(tk=>tk.id===action.id?{...tk,done:true}:tk),xp:state.xp+(t?.xp||0),dhs:Math.round((state.dhs+(t?.dhs||0))*100)/100}; }
    case "UNTASK":   { const t=state.tasks.find(t=>t.id===action.id); return {...state,tasks:state.tasks.map(tk=>tk.id===action.id?{...tk,done:false}:tk),xp:Math.max(0,state.xp-(t?.xp||0)),dhs:Math.max(0,Math.round((state.dhs-(t?.dhs||0))*100)/100)}; }
    case "REDEEM":   { const r=REWARDS.find(r=>r.id===action.id); if(!r||state.dhs<r.cost) return state; return {...state,redeemed:{...state.redeemed,[r.id]:true},dhs:Math.max(0,Math.round((state.dhs-r.cost)*100)/100)}; }
    default: return state;
  }
}

// ─── Shared UI ────────────────────────────────────────────────────────────────

const Pill = ({label,className=""}) => <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${className}`}>{label}</span>;
const Bar  = ({pct,className="bg-emerald-500",thin=false}) => (
  <div className={`w-full bg-gray-100 rounded-full overflow-hidden ${thin?"h-1.5":"h-2"}`}>
    <div className={`h-full rounded-full transition-all duration-500 ${className}`} style={{width:`${Math.min(pct,100)}%`}}/>
  </div>
);
const DhsBadge = ({amount,dim=false}) => (
  <span className={`inline-flex items-center gap-0.5 text-xs font-bold px-2 py-0.5 rounded-full ${dim?"bg-gray-100 text-gray-400":"bg-yellow-100 text-yellow-700"}`}>💰 {amount} AED</span>
);

function NudgeToast({nudge,onDismiss}) {
  useEffect(()=>{ if(nudge){const t=setTimeout(onDismiss,6000);return()=>clearTimeout(t);}},[nudge]);
  if(!nudge) return null;
  return (
    <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[92vw] max-w-sm">
      <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-4 flex gap-3">
        <div className="w-9 h-9 bg-emerald-50 rounded-xl flex items-center justify-center text-xl flex-shrink-0">{nudge.icon}</div>
        <div className="flex-1"><p className="text-xs font-bold text-emerald-600 uppercase tracking-wide mb-0.5">AI Nudge</p><p className="text-sm text-gray-700 leading-snug">{nudge.msg}</p></div>
        <button onClick={onDismiss} className="text-gray-300 hover:text-gray-500 text-xl leading-none flex-shrink-0">×</button>
      </div>
    </div>
  );
}

// ─── LOGIN SCREEN ─────────────────────────────────────────────────────────────

function LoginScreen({ onLogin }) {
  const [mode, setMode]       = useState("login"); // login | signup | accounts
  const [email, setEmail]     = useState("");
  const [password, setPass]   = useState("");
  const [name, setName]       = useState("");
  const [showPass, setShowP]  = useState(false);
  const [error, setError]     = useState("");
  const [loading, setLoading] = useState(false);

  const totalUsers  = useLiveCount(BASE_USERS.total, 5000);
  const activeNow   = useLiveCount(BASE_USERS.active, 3000);

  const handleLogin = () => {
    setError(""); setLoading(true);
    setTimeout(() => {
      const acc = DEMO_ACCOUNTS.find(a => a.email.toLowerCase()===email.toLowerCase() && a.password===password);
      if (acc) { onLogin(acc); }
      else { setError("Incorrect email or password. Try a demo account below."); setLoading(false); }
    }, 900);
  };

  const handleSignup = () => {
    setError(""); setLoading(true);
    setTimeout(() => {
      if (!name || !email || !password) { setError("Please fill in all fields."); setLoading(false); return; }
      if (password.length < 6) { setError("Password must be at least 6 characters."); setLoading(false); return; }
      const newUser = { email, password, name, avatar:"🌱", city:"UAE", level:1, xp:0, dhs:0, streak:0 };
      onLogin(newUser);
    }, 900);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 flex flex-col">

      {/* Top hero */}
      <div className="bg-gradient-to-br from-emerald-500 to-teal-600 px-6 pt-14 pb-10 text-white text-center">
        <div className="flex justify-center mb-4">
          <VerdiqLogo size={64} />
        </div>
        <h1 className="text-3xl font-black tracking-tight">Verdiq</h1>
        <p className="text-emerald-100 text-sm mt-1">Green Intelligence · UAE</p>

        {/* Live stats */}
        <div className="grid grid-cols-2 gap-3 mt-6">
          <div className="bg-white bg-opacity-15 rounded-2xl p-3">
            <p className="text-2xl font-black">{totalUsers.toLocaleString()}</p>
            <p className="text-xs text-emerald-100">Total Users</p>
          </div>
          <div className="bg-white bg-opacity-15 rounded-2xl p-3">
            <div className="flex items-center justify-center gap-1.5 mb-0.5">
              <div className="w-2 h-2 bg-green-300 rounded-full animate-pulse"/>
              <p className="text-2xl font-black">{activeNow.toLocaleString()}</p>
            </div>
            <p className="text-xs text-emerald-100">Active Right Now</p>
          </div>
          <div className="bg-white bg-opacity-15 rounded-2xl p-3">
            <p className="text-2xl font-black">{BASE_USERS.uae.toLocaleString()}</p>
            <p className="text-xs text-emerald-100">UAE Members</p>
          </div>
          <div className="bg-white bg-opacity-15 rounded-2xl p-3">
            <p className="text-2xl font-black">{BASE_USERS.habitsToday.toLocaleString()}</p>
            <p className="text-xs text-emerald-100">Habits Today</p>
          </div>
        </div>
      </div>

      {/* Auth card */}
      <div className="flex-1 -mt-4 bg-white rounded-t-3xl px-6 pt-6 pb-10 shadow-xl">

        {/* Tabs */}
        <div className="flex gap-1 bg-gray-100 rounded-xl p-1 mb-5">
          {["login","signup"].map(m=>(
            <button key={m} onClick={()=>{setMode(m);setError("");}}
              className={`flex-1 py-2 rounded-lg text-sm font-bold capitalize transition-all
                ${mode===m?"bg-white text-gray-900 shadow-sm":"text-gray-400"}`}
            >{m==="login"?"Sign In":"Sign Up"}</button>
          ))}
        </div>

        {mode==="signup" && (
          <div className="mb-3">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-1 block">Full Name</label>
            <input value={name} onChange={e=>setName(e.target.value)}
              placeholder="Your name"
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-800 outline-none focus:border-emerald-400 transition-colors"
            />
          </div>
        )}

        <div className="mb-3">
          <label className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-1 block">Email</label>
          <input value={email} onChange={e=>setEmail(e.target.value)} type="email"
            placeholder="you@example.com"
            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-800 outline-none focus:border-emerald-400 transition-colors"
          />
        </div>

        <div className="mb-4">
          <label className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-1 block">Password</label>
          <div className="relative">
            <input value={password} onChange={e=>setPass(e.target.value)} type={showPass?"text":"password"}
              placeholder="••••••••"
              onKeyDown={e=>e.key==="Enter"&&(mode==="login"?handleLogin():handleSignup())}
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-800 outline-none focus:border-emerald-400 transition-colors pr-12"
            />
            <button onClick={()=>setShowP(!showPass)} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm">
              {showPass?"🙈":"👁️"}
            </button>
          </div>
        </div>

        {error && <p className="text-xs text-rose-600 bg-rose-50 border border-rose-100 rounded-xl px-3 py-2 mb-4">{error}</p>}

        <button onClick={mode==="login"?handleLogin:handleSignup} disabled={loading}
          className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3.5 rounded-xl text-sm transition-all shadow-sm disabled:opacity-60"
        >
          {loading ? "Please wait…" : mode==="login" ? "Sign In" : "Create Account"}
        </button>

        {/* Divider */}
        <div className="flex items-center gap-3 my-5">
          <div className="flex-1 h-px bg-gray-100"/><span className="text-xs text-gray-400 font-medium">Demo Accounts</span><div className="flex-1 h-px bg-gray-100"/>
        </div>

        {/* Demo accounts */}
        <div className="space-y-2">
          {DEMO_ACCOUNTS.filter(a=>a.email!=="admin@ecoshift.ae").map(acc=>(
            <button key={acc.email}
              onClick={()=>{ setEmail(acc.email); setPass(acc.password); }}
              className="w-full flex items-center gap-3 border border-gray-100 rounded-xl p-3 hover:border-emerald-200 hover:bg-emerald-50 transition-all text-left"
            >
              <div className="w-9 h-9 bg-gray-100 rounded-xl flex items-center justify-center text-xl flex-shrink-0">{acc.avatar}</div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold text-gray-800 leading-tight">{acc.name}</p>
                <p className="text-xs text-gray-400 truncate">{acc.email}</p>
              </div>
              <div className="text-right flex-shrink-0">
                <p className="text-xs font-bold text-emerald-600">Lv.{acc.level} · {acc.xp.toLocaleString()} XP</p>
                <p className="text-xs text-yellow-600 font-semibold">AED {acc.dhs.toFixed(2)}</p>
              </div>
            </button>
          ))}
          <p className="text-xs text-center text-gray-400 pt-1">Click any account to auto-fill, then tap Sign In</p>
        </div>
      </div>
    </div>
  );
}

// ─── TABS ─────────────────────────────────────────────────────────────────────

function TodayTab({ s, dispatch }) {
  const [tipOpen, setTipOpen] = useState(null);
  const [burst, setBurst]     = useState(null);
  const countdown = useCountdown();
  const todayChallenge = DAILY_CHALLENGES[new Date().getDay() % DAILY_CHALLENGES.length];
  const diffColor = { Easy:"bg-emerald-100 text-emerald-700", Medium:"bg-amber-100 text-amber-700", Hard:"bg-rose-100 text-rose-700" };
  const done = s.challengeDone[todayChallenge.id];
  const todayCount = HABITS.filter(h=>s.checked[h.id]).length;
  const toggle = (h) => { const was=s.checked[h.id]; dispatch({type:was?"UNCHECK":"CHECK",h}); if(!was){setBurst(h.id);setTimeout(()=>setBurst(null),1200);} };

  return (
    <div className="space-y-5 pb-4">
      {/* Challenge */}
      <div className="rounded-2xl overflow-hidden border border-gray-100 shadow-sm bg-white">
        <div className="bg-gradient-to-br from-emerald-500 to-teal-600 px-4 pt-4 pb-7">
          <div className="flex justify-between items-center mb-3">
            <span className="text-xs font-bold text-emerald-100 uppercase tracking-widest">Challenge of the Day</span>
            <span className="bg-white bg-opacity-20 text-white text-xs font-mono font-bold px-2 py-0.5 rounded-full">⏱ {countdown}</span>
          </div>
          <div className="flex gap-3">
            <div className="w-12 h-12 bg-white bg-opacity-20 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0">{todayChallenge.icon}</div>
            <div className="flex-1">
              <h3 className="text-white font-bold text-base">{todayChallenge.title}</h3>
              <p className="text-emerald-100 text-xs mt-1 leading-relaxed">{todayChallenge.desc}</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 mt-3">
            <Pill label={`+${todayChallenge.xp} XP`} className="bg-white bg-opacity-20 text-white"/>
            <DhsBadge amount={todayChallenge.dhs.toFixed(2)}/>
            <Pill label={`-${todayChallenge.co2} kg CO₂`} className="bg-white bg-opacity-20 text-white"/>
            <Pill label={todayChallenge.difficulty} className={diffColor[todayChallenge.difficulty]}/>
          </div>
          <div className="mt-3 bg-white bg-opacity-10 rounded-xl p-2.5">
            <p className="text-xs text-emerald-100 leading-relaxed">📌 <span className="font-semibold text-white">UAE Fact:</span> {todayChallenge.fact}</p>
          </div>
        </div>
        <div className="-mt-4 mx-4 mb-4">
          <button onClick={()=>dispatch({type:done?"UNDO_CHALLENGE":"DO_CHALLENGE",c:todayChallenge})}
            className={`w-full py-3 rounded-xl text-sm font-bold border transition-all shadow-sm
              ${done?"bg-gray-50 text-gray-400 border-gray-100":"bg-white text-emerald-600 border-emerald-200 hover:bg-emerald-50"}`}
          >{done?`✓ Completed — AED ${todayChallenge.dhs.toFixed(2)} earned!`:"Accept & Complete Challenge"}</button>
        </div>
      </div>

      {/* Habits header */}
      <div>
        <div className="flex justify-between items-center mb-2">
          <h2 className="text-sm font-bold text-gray-800">Daily Habits</h2>
          <span className="text-xs text-gray-400">{todayCount} / {HABITS.length}</span>
        </div>
        <Bar pct={(todayCount/HABITS.length)*100}/>
      </div>

      {/* Habits */}
      <div className="space-y-2">
        {HABITS.map(h=>{
          const isDone=!!s.checked[h.id]; const c=CAT[h.cat];
          return (
            <div key={h.id} className={`relative rounded-2xl border transition-all duration-200 cursor-pointer ${isDone?"bg-gray-50 border-gray-100":"bg-white border-gray-100 hover:border-emerald-200 hover:shadow-sm"}`} onClick={()=>toggle(h)}>
              {burst===h.id&&<div className="absolute -top-6 right-3 flex gap-1 pointer-events-none z-20"><span className="text-emerald-500 font-bold text-xs animate-bounce">+{h.xp} XP</span><span className="text-yellow-600 font-bold text-xs animate-bounce">+{h.dhs.toFixed(2)} AED</span></div>}
              <div className="flex items-center gap-3 p-3">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg flex-shrink-0 ${isDone?"bg-emerald-100 text-emerald-500":"bg-gray-50"}`}>{isDone?"✓":h.icon}</div>
                <div className="flex-1 min-w-0">
                  <p className={`text-sm font-medium leading-tight ${isDone?"line-through text-gray-400":"text-gray-800"}`}>{h.label}</p>
                  <div className="flex flex-wrap gap-1.5 mt-1">
                    <Pill label={c.label} className={c.color}/>
                    {!isDone&&<><Pill label={`+${h.xp} XP`} className="bg-emerald-50 text-emerald-600"/><DhsBadge amount={h.dhs.toFixed(2)}/></>}
                    {h.co2>0&&!isDone&&<span className="text-xs text-gray-400">-{h.co2} kg CO₂</span>}
                    {h.water>0&&!isDone&&<span className="text-xs text-gray-400">-{h.water} L</span>}
                  </div>
                </div>
                <button className="text-gray-300 hover:text-gray-500 text-base p-1 flex-shrink-0" onClick={e=>{e.stopPropagation();setTipOpen(tipOpen===h.id?null:h.id);}}>ℹ</button>
              </div>
              {tipOpen===h.id&&<div className="px-4 pb-3 -mt-1"><p className="text-xs text-gray-600 bg-gray-50 border border-gray-100 rounded-xl p-3 leading-relaxed">{h.tip}</p></div>}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function TasksTab({ s, dispatch }) {
  const [filter, setFilter] = useState("all");
  const cats = ["all","setup","habit","challenge","social","impact","learning"];
  const catLabel = { all:"All", setup:"Setup", habit:"Habits", challenge:"Challenge", social:"Social", impact:"Impact", learning:"Learn" };
  const catColor = { setup:"bg-violet-50 text-violet-700 border-violet-200", habit:"bg-emerald-50 text-emerald-700 border-emerald-200", challenge:"bg-orange-50 text-orange-700 border-orange-200", social:"bg-sky-50 text-sky-700 border-sky-200", impact:"bg-teal-50 text-teal-700 border-teal-200", learning:"bg-pink-50 text-pink-700 border-pink-200" };
  const filtered = filter==="all"?s.tasks:s.tasks.filter(t=>t.cat===filter);
  const pending = s.tasks.filter(t=>!t.done).reduce((a,t)=>a+t.dhs,0);
  const done = s.tasks.filter(t=>t.done).length;

  return (
    <div className="space-y-5 pb-4">
      <div className="grid grid-cols-3 gap-3">
        {[{v:`${done}/${s.tasks.length}`,l:"Completed",bg:"bg-emerald-50",t:"text-emerald-700"},{v:`AED ${pending.toFixed(0)}`,l:"Earnable",bg:"bg-yellow-50",t:"text-yellow-700"},{v:`${s.tasks.length-done}`,l:"Remaining",bg:"bg-gray-50",t:"text-gray-700"}].map(st=>(
          <div key={st.l} className={`${st.bg} rounded-2xl p-3 text-center border border-gray-100`}>
            <p className={`text-xl font-black ${st.t}`}>{st.v}</p>
            <p className="text-xs text-gray-500 font-medium mt-0.5">{st.l}</p>
          </div>
        ))}
      </div>
      <div className="flex gap-2 overflow-x-auto pb-0.5 -mx-1 px-1">
        {cats.map(c=><button key={c} onClick={()=>setFilter(c)} className={`flex-shrink-0 text-xs px-3 py-1.5 rounded-full font-semibold border transition-all ${filter===c?"bg-gray-900 text-white border-gray-900":"bg-white text-gray-500 border-gray-200 hover:border-gray-300"}`}>{catLabel[c]}</button>)}
      </div>
      <div className="space-y-2">
        {filtered.map(task=>(
          <div key={task.id} className={`rounded-2xl border p-4 transition-all ${task.done?"bg-gray-50 border-gray-100":"bg-white border-gray-100 hover:shadow-sm"}`}>
            <div className="flex gap-3">
              <button onClick={()=>dispatch({type:task.done?"UNTASK":"DOTASK",id:task.id})}
                className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 mt-0.5 transition-all ${task.done?"bg-emerald-500 border-emerald-500 text-white":"border-gray-300 hover:border-emerald-400"}`}>
                {task.done&&<span className="text-xs font-bold">✓</span>}
              </button>
              <div className="flex-1 min-w-0">
                <p className={`text-sm font-semibold leading-snug ${task.done?"line-through text-gray-400":"text-gray-800"}`}>{task.icon} {task.label}</p>
                <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">{task.desc}</p>
                <div className="flex flex-wrap gap-1.5 mt-2">
                  <Pill label={catLabel[task.cat]||task.cat} className={catColor[task.cat]||"bg-gray-100 text-gray-500 border-gray-200"}/>
                  <Pill label={`+${task.xp} XP`} className={task.done?"bg-gray-100 text-gray-400":"bg-emerald-50 text-emerald-600"}/>
                  <DhsBadge amount={task.dhs.toFixed(2)} dim={task.done}/>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="rounded-2xl border-2 border-dashed border-gray-200 p-4 text-center">
        <p className="text-sm text-gray-400 font-medium">More tasks unlock as you level up</p>
      </div>
    </div>
  );
}

function RewardsTab({ s, dispatch }) {
  const [filter,setFilter]=useState("all");
  const [justRedeemed,setJustRedeemed]=useState(null);
  const cats=["all",...new Set(REWARDS.map(r=>r.category))];
  const filtered=filter==="all"?REWARDS:REWARDS.filter(r=>r.category===filter);
  const handleRedeem=(r)=>{ if(s.dhs<r.cost||s.redeemed?.[r.id]) return; dispatch({type:"REDEEM",id:r.id}); setJustRedeemed(r.id); setTimeout(()=>setJustRedeemed(null),3000); };
  return (
    <div className="space-y-5 pb-4">
      <div className="bg-gradient-to-br from-yellow-400 to-amber-500 rounded-2xl p-5 text-white shadow-sm">
        <p className="text-xs font-bold uppercase tracking-widest opacity-80 mb-1">Verdiq Wallet</p>
        <div className="flex items-end justify-between">
          <div><p className="text-4xl font-black leading-none">AED {s.dhs.toFixed(2)}</p><p className="text-xs opacity-75 mt-1">earned through eco-actions</p></div>
          <span className="text-4xl">💰</span>
        </div>
        <div className="mt-4"><div className="flex justify-between text-xs opacity-75 mb-1"><span>Progress to AED 50</span><span>{Math.round((s.dhs/50)*100)}%</span></div><div className="w-full bg-white bg-opacity-30 rounded-full h-2 overflow-hidden"><div className="bg-white h-full rounded-full transition-all duration-500" style={{width:`${Math.min((s.dhs/50)*100,100)}%`}}/></div></div>
        <div className="mt-3 grid grid-cols-3 gap-2 text-center">
          <div><p className="text-base font-black">{Object.values(s.checked).filter(Boolean).length}</p><p className="text-xs opacity-70">Habits</p></div>
          <div><p className="text-base font-black">{Object.values(s.challengeDone).filter(Boolean).length}</p><p className="text-xs opacity-70">Challenges</p></div>
          <div><p className="text-base font-black">{s.tasks.filter(t=>t.done).length}</p><p className="text-xs opacity-70">Tasks</p></div>
        </div>
      </div>
      <div className="flex gap-2 overflow-x-auto pb-0.5 -mx-1 px-1">
        {cats.map(c=><button key={c} onClick={()=>setFilter(c)} className={`flex-shrink-0 text-xs px-3 py-1.5 rounded-full font-semibold border transition-all ${filter===c?"bg-gray-900 text-white border-gray-900":"bg-white text-gray-500 border-gray-200"}`}>{c==="all"?"All":c}</button>)}
      </div>
      <div className="space-y-3">
        {filtered.map(r=>{
          const canAfford=s.dhs>=r.cost; const isRedeemed=s.redeemed?.[r.id]; const just=justRedeemed===r.id;
          return (
            <div key={r.id} className={`bg-white rounded-2xl border p-4 shadow-sm ${isRedeemed?"opacity-60":""} ${just?"border-emerald-300 bg-emerald-50":"border-gray-100"}`}>
              {just&&<p className="text-xs font-bold text-emerald-600 text-center mb-2">✓ Redeemed! Check your email for the voucher.</p>}
              <div className="flex gap-3">
                <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0 border border-gray-100">{r.icon}</div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div><p className="text-sm font-bold text-gray-800">{r.title}</p><p className="text-xs text-gray-500">{r.partner}</p></div>
                    <div className="text-right flex-shrink-0"><p className="text-base font-black text-emerald-600">{r.value}</p><p className="text-xs text-gray-400">value</p></div>
                  </div>
                  <p className="text-xs text-gray-500 mt-1.5 leading-relaxed">{r.desc}</p>
                  <div className="flex items-center justify-between mt-3">
                    <div><p className="text-xs text-gray-400">Cost</p><p className="text-sm font-black text-yellow-600">AED {r.cost.toFixed(2)}</p></div>
                    <button onClick={()=>handleRedeem(r)} disabled={!canAfford||isRedeemed}
                      className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${isRedeemed?"bg-gray-100 text-gray-400 cursor-default":canAfford?"bg-emerald-500 text-white hover:bg-emerald-600 shadow-sm":"bg-gray-100 text-gray-400 cursor-not-allowed"}`}
                    >{isRedeemed?"Redeemed":canAfford?"Redeem Now":`Need AED ${(r.cost-s.dhs).toFixed(2)} more`}</button>
                  </div>
                  {!isRedeemed&&!canAfford&&<div className="mt-2"><Bar pct={(s.dhs/r.cost)*100} className="bg-amber-400" thin/><p className="text-xs text-gray-400 mt-1">{Math.round((s.dhs/r.cost)*100)}% there</p></div>}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function ImpactTab({ s }) {
  const stats=[
    {icon:"🌍",label:"CO₂ Prevented",val:`${s.co2.toFixed(1)} kg`,sub:`≈ not driving ${Math.round(s.co2*3.9)} km`,pct:(s.co2/50)*100,color:"bg-emerald-500"},
    {icon:"💧",label:"Water Saved",val:`${s.water} L`,sub:`≈ ${Math.round(s.water/50)} laundry loads`,pct:(s.water/3000)*100,color:"bg-sky-500"},
    {icon:"💰",label:"AED Earned",val:`${s.dhs.toFixed(2)}`,sub:"in eco-rewards",pct:(s.dhs/100)*100,color:"bg-amber-500"},
    {icon:"🔥",label:"Day Streak",val:`${s.streak} days`,sub:s.streak>=21?"Habit formed!":`${21-s.streak} days to autopilot`,pct:(s.streak/21)*100,color:"bg-orange-500"},
  ];
  const earnedBadges = BADGES.filter(b=>b.req(s));
  return (
    <div className="space-y-5 pb-4">
      <div className="grid grid-cols-2 gap-3">
        {stats.map(st=>(
          <div key={st.label} className="bg-white rounded-2xl border border-gray-100 p-4 shadow-sm">
            <span className="text-2xl">{st.icon}</span>
            <p className="text-xl font-black text-gray-900 mt-1">{st.val}</p>
            <Bar pct={st.pct} className={st.color}/>
            <p className="text-xs text-gray-400 mt-1.5">{st.sub}</p>
          </div>
        ))}
      </div>
      <div className="bg-white rounded-2xl border border-gray-100 p-4 shadow-sm">
        <h3 className="text-sm font-bold text-gray-800 mb-3">Category Breakdown</h3>
        <div className="space-y-3">
          {Object.entries(s.cat).filter(([,v])=>v>0).map(([key,count])=>{
            const meta=CAT[key]; const total=HABITS.filter(h=>h.cat===key).length;
            const catDhs=HABITS.filter(h=>h.cat===key&&s.checked[h.id]).reduce((a,h)=>a+h.dhs,0);
            return (
              <div key={key}>
                <div className="flex justify-between mb-1">
                  <div className="flex items-center gap-2"><div className={`w-2 h-2 rounded-full ${meta.dot}`}/><span className="text-xs font-medium text-gray-600">{meta.label}</span></div>
                  <div className="flex gap-2"><span className="text-xs text-yellow-600 font-bold">AED {catDhs.toFixed(2)}</span><span className="text-xs font-bold text-gray-700">{count} actions</span></div>
                </div>
                <Bar pct={(count/(total*3))*100} className={meta.dot} thin/>
              </div>
            );
          })}
          {Object.values(s.cat).every(v=>v===0)&&<p className="text-xs text-gray-400 text-center py-2">Complete habits to see your breakdown</p>}
        </div>
      </div>
      <div className="bg-white rounded-2xl border border-gray-100 p-4 shadow-sm">
        <div className="flex justify-between mb-3"><h3 className="text-sm font-bold text-gray-800">Badges</h3><span className="text-xs text-gray-400">{earnedBadges.length}/{BADGES.length}</span></div>
        <div className="grid grid-cols-5 gap-2">
          {BADGES.map(b=>{ const earned=b.req(s); return (
            <div key={b.id} title={`${b.label} — ${b.desc}`} className={`rounded-xl p-2 flex flex-col items-center gap-1 border ${earned?"bg-yellow-50 border-yellow-200":"bg-gray-50 border-gray-100 opacity-40"}`}>
              <span className="text-xl">{b.icon}</span><span className="text-xs text-center text-gray-600 font-medium leading-tight">{b.label}</span>
            </div>
          );})}
        </div>
      </div>
      <div className="bg-violet-50 border border-violet-100 rounded-2xl p-4">
        <p className="text-xs font-bold text-violet-700 mb-1">The Science Behind Your Streak</p>
        <p className="text-xs text-violet-600 leading-relaxed">Verdiq uses <strong>variable reward scheduling</strong> (AED prizes) and <strong>social proof</strong> (leaderboards) — the same psychology that makes habits stick permanently, not just while the app is open. Habits become automatic after <strong>21 days</strong>.</p>
      </div>
    </div>
  );
}

function CommunityTab({ s }) {
  const totalUsers = useLiveCount(BASE_USERS.total, 5000);
  const activeNow  = useLiveCount(BASE_USERS.active, 3000);
  const board = [...LEADERBOARD].map(e=>e.isYou?{...e,xp:s.xp,dhs:s.dhs}:e).sort((a,b)=>b.xp-a.xp);
  const myRank = board.findIndex(e=>e.isYou)+1;
  const weekChallenges=[
    {icon:"🥦",name:"Meat-Free Monday",participants:247,target:1900,current:1284,unit:"plant-based meals",prize:"AED 500 community pot"},
    {icon:"🚲",name:"Cycle September",participants:89,target:500,current:312,unit:"car trips avoided",prize:"AED 200 top contributor"},
    {icon:"💧",name:"5-Min Shower Week",participants:163,target:1000,current:891,unit:"showers logged",prize:"AED 100 draw entry"},
  ];
  return (
    <div className="space-y-5 pb-4">
      {/* Live platform stats */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-4 text-center">
          <p className="text-2xl font-black text-emerald-700">{totalUsers.toLocaleString()}</p>
          <p className="text-xs text-emerald-600 font-semibold">Total Members</p>
          <p className="text-xs text-gray-400 mt-0.5">across UAE & beyond</p>
        </div>
        <div className="bg-sky-50 border border-sky-100 rounded-2xl p-4 text-center">
          <div className="flex items-center justify-center gap-1.5 mb-0.5">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"/>
            <p className="text-2xl font-black text-sky-700">{activeNow.toLocaleString()}</p>
          </div>
          <p className="text-xs text-sky-600 font-semibold">Active Right Now</p>
          <p className="text-xs text-gray-400 mt-0.5">tracking habits live</p>
        </div>
        <div className="bg-amber-50 border border-amber-100 rounded-2xl p-4 text-center">
          <p className="text-2xl font-black text-amber-700">{BASE_USERS.uae.toLocaleString()}</p>
          <p className="text-xs text-amber-600 font-semibold">UAE Members</p>
          <p className="text-xs text-gray-400 mt-0.5">Dubai, Abu Dhabi & more</p>
        </div>
        <div className="bg-violet-50 border border-violet-100 rounded-2xl p-4 text-center">
          <p className="text-2xl font-black text-violet-700">{BASE_USERS.habitsToday.toLocaleString()}</p>
          <p className="text-xs text-violet-600 font-semibold">Habits Today</p>
          <p className="text-xs text-gray-400 mt-0.5">logged community-wide</p>
        </div>
      </div>

      {/* Your rank */}
      <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-5 text-white">
        <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-1">Your Neighbourhood Rank</p>
        <div className="flex items-end justify-between">
          <div><p className="text-5xl font-black leading-none">#{myRank}</p><p className="text-gray-400 text-sm mt-1">of {board.length} neighbours</p></div>
          <div className="text-right"><p className="text-2xl font-black text-emerald-400">{s.xp.toLocaleString()} XP</p><p className="text-yellow-400 font-bold text-sm">AED {s.dhs.toFixed(2)} earned</p></div>
        </div>
      </div>

      {/* Leaderboard */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="px-4 py-3 border-b border-gray-50 flex justify-between">
          <h3 className="text-sm font-bold text-gray-800">Leaderboard</h3>
          <span className="text-xs text-gray-400">Monthly</span>
        </div>
        <div className="divide-y divide-gray-50">
          {board.map((p,i)=>(
            <div key={p.name} className={`flex items-center gap-3 px-4 py-3 ${p.isYou?"bg-emerald-50":""}`}>
              <div className="w-7 text-center">{i===0?"🥇":i===1?"🥈":i===2?"🥉":<span className="text-xs text-gray-400 font-bold">{i+1}</span>}</div>
              <span className="text-xl">{p.avatar}</span>
              <div className="flex-1 min-w-0">
                <p className={`text-sm font-medium ${p.isYou?"text-emerald-700 font-bold":"text-gray-700"}`}>{p.name}{p.isYou?" (You)":""}</p>
                <p className="text-xs text-gray-400">{p.city}</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-bold text-gray-900">{p.xp.toLocaleString()} XP</p>
                <p className="text-xs text-yellow-600 font-semibold">AED {typeof p.dhs==="number"&&p.dhs%1!==0?p.dhs.toFixed(2):p.dhs}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Group challenges */}
      <div>
        <h3 className="text-sm font-bold text-gray-800 mb-3">Active Group Challenges</h3>
        <div className="space-y-3">
          {weekChallenges.map(c=>(
            <div key={c.name} className="bg-white rounded-2xl border border-gray-100 p-4 shadow-sm">
              <div className="flex items-start gap-3 mb-3">
                <span className="text-2xl">{c.icon}</span>
                <div className="flex-1"><p className="text-sm font-bold text-gray-800">{c.name}</p><p className="text-xs text-gray-400">{c.participants} participants</p><p className="text-xs text-yellow-600 font-semibold mt-0.5">🏆 {c.prize}</p></div>
                <button className="bg-emerald-500 text-white text-xs font-bold px-3 py-1.5 rounded-full hover:bg-emerald-600 transition-colors">Join</button>
              </div>
              <Bar pct={(c.current/c.target)*100}/>
              <div className="flex justify-between text-xs text-gray-400 mt-1.5"><span>{c.current.toLocaleString()} {c.unit}</span><span>Goal: {c.target.toLocaleString()}</span></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── ROOT ─────────────────────────────────────────────────────────────────────

const INIT = { checked:{}, challengeDone:{}, redeemed:{}, tasks:TASKS, co2:12.4, water:310, totalDone:18, cat:{food:4,transport:5,energy:6,water:3,shopping:2} };

const MAIN_TABS = [
  {id:"today",    icon:"🌿", label:"Today"   },
  {id:"tasks",    icon:"✅", label:"Tasks"   },
  {id:"rewards",  icon:"💰", label:"Rewards" },
  {id:"impact",   icon:"🌍", label:"Impact"  },
  {id:"community",icon:"👥", label:"Squad"   },
];

export default function Verdiq() {
  const [user, setUser]       = useState(null);   // null = not logged in
  const [s, setS]             = useState(INIT);
  const [tab, setTab]         = useState("today");
  const [nudge, setNudge]     = useState(null);
  const [nudgeIdx, setNudgeIdx] = useState(0);

  const dispatch = (action) => setS(prev => reducer(prev, action));

  const handleLogin = (acc) => {
    setUser(acc);
    setS(prev => ({ ...prev, xp: acc.xp, dhs: acc.dhs, streak: acc.streak }));
    setTimeout(() => setNudge(NUDGES[0]), 1500);
  };

  const handleLogout = () => { setUser(null); setS(INIT); setTab("today"); };

  const fireNudge = () => { const next=NUDGES[(nudgeIdx+1)%NUDGES.length]; setNudgeIdx(i=>(i+1)%NUDGES.length); setNudge(next); };

  if (!user) return <LoginScreen onLogin={handleLogin}/>;

  const lvl = getLevel(s.xp);
  const earnedBadges = BADGES.filter(b=>b.req(s)).length;

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <NudgeToast nudge={nudge} onDismiss={()=>setNudge(null)}/>

      {/* Header */}
      <div className="bg-white border-b border-gray-100 sticky top-0 z-40">
        <div className="max-w-md mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <VerdiqLogo size={34} />
              <div className="w-px h-7 bg-gray-100 mx-0.5" />
              <div className="w-8 h-8 rounded-xl flex items-center justify-center bg-gray-100 text-lg">{user.avatar}</div>
              <div>
                <h1 className="text-sm font-black text-gray-900 leading-tight">{user.name}</h1>
                <p className="text-xs text-gray-400 leading-tight">{user.city} · {lvl.title}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="bg-yellow-50 border border-yellow-200 rounded-xl px-2.5 py-1.5 flex items-center gap-1">
                <span className="text-sm">💰</span>
                <span className="text-sm font-black text-yellow-700">AED {s.dhs.toFixed(2)}</span>
              </div>
              <button onClick={fireNudge} className="w-8 h-8 bg-gray-100 rounded-xl flex items-center justify-center hover:bg-gray-200 transition-colors" title="Get nudge">💬</button>
              <button onClick={handleLogout} className="w-8 h-8 bg-gray-100 rounded-xl flex items-center justify-center text-xs font-bold text-gray-500 hover:bg-gray-200 transition-colors" title="Sign out">↩</button>
            </div>
          </div>

          {/* XP bar */}
          <div className="mt-3 flex items-center gap-3">
            <div className="w-7 h-7 bg-emerald-500 rounded-full flex items-center justify-center text-white text-xs font-black flex-shrink-0">{lvl.level}</div>
            <div className="flex-1">
              <div className="flex justify-between mb-1">
                <span className="text-xs font-bold text-gray-700">{lvl.title}</span>
                <span className="text-xs font-bold text-emerald-600">{s.xp.toLocaleString()} XP{lvl.next?` / ${lvl.next.min.toLocaleString()}`:""}</span>
              </div>
              <Bar pct={lvl.pct} thin/>
            </div>
            <div className="text-xs text-gray-400 font-medium flex-shrink-0 flex items-center gap-1">
              <span>🔥</span><span className="font-black text-orange-600">{s.streak}</span>
              <span className="ml-1">{earnedBadges}/{BADGES.length}🏅</span>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-md mx-auto px-4 pt-4 pb-24">
        {tab==="today"     && <TodayTab     s={s} dispatch={dispatch}/>}
        {tab==="tasks"     && <TasksTab     s={s} dispatch={dispatch}/>}
        {tab==="rewards"   && <RewardsTab   s={s} dispatch={dispatch}/>}
        {tab==="impact"    && <ImpactTab    s={s}/>}
        {tab==="community" && <CommunityTab s={s}/>}
      </div>

      {/* Bottom nav */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 z-40">
        <div className="max-w-md mx-auto flex">
          {MAIN_TABS.map(t=>(
            <button key={t.id} onClick={()=>setTab(t.id)}
              className={`flex-1 flex flex-col items-center gap-0.5 py-2.5 transition-all ${tab===t.id?"text-emerald-600":"text-gray-400 hover:text-gray-600"}`}>
              <span className="text-lg leading-none">{t.icon}</span>
              <span className={`text-xs font-semibold ${tab===t.id?"text-emerald-600":"text-gray-400"}`}>{t.label}</span>
              {tab===t.id&&<div className="w-1 h-1 rounded-full bg-emerald-500"/>}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
