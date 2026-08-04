import React, {useMemo, useState} from 'react';
import { Menu, X, MessageCircle, Phone, ArrowRight, Sparkles, ShieldCheck, CalendarDays, CheckCircle2, MapPin, Mail,Download, Home, Building2, Sofa, Shirt, Car, PackageCheck } from 'lucide-react';

const WA='264852959595';
const whatsapp=(msg)=>window.open(`https://wa.me/${WA}?text=${encodeURIComponent(msg)}`,'_blank');

const services=[
 {icon:Home,title:'Home Cleaning',text:'Reliable once-off and recurring home cleaning for studios through large family homes.',price:'From N$450'},
 {icon:Sofa,title:'Upholstery Care',text:'Professional couch, mattress and carpet cleaning with clear, size-based pricing.',price:'From N$90'},
 {icon:Shirt,title:'Press & Deliver',text:'Ironing at home or collection and return options for busy households.',price:'From N$350'},
 {icon:Car,title:'Errands & Concierge',text:'Single errands, multi-errand packs and transport support across Windhoek.',price:'From N$150'},
 {icon:Building2,title:'Business Cleaning',text:'Flexible office cleaning for small teams, growing businesses and weekly contracts.',price:'From N$450'},
 {icon:PackageCheck,title:'Deep & Special Cleans',text:'Move-in/out, Airbnb turnover and post-construction cleaning solutions.',price:'From N$600'}
];

const catalog={
 'Home Cleaning':[
  ['Studio (1 Bedroom)',450],['2 Bedroom',650],['3 Bedroom',950],['4 Bedroom',1500],['5 Bedroom',1700],['6 Bedrooms Up',2500]
 ],
 'Upholstery':[
  ['Armchair',90],['1 Seater Couch',410],['2 Seater Couch',520],['3 Seater Couch',690],['L-Shape Small',750],['L-Shape Medium',850],['L-Shape Large',950],['Single Mattress',460],['Double Mattress',580],['Queen Mattress',650],['King Mattress',700],['Small Carpet',391],['Medium Carpet',480],['Large Carpet',690],['XL Carpet',870]
 ],
 'Errands':[['Single Errand',150],['5 Errand Pack',650],['10 Errand Pack',1200]],
 'Press & Deliver':[['Small Basket',350],['Medium Basket',450],['Large Basket',650]],
 'Business Cleaning':[['Small Office',450],['Medium (2–4 Offices)',850],['Large Office',1200],['Business Cleaning Contract',1800]],
 'Special Services':[['Airbnb Turnover',600],['Post Construction',5500]]
};
const addons=[['Inside Fridge',150],['Inside Oven',200],['Windows',80],['Laundry Wash & Fold',250]];
const plans=[
 {name:'Smart Start',price:999,tag:'Simple routine',items:['1 weekly clean','2 errands','Priority WhatsApp support']},
 {name:'Smart Plus',price:1699,tag:'Most popular',items:['2 weekly cleans','4 errands','Monthly deep clean']},
 {name:'Smart Max',price:2499,tag:'Full household support',items:['3 weekly cleans','8 errands','2 deep cleans']}
];

function App(){
 const [menu,setMenu]=useState(false); const [category,setCategory]=useState('Home Cleaning'); const [item,setItem]=useState(catalog['Home Cleaning'][0][0]); const [qty,setQty]=useState(1); const [selectedAddons,setSelectedAddons]=useState([]); const [member,setMember]=useState('none');
 const chosen=catalog[category].find(x=>x[0]===item) || catalog[category][0];
 const subtotal=chosen[1]*qty + selectedAddons.reduce((s,n)=>s+(addons.find(a=>a[0]===n)?.[1]||0),0);
 const discount=member==='access+'?0.10:member==='access'?0.05:0; const total=Math.round(subtotal*(1-discount));
 const toggleAddon=(name)=>setSelectedAddons(v=>v.includes(name)?v.filter(x=>x!==name):[...v,name]);
 const navTo=(id)=>{document.getElementById(id)?.scrollIntoView({behavior:'smooth'});setMenu(false)};
 return <div>
  <header className="nav"><div className="container nav-inner">
   <button className="brand" onClick={()=>navTo('home')}><img src="/kosha-logo.jpg" alt="Kosha Services logo"/><span><b>Kosha Services</b><small>Better Experiences.</small></span></button>
   <nav className={menu?'nav-links open':'nav-links'}>{['services','quote','plans','about','contact'].map(id=><button key={id} onClick={()=>navTo(id)}>{id[0].toUpperCase()+id.slice(1)}</button>)}<button className="nav-wa" onClick={()=>whatsapp("Hi Kosha! I'd like to book a service.")}><MessageCircle size={18}/> WhatsApp</button></nav>
   <button className="menu" onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button>
  </div></header>

  <main id="home">
   <section className="hero"><div className="container hero-grid"><div>
    <span className="eyebrow"><Sparkles size={16}/> Windhoek home services, simplified</span>
    <h1>Better experiences begin at home.</h1>
    <p>Kosha helps busy households and businesses book professional cleaning, errands, upholstery care and flexible service plans—all in one place.</p>
    <div className="hero-actions"><button className="btn primary" onClick={()=>navTo('quote')}>Get an instant estimate <ArrowRight size={18}/></button><button className="btn secondary" onClick={()=>whatsapp("Hi Kosha! I'd like to book a service.")}><MessageCircle size={18}/> WhatsApp us</button></div>
    <div className="trust-row"><span><ShieldCheck/> Trusted service team</span><span><CalendarDays/> Flexible scheduling</span><span><CheckCircle2/> Clear pricing</span></div>
   </div><div className="hero-panel"><div className="hero-card"><span>Need help choosing?</span><h3>Build your estimate in under a minute.</h3><p>Select a service, add extras and see a live estimate before contacting Kosha.</p><button className="btn light" onClick={()=>navTo('quote')}>Start estimate</button></div></div></div></section>

   <section id="services" className="section"><div className="container"><div className="section-head"><span>What we do</span><h2>Everyday support for homes and businesses</h2><p>Book once, choose a bundle, or join a recurring plan that fits your routine.</p></div><div className="service-grid">{services.map(({icon:Icon,...s})=><article className="service-card" key={s.title}><div className="icon-box"><Icon/></div><h3>{s.title}</h3><p>{s.text}</p><strong>{s.price}</strong><button onClick={()=>{setCategory(s.title==='Deep & Special Cleans'?'Special Services':s.title);navTo('quote')}}>View options <ArrowRight size={16}/></button></article>)}</div></div></section>

   <section id="quote" className="section alt"><div className="container"><div className="section-head"><span>Instant estimate</span><h2>Choose your service and calculate</h2><p>Final prices may vary depending on size, condition and location.</p></div><div className="calculator">
    <div className="calc-form"><label>Service category<select value={category} onChange={e=>{setCategory(e.target.value);setItem(catalog[e.target.value][0][0]);setSelectedAddons([])}}>{Object.keys(catalog).map(k=><option key={k}>{k}</option>)}</select></label>
     <label>Service option<select value={item} onChange={e=>setItem(e.target.value)}>{catalog[category].map(([n,p])=><option key={n} value={n}>{n} — N${p.toLocaleString()}</option>)}</select></label>
     <label>Quantity<input type="number" min="1" value={qty} onChange={e=>setQty(Math.max(1,Number(e.target.value)||1))}/></label>
     <div><span className="label-title">Optional add-ons</span><div className="addon-grid">{addons.map(([n,p])=><button className={selectedAddons.includes(n)?'addon selected':'addon'} key={n} onClick={()=>toggleAddon(n)}><span>{selectedAddons.includes(n)?'✓':'+'}</span>{n}<b>N${p}</b></button>)}</div></div>
     <label>Home Club discount<select value={member} onChange={e=>setMember(e.target.value)}><option value="none">No membership</option><option value="access">Access — 5% off</option><option value="access+">Access Plus — 10% off</option></select></label>
    </div>
    <aside className="summary"><span>Your estimate</span><h3>{chosen[0]}</h3><div className="sum-line"><span>Service × {qty}</span><b>N${(chosen[1]*qty).toLocaleString()}</b></div>{selectedAddons.map(n=><div className="sum-line" key={n}><span>{n}</span><b>N${addons.find(a=>a[0]===n)[1]}</b></div>)}{discount>0&&<div className="sum-line green"><span>Member discount</span><b>-N${Math.round(subtotal*discount)}</b></div>}<div className="sum-total"><span>Estimated total</span><strong>N${total.toLocaleString()}</strong></div><button className="btn primary full" onClick={()=>whatsapp(`Hi Kosha! I'd like to book ${chosen[0]}. Estimated total: N$${total.toLocaleString()}. Please confirm availability and final price.`)}>Book via WhatsApp</button><small>Estimate only. Kosha will confirm the final amount.</small></aside>
   </div></div></section>

   <section id="plans" className="section"><div className="container"><div className="section-head"><span>Smart Plans</span><h2>Consistent help, built into your month</h2><p>Designed for customers who need more than an occasional clean.</p></div><div className="plans-grid">{plans.map(p=><article className="plan-card" key={p.name}><span className="plan-tag">{p.tag}</span><h3>{p.name}</h3><div className="price">N${p.price.toLocaleString()}<small>/month</small></div><ul>{p.items.map(i=><li key={i}><CheckCircle2 size={18}/>{i}</li>)}</ul><button className="btn primary full" onClick={()=>whatsapp(`Hi Kosha! I'd like to sign up for ${p.name} at N$${p.price.toLocaleString()}/month.`)}>Choose {p.name}</button></article>)}</div>
   <div className="mini-grid"><div><h3>Cover Plans</h3><p>Cover Lite N$350 · Cover Plus N$650 · Cover Premium N$1,000</p></div><div><h3>Kosha Home Club</h3><p>Access N$99/year · Access Plus N$199/year</p></div><div><h3>Kosha Bundles</h3><p>Kosha Home N$600 · Family N$1,000 · Elite N$1,800</p></div></div></div></section>

   <section id="about" className="section dark"><div className="container about-grid"><div><span className="eyebrow light-text">Why Kosha</span><h2>More than a cleaning booking.</h2><p>Kosha was created to make everyday household support easier to access, easier to manage and more dependable. The goal is simple: give clients time back while creating better service experiences.</p><button className="btn light" onClick={()=>window.open('/Kosha-Price-List-2026.pdf','_blank')}><Download size={18}/> Download price list</button></div><div className="value-grid">{[['Clear choices','Transparent service categories and starting prices.'],['Flexible support','Once-off services, plans, bundles and memberships.'],['Fast contact','Action buttons open WhatsApp with useful pre-filled messages.'],['Mobile ready','Responsive layout for phones, tablets and desktops.']].map(([a,b])=><div key={a}><h3>{a}</h3><p>{b}</p></div>)}</div></div></section>

   <section className="section"><div className="container cta"><div><span>Ready when you are</span><h2>Tell Kosha what you need.</h2><p>Get a quick estimate or speak directly to the team on WhatsApp.</p></div><div><button className="btn primary" onClick={()=>navTo('quote')}>Build estimate</button><button className="btn secondary" onClick={()=>whatsapp("Hi Kosha! I'd like to know more about your services.")}>Chat on WhatsApp</button></div></div></section>
  </main>

  <footer id="contact"><div className="container footer-grid"><div><img src="/kosha-logo.jpg" alt="Kosha Services"/><p>Professional home and business support designed around better experiences.</p></div><div><h4>Quick links</h4>{['services','quote','plans','about'].map(x=><button key={x} onClick={()=>navTo(x)}>{x[0].toUpperCase()+x.slice(1)}</button>)}</div><div><h4>Contact</h4><p><MapPin size={17}/> Windhoek, Namibia</p><p><Phone size={17}/> +264 85 295 9595</p><p><Mail size={17}/> Contact via Kosha Services</p></div><div><h4>Follow Kosha</h4><div className="socials"><a href="#" aria-label="Facebook"><span aria-hidden="true">f</span></a><a href="#" aria-label="Instagram"><span aria-hidden="true">IG</span></a><a href="#" aria-label="LinkedIn"><span aria-hidden="true">in</span></a></div></div></div><div className="footer-bottom">© 2026 Kosha Services · Better Experiences.</div></footer>
  <button className="floating-wa" onClick={()=>whatsapp("Hi Kosha! I'd like to make an enquiry.")} aria-label="WhatsApp Kosha"><MessageCircle/></button>
 </div>
}
export default App;
