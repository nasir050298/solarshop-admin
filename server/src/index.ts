import express from 'express';
import cors from 'cors';
import { createServer } from 'http';
import { Server } from 'socket.io';

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, { cors: { origin: '*' } });
app.use(cors());
app.use(express.json());

const users = [
  { id:'u1', name:'Ayaan Rahman', role:'Admin', email:'admin@solarshop.ai', password:'password123' },
  { id:'u2', name:'Maya Chen', role:'Sales Manager', email:'sales@solarshop.ai', password:'password123' },
  { id:'u3', name:'Imran Hossain', role:'Inventory Manager', email:'inventory@solarshop.ai', password:'password123' },
  { id:'u4', name:'Noah Wilson', role:'Technician', email:'technician@solarshop.ai', password:'password123' },
  { id:'u5', name:'Sara Khan', role:'Dealer Manager', email:'dealer@solarshop.ai', password:'password123' }
];

const data = {
  analytics: {
    kpis: [
      { label:'Monthly Revenue', value:'$428K', change:'+18.4%', tone:'good' },
      { label:'Solar Orders', value:'1,246', change:'+11.2%', tone:'good' },
      { label:'Installation Requests', value:'214', change:'+7.8%', tone:'good' },
      { label:'Warranty Claims', value:'32', change:'-4.1%', tone:'warn' }
    ],
    revenue: [
      { month:'Jan', revenue:210, orders:540 },{ month:'Feb', revenue:238, orders:612 },{ month:'Mar', revenue:281, orders:690 },{ month:'Apr', revenue:315, orders:790 },{ month:'May', revenue:392, orders:1040 },{ month:'Jun', revenue:428, orders:1246 }
    ],
    categoryShare: [
      { name:'Panels', value:38 },{ name:'Inverters', value:25 },{ name:'Batteries', value:22 },{ name:'Controllers', value:8 },{ name:'Accessories', value:7 }
    ],
    stockForecast: [
      { name:'Panels', stock:420, forecast:310 },{ name:'Inverters', stock:146, forecast:120 },{ name:'Batteries', stock:96, forecast:70 },{ name:'Controllers', stock:188, forecast:150 },{ name:'Cables', stock:720, forecast:590 }
    ],
    warrantyTrend: [
      { month:'Jan', claims:18 },{ month:'Feb', claims:24 },{ month:'Mar', claims:22 },{ month:'Apr', claims:37 },{ month:'May', claims:30 },{ month:'Jun', claims:32 }
    ],
    alerts: [
      { title:'Low inverter stock', body:'5kW hybrid inverter stock below reorder level.' },
      { title:'Installation schedule update', body:'12 rooftop installations assigned for tomorrow.' },
      { title:'Warranty review needed', body:'Battery serial claim awaiting technician report.' }
    ]
  },
  products: [
    { id:'P-1001', name:'Mono PERC Solar Panel 550W', category:'Solar Panel', wattage:'550W', brand:'SunPeak', price:168, stock:280, status:'Live', warranty:'12 years product / 25 years output' },
    { id:'P-1002', name:'Hybrid Solar Inverter 5kW', category:'Inverter', wattage:'5kW', brand:'VoltEdge', price:720, stock:18, status:'Low Stock', warranty:'5 years' },
    { id:'P-1003', name:'Lithium Battery 51.2V 100Ah', category:'Battery', wattage:'5.12kWh', brand:'PowerCell', price:1180, stock:36, status:'Live', warranty:'7 years' },
    { id:'P-1004', name:'MPPT Charge Controller 60A', category:'Controller', wattage:'60A', brand:'SolarCore', price:148, stock:94, status:'Live', warranty:'2 years' },
    { id:'P-1005', name:'PV Cable 6mm² Roll', category:'Accessory', wattage:'100m', brand:'BrightWire', price:92, stock:230, status:'Live', warranty:'1 year' }
  ],
  inventory: [
    { sku:'SP-550-MONO', warehouse:'Dhaka Solar Hub', available:280, reserved:64, reorder:120, status:'Healthy' },
    { sku:'INV-HYB-5KW', warehouse:'Chattogram Depot', available:18, reserved:13, reorder:45, status:'Low Stock' },
    { sku:'BAT-LFP-5K', warehouse:'Dhaka Solar Hub', available:36, reserved:17, reorder:50, status:'Reorder Soon' },
    { sku:'MPPT-60A', warehouse:'Sylhet Store', available:94, reserved:22, reorder:40, status:'Healthy' }
  ],
  orders: [
    { id:'#SO-20391', customer:'Green Home BD', item:'10kW Rooftop Package', amount:8420, status:'Processing', payment:'Paid', delivery:'Pickup scheduled', date:'2026-05-14' },
    { id:'#SO-20392', customer:'Rahman Electronics', item:'20 × 550W Panels', amount:3360, status:'Shipped', payment:'Paid', delivery:'Courier dispatched', date:'2026-05-15' },
    { id:'#SO-20393', customer:'Solar Dealer Point', item:'5kW Inverter Bundle', amount:6200, status:'Pending Payment', payment:'Partial', delivery:'Awaiting payment', date:'2026-05-16' },
    { id:'#SO-20394', customer:'EcoFarm Energy', item:'Battery + Controller', amount:2480, status:'Delivered', payment:'Paid', delivery:'Delivered', date:'2026-05-17' }
  ],
  dealers: [
    { name:'NorthSun Energy', region:'Rangpur', tier:'Gold', monthlySales:64200, credit:'Good', score:95 },
    { name:'EcoVolt Traders', region:'Dhaka', tier:'Platinum', monthlySales:112900, credit:'Excellent', score:98 },
    { name:'Sunrise Solar Hub', region:'Chattogram', tier:'Silver', monthlySales:38400, credit:'Watch', score:82 },
    { name:'GreenGrid Supply', region:'Khulna', tier:'Gold', monthlySales:57800, credit:'Good', score:91 }
  ],
  installations: [
    { id:'INS-501', customer:'Green Home BD', system:'10kW Rooftop', site:'Uttara, Dhaka', technician:'Noah Wilson', date:'2026-05-20', status:'Scheduled' },
    { id:'INS-502', customer:'EcoFarm Energy', system:'5kW Hybrid', site:'Mymensingh', technician:'Arif Hasan', date:'2026-05-21', status:'Site Survey' },
    { id:'INS-503', customer:'Bay Resort', system:'30kW Grid-tie', site:'Cox’s Bazar', technician:'Team South', date:'2026-05-22', status:'Materials Ready' }
  ],
  warranty: [
    { id:'WR-8101', serial:'INV5K-23-7782', product:'Hybrid Inverter 5kW', customer:'Rahman Electronics', status:'Technician Review', priority:'High' },
    { id:'WR-8102', serial:'BATLFP-51-4420', product:'Lithium Battery 100Ah', customer:'EcoFarm Energy', status:'Document Pending', priority:'Medium' },
    { id:'WR-8103', serial:'PV550-88-2131', product:'Solar Panel 550W', customer:'NorthSun Energy', status:'Approved', priority:'Low' }
  ],
  quotations: [
    { id:'QT-701', client:'Apex Garments', system:'50kW Industrial Solar', value:41200, status:'Sent', savings:'$1,740/month' },
    { id:'QT-702', client:'Home Owner Lead', system:'5kW Hybrid Home', value:4980, status:'Draft', savings:'$128/month' },
    { id:'QT-703', client:'Cold Storage Ltd.', system:'100kW + Battery', value:96500, status:'Negotiation', savings:'$3,910/month' }
  ],
  customers: [
    { name:'Green Home BD', type:'Residential', orders:5, value:18420, status:'Active' },
    { name:'Apex Garments', type:'Commercial', orders:2, value:61200, status:'Quotation' },
    { name:'EcoFarm Energy', type:'Agriculture', orders:4, value:13400, status:'Active' },
    { name:'Bay Resort', type:'Hospitality', orders:1, value:28900, status:'Installation' }
  ]
};

app.get('/api/health', (_req, res) => res.json({ status:'ok', api:'online', project:'SolarShop Admin' }));
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  const user = users.find(u => u.email === email && u.password === password);
  if (!user) return res.status(401).json({ message:'Invalid credentials' });
  const { password: _p, ...safe } = user;
  res.json({ user:safe, token:`demo-token-${safe.id}`, accessToken:`demo-access-${safe.id}`, refreshToken:`demo-refresh-${safe.id}` });
});
app.get('/api/dashboard', (_req, res) => res.json(data));
app.get('/api/docs', (_req, res) => res.json({ title:'SolarShop Admin API', routes:['GET /api/health','POST /api/auth/login','GET /api/dashboard','POST /api/quotations/calculate','PATCH /api/installations/:id/status','PATCH /api/warranty/:id/status'] }));
app.post('/api/quotations/calculate', (req, res) => {
  const { loadKw = 5, backupHours = 4 } = req.body || {};
  const panelCount = Math.ceil((Number(loadKw) * 1000) / 550);
  const batteryKwh = Math.max(5, Number(loadKw) * Number(backupHours));
  res.json({ panelCount, inverter:`${Math.ceil(Number(loadKw))}kW hybrid inverter`, batteryKwh, estimate: Math.round(panelCount*168 + batteryKwh*230 + 900), monthlySavings: Math.round(Number(loadKw)*42) });
});
app.patch('/api/installations/:id/status', (req, res) => res.json({ ok:true, id:req.params.id, status:req.body?.status || 'Updated' }));
app.patch('/api/warranty/:id/status', (req, res) => res.json({ ok:true, id:req.params.id, status:req.body?.status || 'Updated' }));

io.on('connection', socket => { socket.emit('solar-alert', { title:'SolarShop connected', body:'Realtime renewable energy dashboard is online.' }); });
setInterval(() => io.emit('solar-alert', data.analytics.alerts[Math.floor(Math.random()*data.analytics.alerts.length)]), 14000);
const PORT = Number(process.env.PORT || 5000);
httpServer.listen(PORT, () => console.log(`SolarShop API running on http://localhost:${PORT}`));
