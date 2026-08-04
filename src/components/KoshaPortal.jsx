import { useState, useEffect, useRef } from "react";

// ── BRAND ─────────────────────────────────────────────────────────────
const B = {
  navy:"#0D1B4B",royal:"#1565C0",sky:"#4FC3F7",light:"#E8EEF8",
  green:"#1B5E20",lgreen:"#E8F5E9",orange:"#E65100",gold:"#B45309",
  teal:"#004D40",purple:"#4A0080",red:"#B71C1C",body:"#1A202C",
  gray:"#6B7280",bg:"#F0F4F8",mid:"#1976D2",lgold:"#FFFBEB",
};
const WA="264852959595";
const fmt=n=>`N$${Number(n).toLocaleString()}`;
const wa=msg=>window.open(`https://wa.me/${WA}?text=${encodeURIComponent(msg)}`,"_blank");

// ── MOCK CLIENT DATA ──────────────────────────────────────────────────
const CLIENT = {
  name:"Heather Hacker", suburb:"Klein Windhoek", plan:"Smart Plus",
  planPrice:1699, planColor:B.navy, tier:"Gold", tierIcon:"🥇",
  joinDate:"January 2026", avatar:"HH",
  month:{ cleans:6, errands:9, paygEquiv:2950, planCost:1699, timeSaved:12.5 },
  ytd:{ saved:11420, hours:103, target:17000 },
  homepoints:{ balance:14375, nextMilestone:15000, milestoneReward:"Free deep clean" },
  earnedToday:100,
  pro:{ name:"Maria Kapolo", hours:6, photo:"MK", rating:4.9, visits:24 },
  communityMonth:{ hours:2400, workers:37, housing:12, youth:5 },
  upcomingBookings:[
    { id:"KB-2260", date:"Mon 23 Jun", time:"08:00", service:"Weekly clean · 3-bed", pro:"Maria K.", status:"confirmed" },
    { id:"KB-2261", date:"Wed 25 Jun", time:"09:00", service:"Weekly clean · 3-bed", pro:"Maria K.", status:"confirmed" },
    { id:"KB-2262", date:"Mon 30 Jun", time:"08:00", service:"Weekly clean · 3-bed", pro:"Maria K.", status:"confirmed" },
  ],
  history:[
    { id:"KB-2259", date:"Mon 16 Jun", service:"Weekly clean · 3-bed", amount:0, status:"completed", rating:5 },
    { id:"KB-2258", date:"Wed 11 Jun", service:"Weekly clean · 3-bed", amount:0, status:"completed", rating:5 },
    { id:"KB-2257", date:"Fri 6 Jun",  service:"Errand — Grocery", amount:0, status:"completed", rating:5 },
    { id:"KB-2256", date:"Mon 9 Jun",  service:"Weekly clean · 3-bed", amount:0, status:"completed", rating:5 },
  ],
  bundleCredits:{ cleans:2, errands:2 },
  tierProgress:{ tenure:{done:4,total:12}, usage:{done:27,total:40}, referrals:{done:3,total:5} },
  streetClub:{ street:"Beethoven Street", members:3, target:5, multiplier:1.5, nextMultiplier:2.0, nextAt:5 },
};

// ── STREET CLUB DATA ─────────────────────────────────────────────────
const STREET_TIERS=[
  {members:2,multiplier:1.25,label:"Duo boost",color:B.royal},
  {members:3,multiplier:1.5, label:"Triple power",color:B.mid},
  {members:5,multiplier:2.0, label:"Street squad",color:B.green},
  {members:8,multiplier:2.5, label:"Block champion",color:B.gold},
  {members:12,multiplier:3.0,label:"Street elite · 5% price discount",color:B.orange},
  {members:20,multiplier:4.0,label:"Street legend · 10% price discount",color:B.purple},
];

// ── MICRO COMPONENTS ─────────────────────────────────────────────────
const Pill=({c,bg,children,sm})=>(
  <span style={{display:"inline-block",borderRadius:20,padding:sm?"2px 8px":"4px 12px",
    fontSize:sm?10:11,fontWeight:600,background:bg||c+"18",color:c,letterSpacing:".04em"}}>
    {children}
  </span>
);
const Btn=({children,onClick,color=B.navy,outline,sm,full,disabled,icon,style:s})=>(
  <button onClick={disabled?undefined:onClick} style={{
    display:"flex",alignItems:"center",justifyContent:"center",gap:6,
    width:full?"100%":undefined,padding:sm?"7px 14px":"11px 20px",
    borderRadius:10,fontWeight:700,fontSize:sm?12:13,cursor:disabled?"not-allowed":"pointer",
    border:outline?`2px solid ${color}`:"none",
    background:disabled?"#E2E8F0":outline?"transparent":color,
    color:disabled?"#9CA3AF":outline?color:"#fff",
    opacity:disabled?.6:1,transition:"opacity .12s",...s
  }}
  onMouseOver={e=>{if(!disabled)e.currentTarget.style.opacity=".82"}}
  onMouseOut={e=>{e.currentTarget.style.opacity="1"}}
  >{icon&&<span>{icon}</span>}{children}</button>
);
const Card=({children,s,p:pad=18})=>(
  <div style={{background:"#fff",borderRadius:16,padding:pad,
    boxShadow:"0 2px 16px rgba(13,27,75,.07)",border:"1px solid #E8EEF8",...s}}>
    {children}
  </div>
);
const Lbl=({children})=>(
  <div style={{fontSize:10,fontWeight:700,letterSpacing:".09em",
    textTransform:"uppercase",color:B.gray,marginBottom:4}}>{children}</div>
);
function AnimCounter({target,prefix="",suffix="",dur=1200}){
  const [v,setV]=useState(0);
  const ref=useRef();
  useEffect(()=>{
    const start=performance.now();
    const step=t=>{
      const pct=Math.min((t-start)/dur,1),e=1-Math.pow(1-pct,3);
      setV(Math.round(e*target));
      if(pct<1)ref.current=requestAnimationFrame(step);
    };
    ref.current=requestAnimationFrame(step);
    return()=>cancelAnimationFrame(ref.current);
  },[target]);
  return <span>{prefix}{v.toLocaleString()}{suffix}</span>;
}
function Bar({pct,color=B.royal,h=6,label}){
  return(
    <div>
      {label&&<div style={{display:"flex",justifyContent:"space-between",fontSize:11,color:B.gray,marginBottom:3}}>
        <span>{label}</span><span style={{fontWeight:600,color}}>{pct}%</span>
      </div>}
      <div style={{height:h,background:"#E8EEF8",borderRadius:h/2,overflow:"hidden"}}>
        <div style={{height:"100%",width:`${pct}%`,background:color,borderRadius:h/2,
          transition:"width 1.2s cubic-bezier(.4,0,.2,1)"}}/>
      </div>
    </div>
  );
}
const Avatar=({initials,size=40,color=B.navy})=>(
  <div style={{width:size,height:size,borderRadius:"50%",background:`linear-gradient(135deg,${color},${color}CC)`,
    display:"flex",alignItems:"center",justifyContent:"center",
    fontSize:size/3,fontWeight:700,color:"#fff",flexShrink:0}}>{initials}</div>
);

// ── SECTION COMPONENTS ────────────────────────────────────────────────

// ── A: THIS MONTH DASHBOARD ───────────────────────────────────────────
function ThisMonth({data:{month,ytd}}){
  const saved=month.paygEquiv-month.planCost;
  const ytdPct=Math.round((ytd.saved/ytd.target)*100);
  return(
    <div style={{display:"flex",flexDirection:"column",gap:12}}>
      {/* Header savings hero */}
      <Card s={{background:`linear-gradient(135deg,${B.navy},#1565C0)`,border:"none"}}>
        <Lbl><span style={{color:B.sky}}>This month · June 2026</span></Lbl>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginTop:8}}>
          <div style={{background:"rgba(255,255,255,.1)",borderRadius:10,padding:"12px 14px"}}>
            <div style={{color:"rgba(255,255,255,.6)",fontSize:11,marginBottom:4}}>Cleans done</div>
            <div style={{color:"#fff",fontSize:28,fontWeight:800,lineHeight:1}}>
              <AnimCounter target={month.cleans}/>
            </div>
          </div>
          <div style={{background:"rgba(255,255,255,.1)",borderRadius:10,padding:"12px 14px"}}>
            <div style={{color:"rgba(255,255,255,.6)",fontSize:11,marginBottom:4}}>Errands completed</div>
            <div style={{color:"#fff",fontSize:28,fontWeight:800,lineHeight:1}}>
              <AnimCounter target={month.errands}/>
            </div>
          </div>
        </div>
        <div style={{marginTop:12,background:"rgba(255,255,255,.08)",borderRadius:10,padding:"12px 14px"}}>
          <div style={{display:"flex",justifyContent:"space-between",marginBottom:6}}>
            <span style={{color:"rgba(255,255,255,.5)",fontSize:12,textDecoration:"line-through"}}>{fmt(month.paygEquiv)} PAYG</span>
            <span style={{color:B.sky,fontSize:12}}>Your plan: {fmt(month.planCost)}</span>
          </div>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
            <span style={{color:"#fff",fontSize:13,fontWeight:600}}>💰 You saved</span>
            <span style={{color:"#4ADE80",fontSize:22,fontWeight:800}}>
              <AnimCounter target={saved} prefix="N$"/>
            </span>
          </div>
        </div>
        <div style={{marginTop:10,background:"rgba(255,255,255,.08)",borderRadius:10,padding:"10px 14px",
          display:"flex",justifyContent:"space-between",alignItems:"center"}}>
          <span style={{color:"rgba(255,255,255,.6)",fontSize:12}}>⏳ Time freed this month</span>
          <span style={{color:B.sky,fontSize:18,fontWeight:800}}>{month.timeSaved} hrs</span>
        </div>
      </Card>

      {/* YTD savings */}
      <Card>
        <Lbl>Year-to-date savings since joining</Lbl>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,margin:"10px 0"}}>
          <div style={{background:B.lgreen,borderRadius:10,padding:"12px 14px"}}>
            <div style={{fontSize:11,color:B.green,marginBottom:3}}>💰 Total saved</div>
            <div style={{fontSize:24,fontWeight:800,color:B.green,lineHeight:1}}>
              <AnimCounter target={ytd.saved} prefix="N$"/>
            </div>
          </div>
          <div style={{background:B.lgold,borderRadius:10,padding:"12px 14px"}}>
            <div style={{fontSize:11,color:B.gold,marginBottom:3}}>⏳ Hours freed</div>
            <div style={{fontSize:24,fontWeight:800,color:B.gold,lineHeight:1}}>
              <AnimCounter target={ytd.hours} suffix=" hrs"/>
            </div>
          </div>
        </div>
        <Bar pct={ytdPct} color={B.gold} h={8}
          label={`Progress toward N${fmt(ytd.target)} annual savings estimate`}/>
        <div style={{fontSize:11,color:B.gray,marginTop:5,textAlign:"right"}}>
          {ytdPct}% of annual estimate reached · {CLIENT.joinDate}
        </div>
      </Card>
    </div>
  );
}

// ── B: PRO IMPACT CARD ────────────────────────────────────────────────
function ProImpact({pro,community}){
  return(
    <div style={{display:"flex",flexDirection:"column",gap:12}}>
      <Card s={{background:`linear-gradient(160deg,${B.navy} 0%,#0A2A6E 100%)`,border:"none"}}>
        <Lbl><span style={{color:B.sky}}>Today you helped</span></Lbl>
        <div style={{display:"flex",alignItems:"center",gap:12,margin:"10px 0 14px"}}>
          <Avatar initials={pro.photo} size={52} color="#1565C0"/>
          <div>
            <div style={{color:"#fff",fontSize:20,fontWeight:800}}>{pro.name}</div>
            <div style={{color:B.sky,fontSize:11,marginTop:2}}>Kosha Home Pro · {CLIENT.suburb} zone · ⭐ {pro.rating}</div>
          </div>
        </div>
        <div style={{background:"rgba(79,195,247,.12)",border:"1px solid rgba(79,195,247,.2)",
          borderRadius:10,padding:"8px 14px",display:"inline-flex",alignItems:"center",
          gap:8,marginBottom:14}}>
          <span style={{color:B.sky,fontSize:22,fontWeight:800}}>{pro.hours}</span>
          <span style={{color:"rgba(255,255,255,.6)",fontSize:12}}>hours worked today</span>
        </div>
        {[
          {icon:"💰",title:"Income Record Updated",desc:"Verified earnings added to Kosha Labour Registry"},
          {icon:"📋",title:"Work History Updated",desc:"Employment record building toward banking access"},
          {icon:"🏠",title:"Housing Readiness Score Improved",desc:"One step closer to NHE housing eligibility"},
        ].map((r,i)=>(
          <div key={i} style={{display:"flex",gap:10,alignItems:"center",
            background:"rgba(255,255,255,.06)",borderRadius:10,padding:"10px 12px",marginBottom:8}}>
            <span style={{fontSize:18}}>{r.icon}</span>
            <div style={{flex:1}}>
              <div style={{color:"#fff",fontWeight:600,fontSize:12}}>{r.title}</div>
              <div style={{color:"rgba(255,255,255,.5)",fontSize:11,marginTop:1}}>{r.desc}</div>
            </div>
            <div style={{width:20,height:20,borderRadius:"50%",
              background:"rgba(79,195,247,.2)",display:"flex",alignItems:"center",
              justifyContent:"center",fontSize:11,color:B.sky}}>✓</div>
          </div>
        ))}
        <div style={{borderTop:"1px solid rgba(255,255,255,.08)",paddingTop:12,marginTop:4}}>
          <div style={{color:B.sky,fontSize:10,fontWeight:700,letterSpacing:".09em",
            textTransform:"uppercase",marginBottom:10}}>Kosha community · this month</div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:8}}>
            {[["⏱",community.hours,"cleaning hours"],["👥",community.workers,"workers"],
              ["🏠",community.housing,"housing profiles"],["⭐",community.youth,"youth hired"]].map(([icon,n,lbl])=>(
              <div key={lbl} style={{textAlign:"center",background:"rgba(255,255,255,.06)",borderRadius:8,padding:"8px 4px"}}>
                <div style={{fontSize:16,marginBottom:3}}>{icon}</div>
                <div style={{color:B.sky,fontSize:16,fontWeight:800}}>{n}</div>
                <div style={{color:"rgba(255,255,255,.75)",fontSize:10,lineHeight:1.3,marginTop:2}}>{lbl}</div>
              </div>
            ))}
          </div>
        </div>
      </Card>
      <div style={{background:B.lgreen,border:`1px solid ${B.green}33`,borderRadius:12,
        padding:"12px 16px",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
        <div>
          <div style={{fontWeight:700,color:B.green,fontSize:13}}>Maria has been to your home {pro.visits}× times</div>
          <div style={{fontSize:12,color:B.gray,marginTop:2}}>She knows your home. She knows your standards.</div>
        </div>
        <Btn sm color={B.green} onClick={()=>wa(`Hi Kosha! I'd like to give Maria Kapolo a compliment for today's service.`)}>👏 Compliment Maria</Btn>
      </div>
    </div>
  );
}

// ── C: HOMEPOINTS ─────────────────────────────────────────────────────
function HomePoints({hp,earned}){
  const pct=Math.round((hp.balance/hp.nextMilestone)*100);
  const toNext=hp.nextMilestone-hp.balance;
  const EARN=[["Monthly debit",100],["Referral signup",500],["Annual commitment",1000],
    ["Video testimonial",300],["5-star review",50],["Digital booking",20]];
  const REDEEM=[["1,000 pts","N$100 credit"],["5,000 pts","Free standard clean"],
    ["10,000 pts","Free deep clean"],["15,000 pts","Free quarterly deep clean"]];
  return(
    <div style={{display:"flex",flexDirection:"column",gap:12}}>
      <Card s={{background:`linear-gradient(135deg,${B.navy},#1565C0)`,border:"none"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
          <div>
            <Lbl><span style={{color:B.sky}}>HomePoints earned today</span></Lbl>
            <div style={{color:B.sky,fontSize:36,fontWeight:800,lineHeight:1}}>
              +<AnimCounter target={earned}/>
            </div>
            <div style={{color:"rgba(255,255,255,.5)",fontSize:12,marginTop:3}}>On-time service · debit order confirmed</div>
          </div>
          <div style={{textAlign:"right"}}>
            <div style={{color:"rgba(255,255,255,.5)",fontSize:11}}>Your balance</div>
            <div style={{color:"#fff",fontSize:20,fontWeight:700}}>
              <AnimCounter target={hp.balance} suffix=" pts"/>
            </div>
          </div>
        </div>
        <div style={{marginTop:14}}>
          <div style={{display:"flex",justifyContent:"space-between",fontSize:11,
            color:"rgba(255,255,255,.5)",marginBottom:5}}>
            <span>0</span>
            <span>{toNext.toLocaleString()} pts to {hp.milestoneReward}</span>
            <span>{hp.nextMilestone.toLocaleString()} pts</span>
          </div>
          <div style={{height:8,background:"rgba(255,255,255,.1)",borderRadius:4,overflow:"hidden"}}>
            <div style={{height:"100%",width:`${pct}%`,
              background:"linear-gradient(90deg,#4FC3F7,#4ADE80)",
              borderRadius:4,transition:"width 1.4s ease"}}/>
          </div>
          <div style={{textAlign:"center",fontSize:11,color:B.sky,marginTop:5,fontWeight:600}}>
            {pct}% to {hp.milestoneReward}
          </div>
        </div>
      </Card>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
        <Card p={14}>
          <Lbl>How you earn</Lbl>
          {EARN.map(([a,p])=>(
            <div key={a} style={{display:"flex",justifyContent:"space-between",
              padding:"5px 0",borderBottom:"1px solid #F0F4F8",fontSize:12}}>
              <span style={{color:B.body}}>{a}</span>
              <span style={{fontWeight:700,color:B.royal}}>+{p} pts</span>
            </div>
          ))}
        </Card>
        <Card p={14}>
          <Lbl>How you redeem</Lbl>
          {REDEEM.map(([pts,reward])=>(
            <div key={pts} style={{display:"flex",justifyContent:"space-between",
              padding:"5px 0",borderBottom:"1px solid #F0F4F8",fontSize:12}}>
              <span style={{fontWeight:600,color:B.navy}}>{pts}</span>
              <span style={{color:B.green}}>{reward}</span>
            </div>
          ))}
          <Btn sm full color={B.navy} style={{marginTop:10}}
            onClick={()=>wa(`Hi Kosha! I'd like to redeem my HomePoints. My current balance is ${hp.balance} points.`)}>
            Redeem points
          </Btn>
        </Card>
      </div>
    </div>
  );
}

// ── D: GAMIFICATION ───────────────────────────────────────────────────
function Ranking({tp}){
  const [selectedTier,setSelectedTier]=useState("Gold");
  const tiers=[
    {name:"Bronze",icon:"🥉",color:"#CD7F32",lightBg:"#FFF8F0",status:"done",
     req:"1+ month · 3+ cleans · 0 referrals",
     rewards:["5% PAYG discount","1× HomePoints","Digital member card","Birthday discount 20%"]},
    {name:"Silver",icon:"🥈",color:"#A8A9AD",lightBg:"#F8F8F8",status:"done",
     req:"3+ months · 10+ cleans · 1 referral",
     rewards:["8% PAYG discount","2× HomePoints","Priority booking","Birthday discount 15% off"]},
    {name:"Gold",icon:"🥇",color:"#FCD34D",lightBg:"#FFFBEB",status:"current",
     req:"6+ months · 20+ cleans · 3 referrals",
     rewards:["Annual rate lock","3× HomePoints","Priority scheduling","Free quarterly deep clean"]},
    {name:"Platinum",icon:"💎",color:"#B8923E",lightBg:"#FFFBF0",status:"locked",
     req:"12+ months · 40+ cleans · 5 referrals · N$15K+ spend",
     locked:["Named dedicated Pro","24-Hour Rescue™"],
     rewards:["Named dedicated Pro","5× HomePoints","Annual prepay bonus","Household Passport™","24-Hour Rescue™"]},
  ];
  const current=tiers.find(t=>t.name===selectedTier)||tiers[2];
  const prog=[
    {label:"Tenure",done:tp.tenure.done,total:tp.tenure.total,color:B.royal},
    {label:"Usage (cleans)",done:tp.usage.done,total:tp.usage.total,color:B.green},
    {label:"Referrals",done:tp.referrals.done,total:tp.referrals.total,color:B.gold},
  ];
  return(
    <div style={{display:"flex",flexDirection:"column",gap:12}}>
      {/* Status banner */}
      <div style={{background:`linear-gradient(135deg,${B.gold}22,${B.lgold})`,
        border:`1px solid ${B.gold}44`,borderRadius:14,padding:"14px 16px",
        display:"flex",alignItems:"center",gap:14}}>
        <span style={{fontSize:36}}>🥇</span>
        <div>
          <div style={{fontSize:20,fontWeight:800,color:B.gold}}>Gold Member</div>
          <div style={{fontSize:12,color:B.gray,marginTop:2}}>Active since March 2026 · 4 months tenured</div>
          <div style={{background:`${B.gold}22`,borderRadius:20,padding:"2px 10px",
            fontSize:10,fontWeight:600,color:B.gold,display:"inline-block",marginTop:4}}>
            Next: Platinum in 2 more referrals + 8 more months
          </div>
        </div>
      </div>

      {/* Tier selector */}
      <Card p={14}>
        <Lbl>Your progress ladder — click any tier</Lbl>
        <div style={{display:"flex",flexDirection:"column",gap:6,marginTop:8}}>
          {tiers.map(tier=>(
            <div key={tier.name} onClick={()=>setSelectedTier(tier.name)}
              style={{display:"flex",alignItems:"center",gap:10,padding:"10px 12px",
                borderRadius:10,cursor:"pointer",transition:"all .12s",
                border:`2px solid ${selectedTier===tier.name?tier.color:"#E8EEF8"}`,
                background:selectedTier===tier.name?tier.lightBg:"#fff",
                opacity:tier.status==="locked"?.7:1}}>
              <span style={{fontSize:20,width:24,textAlign:"center"}}>{tier.icon}</span>
              <div style={{flex:1}}>
                <div style={{fontWeight:700,fontSize:13,color:tier.status==="locked"?B.gray:tier.color}}>{tier.name}</div>
                <div style={{fontSize:10,color:B.gray,marginTop:1}}>{tier.req}</div>
              </div>
              <span style={{fontSize:11,fontWeight:600,padding:"2px 8px",borderRadius:20,
                background:tier.status==="done"?B.lgreen:tier.status==="current"?tier.lightBg:"#F0F4F8",
                color:tier.status==="done"?B.green:tier.status==="current"?tier.color:B.gray}}>
                {tier.status==="done"?"✓ Done":tier.status==="current"?"Current":"🔒 Locked"}
              </span>
            </div>
          ))}
        </div>
        {/* Rewards for selected tier */}
        <div style={{marginTop:12,borderTop:"1px solid #E8EEF8",paddingTop:12}}>
          <Lbl>{selectedTier} rewards</Lbl>
          <div style={{display:"flex",flexWrap:"wrap",gap:6,marginTop:6}}>
            {current.rewards.map(r=>(
              <span key={r} style={{fontSize:11,fontWeight:500,padding:"4px 10px",borderRadius:20,
                background:current.lightBg,color:current.color,border:`1px solid ${current.color}33`}}>{r}</span>
            ))}
            {current.locked?.map(r=>(
              <span key={r} style={{fontSize:11,fontWeight:500,padding:"4px 10px",borderRadius:20,
                background:"#F0F4F8",color:B.gray,border:"1px solid #E2E8F0"}}>🔒 {r}</span>
            ))}
          </div>
        </div>
      </Card>

      {/* Unlock bars */}
      <Card p={14}>
        <Lbl>Your progress to Platinum</Lbl>
        <div style={{display:"flex",flexDirection:"column",gap:10,marginTop:8}}>
          {prog.map(({label,done,total,color})=>(
            <div key={label}>
              <div style={{display:"flex",justifyContent:"space-between",fontSize:11,color:B.gray,marginBottom:3}}>
                <span>{label}</span><span style={{fontWeight:600,color}}>{done} / {total}</span>
              </div>
              <div style={{height:7,background:"#E8EEF8",borderRadius:4,overflow:"hidden"}}>
                <div style={{height:"100%",width:`${Math.round(done/total*100)}%`,
                  background:color,borderRadius:4,transition:"width 1.4s ease"}}/>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

// ── E: STREET CLUB ────────────────────────────────────────────────────
function StreetClub({club}){
  const [invited,setInvited]=useState(false);
  const currentTier=STREET_TIERS.filter(t=>t.members<=club.members).pop();
  const nextTier=STREET_TIERS.find(t=>t.members>club.members);
  const toNext=nextTier?nextTier.members-club.members:0;
  return(
    <div style={{display:"flex",flexDirection:"column",gap:12}}>
      {/* Hero */}
      <Card s={{background:`linear-gradient(135deg,${B.purple},#7B2FBE)`,border:"none"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
          <div>
            <div style={{color:"rgba(255,255,255,.6)",fontSize:11,fontWeight:700,
              letterSpacing:".09em",textTransform:"uppercase",marginBottom:4}}>Kosha Street Club™</div>
            <div style={{color:"#fff",fontSize:20,fontWeight:800,marginBottom:2}}>{club.street}</div>
            <div style={{color:"rgba(255,255,255,.6)",fontSize:12}}>More neighbours = bigger rewards for everyone</div>
          </div>
          <div style={{textAlign:"center",background:"rgba(255,255,255,.15)",borderRadius:12,padding:"10px 16px"}}>
            <div style={{color:"#fff",fontSize:28,fontWeight:800,lineHeight:1}}>{club.members}</div>
            <div style={{color:"rgba(255,255,255,.6)",fontSize:11,marginTop:2}}>households</div>
          </div>
        </div>
        <div style={{marginTop:14,background:"rgba(255,255,255,.12)",borderRadius:10,padding:"12px 14px"}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8}}>
            <span style={{color:"rgba(255,255,255,.7)",fontSize:12}}>Current multiplier</span>
            <span style={{color:"#fff",fontSize:22,fontWeight:800}}>{currentTier?.multiplier||1}×<span style={{fontSize:13,fontWeight:500}}> HomePoints</span></span>
          </div>
          {nextTier&&(
            <div style={{fontSize:12,color:B.sky,background:"rgba(79,195,247,.12)",
              borderRadius:8,padding:"6px 10px",display:"flex",gap:6,alignItems:"center"}}>
              <span>🎯</span>
              <span>Invite <strong style={{color:"#fff"}}>{toNext} more neighbour{toNext>1?"s":""}</strong> to unlock <strong style={{color:"#fff"}}>{nextTier.multiplier}× points</strong>{nextTier.members>=12?" + price discount!":""}</span>
            </div>
          )}
        </div>
        <div style={{display:"flex",gap:8,marginTop:12}}>
          <button onClick={()=>{
            setInvited(true);
            wa(`Hi! I've just joined Kosha Street Club on ${club.street} and I'd love you to join too — the more neighbours we have, the more HomePoints we all earn. Join here: koshaservices.com`);
          }} style={{flex:1,padding:"11px 14px",borderRadius:10,border:"none",cursor:"pointer",
            background:invited?"#4ADE80":"#fff",color:invited?B.green:B.purple,
            fontWeight:800,fontSize:13,transition:"all .2s"}}>
            {invited?"✓ Invite sent!":"📨 Invite a neighbour"}
          </button>
          <button onClick={()=>wa(`Hi Kosha! I'd like to find out more about the Street Club on ${club.street}.`)}
            style={{padding:"11px 16px",borderRadius:10,border:"2px solid rgba(255,255,255,.6)",
              background:"transparent",color:"#fff",fontWeight:700,fontSize:12,cursor:"pointer"}}>
            How it works
          </button>
        </div>
      </Card>

      {/* Tier ladder */}
      <Card p={14}>
        <Lbl>Street Club reward tiers</Lbl>
        <div style={{display:"flex",flexDirection:"column",gap:6,marginTop:8}}>
          {STREET_TIERS.map(tier=>{
            const active=club.members>=tier.members;
            const isCurrent=tier===currentTier;
            return(
              <div key={tier.members} style={{display:"flex",alignItems:"center",gap:10,
                padding:"9px 12px",borderRadius:9,
                background:isCurrent?tier.color+"18":"#F8FAFC",
                border:`1.5px solid ${isCurrent?tier.color:"#E8EEF8"}`,
                opacity:active||isCurrent?1:.55}}>
                <span style={{fontWeight:800,color:tier.color,fontSize:13,minWidth:28}}>{tier.members}</span>
                <div style={{flex:1}}>
                  <div style={{fontSize:12,fontWeight:600,color:active?tier.color:B.gray}}>{tier.label}</div>
                </div>
                <span style={{fontSize:13,fontWeight:800,color:tier.color}}>{tier.multiplier}×</span>
                {active&&<span style={{color:B.green,fontSize:14}}>✓</span>}
                {isCurrent&&<span style={{fontSize:10,fontWeight:700,color:tier.color,
                  background:tier.color+"22",padding:"2px 7px",borderRadius:20}}>Current</span>}
              </div>
            );
          })}
        </div>
        <div style={{marginTop:12,padding:"10px 14px",background:B.light,borderRadius:10,
          fontSize:12,color:B.navy,lineHeight:1.6}}>
          <strong>How multipliers work:</strong> Every HomePoints transaction on your account is multiplied by your street's current multiplier. Earn 100 pts for a debit order? With 3× multiplier you get 300 pts. The multiplier applies to all earns — cleans, referrals, everything.
        </div>
      </Card>

      {/* Street members */}
      <Card p={14}>
        <Lbl>Your street neighbours on Kosha</Lbl>
        <div style={{display:"flex",flexDirection:"column",gap:8,marginTop:8}}>
          {[
            {initials:"HH",name:"Heather H. (you)",tier:"Gold",months:5},
            {initials:"MR",name:"Michael R.",tier:"Silver",months:3},
            {initials:"LS",name:"Linda S.",tier:"Bronze",months:1},
          ].map((m,i)=>(
            <div key={i} style={{display:"flex",alignItems:"center",gap:10,
              padding:"8px 0",borderBottom:i<2?"1px solid #E8EEF8":"none"}}>
              <Avatar initials={m.initials} size={32} color={i===0?B.navy:B.royal}/>
              <div style={{flex:1}}>
                <div style={{fontSize:13,fontWeight:i===0?700:500,color:B.body}}>{m.name}</div>
                <div style={{fontSize:11,color:B.gray}}>{m.tier} · {m.months} months</div>
              </div>
            </div>
          ))}
          <div style={{textAlign:"center",padding:"10px",border:"2px dashed #E8EEF8",
            borderRadius:10,color:B.gray,fontSize:12}}>
            + {club.nextAt - club.members} more slots to reach {club.nextAt}× multiplier tier
          </div>
        </div>
      </Card>
    </div>
  );
}

// ── F: MY BOOKINGS ────────────────────────────────────────────────────
function MyBookings({upcoming,history}){
  const [tab,setTab]=useState("upcoming");
  return(
    <div style={{display:"flex",flexDirection:"column",gap:12}}>
      <div style={{display:"flex",background:"#E8EEF8",borderRadius:10,padding:3,gap:2}}>
        {[["upcoming","Upcoming"],["history","History"]].map(([id,lbl])=>(
          <button key={id} onClick={()=>setTab(id)} style={{flex:1,padding:"8px 14px",borderRadius:8,
            fontWeight:700,fontSize:13,border:"none",cursor:"pointer",
            background:tab===id?"#fff":"transparent",color:tab===id?B.navy:B.gray,
            boxShadow:tab===id?"0 2px 6px rgba(0,0,0,.07)":"none",transition:"all .12s"}}>
            {lbl}
          </button>
        ))}
      </div>
      {tab==="upcoming"&&(
        <>
          {upcoming.map(bk=>(
            <Card key={bk.id} p={14}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
                <div>
                  <div style={{fontWeight:700,color:B.navy,fontSize:14}}>{bk.service}</div>
                  <div style={{color:B.gray,fontSize:12,marginTop:3}}>📅 {bk.date} · {bk.time}</div>
                  <div style={{color:B.gray,fontSize:12,marginTop:1}}>👤 {bk.pro}</div>
                </div>
                <div style={{display:"flex",flexDirection:"column",gap:6,alignItems:"flex-end"}}>
                  <span style={{fontSize:11,fontWeight:600,padding:"3px 9px",borderRadius:20,
                    background:B.lgreen,color:B.green}}>● Confirmed</span>
                  <span style={{fontSize:11,color:B.gray}}>{bk.id}</span>
                </div>
              </div>
              <div style={{display:"flex",gap:6,marginTop:12}}>
                <Btn sm outline color={B.navy}
                  onClick={()=>wa(`Hi Kosha! I'd like to reschedule booking ${bk.id} for ${bk.service} on ${bk.date}.`)}>
                  Reschedule
                </Btn>
                <Btn sm outline color={B.red}
                  onClick={()=>wa(`Hi Kosha! I need to cancel booking ${bk.id} for ${bk.service} on ${bk.date}.`)}>
                  Cancel
                </Btn>
              </div>
            </Card>
          ))}
          <Btn full color={B.navy} icon="+" onClick={()=>wa("Hi Kosha! I'd like to book an additional service.")}>
            Book additional service
          </Btn>
        </>
      )}
      {tab==="history"&&(
        history.map(bk=>(
          <Card key={bk.id} p={14}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
              <div>
                <div style={{fontWeight:600,color:B.body,fontSize:13}}>{bk.service}</div>
                <div style={{color:B.gray,fontSize:12,marginTop:2}}>📅 {bk.date} · {bk.id}</div>
              </div>
              <div style={{display:"flex",flexDirection:"column",alignItems:"flex-end",gap:4}}>
                <span style={{color:B.green,fontSize:12,fontWeight:600}}>✓ Completed</span>
                <span style={{color:B.gold}}>{"★".repeat(bk.rating)}</span>
              </div>
            </div>
          </Card>
        ))
      )}
    </div>
  );
}

// ── G: MANAGE PLAN ────────────────────────────────────────────────────
function ManagePlan({plan,planPrice,bundleCredits}){
  const [view,setView]=useState("overview");
  const plans=[
    {id:"start",name:"Smart Start",price:999,color:B.green,tag:"Entry",
     includes:["1 clean/week","Same Pro","Guaranteed 08:00–08:30","4 errands/month"]},
    {id:"plus",name:"Smart Plus",price:1699,color:B.navy,tag:"Current ✓",
     includes:["2 cleans/week","Dedicated Pro team","QA report + digest","8 errands/month","Monthly deep clean"]},
    {id:"max",name:"Smart Max",price:2499,color:B.purple,tag:"Upgrade",
     includes:["3 cleans/week","Named dedicated Pro","VIP arrival window","15 errands/month","2 deep cleans","Press & Deliver 4×"]},
  ];
  const topUps=[
    {label:"1 extra clean credit",price:550,desc:"Valid this month · 3-bed standard"},
    {label:"3 extra clean credits",price:1499,desc:"Valid this month · save N$151"},
    {label:"5 errand credits",price:499,desc:"Valid 60 days"},
    {label:"10 errand credits",price:899,desc:"Valid 90 days · save N$301"},
    {label:"Press & Deliver run",price:250,desc:"Iron at home · 11–20 items"},
  ];
  return(
    <div style={{display:"flex",flexDirection:"column",gap:12}}>
      <div style={{display:"flex",gap:8}}>
        {[["overview","My Plan"],["upgrade","Change Plan"],["topup","Top-up Credits"]].map(([id,lbl])=>(
          <button key={id} onClick={()=>setView(id)} style={{flex:1,padding:"9px 12px",borderRadius:9,
            fontWeight:700,fontSize:12,border:"none",cursor:"pointer",
            background:view===id?B.navy:"#E8EEF8",color:view===id?"#fff":B.gray,transition:"all .12s"}}>
            {lbl}
          </button>
        ))}
      </div>

      {view==="overview"&&(
        <Card>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:14}}>
            <div>
              <Lbl>Current plan</Lbl>
              <div style={{fontSize:22,fontWeight:800,color:B.navy,marginTop:4}}>{plan}</div>
              <div style={{fontSize:24,fontWeight:800,color:B.royal,marginTop:4}}>{fmt(planPrice)}<span style={{fontSize:13,fontWeight:400,color:B.gray}}>/month</span></div>
            </div>
            <span style={{background:B.lgreen,color:B.green,fontSize:11,fontWeight:700,
              padding:"4px 12px",borderRadius:20}}>Active</span>
          </div>
          <div style={{borderTop:"1px solid #E8EEF8",paddingTop:12,marginBottom:14}}>
            <Lbl>Remaining credits this month</Lbl>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,marginTop:8}}>
              <div style={{background:B.light,borderRadius:10,padding:"10px 12px",textAlign:"center"}}>
                <div style={{fontSize:22,fontWeight:800,color:B.navy}}>{bundleCredits.cleans}</div>
                <div style={{fontSize:11,color:B.gray,marginTop:2}}>Clean credits</div>
              </div>
              <div style={{background:B.light,borderRadius:10,padding:"10px 12px",textAlign:"center"}}>
                <div style={{fontSize:22,fontWeight:800,color:B.navy}}>{bundleCredits.errands}</div>
                <div style={{fontSize:11,color:B.gray,marginTop:2}}>Errand credits</div>
              </div>
            </div>
          </div>
          <div style={{display:"flex",gap:8}}>
            <Btn full outline color={B.navy} onClick={()=>wa(`Hi Kosha! I'd like to pause my ${plan} for 30 days.`)}>
              Pause plan
            </Btn>
            <Btn full outline color={B.red} onClick={()=>wa(`Hi Kosha! I'd like to discuss cancelling my ${plan}. Can someone call me?`)}>
              Cancel
            </Btn>
          </div>
        </Card>
      )}

      {view==="upgrade"&&(
        <div style={{display:"flex",flexDirection:"column",gap:10}}>
          {plans.map(p=>(
            <Card key={p.id} s={{border:`2px solid ${p.name===plan?p.color:"#E8EEF8"}`}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
                <div>
                  <Pill c={p.color}>{p.tag}</Pill>
                  <div style={{fontSize:18,fontWeight:800,color:B.navy,margin:"6px 0 2px"}}>{p.name}</div>
                  <div style={{fontSize:20,fontWeight:800,color:p.color}}>{fmt(p.price)}<span style={{fontSize:12,fontWeight:400,color:B.gray}}>/mo</span></div>
                </div>
                {p.name!==plan&&(
                  <Btn sm color={p.price>planPrice?p.color:B.orange}
                    onClick={()=>wa(`Hi Kosha! I'd like to ${p.price>planPrice?"upgrade":"downgrade"} from ${plan} to ${p.name} at ${fmt(p.price)}/month.`)}>
                    {p.price>planPrice?"Upgrade →":"Downgrade"}
                  </Btn>
                )}
              </div>
              <div style={{marginTop:10,display:"flex",flexWrap:"wrap",gap:5}}>
                {p.includes.map(f=><span key={f} style={{fontSize:11,color:B.body,background:"#F0F4F8",
                  padding:"3px 8px",borderRadius:20}}>{f}</span>)}
              </div>
            </Card>
          ))}
        </div>
      )}

      {view==="topup"&&(
        <div style={{display:"flex",flexDirection:"column",gap:8}}>
          <div style={{background:B.lgold,border:`1px solid ${B.gold}44`,borderRadius:10,
            padding:"10px 14px",fontSize:12,color:B.gold,fontWeight:500}}>
            💡 Top-up credits are billed once and valid for the period shown. They are separate from your monthly plan.
          </div>
          {topUps.map(tu=>(
            <Card key={tu.label} p={14}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                <div>
                  <div style={{fontWeight:700,color:B.navy,fontSize:13}}>{tu.label}</div>
                  <div style={{fontSize:11,color:B.gray,marginTop:2}}>{tu.desc}</div>
                </div>
                <div style={{display:"flex",gap:8,alignItems:"center"}}>
                  <span style={{fontWeight:800,color:B.navy,fontSize:16}}>{fmt(tu.price)}</span>
                  <Btn sm color={B.navy}
                    onClick={()=>wa(`Hi Kosha! I'd like to top up with: ${tu.label} at ${fmt(tu.price)}. Please send me the payment link.`)}>
                    Add
                  </Btn>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

// ── H: PROFILE & SETTINGS ─────────────────────────────────────────────
function Profile(){
  const [tab,setTab]=useState("profile");
  const [name,setName]=useState(CLIENT.name);
  const [email,setEmail]=useState("heather.hacker@gmail.com");
  const [phone,setPhone]=useState("+264 81 234 5678");
  const [suburb,setSuburb]=useState(CLIENT.suburb);
  const [saving,setSaving]=useState(false);
  const [saved,setSaved]=useState(false);
  const [pw,setPw]=useState({cur:"",new1:"",new2:""});

  const handleSave=()=>{
    setSaving(true);
    setTimeout(()=>{setSaving(false);setSaved(true);setTimeout(()=>setSaved(false),2500);},1200);
  };
  const handlePw=()=>{
    if(pw.new1!==pw.new2){alert("Passwords don't match");return;}
    wa(`Hi Kosha! I'd like to reset my account password. Please send me a reset link for ${email}.`);
  };
  const Input=({label,value,onChange,type="text"})=>(
    <div style={{marginBottom:12}}>
      <label style={{fontSize:12,fontWeight:600,color:B.gray,display:"block",marginBottom:5}}>{label}</label>
      <input type={type} value={value} onChange={e=>onChange(e.target.value)}
        style={{width:"100%",padding:"10px 12px",borderRadius:9,
          border:"1.5px solid #E2E8F0",fontSize:13,outline:"none",
          fontFamily:"'Segoe UI',system-ui,sans-serif"}}/>
    </div>
  );
  return(
    <div style={{display:"flex",flexDirection:"column",gap:12}}>
      <div style={{display:"flex",gap:6}}>
        {[["profile","Profile"],["password","Password"],["notifications","Notifications"]].map(([id,lbl])=>(
          <button key={id} onClick={()=>setTab(id)} style={{flex:1,padding:"9px 8px",borderRadius:9,
            fontWeight:700,fontSize:12,border:"none",cursor:"pointer",
            background:tab===id?B.navy:"#E8EEF8",color:tab===id?"#fff":B.gray,transition:"all .12s"}}>
            {lbl}
          </button>
        ))}
      </div>
      {tab==="profile"&&(
        <Card>
          <div style={{display:"flex",alignItems:"center",gap:14,marginBottom:20}}>
            <Avatar initials={CLIENT.avatar} size={56}/>
            <div>
              <div style={{fontWeight:800,fontSize:16,color:B.navy}}>{CLIENT.name}</div>
              <div style={{fontSize:12,color:B.gray,marginTop:2}}>{CLIENT.plan} · {CLIENT.tier} member · {CLIENT.suburb}</div>
              <div style={{fontSize:11,color:B.gray,marginTop:1}}>Member since {CLIENT.joinDate}</div>
            </div>
          </div>
          <Input label="Full name" value={name} onChange={setName}/>
          <Input label="Email address" value={email} onChange={setEmail} type="email"/>
          <Input label="Mobile number" value={phone} onChange={setPhone} type="tel"/>
          <Input label="Suburb" value={suburb} onChange={setSuburb}/>
          <Btn full color={B.navy} onClick={handleSave} disabled={saving}>
            {saving?"Saving...":saved?"✓ Saved!":"Save changes"}
          </Btn>
        </Card>
      )}
      {tab==="password"&&(
        <Card>
          <div style={{fontSize:13,color:B.gray,lineHeight:1.6,marginBottom:16}}>
            For security, password changes are handled via a verification link sent to your registered email or WhatsApp.
          </div>
          <Input label="Current password" value={pw.cur} onChange={v=>setPw(p=>({...p,cur:v}))} type="password"/>
          <Input label="New password" value={pw.new1} onChange={v=>setPw(p=>({...p,new1:v}))} type="password"/>
          <Input label="Confirm new password" value={pw.new2} onChange={v=>setPw(p=>({...p,new2:v}))} type="password"/>
          <div style={{display:"flex",gap:8}}>
            <Btn full color={B.navy} onClick={handlePw}>Update password</Btn>
            <Btn full outline color={B.navy}
              onClick={()=>wa(`Hi Kosha! Please send me a password reset link for ${email}.`)}>
              Reset via WhatsApp
            </Btn>
          </div>
        </Card>
      )}
      {tab==="notifications"&&(
        <Card>
          <Lbl>WhatsApp notifications</Lbl>
          {[
            ["Booking reminders (24hrs before)","On"],
            ["QA report after each clean","On"],
            ["HomePoints balance updates","On"],
            ["Monthly savings summary","On"],
            ["Street Club updates","On"],
            ["Promotional offers","Off"],
          ].map(([label,def])=>(
            <div key={label} style={{display:"flex",justifyContent:"space-between",
              alignItems:"center",padding:"10px 0",borderBottom:"1px solid #E8EEF8"}}>
              <span style={{fontSize:13,color:B.body}}>{label}</span>
              <span style={{fontSize:12,fontWeight:700,color:def==="On"?B.green:B.gray}}>{def}</span>
            </div>
          ))}
          <Btn full outline color={B.navy} style={{marginTop:12}}
            onClick={()=>wa(`Hi Kosha! I'd like to update my notification preferences.`)}>
            Update via WhatsApp
          </Btn>
        </Card>
      )}
    </div>
  );
}

// ── PORTAL LOGIN ──────────────────────────────────────────────────────
function Login({onLogin}){
  const [email,setEmail]=useState("");
  const [pw,setPw]=useState("");
  const [loading,setLoading]=useState(false);
  const handle=()=>{
    setLoading(true);
    setTimeout(()=>{setLoading(false);onLogin();},1000);
  };
  return(
    <div style={{minHeight:"100vh",background:B.navy,display:"flex",
      alignItems:"center",justifyContent:"center",padding:20}}>
      <div style={{width:"100%",maxWidth:400}}>
        <div style={{textAlign:"center",marginBottom:32}}>
          <div style={{width:56,height:56,borderRadius:14,background:"linear-gradient(135deg,#1565C0,#4FC3F7)",
            display:"flex",alignItems:"center",justifyContent:"center",
            fontSize:28,fontWeight:800,color:"#fff",fontStyle:"italic",margin:"0 auto 16px"}}>K</div>
          <div style={{color:"#fff",fontSize:22,fontWeight:800}}>Kosha Home Club</div>
          <div style={{color:B.sky,fontSize:12,marginTop:3}}>Client portal · Sign in to your account</div>
        </div>
        <Card>
          <div style={{marginBottom:12}}>
            <label style={{fontSize:12,fontWeight:600,color:B.gray,display:"block",marginBottom:5}}>Email</label>
            <input value={email} onChange={e=>setEmail(e.target.value)}
              placeholder="heather@email.com" type="email"
              style={{width:"100%",padding:"10px 12px",borderRadius:9,border:"1.5px solid #E2E8F0",fontSize:13,outline:"none"}}/>
          </div>
          <div style={{marginBottom:16}}>
            <label style={{fontSize:12,fontWeight:600,color:B.gray,display:"block",marginBottom:5}}>Password</label>
            <input value={pw} onChange={e=>setPw(e.target.value)}
              placeholder="••••••••" type="password"
              style={{width:"100%",padding:"10px 12px",borderRadius:9,border:"1.5px solid #E2E8F0",fontSize:13,outline:"none"}}/>
          </div>
          <Btn full color={B.navy} onClick={handle} disabled={loading}>
            {loading?"Signing in...":"Sign in"}
          </Btn>
          <div style={{textAlign:"center",marginTop:12}}>
            <button onClick={()=>wa(`Hi Kosha! I need to reset my portal password for ${email}.`)}
              style={{background:"none",border:"none",color:B.royal,fontSize:12,cursor:"pointer",textDecoration:"underline"}}>
              Forgot password? Reset via WhatsApp
            </button>
          </div>
        </Card>
        <div style={{textAlign:"center",marginTop:16}}>
          <button onClick={handle} style={{background:"none",border:"none",color:"rgba(255,255,255,.5)",fontSize:11,cursor:"pointer"}}>
            Demo: click Sign in to preview the portal
          </button>
        </div>
      </div>
    </div>
  );
}

// ── ROOT PORTAL ───────────────────────────────────────────────────────
export default function KoshaPortal(){
  const [loggedIn,setLoggedIn]=useState(false);
  const [page,setPage]=useState("dashboard");

  const NAV=[
    {id:"dashboard",icon:"📊",label:"Dashboard"},
    {id:"pro",icon:"💚",label:"Pro Impact"},
    {id:"points",icon:"⭐",label:"HomePoints"},
    {id:"ranking",icon:"🏆",label:"My Ranking"},
    {id:"street",icon:"🏘️",label:"Street Club"},
    {id:"bookings",icon:"📅",label:"Bookings"},
    {id:"plan",icon:"📦",label:"My Plan"},
    {id:"profile",icon:"👤",label:"Profile"},
  ];

  if(!loggedIn) return <Login onLogin={()=>setLoggedIn(true)}/>;

  const titles={
    dashboard:"My Dashboard",pro:"Pro Impact",points:"HomePoints",
    ranking:"My Ranking",street:"Kosha Street Club™",
    bookings:"My Bookings",plan:"Manage Plan",profile:"Profile & Settings"
  };

  return(
    <div style={{minHeight:"100vh",background:B.bg,fontFamily:"'Segoe UI',system-ui,sans-serif"}}>
      {/* Top nav */}
      <div style={{background:B.navy,height:56,display:"flex",alignItems:"center",
        padding:"0 16px",position:"sticky",top:0,zIndex:100,
        boxShadow:"0 2px 16px rgba(0,0,0,.2)"}}>
        <div style={{display:"flex",alignItems:"center",gap:9}}>
          <div style={{width:32,height:32,borderRadius:8,background:"linear-gradient(135deg,#1565C0,#4FC3F7)",
            display:"flex",alignItems:"center",justifyContent:"center",
            fontSize:16,fontWeight:800,color:"#fff",fontStyle:"italic"}}>K</div>
          <div>
            <div style={{color:"#fff",fontWeight:800,fontSize:13,lineHeight:1}}>Kosha Portal</div>
            <div style={{color:B.sky,fontSize:9,letterSpacing:".09em"}}>BETTER EXPERIENCES.</div>
          </div>
        </div>
        <div style={{flex:1}}/>
        <div style={{display:"flex",alignItems:"center",gap:10}}>
          <div style={{textAlign:"right"}}>
            <div style={{color:"#fff",fontSize:12,fontWeight:600}}>{CLIENT.name}</div>
            <div style={{color:B.sky,fontSize:10}}>🥇 Gold · {CLIENT.homepoints.balance.toLocaleString()} pts</div>
          </div>
          <Avatar initials={CLIENT.avatar} size={32}/>
          <button onClick={()=>setLoggedIn(false)}
            style={{background:"rgba(255,255,255,.1)",border:"none",color:"rgba(255,255,255,.6)",
              fontSize:11,padding:"5px 10px",borderRadius:7,cursor:"pointer"}}>
            Sign out
          </button>
        </div>
      </div>

      <div style={{display:"flex",maxWidth:1060,margin:"0 auto",padding:"16px 12px",gap:14}}>
        {/* Sidebar */}
        <div style={{width:180,flexShrink:0}}>
          <div style={{position:"sticky",top:72,display:"flex",flexDirection:"column",gap:3}}>
            {NAV.map(n=>(
              <button key={n.id} onClick={()=>setPage(n.id)} style={{
                display:"flex",alignItems:"center",gap:9,padding:"10px 12px",
                borderRadius:10,border:"none",cursor:"pointer",textAlign:"left",
                background:page===n.id?B.light:"transparent",
                color:page===n.id?B.navy:B.gray,fontWeight:page===n.id?700:500,
                fontSize:13,transition:"all .1s"
              }}>
                <span style={{fontSize:16,width:20,textAlign:"center"}}>{n.icon}</span>
                {n.label}
              </button>
            ))}
            <div style={{marginTop:8,borderTop:"1px solid #E2E8F0",paddingTop:8}}>
              <button onClick={()=>wa("Hi Kosha! I need help with my account.")}
                style={{display:"flex",alignItems:"center",gap:9,padding:"10px 12px",
                  borderRadius:10,border:"none",cursor:"pointer",width:"100%",
                  background:"#E8F5E9",color:B.green,fontWeight:700,fontSize:13}}>
                <span style={{fontSize:16}}>💬</span>Get help
              </button>
            </div>
          </div>
        </div>

        {/* Main content */}
        <div style={{flex:1,minWidth:0}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}>
            <div>
              <h1 style={{fontSize:20,fontWeight:800,color:B.navy,margin:0}}>{titles[page]}</h1>
              <div style={{fontSize:12,color:B.gray,marginTop:2}}>
                {page==="dashboard"&&`Welcome back, ${CLIENT.name.split(" ")[0]} · June 2026`}
                {page==="street"&&`${CLIENT.streetClub.street} · ${CLIENT.streetClub.members} households · ${CLIENT.streetClub.multiplier}× multiplier`}
                {page==="points"&&`Balance: ${CLIENT.homepoints.balance.toLocaleString()} pts · Gold tier = 3× earn rate`}
                {page==="ranking"&&`${CLIENT.tier} member · Next: Platinum`}
                {page==="plan"&&`${CLIENT.plan} · ${fmt(CLIENT.planPrice)}/month · Active`}
              </div>
            </div>
            {page==="dashboard"&&(
              <Pill c={B.gold} bg={B.lgold}>🥇 {CLIENT.tier} member</Pill>
            )}
          </div>

          {page==="dashboard"&&(
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
              <ThisMonth data={CLIENT}/>
              <div style={{display:"flex",flexDirection:"column",gap:12}}>
                <ProImpact pro={CLIENT.pro} community={CLIENT.communityMonth}/>
              </div>
            </div>
          )}
          {page==="pro"&&<ProImpact pro={CLIENT.pro} community={CLIENT.communityMonth}/>}
          {page==="points"&&<HomePoints hp={CLIENT.homepoints} earned={CLIENT.earnedToday}/>}
          {page==="ranking"&&<Ranking tp={CLIENT.tierProgress}/>}
          {page==="street"&&<StreetClub club={CLIENT.streetClub}/>}
          {page==="bookings"&&<MyBookings upcoming={CLIENT.upcomingBookings} history={CLIENT.history}/>}
          {page==="plan"&&<ManagePlan plan={CLIENT.plan} planPrice={CLIENT.planPrice} bundleCredits={CLIENT.bundleCredits}/>}
          {page==="profile"&&<Profile/>}
        </div>
      </div>
    </div>
  );
}
