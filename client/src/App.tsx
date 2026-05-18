import { useEffect, useMemo, useState } from 'react';
import { io } from 'socket.io-client';
import { AnimatePresence, motion } from 'framer-motion';
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { BatteryCharging, Bell, Boxes, Calculator, CalendarCheck, ChartNoAxesCombined, ChevronRight, CreditCard, Download, Eye, EyeOff, Factory, FileText, Gauge, Home, KeyRound, Lightbulb, LogOut, MapPin, Moon, PackageCheck, PlugZap, Search, Settings, ShieldCheck, ShoppingCart, Sparkles, Sun, Truck, Users, Warehouse, Wrench, Zap } from 'lucide-react';
import { createRoot } from 'react-dom/client';
import './styles.css';

type User = { id: string; name: string; role: string; email: string };
type KPI = { label: string; value: string; change: string; tone: string };
type Data = any;
const API = 'http://localhost:5000/api';
const COLORS = ['#facc15', '#22c55e', '#38bdf8', '#f97316', '#0f172a'];
const nav = [
  ['Dashboard', Home], ['Products', PlugZap], ['Solar Inventory', Warehouse], ['Orders', ShoppingCart], ['Dealers', Users], ['Installations', Wrench], ['Warranty', ShieldCheck], ['Quotations', Calculator], ['Customers', Factory], ['Analytics', Gauge], ['Settings', Settings]
] as const;

function Login({ onLogin }: { onLogin: (u: User) => void }) {
  const [email, setEmail] = useState('admin@solarshop.ai');
  const [password, setPassword] = useState('password123');
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  async function submit(e: React.FormEvent) {
    e.preventDefault(); setLoading(true); setError('');
    try {
      const res = await fetch(`${API}/auth/login`, { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ email, password }) });
      const json = await res.json();
      if (!res.ok) throw new Error(json.message || 'Login failed');
      localStorage.setItem('solarshop-user', JSON.stringify(json.user));
      localStorage.setItem('solarshop-token', json.accessToken || json.token);
      onLogin(json.user);
    } catch (err) { setError(err instanceof Error ? err.message : 'Login failed'); }
    finally { setLoading(false); }
  }
  return <main className="login-shell">
    <div className="sun-orbit"><span/><span/><span/></div>
    <motion.section className="login-copy" initial={{opacity:0,y:20}} animate={{opacity:1,y:0}}>
      <span className="brand"><Sun size={20}/> SolarShop Admin</span>
      <h1>Renewable Energy Commerce Control Center</h1>
      <p>Manage solar panels, inverters, batteries, dealer orders, warranties, installations, quotations, and clean-energy sales analytics from one professional dashboard.</p>
      <div className="energy-strip"><b>428K<span>Revenue</span></b><b>214<span>Installations</span></b><b>98%<span>Dealer score</span></b></div>
    </motion.section>
    <motion.form className="login-card" onSubmit={submit} initial={{opacity:0,scale:.96}} animate={{opacity:1,scale:1}}>
      <div className="login-title"><div><Zap/></div><div><h2>Sign in to SolarShop</h2><p>Use demo credentials to explore the admin system.</p></div></div>
      <label>Email address</label>
      <div className="input-wrap"><KeyRound size={18}/><input value={email} onChange={e=>setEmail(e.target.value)} /></div>
      <label>Password</label>
      <div className="input-wrap"><ShieldCheck size={18}/><input type={show ? 'text' : 'password'} value={password} onChange={e=>setPassword(e.target.value)} /><button type="button" className="eye" onClick={()=>setShow(!show)}>{show ? <EyeOff size={19}/> : <Eye size={19}/>}</button></div>
      {error && <div className="error">{error}</div>}
      <button className="login-btn" disabled={loading}>{loading ? 'Opening solar dashboard...' : 'Enter Solar Dashboard'} <ChevronRight size={18}/></button>
      <div className="demo-box"><b>Admin:</b> admin@solarshop.ai / password123<br/><b>Sales:</b> sales@solarshop.ai / password123<br/><b>Inventory:</b> inventory@solarshop.ai / password123<br/><b>Technician:</b> technician@solarshop.ai / password123<br/><b>Dealer:</b> dealer@solarshop.ai / password123</div>
    </motion.form>
  </main>
}
function App(){
 const [user,setUser]=useState<User|null>(()=>JSON.parse(localStorage.getItem('solarshop-user')||'null'));
 const [data,setData]=useState<Data|null>(null); const [active,setActive]=useState('Dashboard'); const [query,setQuery]=useState(''); const [dark,setDark]=useState(true); const [alerts,setAlerts]=useState<any[]>([]);
 useEffect(()=>{document.body.dataset.theme=dark?'dark':'light'},[dark]);
 async function load(){ const r=await fetch(`${API}/dashboard`); setData(await r.json()); }
 useEffect(()=>{ load().catch(console.error); const s=io('http://localhost:5000'); s.on('solar-alert',(a:any)=>setAlerts(p=>[a,...p].slice(0,4))); return()=>{s.disconnect()} },[]);
 const searchItems=useMemo(()=> data ? [...data.products,...data.orders,...data.dealers,...data.installations,...data.warranty,...data.customers].filter((x:any)=>JSON.stringify(x).toLowerCase().includes(query.toLowerCase())).slice(0,10) : [], [data,query]);
 if(!user) return <Login onLogin={setUser}/>; if(!data) return <div className="loading"><Sun/> Loading SolarShop...</div>;
 const logout=()=>{localStorage.removeItem('solarshop-user');localStorage.removeItem('solarshop-token');setUser(null)};
 return <div className="app">
  <aside className="sidebar">
    <div className="logo"><div><Sun/></div><span>SolarShop</span></div>
    <nav>{nav.map(([n,Icon])=><button key={n} className={active===n?'active':''} onClick={()=>setActive(n)}><Icon size={18}/><span>{n}</span></button>)}</nav>
    <div className="side-bottom"><button className="theme" onClick={()=>setDark(!dark)}>{dark?<Sun/>:<Moon/>}<span>{dark?'Light mode':'Dark mode'}</span></button><div className="profile"><div>{user.name[0]}</div><b>{user.name}</b><span>{user.role}</span></div><button className="logout" onClick={logout}><LogOut size={17}/> Logout</button></div>
  </aside>
  <main className="content">
    <header className="topbar"><div><span className="eyebrow">Renewable Energy Operations</span><h1>{active}</h1><p>Solar products, dealer orders, installation workflow, warranty, and clean-energy sales intelligence.</p></div><div className="top-actions"><div className="search"><Search size={17}/><input placeholder="Search products, dealers, orders..." value={query} onChange={e=>setQuery(e.target.value)}/></div><a className="small-btn" href={`${API}/docs`} target="_blank"><FileText size={17}/> API Docs</a><button className="small-btn"><Download size={17}/> Export</button><button className="notify"><Bell size={18}/>{alerts.length}</button></div></header>
    {query && <div className="search-results">{searchItems.map((x:any,i:number)=><span key={i}>{x.name||x.id||x.customer||x.serial}</span>)}</div>}
    <Page active={active} data={data}/>
  </main>
  <AnimatePresence>{alerts[0]&&<motion.div className="toast" initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} exit={{opacity:0}}><Lightbulb size={18}/><div><b>{alerts[0].title}</b><p>{alerts[0].body}</p></div></motion.div>}</AnimatePresence>
 </div>
}
function Page({active,data}:{active:string;data:Data}){ const pages:any={Dashboard:<Dashboard data={data}/>,Products:<Products data={data}/>, 'Solar Inventory':<Inventory data={data}/>, Orders:<Orders data={data}/>, Dealers:<Dealers data={data}/>, Installations:<Installations data={data}/>, Warranty:<Warranty data={data}/>, Quotations:<Quotations data={data}/>, Customers:<Customers data={data}/>, Analytics:<Analytics data={data}/>, Settings:<SettingsPage/>}; return pages[active]||<Dashboard data={data}/> }
function Dashboard({data}:{data:Data}){return <><section className="kpis">{data.analytics.kpis.map((k:KPI,i:number)=><motion.div className="card kpi" key={k.label} initial={{opacity:0,y:14}} animate={{opacity:1,y:0}} transition={{delay:i*.05}}><span>{k.label}</span><h2>{k.value}</h2><b className={k.tone}>{k.change}</b></motion.div>)}</section><section className="grid"><ChartCard title="Revenue and orders trend"><ResponsiveContainer height={300}><AreaChart data={data.analytics.revenue}><defs><linearGradient id="rev" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#facc15" stopOpacity={.55}/><stop offset="1" stopColor="#facc15" stopOpacity={.02}/></linearGradient></defs><CartesianGrid strokeDasharray="3 3" stroke="var(--grid)"/><XAxis dataKey="month" stroke="var(--muted)"/><YAxis stroke="var(--muted)"/><Tooltip contentStyle={tip}/><Area type="monotone" dataKey="revenue" stroke="#facc15" fill="url(#rev)" strokeWidth={3}/><Bar dataKey="orders" fill="#22c55e" radius={[8,8,0,0]}/></AreaChart></ResponsiveContainer></ChartCard><ChartCard title="Product category share"><ResponsiveContainer height={300}><PieChart><Pie data={data.analytics.categoryShare} dataKey="value" nameKey="name" innerRadius={70} outerRadius={105}>{data.analytics.categoryShare.map((_:any,i:number)=><Cell key={i} fill={COLORS[i%COLORS.length]}/>)}</Pie><Tooltip contentStyle={tip}/></PieChart></ResponsiveContainer></ChartCard></section><section className="feature-grid"><Feature icon={<Zap/>} title="Solar package sales" text="Panels, inverters, batteries, controllers, and PV accessories in one admin flow."/><Feature icon={<Wrench/>} title="Installation workflow" text="Track site survey, material readiness, technician assignment, and completion."/><Feature icon={<ShieldCheck/>} title="Warranty intelligence" text="Serial-number claim flow with technician review and priority status."/><Feature icon={<Calculator/>} title="Quotation engine" text="Estimate system size, battery backup, monthly savings, and proposal value."/></section></>}
const tip={background:'var(--panel)',border:'1px solid var(--border)',borderRadius:14,color:'var(--text)'};
function Products({data}:{data:Data}){return <><SectionIntro tag="Solar Catalog" title="Products" text="Manage panels, hybrid inverters, lithium batteries, controllers, and PV accessories."/><section className="products">{data.products.map((p:any)=><div className="product-card" key={p.id}><div className="solar-icon"><PlugZap/></div><b>{p.name}</b><span>{p.brand} • {p.category} • {p.wattage}</span><div><strong>${p.price}</strong><em>{p.status}</em></div><p>{p.warranty}</p></div>)}</section></>}
function Inventory({data}:{data:Data}){return <><SectionIntro tag="Warehouse Energy Flow" title="Solar Inventory" text="Monitor SKU availability, reserved stock, reorder levels, and warehouse movement."/><Panel title="Stock monitor" icon={<Warehouse/>}>{data.inventory.map((x:any)=><Row key={x.sku} a={x.sku} b={`${x.warehouse} • Reserved ${x.reserved} • Reorder ${x.reorder}`} c={x.status} d={`${x.available} units`}/>)}</Panel></>}
function Orders({data}:{data:Data}){return <><SectionIntro tag="Solar Commerce" title="Orders" text="Track dealer/customer orders, payment state, shipment status, and package delivery."/><Panel title="Recent solar orders" icon={<ShoppingCart/>}>{data.orders.map((o:any)=><Row key={o.id} a={o.id} b={`${o.customer} • ${o.item} • ${o.delivery}`} c={o.status} d={`$${o.amount.toLocaleString()}`}/>)}</Panel></>}
function Dealers({data}:{data:Data}){return <><SectionIntro tag="Dealer Network" title="Dealers" text="Manage solar dealers, regional sales, credit status, and performance score."/><section className="cards4">{data.dealers.map((d:any)=><MiniCard key={d.name} title={d.name} value={`${d.score}%`} sub={`${d.region} • ${d.tier} • ${d.credit}`} icon={<Users/>}/>)}</section></>}
function Installations({data}:{data:Data}){return <><SectionIntro tag="Field Service" title="Installations" text="Coordinate rooftop, commercial, and hybrid system installations with technicians."/><Panel title="Installation pipeline" icon={<Wrench/>}>{data.installations.map((i:any)=><Row key={i.id} a={i.id} b={`${i.customer} • ${i.system} • ${i.site}`} c={i.status} d={i.date}/>)}</Panel></>}
function Warranty({data}:{data:Data}){return <><SectionIntro tag="Service & Claims" title="Warranty" text="Review serial-number claims, product warranty status, priority, and technician reports."/><Panel title="Warranty claims" icon={<ShieldCheck/>}>{data.warranty.map((w:any)=><Row key={w.id} a={w.id} b={`${w.serial} • ${w.product} • ${w.customer}`} c={w.status} d={w.priority}/>)}</Panel></>}
function Quotations({data}:{data:Data}){return <><SectionIntro tag="Proposal Desk" title="Quotations" text="Prepare solar package quotations, system size recommendations, and savings estimates."/><Panel title="Quotation requests" icon={<Calculator/>}>{data.quotations.map((q:any)=><Row key={q.id} a={q.id} b={`${q.client} • ${q.system} • ${q.savings}`} c={q.status} d={`$${q.value.toLocaleString()}`}/>)}</Panel><div className="quote-box"><b>Quick estimator</b><span>5kW Hybrid Home System • 10 panels • 20kWh backup • Estimated proposal: $5,430</span></div></>}
function Customers({data}:{data:Data}){return <><SectionIntro tag="CRM" title="Customers" text="Manage residential, commercial, agriculture, and hospitality solar customers."/><section className="cards4">{data.customers.map((c:any)=><MiniCard key={c.name} title={c.name} value={`$${c.value.toLocaleString()}`} sub={`${c.type} • ${c.orders} orders • ${c.status}`} icon={<Factory/>}/>)}</section></>}
function Analytics({data}:{data:Data}){return <><SectionIntro tag="Solar Intelligence" title="Analytics" text="Analyze revenue, stock forecast, warranty trend, and category contribution."/><section className="grid"><ChartCard title="Stock vs forecast"><ResponsiveContainer height={285}><BarChart data={data.analytics.stockForecast}><CartesianGrid strokeDasharray="3 3" stroke="var(--grid)"/><XAxis dataKey="name" stroke="var(--muted)"/><YAxis stroke="var(--muted)"/><Tooltip contentStyle={tip}/><Bar dataKey="stock" fill="#38bdf8" radius={[8,8,0,0]}/><Bar dataKey="forecast" fill="#f97316" radius={[8,8,0,0]}/></BarChart></ResponsiveContainer></ChartCard><ChartCard title="Warranty claim trend"><ResponsiveContainer height={285}><AreaChart data={data.analytics.warrantyTrend}><CartesianGrid strokeDasharray="3 3" stroke="var(--grid)"/><XAxis dataKey="month" stroke="var(--muted)"/><YAxis stroke="var(--muted)"/><Tooltip contentStyle={tip}/><Area dataKey="claims" stroke="#22c55e" fill="#22c55e33" strokeWidth={3}/></AreaChart></ResponsiveContainer></ChartCard></section></>}
function SettingsPage(){return <><SectionIntro tag="System Configuration" title="Settings" text="Configure roles, warehouses, quotation defaults, warranty terms, and deployment settings."/><section className="feature-grid"><Feature icon={<ShieldCheck/>} title="RBAC roles" text="Admin, Sales, Inventory, Technician, Dealer Manager, and Support-ready structure."/><Feature icon={<MapPin/>} title="Installation zones" text="Configure city-wise installation coverage and technician assignment rules."/><Feature icon={<BatteryCharging/>} title="Warranty rules" text="Set inverter, battery, and panel warranty durations and claim requirements."/><Feature icon={<ChartNoAxesCombined/>} title="Deployment" text="Production, Docker, cloud database, and API documentation placeholders included."/></section></>}
function SectionIntro({tag,title,text}:{tag:string;title:string;text:string}){return <div className="section-intro"><span className="eyebrow">{tag}</span><h2>{title}</h2><p>{text}</p></div>}
function ChartCard({title,children}:{title:string;children:React.ReactNode}){return <div className="card chart-card"><div className="section-title"><h3>{title}</h3><span>Live demo data</span></div>{children}</div>}
function Panel({title,icon,children}:{title:string;icon:React.ReactNode;children:React.ReactNode}){return <div className="card panel"><div className="section-title"><h3>{icon}{title}</h3><span>Solar operations</span></div>{children}</div>}
function Row({a,b,c,d}:{a:string;b:string;c:string;d:string}){return <div className="row"><div><b>{a}</b><span>{b}</span></div><em>{c}</em><strong>{d}</strong></div>}
function Feature({icon,title,text}:{icon:React.ReactNode;title:string;text:string}){return <div className="feature-card">{icon}<div><b>{title}</b><span>{text}</span></div></div>}
function MiniCard({title,value,sub,icon}:{title:string;value:string;sub:string;icon:React.ReactNode}){return <div className="card mini-card"><div>{icon}<b>{title}</b></div><h3>{value}</h3><span>{sub}</span></div>}

createRoot(document.getElementById('root')!).render(<App/>);
