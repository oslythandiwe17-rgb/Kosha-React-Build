import { useState, useEffect, useRef } from "react";

// ── BRAND ────────────────────────────────────────────────────────────────
const B = {
  navy: "#0D1B4B", royal: "#1565C0", sky: "#4FC3F7",
  light: "#E8EEF8", green: "#1B5E20", lgreen: "#E8F5E9",
  orange: "#E65100", gold: "#B45309", lgold: "#FFFBEB",
  teal: "#004D40", purple: "#4A0080", red: "#B71C1C",
  body: "#1A202C", gray: "#6B7280", bg: "#F0F4F8",
};

// ── PRICING DATA ─────────────────────────────────────────────────────────
const SERVICES = {
  cleans: {
    icon: "🧹", label: "Home Cleans",
    items: [
      { id: "studio", label: "Studio / 1-Bed", payg: 350, desc: "Up to 50m² · 2hrs" },
      { id: "bed2",   label: "2-Bedroom",       payg: 450, desc: "Up to 80m² · 2.5hrs" },
      { id: "bed3",   label: "3-Bedroom",       payg: 550, desc: "Up to 120m² · 3hrs", popular: true },
      { id: "bed4",   label: "4-Bedroom",       payg: 700, desc: "Up to 160m² · 3.5hrs" },
      { id: "bed5",   label: "5-Bedroom",       payg: 850, desc: "Up to 200m² · 4hrs" },
    ],
    addons: [
      { id: "fridge", label: "Inside fridge", price: 150 },
      { id: "oven",   label: "Oven deep clean", price: 200 },
      { id: "windows",label: "Windows (per room)", price: 80 },
    ]
  },
  errands: {
    icon: "🏃", label: "Errands",
    items: [
      { id: "errand1",  label: "Single errand",   payg: 120, desc: "Grocery, pharmacy, bills, parcel · 45 min max" },
      { id: "errand5",  label: "5-Errand Pack",   payg: 499, desc: "Valid 60 days · save N$101", popular: true },
      { id: "errand10", label: "10-Errand Pack",  payg: 899, desc: "Valid 90 days · save N$301" },
      { id: "waiting",  label: "Home-Waiting",    payg: 120, desc: "Per hour · Pro waits for delivery/contractor" },
      { id: "school",   label: "School Pick-up",  payg: 150, desc: "Child pickup with written parent authorisation" },
    ]
  },
  upholstery: {
    icon: "🛋️", label: "Upholstery",
    items: [
      { id: "arm",      label: "Armchair / Single seat", payg: 250, desc: "Steam clean + deodorise · 1hr" },
      { id: "sofa2",    label: "2-Seater sofa",          payg: 450, desc: "Steam extraction · 1.5hrs" },
      { id: "sofa3",    label: "3-Seater sofa",          payg: 650, desc: "Full extraction · dirty water removed · 2hrs", popular: true },
      { id: "lsectional",label: "L-Shape / Sectional",  payg: 900, desc: "Full extraction · 3hrs" },
      { id: "mattressQ", label: "Mattress — Queen/Double",payg: 600, desc: "Steam + UV sanitise + deodorise" },
      { id: "mattressK", label: "Mattress — King",       payg: 750, desc: "Steam + UV sanitise + deodorise" },
      { id: "carpet",   label: "Carpet steam (per room)", payg: 350, desc: "Hot water extraction · dry in 2–4hrs" },
    ]
  },
  ironing: {
    icon: "👔", label: "Press & Deliver",
    items: [
      { id: "iron10",   label: "Iron at home · up to 10 items",  payg: 180, desc: "Pro uses your iron · 1hr" },
      { id: "iron20",   label: "Iron at home · 11–20 items",     payg: 250, desc: "Pro uses your iron · 1.5hrs", popular: true },
      { id: "iron20p",  label: "Iron at home · 20+ items",       payg: 350, desc: "Pro uses your iron · 2hrs" },
      { id: "pressret", label: "Press & Return",                  payg: 380, desc: "Collect · iron at depot · return in 48hrs · min N$350" },
      { id: "dryclean", label: "Dry-Clean Liaison",               payg: 120, desc: "Collect · drop at dry cleaner · collect · return" },
    ]
  }
};

const PLANS = [
  {
    id: "cover-lite", name: "Cover Lite", price: 299, type: "bundle", color: B.royal,
    tag: "Households with maids",
    includes: ["1 emergency clean/month (4hrs)", "Same-day or next-day booking", "Verified Pro dispatched", "Book from available capacity"],
    best: "5-day maid households",
  },
  {
    id: "cover-plus", name: "Cover Plus", price: 599, type: "bundle", color: B.teal,
    tag: "Most chosen",
    includes: ["2 standard cleans/month (4hrs each)", "2 errand credits/month", "Priority booking", "Post-clean photo report"],
    best: "3-day or bi-weekly maid households",
  },
  {
    id: "home-bundle", name: "Home Bundle", price: 999, type: "bundle", color: "#633806",
    tag: "Aweh-style · flexible",
    includes: ["4 clean credits/month", "4 errand credits/month", "1 Press & Deliver run", "20% off upholstery", "2× HomePoints"],
    best: "Busy families · flexible scheduling",
  },
  {
    id: "smart-start", name: "Smart Start", price: 999, type: "subscription", color: B.green,
    tag: "Smart Plan",
    includes: ["1 clean/week — fixed schedule", "Same Pro every week", "Guaranteed 08:00–08:30 arrival", "QA photo report every clean", "4 errands/month", "Emergency cover included"],
    best: "Consistent weekly service",
  },
  {
    id: "smart-plus", name: "Smart Plus", price: 1699, type: "subscription", color: B.navy,
    tag: "Recommended",
    includes: ["2 cleans/week — fixed days", "Dedicated Pro team assigned", "QA report + monthly digest", "8 errands/month", "Monthly deep clean included", "Home Health Score™ monthly"],
    best: "Most popular — complete home care",
  },
  {
    id: "smart-max", name: "Smart Max", price: 2499, type: "subscription", color: B.purple,
    tag: "VIP",
    includes: ["3 cleans/week + reserved AM slots", "Named dedicated Pro always", "VIP 5-minute arrival window", "15 errands/month", "2 deep cleans/month", "24-Hour Household Rescue™", "Press & Deliver 4 runs/month"],
    best: "Premium households · complete management",
  },
];

const MEMBERSHIP = [
  { id: "access",  name: "Access",  price: 99,  period: "year",  color: "#185FA5",
    perks: ["5% off all PAYG + bundles", "HomePoints on every booking", "Priority booking 48hrs ahead", "Digital KHC card", "Birthday clean discount 20%"] },
  { id: "access+", name: "Access+", price: 199, period: "year",  color: B.navy,
    perks: ["10% off all PAYG + bundles", "2× HomePoints all year", "Physical printed KHC card (mailed)", "1 free welcome clean on sign-up", "Quarterly Home Health Score check"], tag: "Best value" },
];

const SUBURBS = ["Klein Windhoek","Olympia","Pioneerspark","Academia","Hochland Park","Ludwigsdorf","Auasblick","Khomasdal","Otjomuise","Dorado Park","Cimbebasia","Prosperita","CBD / Windhoek West"];

// ── HELPERS ──────────────────────────────────────────────────────────────
const fmt = (n) => `N$${Number(n).toLocaleString()}`;
const WA_NUM = "264852959595"; // replace with real number
const whatsapp = (msg) => window.open(`https://wa.me/${WA_NUM}?text=${encodeURIComponent(msg)}`,"_blank");

// ── COMPONENTS ───────────────────────────────────────────────────────────

function Pill({ children, color = B.navy, light, small }) {
  return (
    <span style={{
      display:"inline-block", borderRadius:20,
      padding: small ? "2px 8px" : "4px 12px",
      fontSize: small ? 10 : 11,
      fontWeight: 600,
      background: light || color+"18",
      color: color,
      letterSpacing: ".04em",
    }}>{children}</span>
  );
}

function Btn({ children, onClick, color = B.navy, outline, small, full, disabled, icon }) {
  return (
    <button onClick={disabled ? undefined : onClick} style={{
      display:"flex", alignItems:"center", justifyContent:"center", gap:7,
      width: full ? "100%" : undefined,
      padding: small ? "8px 16px" : "12px 22px",
      borderRadius: 10, fontWeight: 700,
      fontSize: small ? 12 : 14, cursor: disabled ? "not-allowed" : "pointer",
      border: outline ? `2px solid ${color}` : "none",
      background: disabled ? "#E2E8F0" : outline ? "transparent" : color,
      color: disabled ? "#9CA3AF" : outline ? color : "#fff",
      transition: "opacity .15s, transform .1s",
      opacity: disabled ? .6 : 1,
    }}
    onMouseOver={e=>{ if(!disabled) e.currentTarget.style.opacity=".85" }}
    onMouseOut={e=>{ e.currentTarget.style.opacity="1" }}
    >{icon && <span>{icon}</span>}{children}</button>
  );
}

function Card({ children, style, padding = 20 }) {
  return (
    <div style={{
      background:"#fff", borderRadius:16, padding,
      boxShadow:"0 2px 16px rgba(13,27,75,.07)",
      border:"1px solid #E8EEF8", ...style
    }}>{children}</div>
  );
}

function SectionHdr({ label, title, sub }) {
  return (
    <div style={{ textAlign:"center", marginBottom:32 }}>
      <Pill color={B.royal}>{label}</Pill>
      <h2 style={{ fontSize:28, fontWeight:800, color:B.navy, margin:"10px 0 8px", lineHeight:1.2 }}>{title}</h2>
      {sub && <p style={{ color:B.gray, fontSize:15, maxWidth:520, margin:"0 auto" }}>{sub}</p>}
    </div>
  );
}

// ── AI QUOTE GENERATOR ──────────────────────────────────────────────────
function QuoteGenerator({ onBooking }) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [loading, setLoading] = useState(false);
  const [quote, setQuote] = useState(null);
  const [chat, setChat] = useState([
    { role:"assistant", text:"Hi! I'm Kosha's quote assistant 👋 I'll find the perfect plan for your home in 60 seconds. What's your main need right now?" }
  ]);
  const [input, setInput] = useState("");
  const bottomRef = useRef();

  const questions = [
    { key:"service", q:"What do you need most?", options:["Home cleaning","Errands & delivery","Upholstery / carpet","Ironing & Press & Deliver","A mix of everything"] },
    { key:"frequency", q:"How often do you need service?", options:["Once-off / occasional","Weekly","Bi-weekly","Monthly","I'm not sure yet"] },
    { key:"size", q:"What size is your home?", options:["Studio or 1-bed","2-bedroom","3-bedroom","4-bedroom","5-bed or larger","It's an office / business"] },
    { key:"maid", q:"Do you have a domestic worker at home?", options:["Yes — I need backup cover","No — I need full service","Yes — but she's leaving soon"] },
    { key:"budget", q:"What's your approximate monthly budget?", options:["Under N$500","N$500–1,000","N$1,000–2,000","N$2,000+","Not sure — just show me the options"] },
  ];

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior:"smooth" });
  }, [chat, loading]);

  const addMsg = (role, text) => setChat(c => [...c, { role, text }]);

  const handleOption = async (key, val) => {
    const newAnswers = { ...answers, [key]: val };
    setAnswers(newAnswers);
    addMsg("user", val);
    const qi = questions.findIndex(q => q.key === key);
    if (qi < questions.length - 1) {
      const next = questions[qi + 1];
      setTimeout(() => addMsg("assistant", next.q), 400);
      setStep(qi + 1);
    } else {
      setLoading(true);
      addMsg("assistant", "Perfect — generating your personalised Kosha quote now...");
      await generateQuote(newAnswers);
    }
  };

  const handleFreeText = async () => {
    if (!input.trim()) return;
    addMsg("user", input);
    setInput("");
    setLoading(true);
    await generateQuote({ freeText: input, ...answers });
  };

  const generateQuote = async (data) => {
    const service = data.service || data.freeText || "home care";
    const frequency = data.frequency || "Occasional";
    const budget = data.budget || "Not specified";
    let recommended;

    if (/upholstery|carpet/i.test(service)) {
      recommended = [
        { name:"Upholstery & Carpet Care", price:"From N$250", why:"A focused once-off deep-cleaning option for furniture, mattresses and carpets." },
        { name:"Home Bundle", price:"N$999/month", why:"Includes regular home-care credits and 20% off upholstery services." }
      ];
    } else if (/errand/i.test(service)) {
      recommended = [
        { name:"5-Errand Pack", price:"N$499", why:"Best value for several errands without committing to a monthly plan." },
        { name:"Cover Plus", price:"N$599/month", why:"Combines two standard cleans with two errand credits and priority booking." }
      ];
    } else if (/iron|press/i.test(service)) {
      recommended = [
        { name:"Press & Return", price:"From N$380", why:"Kosha collects, presses and returns your items within 48 hours." },
        { name:"Home Bundle", price:"N$999/month", why:"Includes one Press & Deliver run plus cleaning and errand credits." }
      ];
    } else if (/weekly|bi-weekly/i.test(frequency)) {
      recommended = [
        { name:"Smart Start", price:"N$999/month", why:"A consistent weekly clean with the same Pro and four errands each month." },
        { name:"Smart Plus", price:"N$1,699/month", why:"Two cleans per week, monthly deep cleaning and a dedicated Pro team." }
      ];
    } else {
      recommended = [
        { name:"Once-off Home Clean", price:"From N$350", why:"A flexible booking with no monthly commitment." },
        { name:"Cover Plus", price:"N$599/month", why:"A practical monthly bundle for cleaning, errands and priority booking." }
      ];
    }

    const q = {
      headline:"Your personalised Kosha recommendation",
      summary:`Based on your ${service.toLowerCase()} needs and ${frequency.toLowerCase()} schedule, these are the strongest options. Your stated budget is ${budget.toLowerCase()}.`,
      recommended,
      monthly_estimate: recommended[0].price,
      savings_vs_payg:"Final pricing is confirmed after service details and location are verified.",
      next_step:"WhatsApp Kosha to confirm availability and receive a final quote."
    };
    setQuote(q);
    addMsg("assistant", q.headline + " — " + q.summary);
    setLoading(false);
  };

  const currentQ = step < questions.length ? questions[step] : null;

  return (
    <div style={{ maxWidth:540, margin:"0 auto" }}>
      {/* Chat window */}
      <Card style={{ marginBottom:16, padding:0, overflow:"hidden" }}>
        <div style={{ background:B.navy, padding:"14px 20px", display:"flex", alignItems:"center", gap:10 }}>
          <div style={{ width:36,height:36,borderRadius:10,background:"linear-gradient(135deg,#1565C0,#4FC3F7)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:18,fontWeight:800,color:"#fff",fontStyle:"italic" }}>K</div>
          <div>
            <div style={{ color:"#fff",fontWeight:700,fontSize:14 }}>Kosha Quote Assistant</div>
            <div style={{ color:B.sky,fontSize:11 }}>Usually replies in seconds</div>
          </div>
          <div style={{ marginLeft:"auto",width:8,height:8,borderRadius:"50%",background:"#4ADE80" }}/>
        </div>
        <div style={{ height:280,overflowY:"auto",padding:16,display:"flex",flexDirection:"column",gap:10 }}>
          {chat.map((m,i) => (
            <div key={i} style={{ display:"flex", justifyContent:m.role==="user"?"flex-end":"flex-start" }}>
              <div style={{
                maxWidth:"80%",padding:"10px 14px",borderRadius:12,fontSize:13,lineHeight:1.5,
                background:m.role==="user"?B.navy:"#F0F4F8",
                color:m.role==="user"?"#fff":B.body,
                borderBottomRightRadius:m.role==="user"?2:12,
                borderBottomLeftRadius:m.role==="user"?12:2,
              }}>{m.text}</div>
            </div>
          ))}
          {loading && (
            <div style={{ display:"flex",gap:4,padding:"10px 14px",background:"#F0F4F8",borderRadius:12,width:60 }}>
              {[0,1,2].map(i=><div key={i} style={{ width:6,height:6,borderRadius:"50%",background:B.gray,animation:`bounce .9s ${i*.2}s infinite` }}/>)}
            </div>
          )}
          <div ref={bottomRef}/>
        </div>

        {/* Options or input */}
        {!loading && !quote && currentQ && (
          <div style={{ padding:"0 16px 16px",display:"flex",flexWrap:"wrap",gap:8 }}>
            {currentQ.options.map(opt=>(
              <button key={opt} onClick={()=>handleOption(currentQ.key,opt)} style={{
                padding:"8px 14px",borderRadius:20,fontSize:12,fontWeight:600,cursor:"pointer",
                border:`1.5px solid ${B.royal}`,background:"#fff",color:B.royal,
                transition:"all .12s",
              }}
              onMouseOver={e=>{e.currentTarget.style.background=B.royal;e.currentTarget.style.color="#fff"}}
              onMouseOut={e=>{e.currentTarget.style.background="#fff";e.currentTarget.style.color=B.royal}}
              >{opt}</button>
            ))}
          </div>
        )}
        {!loading && !quote && !currentQ && (
          <div style={{ padding:"0 16px 16px",display:"flex",gap:8 }}>
            <input value={input} onChange={e=>setInput(e.target.value)} onKeyDown={e=>e.key==="Enter"&&handleFreeText()}
              placeholder="Tell us about your home..." style={{ flex:1,padding:"10px 14px",borderRadius:10,border:`1.5px solid #E2E8F0`,fontSize:13,outline:"none" }}/>
            <Btn onClick={handleFreeText} small icon="→">Send</Btn>
          </div>
        )}
      </Card>

      {/* Quote result */}
      {quote && (
        <Card style={{ background:`linear-gradient(135deg,${B.navy} 0%,#1565C0 100%)`,border:"none" }}>
          <div style={{ color:B.sky,fontSize:11,fontWeight:700,letterSpacing:".08em",textTransform:"uppercase",marginBottom:6 }}>Your personalised quote</div>
          <h3 style={{ color:"#fff",fontSize:20,fontWeight:800,marginBottom:8 }}>{quote.headline}</h3>
          <p style={{ color:"rgba(255,255,255,.7)",fontSize:13,marginBottom:16,lineHeight:1.5 }}>{quote.summary}</p>
          {quote.recommended?.map((r,i)=>(
            <div key={i} style={{ background:"rgba(255,255,255,.1)",borderRadius:10,padding:"12px 14px",marginBottom:8,display:"flex",gap:12,alignItems:"flex-start" }}>
              <div style={{ background:B.sky,color:B.navy,borderRadius:6,padding:"4px 10px",fontWeight:800,fontSize:13,flexShrink:0 }}>{r.price}</div>
              <div><div style={{ color:"#fff",fontWeight:700,fontSize:13 }}>{r.name}</div><div style={{ color:"rgba(255,255,255,.6)",fontSize:12,marginTop:2 }}>{r.why}</div></div>
            </div>
          ))}
          <div style={{ display:"flex",gap:8,marginTop:16,flexWrap:"wrap" }}>
            <Btn onClick={()=>whatsapp(`Hi! I just got a Kosha quote. ${quote.headline}. I'd like to book — ${quote.next_step}`)} color="#25D366" icon="💬" full>Book via WhatsApp</Btn>
            <Btn onClick={()=>onBooking(quote)} outline color="#fff" full>Start booking online</Btn>
          </div>
          <button onClick={()=>{setQuote(null);setChat([{role:"assistant",text:"Let's start fresh! What can I help you with?"}]);setStep(0);setAnswers({})}} style={{ marginTop:10,background:"none",border:"none",color:"rgba(255,255,255,.5)",fontSize:12,cursor:"pointer",textDecoration:"underline" }}>Start over</button>
        </Card>
      )}
      <style>{`@keyframes bounce{0%,80%,100%{transform:translateY(0)}40%{transform:translateY(-6px)}}`}</style>
    </div>
  );
}

// ── BOOKING CALCULATOR ──────────────────────────────────────────────────
function BookingCalculator({ onComplete }) {
  const [svc, setSvc] = useState("cleans");
  const [selected, setSelected] = useState(null);
  const [addons, setAddons] = useState([]);
  const [qty, setQty] = useState(1);
  const [suburb, setSuburb] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [membership, setMembership] = useState(null);

  const service = SERVICES[svc];
  const item = service.items.find(i=>i.id===selected);
  const disc = membership === "access+" ? .10 : membership === "access" ? .05 : 0;
  const basePrice = item ? item.payg * qty : 0;
  const addonTotal = (SERVICES[svc].addons||[]).filter(a=>addons.includes(a.id)).reduce((s,a)=>s+a.price*qty,0);
  const subtotal = basePrice + addonTotal;
  const discount = Math.round(subtotal * disc);
  const total = subtotal - discount;
  const canBook = selected && suburb && date && time;

  const buildWAMsg = () =>
    `Hi Kosha! I'd like to book:\n\n📋 Service: ${item?.label}\n📍 Suburb: ${suburb}\n📅 Date: ${date}\n🕐 Time: ${time}\n${qty>1?`🔢 Quantity: ${qty}\n`:""}${addons.length?`➕ Add-ons: ${addons.join(", ")}\n`:""}\n💰 Total: ${fmt(total)}${membership?" ("+membership+" member discount applied)":""}\n\nPlease confirm my booking. Thank you!`;

  return (
    <div style={{ display:"grid",gridTemplateColumns:"1fr 340px",gap:20,maxWidth:960,margin:"0 auto" }}>
      {/* Left — service selector */}
      <div>
        {/* Service tabs */}
        <Card style={{ padding:0,overflow:"hidden",marginBottom:16 }}>
          <div style={{ display:"flex",borderBottom:"2px solid #E8EEF8" }}>
            {Object.entries(SERVICES).map(([k,s])=>(
              <button key={k} onClick={()=>{setSvc(k);setSelected(null);setAddons([])}} style={{
                flex:1,padding:"14px 8px",border:"none",cursor:"pointer",fontSize:12,fontWeight:700,
                borderBottom:`3px solid ${svc===k?B.navy:"transparent"}`,
                background:svc===k?"#F0F4F8":"#fff",color:svc===k?B.navy:B.gray,
                transition:"all .12s",
              }}>
                <div style={{ fontSize:18,marginBottom:3 }}>{s.icon}</div>
                {s.label}
              </button>
            ))}
          </div>
          {/* Service items */}
          <div style={{ padding:16,display:"flex",flexDirection:"column",gap:8 }}>
            {service.items.map(item=>(
              <button key={item.id} onClick={()=>setSelected(item.id)} style={{
                display:"flex",alignItems:"center",gap:12,padding:"12px 16px",
                borderRadius:10,border:`2px solid ${selected===item.id?B.navy:"#E8EEF8"}`,
                background:selected===item.id?B.light:"#fff",cursor:"pointer",textAlign:"left",transition:"all .12s",
              }}>
                <div style={{ width:18,height:18,borderRadius:"50%",border:`2px solid ${selected===item.id?B.navy:"#CBD5E0"}`,background:selected===item.id?B.navy:"transparent",flexShrink:0,display:"flex",alignItems:"center",justifyContent:"center" }}>
                  {selected===item.id && <div style={{ width:6,height:6,borderRadius:"50%",background:"#fff" }}/>}
                </div>
                <div style={{ flex:1 }}>
                  <div style={{ fontWeight:700,fontSize:14,color:B.navy }}>{item.label}{item.popular&&<Pill color={B.orange} small style={{marginLeft:6}}>Popular</Pill>}</div>
                  <div style={{ fontSize:12,color:B.gray,marginTop:2 }}>{item.desc}</div>
                </div>
                <div style={{ fontWeight:800,fontSize:16,color:B.navy }}>{fmt(item.payg)}</div>
              </button>
            ))}
          </div>
        </Card>

        {/* Addons */}
        {service.addons?.length > 0 && (
          <Card style={{ marginBottom:16 }}>
            <div style={{ fontWeight:700,color:B.navy,fontSize:14,marginBottom:12 }}>Add-ons (optional)</div>
            <div style={{ display:"flex",flexWrap:"wrap",gap:8 }}>
              {service.addons.map(a=>(
                <button key={a.id} onClick={()=>setAddons(prev=>prev.includes(a.id)?prev.filter(x=>x!==a.id):[...prev,a.id])} style={{
                  padding:"8px 14px",borderRadius:8,border:`1.5px solid ${addons.includes(a.id)?B.navy:"#E2E8F0"}`,
                  background:addons.includes(a.id)?B.light:"#fff",cursor:"pointer",fontSize:12,fontWeight:600,color:addons.includes(a.id)?B.navy:B.gray
                }}>
                  {a.label} +{fmt(a.price)}
                </button>
              ))}
            </div>
          </Card>
        )}

        {/* Booking details */}
        <Card>
          <div style={{ fontWeight:700,color:B.navy,fontSize:14,marginBottom:12 }}>Booking details</div>
          <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:12 }}>
            <div>
              <label style={{ fontSize:12,fontWeight:600,color:B.gray,display:"block",marginBottom:5 }}>Suburb</label>
              <select value={suburb} onChange={e=>setSuburb(e.target.value)} style={{ width:"100%",padding:"10px 12px",borderRadius:8,border:"1.5px solid #E2E8F0",fontSize:13,appearance:"none",background:"#fff",cursor:"pointer" }}>
                <option value="">Select suburb...</option>
                {SUBURBS.map(s=><option key={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label style={{ fontSize:12,fontWeight:600,color:B.gray,display:"block",marginBottom:5 }}>Quantity</label>
              <div style={{ display:"flex",gap:8,alignItems:"center" }}>
                <button onClick={()=>setQty(q=>Math.max(1,q-1))} style={{ width:36,height:36,borderRadius:8,border:"1.5px solid #E2E8F0",background:"#fff",cursor:"pointer",fontSize:18,fontWeight:700 }}>−</button>
                <span style={{ fontWeight:700,fontSize:16,color:B.navy,minWidth:24,textAlign:"center" }}>{qty}</span>
                <button onClick={()=>setQty(q=>q+1)} style={{ width:36,height:36,borderRadius:8,border:"1.5px solid #E2E8F0",background:"#fff",cursor:"pointer",fontSize:18,fontWeight:700 }}>+</button>
              </div>
            </div>
            <div>
              <label style={{ fontSize:12,fontWeight:600,color:B.gray,display:"block",marginBottom:5 }}>Preferred date</label>
              <input type="date" value={date} onChange={e=>setDate(e.target.value)} min={new Date().toISOString().split("T")[0]}
                style={{ width:"100%",padding:"10px 12px",borderRadius:8,border:"1.5px solid #E2E8F0",fontSize:13 }}/>
            </div>
            <div>
              <label style={{ fontSize:12,fontWeight:600,color:B.gray,display:"block",marginBottom:5 }}>Preferred time</label>
              <select value={time} onChange={e=>setTime(e.target.value)} style={{ width:"100%",padding:"10px 12px",borderRadius:8,border:"1.5px solid #E2E8F0",fontSize:13 }}>
                <option value="">Select time...</option>
                {["07:00–09:00","08:00–10:00","09:00–11:00","10:00–12:00","12:00–14:00","14:00–16:00","16:00–18:00"].map(t=><option key={t}>{t}</option>)}
              </select>
            </div>
          </div>
          <div>
            <label style={{ fontSize:12,fontWeight:600,color:B.gray,display:"block",marginBottom:5 }}>Membership (optional — unlocks discounts)</label>
            <div style={{ display:"flex",gap:8 }}>
              {[{id:null,label:"No membership"},{id:"access",label:"Access 5% off"},{id:"access+",label:"Access+ 10% off"}].map(m=>(
                <button key={String(m.id)} onClick={()=>setMembership(m.id)} style={{
                  padding:"8px 12px",borderRadius:8,fontSize:12,fontWeight:600,cursor:"pointer",
                  border:`1.5px solid ${membership===m.id?B.navy:"#E2E8F0"}`,
                  background:membership===m.id?B.light:"#fff",color:membership===m.id?B.navy:B.gray,
                }}>{m.label}</button>
              ))}
            </div>
          </div>
        </Card>
      </div>

      {/* Right — Summary */}
      <div>
        <Card style={{ position:"sticky",top:80 }}>
          <div style={{ fontWeight:800,fontSize:16,color:B.navy,marginBottom:16,paddingBottom:12,borderBottom:"1px solid #E8EEF8" }}>Booking Summary</div>
          {!item ? (
            <div style={{ textAlign:"center",padding:"24px 0",color:B.gray }}>
              <div style={{ fontSize:32,marginBottom:8 }}>👆</div>
              <div style={{ fontSize:13 }}>Select a service to see your quote</div>
            </div>
          ) : (
            <>
              <div style={{ display:"flex",justifyContent:"space-between",marginBottom:8,fontSize:14 }}>
                <span style={{ color:B.gray }}>{item.label}{qty>1?` ×${qty}`:""}</span>
                <span style={{ fontWeight:700,color:B.navy }}>{fmt(basePrice)}</span>
              </div>
              {addons.map(aid=>{const a=service.addons?.find(x=>x.id===aid);return a&&(
                <div key={aid} style={{ display:"flex",justifyContent:"space-between",marginBottom:8,fontSize:13 }}>
                  <span style={{ color:B.gray }}>+ {a.label}</span>
                  <span style={{ color:B.gray }}>+{fmt(a.price*qty)}</span>
                </div>
              )})}
              {discount>0&&(
                <div style={{ display:"flex",justifyContent:"space-between",marginBottom:8,fontSize:13 }}>
                  <span style={{ color:B.green }}>Member discount ({Math.round(disc*100)}%)</span>
                  <span style={{ color:B.green,fontWeight:700 }}>−{fmt(discount)}</span>
                </div>
              )}
              <div style={{ borderTop:"1px solid #E8EEF8",paddingTop:12,marginTop:8,display:"flex",justifyContent:"space-between" }}>
                <span style={{ fontWeight:800,color:B.navy,fontSize:16 }}>Total</span>
                <span style={{ fontWeight:800,color:B.navy,fontSize:22 }}>{fmt(total)}</span>
              </div>
              {suburb&&<div style={{ fontSize:12,color:B.gray,marginTop:6 }}>📍 {suburb}</div>}
              {date&&<div style={{ fontSize:12,color:B.gray,marginTop:2 }}>📅 {date} · {time}</div>}
              <div style={{ display:"flex",flexDirection:"column",gap:8,marginTop:16 }}>
                <Btn onClick={()=>whatsapp(buildWAMsg())} full color="#25D366" icon="💬">Book via WhatsApp</Btn>
                <Btn onClick={()=>onComplete({item,addons,qty,suburb,date,time,total})} full color={B.navy} disabled={!canBook}>Confirm booking</Btn>
              </div>
              {!canBook&&<p style={{ fontSize:11,color:B.gray,textAlign:"center",marginTop:8 }}>Select service, suburb, date and time to book</p>}
            </>
          )}
        </Card>
      </div>
    </div>
  );
}

// ── PLANS PAGE ────────────────────────────────────────────────────────────
function PlansPage() {
  const [tab, setTab] = useState("subscription");

  return (
    <div>
      {/* Tab toggle */}
      <div style={{ display:"flex",justifyContent:"center",marginBottom:28 }}>
        <div style={{ display:"flex",background:"#E8EEF8",borderRadius:12,padding:4,gap:4 }}>
          {[["subscription","Smart Plans"],["bundle","Bundles & Cover"],["membership","Membership"]].map(([id,lbl])=>(
            <button key={id} onClick={()=>setTab(id)} style={{
              padding:"10px 20px",borderRadius:9,fontSize:13,fontWeight:700,border:"none",cursor:"pointer",
              background:tab===id?"#fff":"transparent",color:tab===id?B.navy:B.gray,
              boxShadow:tab===id?"0 2px 8px rgba(0,0,0,.08)":"none",transition:"all .15s"
            }}>{lbl}</button>
          ))}
        </div>
      </div>

      {tab==="subscription"&&(
        <>
          <div style={{ textAlign:"center",marginBottom:20,background:B.light,borderRadius:12,padding:"10px 20px",display:"inline-block",margin:"0 auto 24px",display:"flex",justifyContent:"center" }}>
            <span style={{ fontSize:13,color:B.navy }}>🔒 <strong>Debit order required</strong> — the debit order locks your slot in our zone schedule and guarantees your dedicated Pro.</span>
          </div>
          <div style={{ display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:16 }}>
            {PLANS.filter(p=>p.type==="subscription").map(plan=>(
              <Card key={plan.id} style={{ border:`2px solid ${plan.id==="smart-plus"?plan.color:"#E8EEF8"}`,position:"relative" }}>
                {plan.id==="smart-plus"&&<div style={{ position:"absolute",top:-12,left:"50%",transform:"translateX(-50%)",background:plan.color,color:"#fff",padding:"3px 14px",borderRadius:20,fontSize:11,fontWeight:700,whiteSpace:"nowrap" }}>Most popular</div>}
                <Pill color={plan.color}>{plan.tag}</Pill>
                <h3 style={{ fontSize:20,fontWeight:800,color:B.navy,margin:"10px 0 4px" }}>{plan.name}</h3>
                <div style={{ fontSize:28,fontWeight:800,color:plan.color,marginBottom:4 }}>{fmt(plan.price)}<span style={{ fontSize:14,fontWeight:500,color:B.gray }}>/month</span></div>
                <div style={{ fontSize:12,color:B.gray,marginBottom:16 }}>{plan.best}</div>
                <div style={{ borderTop:"1px solid #E8EEF8",paddingTop:14,marginBottom:16 }}>
                  {plan.includes.map((f,i)=>(
                    <div key={i} style={{ display:"flex",gap:8,padding:"5px 0",fontSize:12,color:B.body }}>
                      <span style={{ color:B.green,flexShrink:0 }}>✓</span>{f}
                    </div>
                  ))}
                </div>
                <Btn full color={plan.color} onClick={()=>whatsapp(`Hi Kosha! I'd like to sign up for the ${plan.name} at ${fmt(plan.price)}/month. Please send me the debit order form.`)}>Sign up — {fmt(plan.price)}/mo</Btn>
              </Card>
            ))}
          </div>
        </>
      )}

      {tab==="bundle"&&(
        <div style={{ display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:16 }}>
          {PLANS.filter(p=>p.type==="bundle").map(plan=>(
            <Card key={plan.id}>
              <Pill color={plan.color}>{plan.tag||"Bundle"}</Pill>
              <h3 style={{ fontSize:20,fontWeight:800,color:B.navy,margin:"10px 0 4px" }}>{plan.name}</h3>
              <div style={{ fontSize:28,fontWeight:800,color:plan.color,marginBottom:4 }}>{fmt(plan.price)}<span style={{ fontSize:14,fontWeight:500,color:B.gray }}>/month</span></div>
              <div style={{ fontSize:12,color:B.gray,marginBottom:16 }}>{plan.best}</div>
              <div style={{ borderTop:"1px solid #E8EEF8",paddingTop:14,marginBottom:16 }}>
                {plan.includes.map((f,i)=>(
                  <div key={i} style={{ display:"flex",gap:8,padding:"5px 0",fontSize:12,color:B.body }}>
                    <span style={{ color:B.green,flexShrink:0 }}>✓</span>{f}
                  </div>
                ))}
                <div style={{ display:"flex",gap:8,padding:"5px 0",fontSize:12,color:"#9CA3AF" }}>
                  <span style={{ flexShrink:0 }}>✗</span>Credits expire monthly — no rollover
                </div>
                <div style={{ display:"flex",gap:8,padding:"5px 0",fontSize:12,color:"#9CA3AF" }}>
                  <span style={{ flexShrink:0 }}>✗</span>No fixed schedule or guaranteed Pro
                </div>
              </div>
              <Btn full color={plan.color} onClick={()=>whatsapp(`Hi Kosha! I'd like to activate the ${plan.name} Bundle at ${fmt(plan.price)}/month. Please send me the details.`)}>Activate bundle</Btn>
            </Card>
          ))}
        </div>
      )}

      {tab==="membership"&&(
        <div>
          <div style={{ textAlign:"center",maxWidth:560,margin:"0 auto 24px" }}>
            <p style={{ fontSize:14,color:B.gray,lineHeight:1.6 }}>Kosha Home Club membership is an annual fee that unlocks discounts, HomePoints, and priority access across all Kosha products. No service included — just better prices on everything you book.</p>
          </div>
          <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:16,maxWidth:640,margin:"0 auto 24px" }}>
            {MEMBERSHIP.map(m=>(
              <Card key={m.id} style={{ border:`2px solid ${m.id==="access+"?m.color:"#E8EEF8"}`,position:"relative" }}>
                {m.tag&&<div style={{ position:"absolute",top:-12,left:"50%",transform:"translateX(-50%)",background:m.color,color:"#fff",padding:"3px 14px",borderRadius:20,fontSize:11,fontWeight:700 }}>{m.tag}</div>}
                <h3 style={{ fontSize:20,fontWeight:800,color:B.navy,margin:"8px 0 4px" }}>{m.name}</h3>
                <div style={{ fontSize:28,fontWeight:800,color:m.color,marginBottom:16 }}>{fmt(m.price)}<span style={{ fontSize:13,fontWeight:500,color:B.gray }}>/year</span></div>
                {m.perks.map((p,i)=>(
                  <div key={i} style={{ display:"flex",gap:8,padding:"5px 0",fontSize:13,color:B.body }}>
                    <span style={{ color:B.green,flexShrink:0 }}>✓</span>{p}
                  </div>
                ))}
                <Btn full color={m.color} style={{ marginTop:16 }} onClick={()=>whatsapp(`Hi Kosha! I'd like to join the Home Club ${m.name} membership at ${fmt(m.price)}/year. Please send me the details.`)}>Join {m.name}</Btn>
              </Card>
            ))}
          </div>
          {/* HomePoints explainer */}
          <Card style={{ background:`linear-gradient(135deg,${B.navy},#1565C0)`,border:"none",maxWidth:640,margin:"0 auto" }}>
            <div style={{ color:B.sky,fontSize:11,fontWeight:700,letterSpacing:".08em",textTransform:"uppercase",marginBottom:8 }}>HomePoints — earn on every booking</div>
            <div style={{ display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:12 }}>
              {[["Monthly debit payment","100 pts"],["Referral signup","500 pts"],["Annual commitment","1,000 pts"],["Video testimonial","300 pts"]].map(([act,pts])=>(
                <div key={act} style={{ textAlign:"center",background:"rgba(255,255,255,.1)",borderRadius:10,padding:"12px 8px" }}>
                  <div style={{ color:B.sky,fontWeight:800,fontSize:18 }}>{pts}</div>
                  <div style={{ color:"rgba(255,255,255,.6)",fontSize:11,marginTop:4,lineHeight:1.3 }}>{act}</div>
                </div>
              ))}
            </div>
            <p style={{ color:"rgba(255,255,255,.6)",fontSize:12,marginTop:12,textAlign:"center" }}>1,000 pts = N$100 credit · 12-month anniversary = free deep clean</p>
          </Card>
        </div>
      )}
    </div>
  );
}

// ── BOOKING CONFIRMED ─────────────────────────────────────────────────
function BookingConfirmed({ booking, onReset }) {
  return (
    <div style={{ maxWidth:480,margin:"0 auto",textAlign:"center" }}>
      <Card style={{ background:`linear-gradient(135deg,${B.navy},#1565C0)`,border:"none",marginBottom:16 }}>
        <div style={{ fontSize:48,marginBottom:12 }}>✅</div>
        <h2 style={{ color:"#fff",fontSize:22,fontWeight:800,marginBottom:8 }}>Booking request sent!</h2>
        <p style={{ color:"rgba(255,255,255,.7)",fontSize:14,lineHeight:1.6,marginBottom:20 }}>Our team will confirm your booking within 30 minutes via WhatsApp. Your Pro will arrive in the requested window.</p>
        <div style={{ background:"rgba(255,255,255,.1)",borderRadius:10,padding:"12px 16px",textAlign:"left",marginBottom:20 }}>
          <div style={{ color:"#fff",fontWeight:700,marginBottom:8 }}>Booking summary</div>
          <div style={{ fontSize:13,color:"rgba(255,255,255,.7)",lineHeight:1.8 }}>
            <div>📋 {booking.item.label}</div>
            <div>📍 {booking.suburb}</div>
            <div>📅 {booking.date} · {booking.time}</div>
            <div>💰 {fmt(booking.total)}</div>
          </div>
        </div>
        <Btn full color="#25D366" icon="💬" onClick={()=>whatsapp(`Hi Kosha! Following up on my booking for ${booking.item.label} on ${booking.date}. Just checking on confirmation.`)}>Chat with us on WhatsApp</Btn>
      </Card>
      <Btn outline color={B.navy} onClick={onReset}>Make another booking</Btn>
    </div>
  );
}

// ── MAIN APP ──────────────────────────────────────────────────────────────
export default function KoshaApp() {
  const [page, setPage] = useState("home");
  const [booking, setBooking] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id:"home", label:"Home" },
    { id:"quote", label:"Get a Quote" },
    { id:"book", label:"Book a Service" },
    { id:"plans", label:"Plans & Bundles" },
  ];

  const goTo = (p) => { setPage(p); setMobileMenuOpen(false); window.scrollTo(0,0); };

  return (
    <div style={{ minHeight:"100vh",background:B.bg,fontFamily:"'Segoe UI',system-ui,sans-serif" }}>

      {/* ── NAV ── */}
      <nav style={{ background:B.navy,position:"sticky",top:0,zIndex:100,boxShadow:"0 2px 20px rgba(0,0,0,.2)" }}>
        <div style={{ maxWidth:1100,margin:"0 auto",padding:"0 20px",display:"flex",alignItems:"center",height:62 }}>
          <div style={{ display:"flex",alignItems:"center",gap:10,cursor:"pointer" }} onClick={()=>goTo("home")}>
            <div style={{ width:36,height:36,borderRadius:9,background:"linear-gradient(135deg,#1565C0,#4FC3F7)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:19,fontWeight:800,color:"#fff",fontStyle:"italic" }}>K</div>
            <div>
              <div style={{ color:"#fff",fontWeight:800,fontSize:16,lineHeight:1 }}>Kosha Services</div>
              <div style={{ color:B.sky,fontSize:9,letterSpacing:".1em" }}>BETTER EXPERIENCES.</div>
            </div>
          </div>
          <div style={{ display:"flex",gap:4,marginLeft:32,flex:1 }}>
            {navItems.map(n=>(
              <button key={n.id} onClick={()=>goTo(n.id)} style={{
                padding:"8px 14px",borderRadius:8,border:"none",cursor:"pointer",fontSize:13,fontWeight:600,
                background:page===n.id?"rgba(79,195,247,.15)":"transparent",
                color:page===n.id?B.sky:"rgba(255,255,255,.7)",transition:"all .12s"
              }}>{n.label}</button>
            ))}
          </div>
          <div style={{ display:"flex",gap:8 }}>
            <Btn small outline color={B.sky} onClick={()=>whatsapp("Hi Kosha! I'd like to get in touch.")}>💬 WhatsApp</Btn>
            <Btn small color={B.sky} onClick={()=>goTo("book")} style={{ color:B.navy }}>Book now</Btn>
          </div>
        </div>
      </nav>

      <main style={{ maxWidth:1100,margin:"0 auto",padding:"0 20px" }}>

        {/* ── HOME ── */}
        {page==="home"&&(
          <>
            {/* Hero */}
            <div style={{ textAlign:"center",padding:"60px 20px 48px",background:`linear-gradient(180deg,${B.navy}08 0%,transparent 100%)` }}>
              <Pill color={B.royal}>Windhoek's first home services platform</Pill>
              <h1 style={{ fontSize:48,fontWeight:900,color:B.navy,margin:"16px 0 16px",lineHeight:1.1,letterSpacing:"-.02em" }}>
                Better Experiences.<br/><span style={{ color:B.royal }}>At your door.</span>
              </h1>
              <p style={{ fontSize:18,color:B.gray,maxWidth:540,margin:"0 auto 28px",lineHeight:1.6 }}>Professional cleaning, errands, upholstery, and ironing — with verified Pros, QA reports, and a service guarantee you can trust.</p>
              <div style={{ display:"flex",gap:12,justifyContent:"center",flexWrap:"wrap" }}>
                <Btn color={B.navy} onClick={()=>goTo("quote")} icon="✨">Get my instant quote</Btn>
                <Btn color="#25D366" icon="💬" onClick={()=>whatsapp("Hi! I'd like to learn more about Kosha Services.")}>WhatsApp us</Btn>
                <Btn outline color={B.navy} onClick={()=>goTo("book")}>Book a service</Btn>
              </div>
            </div>

            {/* Service icons */}
            <div style={{ display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:12,marginBottom:48 }}>
              {Object.entries(SERVICES).map(([k,s])=>(
                <button key={k} onClick={()=>{setPage("book")}} style={{ background:"#fff",border:"2px solid #E8EEF8",borderRadius:16,padding:"20px 12px",cursor:"pointer",textAlign:"center",transition:"all .15s",boxShadow:"0 2px 10px rgba(0,0,0,.04)" }}
                  onMouseOver={e=>{e.currentTarget.style.borderColor=B.royal;e.currentTarget.style.transform="translateY(-2px)"}}
                  onMouseOut={e=>{e.currentTarget.style.borderColor="#E8EEF8";e.currentTarget.style.transform="translateY(0)"}}>
                  <div style={{ fontSize:36,marginBottom:8 }}>{s.icon}</div>
                  <div style={{ fontWeight:700,color:B.navy,fontSize:14 }}>{s.label}</div>
                  <div style={{ color:B.gray,fontSize:11,marginTop:4 }}>From {fmt(s.items[0].payg)}</div>
                </button>
              ))}
            </div>

            {/* Three products */}
            <SectionHdr label="Our products" title="Three ways to work with Kosha" sub="Pay as you go, bundle your credits, or lock in a dedicated subscription. Each one has a different commitment and a different promise." />
            <div style={{ display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:16,marginBottom:48 }}>
              {[
                { icon:"🏷️", title:"Kosha Home Club", sub:"Annual membership · from N$99/yr", desc:"Join Kosha's members club and unlock 5–10% discounts, HomePoints rewards, and priority booking across everything we do. No service included — just better prices.", color:B.royal, cta:"Join the club", page:"plans" },
                { icon:"📦", title:"Cleaning Bundles", sub:"Monthly credits · N$299–1,999/mo", desc:"Buy monthly credits and book when you want. No fixed schedule, no committed days — just flexible cleaning, errands, and ironing when life needs it.", color:"#633806", cta:"View bundles", page:"plans" },
                { icon:"📅", title:"Smart Plans", sub:"Dedicated subscription · N$999–2,499/mo", desc:"A fixed schedule, the same Pro every week, and a QA report after every clean. Signed debit order required — this is a household contract, not a booking platform.", color:B.green, cta:"View Smart Plans", page:"plans" },
              ].map(p=>(
                <Card key={p.title}>
                  <div style={{ fontSize:32,marginBottom:12 }}>{p.icon}</div>
                  <Pill color={p.color}>{p.sub}</Pill>
                  <h3 style={{ fontSize:18,fontWeight:800,color:B.navy,margin:"10px 0 8px" }}>{p.title}</h3>
                  <p style={{ fontSize:13,color:B.gray,lineHeight:1.6,marginBottom:16 }}>{p.desc}</p>
                  <Btn small outline color={p.color} onClick={()=>goTo(p.page)}>{p.cta} →</Btn>
                </Card>
              ))}
            </div>

            {/* Impact strip */}
            <div style={{ background:`linear-gradient(135deg,${B.navy},#1565C0)`,borderRadius:20,padding:"32px 40px",marginBottom:48 }}>
              <div style={{ textAlign:"center",marginBottom:24 }}>
                <div style={{ color:B.sky,fontSize:11,fontWeight:700,letterSpacing:".1em",textTransform:"uppercase",marginBottom:6 }}>This month · Kosha community</div>
                <h3 style={{ color:"#fff",fontSize:22,fontWeight:800 }}>Every clean builds a future.</h3>
              </div>
              <div style={{ display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:16 }}>
                {[["⏱","2,400","cleaning hours delivered"],["👥","37","workers employed"],["🏠","12","housing profiles improved"],["⭐","5","youth hired this month"]].map(([icon,num,lbl])=>(
                  <div key={lbl} style={{ textAlign:"center" }}>
                    <div style={{ fontSize:24,marginBottom:6 }}>{icon}</div>
                    <div style={{ fontSize:28,fontWeight:800,color:B.sky,lineHeight:1 }}>{num}</div>
                    <div style={{ fontSize:11,color:"rgba(255,255,255,.6)",marginTop:4,lineHeight:1.3 }}>{lbl}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Social proof */}
            <SectionHdr label="Client love" title="What Windhoek says about Kosha" />
            <div style={{ display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:16,marginBottom:48 }}>
              {[
                { name:"Gaby H.", suburb:"Klein Windhoek", text:"I've been a Kosha subscriber for 5 months and I've never once had to think about my home. The same Pro arrives every week, the before/after photos come through automatically. It just works.", stars:5 },
                { name:"Leigh Ann N.", suburb:"Olympia", text:"What makes Kosha different is the people. My Pro knows my home better than any cleaner I've ever had. After 6 months of weekly visits, she knows exactly what I need without me saying a word.", stars:5 },
                { name:"Musiyalike M.", suburb:"Pioneerspark", text:"I signed up for Smart Plus and I haven't looked back. The errands are a game changer — grocery runs, pharmacy, paying bills. I have my weekends back.", stars:5 },
              ].map(r=>(
                <Card key={r.name}>
                  <div style={{ color:B.gold,fontSize:16,marginBottom:10 }}>{"★".repeat(r.stars)}</div>
                  <p style={{ fontSize:13,color:B.body,lineHeight:1.6,marginBottom:12,fontStyle:"italic" }}>"{r.text}"</p>
                  <div style={{ fontWeight:700,fontSize:13,color:B.navy }}>{r.name}</div>
                  <div style={{ fontSize:11,color:B.gray }}>{r.suburb}</div>
                </Card>
              ))}
            </div>

            {/* Social links + WhatsApp CTA */}
            <Card style={{ background:B.light,textAlign:"center",marginBottom:48 }}>
              <div style={{ fontWeight:800,fontSize:20,color:B.navy,marginBottom:8 }}>Follow us for tips, transformations & offers</div>
              <p style={{ color:B.gray,fontSize:13,marginBottom:16 }}>Before/after videos, ironing launches, extraction reveals, and member spotlights — all on our channels.</p>
              <div style={{ display:"flex",gap:10,justifyContent:"center",flexWrap:"wrap" }}>
                {[["Facebook","#1877F2","f"],["Instagram","#E1306C","📷"],["TikTok","#010101","▶"],["LinkedIn","#0A66C2","in"]].map(([n,c,i])=>(
                  <button key={n} style={{ padding:"10px 20px",borderRadius:10,border:`2px solid ${c}`,background:"#fff",color:c,fontWeight:700,fontSize:13,cursor:"pointer",display:"flex",alignItems:"center",gap:6 }}>
                    <span>{i}</span>{n}
                  </button>
                ))}
                <Btn color="#25D366" icon="💬" onClick={()=>whatsapp("Hi Kosha! I'd like to know more.")}>WhatsApp us now</Btn>
              </div>
            </Card>
          </>
        )}

        {/* ── QUOTE PAGE ── */}
        {page==="quote"&&(
          <div style={{ padding:"40px 0" }}>
            <SectionHdr label="AI quote assistant" title="Get your personalised Kosha quote" sub="Answer 5 quick questions and our AI will recommend the best plan for your home in 60 seconds." />
            <QuoteGenerator onBooking={(q)=>{ setPage("book"); }} />
          </div>
        )}

        {/* ── BOOK PAGE ── */}
        {page==="book"&&(
          <div style={{ padding:"40px 0" }}>
            {booking ? (
              <BookingConfirmed booking={booking} onReset={()=>setBooking(null)} />
            ) : (
              <>
                <SectionHdr label="Book a service" title="What can we do for you today?" sub="Select a service, choose your details, and book instantly via WhatsApp or online." />
                <BookingCalculator onComplete={(b)=>{ setBooking(b); window.scrollTo(0,0); }} />
              </>
            )}
          </div>
        )}

        {/* ── PLANS PAGE ── */}
        {page==="plans"&&(
          <div style={{ padding:"40px 0" }}>
            <SectionHdr label="Membership · Bundles · Smart Plans" title="Three products. Three buyer types." sub="Annual membership for discounts. Monthly bundles for flexibility. Subscriptions for dedicated scheduled service." />
            <PlansPage />
          </div>
        )}

      </main>

      {/* ── FOOTER ── */}
      <footer style={{ background:B.navy,marginTop:60,padding:"32px 20px" }}>
        <div style={{ maxWidth:1100,margin:"0 auto",display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:16 }}>
          <div>
            <div style={{ color:"#fff",fontWeight:800,fontSize:16 }}>Kosha Services</div>
            <div style={{ color:B.sky,fontSize:11,letterSpacing:".1em",marginTop:2 }}>BETTER EXPERIENCES.</div>
          </div>
          <div style={{ color:"rgba(255,255,255,.5)",fontSize:12 }}>Windhoek, Namibia · © 2026 Kosha Services</div>
          <Btn small color="#25D366" icon="💬" onClick={()=>whatsapp("Hi Kosha!")}>WhatsApp</Btn>
        </div>
      </footer>
    </div>
  );
}
