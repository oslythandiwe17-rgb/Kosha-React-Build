import { useState, useRef, useEffect } from "react";

// ─── BRAND ──────────────────────────────────────────────────────────────────
const B={
  navy:"#0D1B4B",royal:"#1565C0",sky:"#4FC3F7",light:"#E8EEF8",
  green:"#1B5E20",lgreen:"#E8F5E9",orange:"#E65100",gold:"#B45309",lgold:"#FFFBEB",
  teal:"#004D40",purple:"#4A0080",red:"#B71C1C",body:"#1A202C",
  gray:"#6B7280",bg:"#F0F4F8",mid:"#1976D2",lgray:"#F8FAFC",
  lred:"#FFEBEE",lpurp:"#F3E8FF",lteal:"#E0F2F1",
};
const fmt=n=>`N$${Number(n).toLocaleString()}`;
const pct=(a,b)=>b?Math.round(a/b*100):0;
const WA="264852959595";

// ─── SHARED ATOMS ───────────────────────────────────────────────────────────
const Pill=({c,bg,children,sm})=>(
  <span style={{display:"inline-block",borderRadius:20,padding:sm?"2px 8px":"4px 12px",
    fontSize:sm?10:11,fontWeight:600,background:bg||c+"18",color:c,letterSpacing:".04em"}}>
    {children}</span>
);
const Btn=({children,onClick,color=B.navy,outline,sm,full,disabled,icon,style:sx})=>(
  <button onClick={disabled?undefined:onClick} style={{
    display:"flex",alignItems:"center",justifyContent:"center",gap:6,
    width:full?"100%":undefined,padding:sm?"7px 14px":"11px 20px",
    borderRadius:10,fontWeight:700,fontSize:sm?12:13,cursor:disabled?"not-allowed":"pointer",
    border:outline?`2px solid ${color}`:"none",
    background:disabled?"#E2E8F0":outline?"transparent":color,
    color:disabled?"#9CA3AF":outline?color:"#fff",
    opacity:disabled?.6:1,transition:"opacity .12s",...sx}}
  onMouseOver={e=>{if(!disabled)e.currentTarget.style.opacity=".82"}}
  onMouseOut={e=>{e.currentTarget.style.opacity="1"}}
  >{icon&&<span>{icon}</span>}{children}</button>
);
const Card=({children,s,p:pad=18})=>(
  <div style={{background:"#fff",borderRadius:16,padding:pad,
    boxShadow:"0 2px 16px rgba(13,27,75,.07)",border:"1px solid #E8EEF8",...s}}>
    {children}</div>
);
const Lbl=({children,color=B.gray})=>(
  <div style={{fontSize:10,fontWeight:700,letterSpacing:".09em",textTransform:"uppercase",
    color,marginBottom:5}}>{children}</div>
);
const Avatar=({initials,size=36,color=B.navy})=>(
  <div style={{width:size,height:size,borderRadius:"50%",
    background:`linear-gradient(135deg,${color},${color}CC)`,flexShrink:0,
    display:"flex",alignItems:"center",justifyContent:"center",
    fontSize:size*.32,fontWeight:700,color:"#fff"}}>{initials}</div>
);
function Bar({pct:v,color=B.royal,h=6,animate=true}){
  return(
    <div style={{height:h,background:"#E8EEF8",borderRadius:h/2,overflow:"hidden"}}>
      <div style={{height:"100%",width:`${v}%`,background:color,borderRadius:h/2,
        transition:animate?"width 1.2s cubic-bezier(.4,0,.2,1)":"none"}}/>
    </div>
  );
}
function AnimNum({target,prefix="",suffix="",dur=1000}){
  const [v,setV]=useState(0);const r=useRef();
  useEffect(()=>{
    const s=performance.now();
    const step=t=>{const p=Math.min((t-s)/dur,1),e=1-Math.pow(1-p,3);
      setV(Math.round(e*target));if(p<1)r.current=requestAnimationFrame(step);};
    r.current=requestAnimationFrame(step);
    return()=>cancelAnimationFrame(r.current);
  },[target]);
  return <span>{prefix}{v.toLocaleString()}{suffix}</span>;
}
const StatBox=({icon,label,val,sub,color=B.navy,bg})=>(
  <div style={{background:bg||color+"10",borderRadius:12,padding:"14px 16px"}}>
    <div style={{fontSize:20,marginBottom:6}}>{icon}</div>
    <div style={{fontSize:22,fontWeight:800,color,lineHeight:1}}>{val}</div>
    <div style={{fontSize:12,fontWeight:600,color,marginTop:3}}>{label}</div>
    {sub&&<div style={{fontSize:11,color:B.gray,marginTop:2}}>{sub}</div>}
  </div>
);

// ══════════════════════════════════════════════════════════════════════════════
//  PART A — MONTHLY DIGEST (Customer Portal)
// ══════════════════════════════════════════════════════════════════════════════
const DIGEST={
  client:{name:"Heather Hacker",suburb:"Klein Windhoek",plan:"Smart Plus",
    joinDate:"January 2026",avatar:"HH",tier:"Gold",tierIcon:"🥇",months:5},
  month:{label:"June 2026",cleans:6,errands:9,ironing:0,upholstery:0,
    paygEquiv:2950,planCost:1699,saved:1251,timeSaved:12.5,
    deepClean:true,proName:"Maria Kapolo",proRating:4.9,proVisits:24},
  ytd:{saved:11420,hours:103,target:17000,cleans:27,errands:41},
  homepoints:{earned:700,balance:14375,milestone:15000,reward:"Free deep clean",
    events:[{desc:"6 × weekly clean debit",pts:600},{desc:"Referral — Melodia D.",pts:100}]},
  street:{name:"Beethoven Street",members:3,multiplier:1.5,pointsBonus:350},
  pro:{name:"Maria Kapolo",initials:"MK",rating:4.9,visits:24,streak:5,
    communityHours:2400,workers:37,housing:12,youth:5},
  tier:{current:"Gold",next:"Platinum",tenure:{done:5,total:12},
    usage:{done:27,total:40},referrals:{done:3,total:5}},
  nextMonth:{bookings:[
    {date:"Mon 7 Jul",service:"Weekly clean"},
    {date:"Wed 9 Jul",service:"Weekly clean"},
    {date:"Mon 14 Jul",service:"Weekly clean"},
  ]},
  qa:[
    {date:"Mon 16 Jun",room:"Living room",score:98,note:"Couch cushions perfectly arranged"},
    {date:"Wed 11 Jun",room:"Kitchen",score:100,note:"Spotless — all surfaces wiped"},
    {date:"Mon 9 Jun",room:"Master bedroom",score:96,note:"Under-bed dust noted, cleared"},
  ],
};

function MonthlyDigest(){
  const d=DIGEST;
  const ytdPct=pct(d.ytd.saved,d.ytd.target);
  const tenurePct=pct(d.tier.tenure.done,d.tier.tenure.total);
  const usagePct=pct(d.tier.usage.done,d.tier.usage.total);
  const refPct=pct(d.tier.referrals.done,d.tier.referrals.total);
  const ptsPct=pct(d.homepoints.balance,d.homepoints.milestone);
  const avgQa=Math.round(d.qa.reduce((s,q)=>s+q.score,0)/d.qa.length);

  return(
    <div style={{background:B.bg,minHeight:"100vh",fontFamily:"'Segoe UI',system-ui,sans-serif",
      padding:"0 0 48px"}}>

      {/* ── HERO HEADER ── */}
      <div style={{background:`linear-gradient(160deg,${B.navy} 0%,#1565C0 60%,#004D40 100%)`,
        padding:"36px 28px 32px",position:"relative",overflow:"hidden"}}>
        <div style={{position:"absolute",top:-40,right:-40,width:200,height:200,
          borderRadius:"50%",background:"rgba(79,195,247,.07)"}}/>
        <div style={{position:"absolute",bottom:-60,left:-20,width:160,height:160,
          borderRadius:"50%",background:"rgba(79,195,247,.05)"}}/>

        <div style={{display:"flex",alignItems:"center",gap:14,marginBottom:20,position:"relative"}}>
          <Avatar initials={d.client.avatar} size={52}/>
          <div>
            <div style={{color:"rgba(255,255,255,.6)",fontSize:11,fontWeight:700,
              letterSpacing:".1em",textTransform:"uppercase"}}>Monthly Digest</div>
            <div style={{color:"#fff",fontSize:22,fontWeight:800,lineHeight:1.2,marginTop:3}}>
              {d.client.name}
            </div>
            <div style={{display:"flex",gap:8,marginTop:6,flexWrap:"wrap"}}>
              <span style={{background:"rgba(255,255,255,.15)",color:"#fff",fontSize:11,
                fontWeight:600,padding:"3px 10px",borderRadius:20}}>{d.client.plan}</span>
              <span style={{background:`${B.gold}33`,color:B.gold,fontSize:11,
                fontWeight:700,padding:"3px 10px",borderRadius:20}}>
                {d.client.tierIcon} {d.client.tier}
              </span>
              <span style={{background:"rgba(255,255,255,.1)",color:"rgba(255,255,255,.7)",
                fontSize:11,padding:"3px 10px",borderRadius:20}}>
                {d.client.months} months as member
              </span>
            </div>
          </div>
          <div style={{marginLeft:"auto",textAlign:"right"}}>
            <div style={{color:"rgba(255,255,255,.5)",fontSize:11}}>Period</div>
            <div style={{color:B.sky,fontSize:18,fontWeight:800}}>{d.month.label}</div>
          </div>
        </div>

        {/* Hero savings strip */}
        <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:10,position:"relative"}}>
          {[
            {icon:"💰",val:fmt(d.month.saved),label:"Saved this month",sub:`vs ${fmt(d.month.paygEquiv)} PAYG`,color:"#4ADE80"},
            {icon:"⏳",val:`${d.month.timeSaved} hrs`,label:"Time freed",sub:"vs doing it yourself",color:B.sky},
            {icon:"⭐",val:`+${d.homepoints.earned} pts`,label:"HomePoints earned",sub:`Balance: ${d.homepoints.balance.toLocaleString()} pts`,color:B.gold},
          ].map(item=>(
            <div key={item.label} style={{background:"rgba(255,255,255,.1)",borderRadius:12,
              padding:"13px 14px",backdropFilter:"blur(4px)"}}>
              <div style={{fontSize:18,marginBottom:5}}>{item.icon}</div>
              <div style={{color:item.color,fontSize:20,fontWeight:800,lineHeight:1}}>{item.val}</div>
              <div style={{color:"#fff",fontSize:11,fontWeight:600,marginTop:4}}>{item.label}</div>
              <div style={{color:"rgba(255,255,255,.5)",fontSize:10,marginTop:2}}>{item.sub}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{maxWidth:680,margin:"0 auto",padding:"20px 16px",
        display:"flex",flexDirection:"column",gap:16}}>

        {/* ── THIS MONTH ACTIVITY ── */}
        <Card>
          <Lbl>This month at a glance</Lbl>
          <div style={{display:"grid",gridTemplateColumns:"repeat(2,1fr)",gap:8,marginTop:8}}>
            {[
              {icon:"🧹",n:d.month.cleans,label:"Cleans done",color:B.royal},
              {icon:"🏃",n:d.month.errands,label:"Errands completed",color:B.teal},
              {icon:"📅",n:`${fmt(d.month.planCost)}/mo`,label:"Your plan cost",color:B.navy},
              {icon:"💎",n:fmt(d.month.paygEquiv),label:"PAYG would cost",color:B.gray},
            ].map(i=>(
              <div key={i.label} style={{background:i.color+"0D",borderRadius:10,
                padding:"12px 14px",display:"flex",gap:10,alignItems:"center"}}>
                <span style={{fontSize:22}}>{i.icon}</span>
                <div>
                  <div style={{fontSize:16,fontWeight:800,color:i.color,lineHeight:1}}>{i.n}</div>
                  <div style={{fontSize:11,color:B.gray,marginTop:2}}>{i.label}</div>
                </div>
              </div>
            ))}
          </div>
          {d.month.deepClean&&(
            <div style={{marginTop:10,background:B.lgold,border:`1px solid ${B.gold}44`,
              borderRadius:10,padding:"8px 12px",fontSize:12,color:B.gold,fontWeight:500}}>
              ✨ Monthly deep clean included this month — surfaces, appliances, all rooms.
            </div>
          )}
        </Card>

        {/* ── YOUR PRO ── */}
        <Card>
          <Lbl>Your dedicated Pro</Lbl>
          <div style={{display:"flex",alignItems:"center",gap:12,margin:"10px 0 14px"}}>
            <Avatar initials={d.pro.initials} size={48} color={B.mid}/>
            <div style={{flex:1}}>
              <div style={{fontSize:16,fontWeight:800,color:B.navy}}>{d.pro.name}</div>
              <div style={{display:"flex",gap:10,marginTop:4,flexWrap:"wrap"}}>
                <span style={{fontSize:12,color:B.gold}}>{"★".repeat(5)} {d.pro.rating}</span>
                <span style={{fontSize:12,color:B.gray}}>{d.pro.visits} visits to your home</span>
              </div>
            </div>
            <div style={{textAlign:"center",background:B.lgreen,borderRadius:10,padding:"8px 14px"}}>
              <div style={{fontSize:18,fontWeight:800,color:B.green}}>{d.pro.streak}</div>
              <div style={{fontSize:10,color:B.green,fontWeight:600}}>month streak</div>
            </div>
          </div>
          <div style={{borderTop:"1px solid #E8EEF8",paddingTop:12}}>
            <Lbl>Today Maria helped</Lbl>
            <div style={{display:"grid",gridTemplateColumns:"repeat(2,1fr)",gap:6,marginTop:6}}>
              {[["💰","Income Record Updated"],["📋","Work History Updated"],
                ["🏠","Housing Readiness +1"],["🌍",`${d.pro.communityHours.toLocaleString()} hrs this month`]].map(([icon,txt])=>(
                <div key={txt} style={{display:"flex",gap:7,alignItems:"center",
                  background:"#F8FAFC",borderRadius:8,padding:"7px 10px",fontSize:11,color:B.body}}>
                  <span>{icon}</span>{txt}
                </div>
              ))}
            </div>
          </div>
        </Card>

        {/* ── QA REPORTS ── */}
        <Card>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
            <Lbl style={{margin:0}}>QA reports this month</Lbl>
            <div style={{background:avgQa>=98?B.lgreen:B.lgold,borderRadius:20,
              padding:"3px 12px",fontSize:12,fontWeight:800,
              color:avgQa>=98?B.green:B.gold}}>
              Avg {avgQa}/100
            </div>
          </div>
          {d.qa.map((q,i)=>(
            <div key={i} style={{display:"flex",gap:12,alignItems:"flex-start",
              padding:"10px 0",borderBottom:i<d.qa.length-1?"1px solid #E8EEF8":"none"}}>
              <div style={{width:42,height:42,borderRadius:10,flexShrink:0,
                background:q.score>=98?B.lgreen:B.lgold,
                display:"flex",alignItems:"center",justifyContent:"center"}}>
                <div style={{fontSize:14,fontWeight:800,
                  color:q.score>=98?B.green:B.gold}}>{q.score}</div>
              </div>
              <div style={{flex:1}}>
                <div style={{fontSize:12,fontWeight:600,color:B.navy}}>{q.date} · {q.room}</div>
                <div style={{fontSize:11,color:B.gray,marginTop:2}}>{q.note}</div>
              </div>
              <span style={{fontSize:10,fontWeight:700,color:q.score>=98?B.green:B.gold,flexShrink:0}}>
                {q.score>=98?"✓ Perfect":"⚡ Good"}
              </span>
            </div>
          ))}
        </Card>

        {/* ── YTD SAVINGS ── */}
        <Card s={{background:`linear-gradient(135deg,${B.navy},#1565C0)`,border:"none"}}>
          <Lbl color={B.sky}>Year-to-date savings — since you joined</Lbl>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,margin:"12px 0 14px"}}>
            <div style={{background:"rgba(255,255,255,.1)",borderRadius:12,padding:"14px"}}>
              <div style={{color:"rgba(255,255,255,.6)",fontSize:11}}>💰 Total saved</div>
              <div style={{color:"#4ADE80",fontSize:26,fontWeight:800,lineHeight:1.1,marginTop:4}}>
                <AnimNum target={d.ytd.saved} prefix="N$"/>
              </div>
            </div>
            <div style={{background:"rgba(255,255,255,.1)",borderRadius:12,padding:"14px"}}>
              <div style={{color:"rgba(255,255,255,.6)",fontSize:11}}>⏳ Hours freed</div>
              <div style={{color:B.sky,fontSize:26,fontWeight:800,lineHeight:1.1,marginTop:4}}>
                <AnimNum target={d.ytd.hours} suffix=" hrs"/>
              </div>
            </div>
          </div>
          <div style={{marginBottom:6,display:"flex",justifyContent:"space-between",
            fontSize:11,color:"rgba(255,255,255,.6)"}}>
            <span>Progress toward {fmt(d.ytd.target)} annual estimate</span>
            <span style={{color:B.sky,fontWeight:700}}>{ytdPct}%</span>
          </div>
          <div style={{height:8,background:"rgba(255,255,255,.1)",borderRadius:4,overflow:"hidden"}}>
            <div style={{height:"100%",width:`${ytdPct}%`,
              background:"linear-gradient(90deg,#4FC3F7,#4ADE80)",borderRadius:4}}/>
          </div>
        </Card>

        {/* ── HOMEPOINTS ── */}
        <Card>
          <Lbl>HomePoints this month</Lbl>
          <div style={{display:"flex",gap:12,alignItems:"center",margin:"10px 0 14px"}}>
            <div style={{background:B.navy,borderRadius:12,padding:"12px 18px",textAlign:"center"}}>
              <div style={{color:B.sky,fontSize:24,fontWeight:800}}>+{d.homepoints.earned}</div>
              <div style={{color:"rgba(255,255,255,.6)",fontSize:10,marginTop:2}}>earned</div>
            </div>
            <div style={{flex:1}}>
              {d.homepoints.events.map((e,i)=>(
                <div key={i} style={{display:"flex",justifyContent:"space-between",
                  padding:"5px 0",borderBottom:i<d.homepoints.events.length-1?"1px solid #E8EEF8":"none",
                  fontSize:12}}>
                  <span style={{color:B.body}}>{e.desc}</span>
                  <span style={{fontWeight:700,color:B.royal}}>+{e.pts}</span>
                </div>
              ))}
            </div>
          </div>
          <div style={{background:B.light,borderRadius:10,padding:"10px 14px",marginBottom:10}}>
            <div style={{display:"flex",justifyContent:"space-between",marginBottom:5,fontSize:12}}>
              <span style={{color:B.navy,fontWeight:600}}>Balance: {d.homepoints.balance.toLocaleString()} pts</span>
              <span style={{color:B.gray}}>{d.homepoints.milestone.toLocaleString()} pts = {d.homepoints.reward}</span>
            </div>
            <Bar pct={ptsPct} color={B.royal} h={7}/>
            <div style={{fontSize:11,color:B.gray,marginTop:4}}>
              {(d.homepoints.milestone-d.homepoints.balance).toLocaleString()} pts to free deep clean
            </div>
          </div>
          {d.street.pointsBonus>0&&(
            <div style={{background:"#F3E8FF",border:`1px solid ${B.purple}33`,
              borderRadius:10,padding:"8px 12px",fontSize:12,color:B.purple,fontWeight:500}}>
              🏘️ Street Club bonus: +{d.street.pointsBonus} pts from {d.street.multiplier}× multiplier ({d.street.name} · {d.street.members} households)
            </div>
          )}
        </Card>

        {/* ── TIER PROGRESS ── */}
        <Card>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
            <Lbl style={{margin:0}}>Your path to Platinum</Lbl>
            <span style={{background:B.lgold,color:B.gold,fontSize:11,fontWeight:700,
              padding:"3px 10px",borderRadius:20}}>{d.client.tierIcon} {d.tier.current}</span>
          </div>
          {[
            {label:"Tenure",done:d.tier.tenure.done,total:d.tier.tenure.total,unit:"months",color:B.royal},
            {label:"Cleans used",done:d.tier.usage.done,total:d.tier.usage.total,unit:"total",color:B.green},
            {label:"Referrals made",done:d.tier.referrals.done,total:d.tier.referrals.total,unit:"total",color:B.gold},
          ].map(r=>(
            <div key={r.label} style={{marginBottom:12}}>
              <div style={{display:"flex",justifyContent:"space-between",fontSize:12,marginBottom:4}}>
                <span style={{color:B.body,fontWeight:500}}>{r.label}</span>
                <span style={{color:r.color,fontWeight:700}}>{r.done} / {r.total} {r.unit}</span>
              </div>
              <Bar pct={pct(r.done,r.total)} color={r.color} h={6}/>
            </div>
          ))}
          <div style={{background:B.lgreen,borderRadius:10,padding:"10px 14px",
            fontSize:12,color:B.green,fontWeight:500}}>
            💡 {d.tier.referrals.total-d.tier.referrals.done} more referrals + {d.tier.tenure.total-d.tier.tenure.done} more months unlocks <strong>Platinum</strong> — Named Pro + 5× HomePoints + 24-Hour Rescue™
          </div>
        </Card>

        {/* ── NEXT MONTH ── */}
        <Card>
          <Lbl>Your July schedule — already confirmed</Lbl>
          <div style={{display:"flex",flexDirection:"column",gap:8,marginTop:8}}>
            {d.nextMonth.bookings.map((bk,i)=>(
              <div key={i} style={{display:"flex",alignItems:"center",gap:12,
                padding:"10px 12px",background:B.light,borderRadius:10}}>
                <span style={{fontSize:18}}>📅</span>
                <div style={{flex:1}}>
                  <div style={{fontSize:13,fontWeight:600,color:B.navy}}>{bk.date}</div>
                  <div style={{fontSize:11,color:B.gray,marginTop:1}}>{bk.service} · Maria Kapolo</div>
                </div>
                <span style={{fontSize:11,fontWeight:600,color:B.green}}>● Confirmed</span>
              </div>
            ))}
          </div>
          <div style={{marginTop:12,borderTop:"1px solid #E8EEF8",paddingTop:12,
            fontSize:12,color:B.gray,lineHeight:1.6}}>
            Need to reschedule or add an extra service? <span style={{color:B.royal,fontWeight:600,cursor:"pointer"}}
              onClick={()=>window.open(`https://wa.me/${WA}?text=Hi Kosha! I'd like to adjust my July schedule.`)}>
              WhatsApp us →
            </span>
          </div>
        </Card>

        {/* ── FOOTER CTA ── */}
        <div style={{background:`linear-gradient(135deg,${B.navy},#1565C0)`,borderRadius:16,
          padding:"24px 22px",textAlign:"center"}}>
          <div style={{color:B.sky,fontSize:11,fontWeight:700,letterSpacing:".1em",
            textTransform:"uppercase",marginBottom:8}}>Better Experiences.</div>
          <div style={{color:"#fff",fontSize:17,fontWeight:800,marginBottom:6}}>
            Thank you for being a Kosha client, {d.client.name.split(" ")[0]}.
          </div>
          <div style={{color:"rgba(255,255,255,.6)",fontSize:13,lineHeight:1.6,marginBottom:16}}>
            Every clean builds a future — for your home and for Maria's family.
          </div>
          <div style={{display:"flex",gap:10,justifyContent:"center",flexWrap:"wrap"}}>
            <Btn sm color="#25D366" icon="💬"
              onClick={()=>window.open(`https://wa.me/${WA}?text=Hi Kosha!`)}>
              WhatsApp us
            </Btn>
            <Btn sm outline color="#fff">Refer a friend → 500 pts</Btn>
          </div>
        </div>

      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════════
//  PART B — ADMIN PORTAL
// ══════════════════════════════════════════════════════════════════════════════

// ─── ADMIN MOCK DATA ────────────────────────────────────────────────────────
const AD={
  revenue:{month:55420,target:55000,prev:42609,sub:35400,payg:14020,bundles:6000,
    ytd:253000,ytdTarget:280000,
    trend:[42609,50575,47478,63470,39387,42609,55420]},
  cos:{proPayouts:18200,refunds:450,adSpend:2400,ops:1200,total:22250},
  clients:{active:68,subscribers:52,subPct:78,bundles:11,payg:5,lapsed:22,atRisk:8,
    newThisMonth:6,churn:4,churnPct:5.8},
  bookings:{total:187,completed:179,cancelled:5,noshow:3,avgRating:4.82,
    pending:[
      {id:"KB-2271",client:"Gaby H.",suburb:"Klein WHK",date:"Mon 23 Jun",time:"08:00",service:"Smart Plus clean",pro:"Maria K.",status:"confirmed"},
      {id:"KB-2272",client:"Leigh Ann N.",suburb:"Olympia",date:"Mon 23 Jun",time:"09:30",service:"Smart Plus clean",pro:"Anna S.",status:"confirmed"},
      {id:"KB-2273",client:"Elma M.",suburb:"Pioneerspark",date:"Tue 24 Jun",time:"08:00",service:"Smart Start clean",pro:"Tina B.",status:"confirmed"},
      {id:"KB-2274",client:"Namforce Life",suburb:"CBD",date:"Tue 24 Jun",time:"10:00",service:"Office clean",pro:"John N.",status:"pending"},
      {id:"KB-2275",client:"Tian B.",suburb:"Academia",date:"Wed 25 Jun",time:"08:30",service:"Smart Start clean",pro:"Maria K.",status:"confirmed"},
    ]},
  debits:{run:48,collected:45,failed:3,pending:2,totalCollected:76500,
    failed_list:[
      {client:"Anna J.",plan:"Smart Start",amount:999,reason:"Insufficient funds",date:"1 Jun"},
      {client:"Peter M.",plan:"Cover Plus",amount:599,reason:"Account closed",date:"1 Jun"},
      {client:"Sandra K.",plan:"Smart Plus",amount:1699,reason:"Bank block",date:"1 Jun"},
    ]},
  signups:{month:6,ytd:41,
    list:[
      {name:"Uunona Family",plan:"Cover Lite",date:"18 Jun",suburb:"Otjomuise",channel:"WhatsApp"},
      {name:"Melodia Dreyer",plan:"Smart Start",date:"15 Jun",suburb:"Academia",channel:"Referral"},
      {name:"Ghana High Commission",plan:"Office",date:"12 Jun",suburb:"CBD",channel:"Email"},
      {name:"Namforce Life",plan:"Bundle",date:"10 Jun",suburb:"CBD",channel:"LinkedIn"},
      {name:"Viktor Ambondo",plan:"Cover Lite",date:"6 Jun",suburb:"Dorado Park",channel:"TikTok"},
      {name:"Mia Lee",plan:"Smart Start",date:"3 Jun",suburb:"Khomasdal",channel:"Facebook"},
    ]},
  points:{totalIssued:284000,totalRedeemed:47000,outstanding:237000,
    accounts:[
      {client:"Gaby H.",balance:22400,tier:"Platinum",multiplier:"1×"},
      {client:"Heather H.",balance:14375,tier:"Gold",multiplier:"1.5×"},
      {client:"Leigh Ann N.",balance:9800,tier:"Gold",multiplier:"1×"},
      {client:"Elma M.",balance:5200,tier:"Silver",multiplier:"1×"},
    ]},
  pricing:{
    cleans:[
      {id:"studio",name:"Studio/1-bed",payg:350,cost:180,margin:49},
      {id:"bed2",name:"2-Bedroom",payg:450,cost:220,margin:51},
      {id:"bed3",name:"3-Bedroom",payg:550,cost:260,margin:53},
      {id:"bed4",name:"4-Bedroom",payg:700,cost:320,margin:54},
      {id:"bed5",name:"5-Bedroom",payg:850,cost:390,margin:54},
    ],
    addons:[
      {name:"Inside fridge",price:150,cost:60,margin:60},
      {name:"Oven deep clean",price:200,cost:80,margin:60},
      {name:"Windows (per room)",price:80,cost:32,margin:60},
    ]},
  qa:{avgScore:97.4,perfect:112,good:54,needs_review:13,
    recent:[
      {id:"QA-441",date:"Wed 18 Jun",client:"Gaby H.",pro:"Maria K.",score:100,flag:null},
      {id:"QA-440",date:"Wed 18 Jun",client:"Heather H.",pro:"Maria K.",score:98,flag:null},
      {id:"QA-439",date:"Tue 17 Jun",client:"Leigh Ann N.",pro:"Anna S.",score:95,flag:"Client noted dusty skirting"},
      {id:"QA-438",date:"Tue 17 Jun",client:"Elma M.",pro:"Tina B.",score:88,flag:"Pro arrived 22 mins late"},
      {id:"QA-437",date:"Mon 16 Jun",client:"Musiyalike M.",pro:"John N.",score:100,flag:null},
    ]},
  zones:{
    data:[
      {zone:"Klein Windhoek",subs:18,utilPct:92,proCount:3,avgTrip:4.2,revenue:28900},
      {zone:"Olympia",subs:12,utilPct:88,proCount:2,avgTrip:3.8,revenue:18400},
      {zone:"Pioneerspark",subs:9,utilPct:84,proCount:2,avgTrip:5.1,revenue:14200},
      {zone:"Academia",subs:7,utilPct:79,proCount:1,avgTrip:6.3,revenue:10800},
      {zone:"CBD / Office",subs:4,utilPct:95,proCount:1,avgTrip:2.1,revenue:8900},
      {zone:"Other / Mixed",subs:2,utilPct:60,proCount:1,avgTrip:12.0,revenue:3200},
    ]},
  pros:{
    list:[
      {name:"Maria Kapolo",initials:"MK",zone:"Klein WHK / Olympia",jobs:24,util:95,rating:4.9,income:6200,status:"active"},
      {name:"Anna Shikongo",initials:"AS",zone:"Olympia / Pioneer",jobs:19,util:88,rating:4.8,income:4900,status:"active"},
      {name:"Tina Boois",initials:"TB",zone:"Pioneerspark / Academia",jobs:16,util:82,rating:4.7,income:4100,status:"active"},
      {name:"John Nghipunya",initials:"JN",zone:"CBD / Mixed",jobs:14,util:79,rating:4.6,income:3600,status:"active"},
      {name:"Sara Kamati",initials:"SK",zone:"Hochland / Auasblick",jobs:8,util:52,rating:4.5,income:2050,status:"underutilised"},
    ]},
};

// ─── ADMIN ATOMS ────────────────────────────────────────────────────────────
const KPI=({icon,label,val,sub,delta,color=B.navy,bg})=>(
  <div style={{background:bg||"#fff",borderRadius:14,padding:"16px 18px",
    border:"1px solid #E8EEF8",boxShadow:"0 2px 12px rgba(13,27,75,.06)"}}>
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
      <div style={{fontSize:22}}>{icon}</div>
      {delta!=null&&(
        <span style={{fontSize:11,fontWeight:700,padding:"2px 8px",borderRadius:20,
          background:delta>=0?B.lgreen:B.lred,color:delta>=0?B.green:B.red}}>
          {delta>=0?"+":""}{delta}%
        </span>
      )}
    </div>
    <div style={{fontSize:22,fontWeight:800,color,marginTop:8,lineHeight:1}}>{val}</div>
    <div style={{fontSize:12,fontWeight:600,color:B.body,marginTop:4}}>{label}</div>
    {sub&&<div style={{fontSize:11,color:B.gray,marginTop:2}}>{sub}</div>}
  </div>
);

const MiniBar=({rows,maxVal})=>(
  <div style={{display:"flex",alignItems:"flex-end",gap:3,height:48}}>
    {rows.map((v,i)=>{
      const h=Math.round((v/maxVal)*48);
      const isLast=i===rows.length-1;
      return(
        <div key={i} title={fmt(v)} style={{flex:1,height:h,borderRadius:"3px 3px 0 0",
          background:isLast?B.navy:B.light,transition:"height .6s ease"}}/>
      );
    })}
  </div>
);

const StatusDot=({status})=>{
  const map={confirmed:[B.green,"Confirmed"],pending:[B.gold,"Pending"],
    failed:[B.red,"Failed"],active:[B.green,"Active"],underutilised:[B.orange,"Low util"]};
  const [c,l]=map[status]||[B.gray,status];
  return <span style={{display:"inline-flex",alignItems:"center",gap:4,fontSize:11,
    fontWeight:600,color:c}}><span style={{width:6,height:6,borderRadius:"50%",
    background:c,flexShrink:0}}/>  {l}</span>;
};

function AdminTable({cols,rows,colWidths}){
  return(
    <div style={{overflowX:"auto"}}>
      <table style={{width:"100%",borderCollapse:"collapse",fontSize:12}}>
        <thead>
          <tr style={{background:B.navy}}>
            {cols.map((c,i)=>(
              <th key={i} style={{padding:"9px 12px",textAlign:"left",fontWeight:700,
                color:"#fff",fontSize:11,letterSpacing:".06em",textTransform:"uppercase",
                width:colWidths?.[i],whiteSpace:"nowrap"}}>{c}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row,ri)=>(
            <tr key={ri} style={{background:ri%2===0?"#fff":B.lgray}}>
              {row.map((cell,ci)=>(
                <td key={ci} style={{padding:"9px 12px",color:B.body,
                  borderBottom:"1px solid #E8EEF8",verticalAlign:"middle"}}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// ─── ADMIN SECTIONS ─────────────────────────────────────────────────────────
function AdminOverview(){
  const r=AD.revenue,c=AD.cos;
  const margin=Math.round((r.month-c.total)/r.month*100);
  const revenueVsPrev=Math.round((r.month-r.prev)/r.prev*100);
  return(
    <div style={{display:"flex",flexDirection:"column",gap:16}}>
      {/* Top KPIs */}
      <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:12}}>
        <KPI icon="💰" label="Revenue — June" val={fmt(r.month)} sub={`Target: ${fmt(r.target)}`} delta={revenueVsPrev} color={B.navy}/>
        <KPI icon="📊" label="Gross margin" val={`${margin}%`} sub={`CoS: ${fmt(c.total)}`} delta={3} color={B.green}/>
        <KPI icon="👥" label="Active clients" val={r.month>0?c.clients||AD.clients.active:0} sub={`${AD.clients.subPct}% subscribers`} delta={9} color={B.royal}/>
        <KPI icon="⚡" label="Monthly churn" val={`${AD.clients.churnPct}%`} sub={`${AD.clients.churn} cancellations`} delta={-1} color={AD.clients.churnPct>6?B.red:B.orange}/>
      </div>

      {/* Revenue vs Target + trend */}
      <div style={{display:"grid",gridTemplateColumns:"2fr 1fr",gap:12}}>
        <Card>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}>
            <Lbl style={{margin:0}}>Revenue breakdown — June 2026</Lbl>
            <span style={{fontSize:12,fontWeight:700,
              color:r.month>=r.target?B.green:B.orange}}>
              {r.month>=r.target?"✓ Target met":"⚡ "+pct(r.month,r.target)+"% of target"}
            </span>
          </div>
          {[
            {label:"Subscriptions (Smart Plans)",val:r.sub,color:B.navy},
            {label:"Bundles & Cover Plans",val:r.bundles,color:B.mid},
            {label:"PAYG",val:r.payg,color:B.royal},
          ].map(item=>(
            <div key={item.label} style={{marginBottom:10}}>
              <div style={{display:"flex",justifyContent:"space-between",fontSize:12,marginBottom:4}}>
                <span style={{color:B.body}}>{item.label}</span>
                <span style={{fontWeight:700,color:item.color}}>{fmt(item.val)}</span>
              </div>
              <Bar pct={pct(item.val,r.month)} color={item.color} h={6}/>
            </div>
          ))}
          <div style={{borderTop:"1px solid #E8EEF8",paddingTop:12,marginTop:4,
            display:"flex",justifyContent:"space-between",fontSize:13}}>
            <span style={{fontWeight:700,color:B.body}}>Total</span>
            <span style={{fontWeight:800,color:B.navy,fontSize:16}}>{fmt(r.month)}</span>
          </div>
        </Card>
        <Card>
          <Lbl>6-month trend</Lbl>
          <div style={{marginTop:8}}>
            <MiniBar rows={r.trend} maxVal={Math.max(...r.trend)}/>
            <div style={{display:"flex",justifyContent:"space-between",marginTop:6,fontSize:9,color:B.gray}}>
              {["D","J","F","M","A","M","J"].map(m=><span key={m}>{m}</span>)}
            </div>
          </div>
          <div style={{marginTop:14,display:"flex",flexDirection:"column",gap:8}}>
            {[
              {label:"CoS — Pro payouts",val:c.proPayouts,color:B.red},
              {label:"CoS — Refunds",val:c.refunds,color:B.orange},
              {label:"CoS — Ad spend",val:c.adSpend,color:B.gold},
              {label:"CoS — Ops",val:c.ops,color:B.gray},
            ].map(i=>(
              <div key={i.label} style={{display:"flex",justifyContent:"space-between",fontSize:11}}>
                <span style={{color:B.gray}}>{i.label}</span>
                <span style={{fontWeight:600,color:i.color}}>{fmt(i.val)}</span>
              </div>
            ))}
            <div style={{borderTop:"1px solid #E8EEF8",paddingTop:8,display:"flex",
              justifyContent:"space-between",fontSize:12}}>
              <span style={{fontWeight:700}}>Total CoS</span>
              <span style={{fontWeight:800,color:B.red}}>{fmt(c.total)}</span>
            </div>
            <div style={{background:B.lgreen,borderRadius:8,padding:"8px 10px",
              display:"flex",justifyContent:"space-between",fontSize:12}}>
              <span style={{fontWeight:700,color:B.green}}>Gross profit</span>
              <span style={{fontWeight:800,color:B.green}}>{fmt(r.month-c.total)} · {margin}%</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}

function AdminBookings(){
  const b=AD.bookings;
  return(
    <div style={{display:"flex",flexDirection:"column",gap:14}}>
      <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:10}}>
        <KPI icon="📅" label="Total bookings" val={b.total} sub="June 2026" color={B.navy}/>
        <KPI icon="✅" label="Completed" val={b.completed} sub={`${pct(b.completed,b.total)}% completion rate`} color={B.green}/>
        <KPI icon="❌" label="Cancelled" val={b.cancelled} sub={`${b.noshow} no-shows`} color={B.orange}/>
        <KPI icon="⭐" label="Avg QA score" val={b.avgRating} sub="Client satisfaction" color={B.royal}/>
      </div>
      <Card p={0} s={{overflow:"hidden"}}>
        <div style={{padding:"14px 18px",borderBottom:"1px solid #E8EEF8",
          display:"flex",justifyContent:"space-between",alignItems:"center"}}>
          <Lbl style={{margin:0}}>Upcoming bookings — next 7 days</Lbl>
          <Btn sm outline color={B.navy}>Export CSV</Btn>
        </div>
        <AdminTable
          cols={["Ref","Client","Zone","Date & Time","Service","Pro","Status","Actions"]}
          rows={b.pending.map(bk=>[
            <span style={{fontFamily:"monospace",color:B.gray,fontSize:11}}>{bk.id}</span>,
            bk.client, bk.suburb,
            <div><div style={{fontWeight:600}}>{bk.date}</div><div style={{color:B.gray,fontSize:10}}>{bk.time}</div></div>,
            bk.service, bk.pro,
            <StatusDot status={bk.status}/>,
            <div style={{display:"flex",gap:4}}>
              <Btn sm outline color={B.navy}>Edit</Btn>
              <Btn sm outline color={B.red}>Cancel</Btn>
            </div>
          ])}
        />
      </Card>
    </div>
  );
}

function AdminDebits(){
  const d=AD.debits;
  return(
    <div style={{display:"flex",flexDirection:"column",gap:14}}>
      <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:10}}>
        <KPI icon="🏦" label="Debits run" val={d.run} sub="June debit order" color={B.navy}/>
        <KPI icon="✅" label="Collected" val={d.collected} sub={fmt(d.totalCollected)} color={B.green} delta={2}/>
        <KPI icon="❌" label="Failed" val={d.failed} sub="Requires follow-up" color={B.red} delta={-1}/>
        <KPI icon="⏳" label="Pending" val={d.pending} sub="Awaiting clearance" color={B.gold}/>
      </div>
      {d.failed>0&&(
        <Card s={{border:`2px solid ${B.red}33`,background:B.lred}}>
          <div style={{fontWeight:700,color:B.red,fontSize:14,marginBottom:12}}>
            ⚠️ Failed debits — immediate action required
          </div>
          <AdminTable
            cols={["Client","Plan","Amount","Failure reason","Run date","Action"]}
            rows={d.failed_list.map(f=>[
              f.client, f.plan,
              <span style={{fontWeight:700,color:B.navy}}>{fmt(f.amount)}</span>,
              <span style={{color:B.red}}>{f.reason}</span>,
              f.date,
              <Btn sm color={B.royal}>Contact client</Btn>
            ])}
          />
        </Card>
      )}
      <Card p={14}>
        <Lbl>Debit collection summary</Lbl>
        <div style={{display:"flex",justifyContent:"space-between",fontSize:12,
          color:B.gray,marginBottom:6,marginTop:8}}>
          <span>Collection rate</span>
          <span style={{fontWeight:700,color:B.green}}>{pct(d.collected,d.run)}%</span>
        </div>
        <Bar pct={pct(d.collected,d.run)} color={B.green} h={8}/>
      </Card>
    </div>
  );
}

function AdminSignups(){
  const s=AD.signups;
  return(
    <div style={{display:"flex",flexDirection:"column",gap:14}}>
      <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:10}}>
        <KPI icon="🆕" label="New signups — June" val={s.month} sub="vs 4 last month" delta={50} color={B.navy}/>
        <KPI icon="📈" label="YTD signups" val={s.ytd} sub="Jan–Jun 2026" color={B.royal}/>
        <KPI icon="👥" label="Total active clients" val={AD.clients.active} sub={`${AD.clients.atRisk} at risk`} color={B.green}/>
      </div>
      <Card p={0} s={{overflow:"hidden"}}>
        <div style={{padding:"14px 18px",borderBottom:"1px solid #E8EEF8"}}>
          <Lbl style={{margin:0}}>New signups this month</Lbl>
        </div>
        <AdminTable
          cols={["Name","Plan","Date","Suburb","Channel","Action"]}
          rows={s.list.map(sg=>[
            sg.name,
            <Pill c={B.royal} sm>{sg.plan}</Pill>,
            sg.date, sg.suburb,
            <Pill c={B.teal} sm>{sg.channel}</Pill>,
            <Btn sm color={B.navy}>View account</Btn>
          ])}
        />
      </Card>
      <Card p={14}>
        <Lbl>Acquisition channels — June</Lbl>
        <div style={{display:"flex",flexDirection:"column",gap:8,marginTop:8}}>
          {[["WhatsApp",2,B.green],["Referral",1,B.royal],["TikTok",1,B.purple],
            ["Facebook",1,B.mid],["LinkedIn",1,B.teal]].map(([ch,n,c])=>(
            <div key={ch} style={{display:"flex",gap:8,alignItems:"center"}}>
              <span style={{fontSize:12,width:90,color:B.body}}>{ch}</span>
              <div style={{flex:1}}><Bar pct={pct(n,s.month)*100} color={c} h={5}/></div>
              <span style={{fontSize:12,fontWeight:700,color:c,width:20,textAlign:"right"}}>{n}</span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

function AdminPoints(){
  const pt=AD.points;
  return(
    <div style={{display:"flex",flexDirection:"column",gap:14}}>
      <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:10}}>
        <KPI icon="⭐" label="Points issued (total)" val={pt.totalIssued.toLocaleString()} sub="All accounts" color={B.navy}/>
        <KPI icon="🎁" label="Points redeemed" val={pt.totalRedeemed.toLocaleString()} sub={`${pct(pt.totalRedeemed,pt.totalIssued)}% redemption rate`} color={B.green}/>
        <KPI icon="💎" label="Outstanding liability" val={pt.outstanding.toLocaleString()} sub={`~${fmt(Math.round(pt.outstanding/1000*100))} in redemption value`} color={B.orange}/>
      </div>
      <Card p={0} s={{overflow:"hidden"}}>
        <div style={{padding:"14px 18px",borderBottom:"1px solid #E8EEF8",
          display:"flex",justifyContent:"space-between",alignItems:"center"}}>
          <Lbl style={{margin:0}}>Top HomePoints accounts</Lbl>
          <Btn sm outline color={B.navy}>Manage all points</Btn>
        </div>
        <AdminTable
          cols={["Client","Balance (pts)","Tier","Street multiplier","Actions"]}
          rows={pt.accounts.map(a=>[
            a.client,
            <span style={{fontWeight:700,color:B.royal}}>{a.balance.toLocaleString()}</span>,
            <Pill c={B.gold} sm>{a.tier}</Pill>,
            <span style={{fontWeight:600,color:B.purple}}>{a.multiplier}</span>,
            <div style={{display:"flex",gap:4}}>
              <Btn sm outline color={B.navy}>Adjust</Btn>
              <Btn sm outline color={B.green}>Award</Btn>
            </div>
          ])}
        />
      </Card>
      <Card p={14}>
        <Lbl>Award HomePoints manually</Lbl>
        <div style={{display:"flex",gap:10,marginTop:10,flexWrap:"wrap"}}>
          {[["Referral bonus — 500 pts",B.green],["Complaint resolution — 300 pts",B.orange],
            ["Anniversary — 1,000 pts",B.royal],["Custom amount",B.navy]].map(([lbl,c])=>(
            <Btn key={lbl} sm outline color={c}>{lbl}</Btn>
          ))}
        </div>
      </Card>
    </div>
  );
}

function AdminPricing(){
  const pr=AD.pricing;
  return(
    <div style={{display:"flex",flexDirection:"column",gap:14}}>
      <div style={{background:B.lgold,border:`1px solid ${B.gold}44`,borderRadius:12,
        padding:"10px 16px",fontSize:12,color:B.gold,fontWeight:500}}>
        ⚠️ Pricing changes here update the live booking calculator. Changes take effect immediately on next page load.
      </div>
      <Card p={0} s={{overflow:"hidden"}}>
        <div style={{padding:"14px 18px",borderBottom:"1px solid #E8EEF8",
          display:"flex",justifyContent:"space-between"}}>
          <Lbl style={{margin:0}}>PAYG home cleans — price & margin</Lbl>
          <Btn sm color={B.navy}>+ Add service</Btn>
        </div>
        <AdminTable
          cols={["Service","PAYG price","Est. CoS","Gross margin","Access (5%)","Access+ (10%)","Actions"]}
          rows={pr.cleans.map(item=>[
            <span style={{fontWeight:600}}>{item.name}</span>,
            <span style={{fontWeight:700,color:B.navy}}>{fmt(item.payg)}</span>,
            <span style={{color:B.red}}>{fmt(item.cost)}</span>,
            <span style={{fontWeight:700,color:item.margin>50?B.green:B.orange}}>{item.margin}%</span>,
            fmt(Math.round(item.payg*.95)),
            fmt(Math.round(item.payg*.90)),
            <div style={{display:"flex",gap:4}}>
              <Btn sm outline color={B.navy}>Edit price</Btn>
            </div>
          ])}
        />
      </Card>
      <Card p={0} s={{overflow:"hidden"}}>
        <div style={{padding:"14px 18px",borderBottom:"1px solid #E8EEF8"}}>
          <Lbl style={{margin:0}}>Add-ons</Lbl>
        </div>
        <AdminTable
          cols={["Add-on","Price","Est. CoS","Margin","Actions"]}
          rows={pr.addons.map(a=>[
            a.name,
            <span style={{fontWeight:700,color:B.navy}}>{fmt(a.price)}</span>,
            <span style={{color:B.red}}>{fmt(a.cost)}</span>,
            <span style={{fontWeight:700,color:B.green}}>{a.margin}%</span>,
            <Btn sm outline color={B.navy}>Edit</Btn>
          ])}
        />
      </Card>
    </div>
  );
}

function AdminQA(){
  const q=AD.qa;
  return(
    <div style={{display:"flex",flexDirection:"column",gap:14}}>
      <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:10}}>
        <KPI icon="⭐" label="Avg QA score" val={q.avgScore} sub="June 2026" delta={1} color={B.green}/>
        <KPI icon="✅" label="Perfect (100)" val={q.perfect} sub="Visits this month" color={B.teal}/>
        <KPI icon="⚡" label="Good (90–99)" val={q.good} sub="Visits this month" color={B.royal}/>
        <KPI icon="⚠️" label="Needs review (<90)" val={q.needs_review} sub="Flagged for follow-up" color={B.red}/>
      </div>
      <Card p={0} s={{overflow:"hidden"}}>
        <div style={{padding:"14px 18px",borderBottom:"1px solid #E8EEF8",
          display:"flex",justifyContent:"space-between"}}>
          <Lbl style={{margin:0}}>Recent QA reports</Lbl>
          <Btn sm outline color={B.navy}>Export all</Btn>
        </div>
        <AdminTable
          cols={["Ref","Date","Client","Pro","Score","Flag","Action"]}
          rows={q.recent.map(r=>[
            <span style={{fontFamily:"monospace",fontSize:11,color:B.gray}}>{r.id}</span>,
            r.date, r.client, r.pro,
            <div style={{display:"flex",alignItems:"center",gap:6}}>
              <div style={{width:34,height:34,borderRadius:8,
                background:r.score>=98?B.lgreen:r.score>=90?B.lgold:B.lred,
                display:"flex",alignItems:"center",justifyContent:"center",
                fontWeight:800,fontSize:12,color:r.score>=98?B.green:r.score>=90?B.gold:B.red}}>
                {r.score}
              </div>
            </div>,
            r.flag?<span style={{fontSize:11,color:B.orange}}>⚠️ {r.flag}</span>:
              <span style={{fontSize:11,color:B.green}}>✓ No issues</span>,
            <Btn sm outline color={B.navy}>View</Btn>
          ])}
        />
      </Card>
    </div>
  );
}

function AdminZones(){
  return(
    <div style={{display:"flex",flexDirection:"column",gap:14}}>
      <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:10}}>
        <KPI icon="🗺️" label="Active zones" val={AD.zones.data.length} sub="Windhoek coverage" color={B.navy}/>
        <KPI icon="👷" label="Active Pros" val={AD.pros.list.filter(p=>p.status==="active").length} sub={`${AD.pros.list.filter(p=>p.status==="underutilised").length} underutilised`} color={B.green}/>
        <KPI icon="⚡" label="Avg utilisation" val={`${Math.round(AD.pros.list.reduce((s,p)=>s+p.util,0)/AD.pros.list.length)}%`} sub="Across all Pros" color={B.royal}/>
      </div>
      <Card p={0} s={{overflow:"hidden"}}>
        <div style={{padding:"14px 18px",borderBottom:"1px solid #E8EEF8"}}>
          <Lbl style={{margin:0}}>Zone performance</Lbl>
        </div>
        <AdminTable
          cols={["Zone","Subscribers","Pros","Utilisation","Avg trip (km)","Revenue","Actions"]}
          rows={AD.zones.data.map(z=>[
            <span style={{fontWeight:600}}>{z.zone}</span>,
            z.subs, z.proCount,
            <div style={{display:"flex",gap:6,alignItems:"center"}}>
              <Bar pct={z.utilPct} color={z.utilPct>=85?B.green:z.utilPct>=70?B.gold:B.red} h={5} animate={false}/>
              <span style={{fontSize:11,fontWeight:700,
                color:z.utilPct>=85?B.green:z.utilPct>=70?B.gold:B.red,width:32}}>{z.utilPct}%</span>
            </div>,
            <span style={{color:z.avgTrip>8?B.red:B.gray}}>{z.avgTrip} km</span>,
            <span style={{fontWeight:700,color:B.navy}}>{fmt(z.revenue)}</span>,
            <Btn sm outline color={B.navy}>Manage</Btn>
          ])}
        />
      </Card>
      <Card p={0} s={{overflow:"hidden"}}>
        <div style={{padding:"14px 18px",borderBottom:"1px solid #E8EEF8"}}>
          <Lbl style={{margin:0}}>Pro utilisation</Lbl>
        </div>
        <AdminTable
          cols={["Pro","Zone","Jobs","Utilisation","Rating","Income paid","Status","Action"]}
          rows={AD.pros.list.map(pr=>[
            <div style={{display:"flex",gap:8,alignItems:"center"}}>
              <Avatar initials={pr.initials} size={28} color={B.mid}/>
              <span style={{fontWeight:600}}>{pr.name}</span>
            </div>,
            pr.zone, pr.jobs,
            <div style={{display:"flex",gap:6,alignItems:"center"}}>
              <Bar pct={pr.util} color={pr.util>=85?B.green:pr.util>=70?B.gold:B.red} h={5} animate={false}/>
              <span style={{fontSize:11,fontWeight:700,
                color:pr.util>=85?B.green:pr.util>=70?B.gold:B.red,width:32}}>{pr.util}%</span>
            </div>,
            <span style={{color:B.gold}}>★ {pr.rating}</span>,
            <span style={{fontWeight:700,color:B.body}}>{fmt(pr.income)}</span>,
            <StatusDot status={pr.status}/>,
            <Btn sm outline color={B.navy}>Profile</Btn>
          ])}
        />
      </Card>
    </div>
  );
}

// ─── ADMIN ROOT ─────────────────────────────────────────────────────────────
function AdminPortal(){
  const [page,setPage]=useState("overview");

  const NAV=[
    {id:"overview",icon:"📊",label:"Overview"},
    {id:"bookings",icon:"📅",label:"Bookings"},
    {id:"debits",icon:"🏦",label:"Debit Orders"},
    {id:"signups",icon:"🆕",label:"Sign-ups"},
    {id:"points",icon:"⭐",label:"HomePoints"},
    {id:"pricing",icon:"💲",label:"Pricing"},
    {id:"qa",icon:"✅",label:"QA Reports"},
    {id:"zones",icon:"🗺️",label:"Zones & Pros"},
  ];

  const PAGES={overview:<AdminOverview/>,bookings:<AdminBookings/>,
    debits:<AdminDebits/>,signups:<AdminSignups/>,points:<AdminPoints/>,
    pricing:<AdminPricing/>,qa:<AdminQA/>,zones:<AdminZones/>};

  const titles={overview:"Overview — June 2026",bookings:"Bookings Management",
    debits:"Debit Orders",signups:"Sign-ups & Accounts",points:"HomePoints Allocation",
    pricing:"PAYG Pricing & Add-ons",qa:"QA Reports & Audits",zones:"Zones & Pro Utilisation"};

  return(
    <div style={{minHeight:"100vh",background:B.bg,fontFamily:"'Segoe UI',system-ui,sans-serif"}}>
      {/* Top bar */}
      <div style={{background:B.dark||B.navy,height:56,display:"flex",alignItems:"center",
        padding:"0 20px",boxShadow:"0 2px 16px rgba(0,0,0,.25)",position:"sticky",top:0,zIndex:100}}>
        <div style={{display:"flex",alignItems:"center",gap:10}}>
          <div style={{width:32,height:32,borderRadius:8,background:"linear-gradient(135deg,#1565C0,#4FC3F7)",
            display:"flex",alignItems:"center",justifyContent:"center",
            fontSize:16,fontWeight:800,color:"#fff",fontStyle:"italic"}}>K</div>
          <div>
            <div style={{color:"#fff",fontWeight:800,fontSize:13,lineHeight:1}}>Kosha Admin</div>
            <div style={{color:B.sky,fontSize:9,letterSpacing:".09em",textTransform:"uppercase"}}>Management Portal</div>
          </div>
        </div>
        <div style={{flex:1}}/>
        <div style={{display:"flex",gap:10,alignItems:"center"}}>
          <div style={{background:B.lred,border:`1px solid ${B.red}44`,borderRadius:20,
            padding:"3px 12px",fontSize:11,fontWeight:700,color:B.red,cursor:"pointer"}}
            onClick={()=>setPage("debits")}>
            ⚠️ 3 failed debits
          </div>
          <div style={{background:"rgba(255,255,255,.1)",borderRadius:20,
            padding:"3px 12px",fontSize:11,color:"rgba(255,255,255,.7)"}}>
            Abisai N. · Admin
          </div>
        </div>
      </div>

      <div style={{display:"flex",maxWidth:1200,margin:"0 auto",padding:"16px 16px"}}>
        {/* Sidebar */}
        <div style={{width:176,flexShrink:0,marginRight:16}}>
          <div style={{position:"sticky",top:72,display:"flex",flexDirection:"column",gap:2}}>
            {NAV.map(n=>(
              <button key={n.id} onClick={()=>setPage(n.id)} style={{
                display:"flex",alignItems:"center",gap:9,padding:"10px 12px",
                borderRadius:10,border:"none",cursor:"pointer",textAlign:"left",width:"100%",
                background:page===n.id?B.navy:"transparent",
                color:page===n.id?"#fff":B.gray,fontWeight:page===n.id?700:500,
                fontSize:13,transition:"all .1s"}}>
                <span style={{fontSize:16,width:20,textAlign:"center"}}>{n.icon}</span>
                {n.label}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div style={{flex:1,minWidth:0}}>
          <div style={{marginBottom:16}}>
            <h1 style={{fontSize:20,fontWeight:800,color:B.navy,margin:0}}>{titles[page]}</h1>
            <div style={{fontSize:12,color:B.gray,marginTop:3}}>
              Kosha Services · Windhoek · Last updated: {new Date().toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"})}
            </div>
          </div>
          {PAGES[page]}
        </div>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════════
//  ROOT TOGGLE — switch between Monthly Digest and Admin Portal
// ══════════════════════════════════════════════════════════════════════════════
export default function App(){
  const [view,setView]=useState("digest");
  return(
    <div>
      {/* Toggle bar */}
      <div style={{position:"fixed",bottom:20,right:20,zIndex:999,
        display:"flex",gap:6,background:B.navy,borderRadius:40,padding:6,
        boxShadow:"0 8px 32px rgba(13,27,75,.4)"}}>
        <button onClick={()=>setView("digest")} style={{
          padding:"8px 16px",borderRadius:32,border:"none",cursor:"pointer",fontSize:12,fontWeight:700,
          background:view==="digest"?B.sky:"transparent",
          color:view==="digest"?B.navy:"rgba(255,255,255,.6)"}}>
          📋 Digest
        </button>
        <button onClick={()=>setView("admin")} style={{
          padding:"8px 16px",borderRadius:32,border:"none",cursor:"pointer",fontSize:12,fontWeight:700,
          background:view==="admin"?B.sky:"transparent",
          color:view==="admin"?B.navy:"rgba(255,255,255,.6)"}}>
          ⚙️ Admin
        </button>
      </div>
      {view==="digest" ? <MonthlyDigest/> : <AdminPortal/>}
    </div>
  );
}
