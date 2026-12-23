"use client";

import { useState } from "react";
import { LayoutDashboard, Building2, KeyRound, MessageSquareText, Users, CalendarDays, CreditCard, WandSparkles, Settings, Search, Bell, MapPin, Menu, X, Home, ArrowUpRight, Eye, ShieldCheck } from "lucide-react";

type Section = "Overview" | "Properties" | "Rentals" | "Enquiries" | "Customers" | "Bookings" | "Payments" | "Home Designs" | "Settings";
const nav = [["Overview",LayoutDashboard],["Properties",Building2],["Rentals",KeyRound],["Enquiries",MessageSquareText],["Customers",Users],["Bookings",CalendarDays],["Payments",CreditCard],["Home Designs",WandSparkles],["Settings",Settings]] as const;
const properties = [
  {name:"Contemporary Family Residence",location:"B-17, Islamabad",type:"For sale",price:"PKR 4.85 Crore",status:"Published"},
  {name:"Modern Corner House",location:"Faisal Hills, Islamabad",type:"For sale",price:"PKR 3.20 Crore",status:"Published"},
  {name:"Luxury 10 Marla Home",location:"Multi Gardens, Islamabad",type:"For sale",price:"PKR 2.75 Crore",status:"Draft"},
];
const enquiries = [
  {name:"Ayesha Malik",email:"ayesha@example.com",subject:"Looking for a family home",date:"22 Dec 2026",status:"New"},
  {name:"Usman Raza",email:"usman@example.com",subject:"Custom home consultation",date:"21 Dec 2026",status:"In review"},
  {name:"Sara Ahmed",email:"sara@example.com",subject:"Property in Faisal Hills",date:"20 Dec 2026",status:"Contacted"},
];
const sample = "Sample preview";

export default function AdminClientPreview() {
  const [active,setActive]=useState<Section>("Overview");
  const [mobileOpen,setMobileOpen]=useState(false);
  const [query,setQuery]=useState("");
  const [notice,setNotice]=useState(false);
  const filtered=properties.filter(p=>(p.name+" "+p.location).toLowerCase().includes(query.toLowerCase()));
  const stats=[["Total properties","24",Building2],["Active rentals","08",KeyRound],["New enquiries","12",MessageSquareText],["Customers","86",Users]] as const;
  return <main className="monarch-client-preview">
    <aside className={"mcp-sidebar "+(mobileOpen?"is-open":"")}>
      <div className="mcp-brand"><span className="mcp-mark">M</span><span><b>MONARCH</b><small>MARKETING</small></span></div>
      <div className="mcp-workspace"><i/> MANAGEMENT WORKSPACE</div>
      <p className="mcp-label">WORKSPACE</p>
      <nav>{nav.map(([label,Icon])=><button key={label} className={active===label?"active":""} onClick={()=>{setActive(label);setMobileOpen(false);}}><Icon size={18}/><span>{label}</span>{label==="Enquiries"&&<i>12</i>}</button>)}</nav>
      <div className="mcp-side-foot"><b>Monarch Marketing</b><small>Client presentation preview</small></div>
    </aside>
    <section className="mcp-main">
      <header className="mcp-topbar">
        <button className="mcp-menu" onClick={()=>setMobileOpen(!mobileOpen)} aria-label="Toggle menu">{mobileOpen?<X/>:<Menu/>}</button>
        <div className="mcp-crumb">Monarch Marketing <span>/</span> <b>{active}</b></div>
        <div className="mcp-top-actions"><span className="mcp-status"><i/> PREVIEW MODE</span><button className="mcp-bell" aria-label="Notifications"><Bell size={18}/></button><div className="mcp-avatar">MM</div></div>
      </header>
      <div className="mcp-content">
        <div className="mcp-preview-banner"><div><Eye size={17}/><span><b>CLIENT PRESENTATION PREVIEW</b><small>This workspace uses illustrative sample information, not live customer records.</small></span></div><span>READ ONLY</span></div>
        <div className="mcp-welcome"><div><p className="mcp-eyebrow">MONARCH MANAGEMENT</p><h1>{active==="Overview"?"Good day, Admin":active}</h1><p>Property operations and customer activity at a glance.</p></div><span className="mcp-date">23 DECEMBER 2026</span></div>
        {active==="Overview"&&<>
          <div className="mcp-stats">{stats.map(([label,value,Icon])=><article className="mcp-stat" key={label}><div><span>{label}</span><i><Icon size={19}/></i></div><strong>{value}</strong><small>Illustrative overview</small></article>)}</div>
          <div className="mcp-grid">
            <section className="mcp-panel"><div className="mcp-panel-head"><div><h2>Recent enquiries</h2><p>Latest customer conversations</p></div><button onClick={()=>setActive("Enquiries")}>View all <ArrowUpRight size={15}/></button></div><div className="mcp-table-wrap"><table><thead><tr><th>CONTACT</th><th>SUBJECT</th><th>RECEIVED</th><th>STATUS</th></tr></thead><tbody>{enquiries.map(e=><tr key={e.email}><td><b>{e.name}</b><small>{e.email}</small></td><td>{e.subject}</td><td>{e.date}</td><td><span className={"mcp-tag "+e.status.toLowerCase().replace(" ","-")}>{e.status}</span></td></tr>)}</tbody></table></div></section>
            <section className="mcp-panel mcp-summary"><div className="mcp-panel-head"><div><h2>Workspace summary</h2><p>Activity snapshot</p></div></div>{[["Bookings","18",CalendarDays],["Payments","PKR 2.4M",CreditCard],["Home designs","09",WandSparkles]].map(([label,value,Icon]:any)=><div className="mcp-summary-row" key={label}><Icon size={17}/><span>{label}</span><b>{value}</b></div>)}</section>
          </div>
          <section className="mcp-panel"><div className="mcp-panel-head"><div><h2>Property portfolio</h2><p>Featured inventory overview</p></div><button onClick={()=>setActive("Properties")}>Manage portfolio <ArrowUpRight size={15}/></button></div><PropertyTable rows={properties.slice(0,3)}/></section>
        </>}
        {active==="Properties"&&<section className="mcp-panel"><div className="mcp-panel-head"><div><h2>Property portfolio</h2><p>Illustrative property inventory</p></div></div><div className="mcp-search"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search property or location…"/></div><PropertyTable rows={filtered}/></section>}
        {active==="Rentals"&&<section className="mcp-panel mcp-empty"><KeyRound/><h2>Rental management</h2><p>Rental listings, availability and tenant enquiries can be managed here when the live workspace is connected.</p><b>08 illustrative active rentals</b></section>}
        {active==="Enquiries"&&<section className="mcp-panel"><div className="mcp-panel-head"><div><h2>Customer enquiries</h2><p>Illustrative incoming website leads</p></div></div><div className="mcp-table-wrap"><table><thead><tr><th>CONTACT</th><th>EMAIL</th><th>SUBJECT</th><th>STATUS</th></tr></thead><tbody>{enquiries.map(e=><tr key={e.email}><td><b>{e.name}</b></td><td>{e.email}</td><td>{e.subject}</td><td><span className="mcp-tag">{e.status}</span></td></tr>)}</tbody></table></div></section>}
        {active==="Customers"&&<section className="mcp-panel mcp-empty"><Users/><h2>Customer directory</h2><p>The connected workspace will provide customer profiles, contact details and account history.</p><b>86 illustrative customer accounts</b></section>}
        {active==="Bookings"&&<section className="mcp-panel"><div className="mcp-panel-head"><div><h2>Consultations & bookings</h2><p>Illustrative schedule</p></div></div><div className="mcp-booking"><CalendarDays/><div><b>Property viewing · B-17</b><small>24 December 2026 · 11:00 AM</small></div><span>Requested</span></div><div className="mcp-booking"><CalendarDays/><div><b>Design consultation</b><small>26 December 2026 · 03:30 PM</small></div><span>Confirmed</span></div></section>}
        {active==="Payments"&&<section className="mcp-panel mcp-empty"><CreditCard/><h2>Payment overview</h2><p>Payment records and transaction status will appear here after payment services are connected.</p><b>PKR 2.4M illustrative volume</b></section>}
        {active==="Home Designs"&&<section className="mcp-panel mcp-empty"><WandSparkles/><h2>Imagine Your Home</h2><p>Customer design concepts and saved home-planning projects will be organised in this workspace.</p><b>09 illustrative saved designs</b></section>}
        {active==="Settings"&&<section className="mcp-panel mcp-empty"><ShieldCheck/><h2>Workspace settings</h2><p>Administrator roles, security configuration and workspace preferences.</p><b>Secure administrator sign-in is configured separately.</b></section>}
        <footer className="mcp-footer"><span>© 2026 Monarch Marketing</span><span>Private client preview · Illustrative data only</span></footer>
      </div>
    </section>
    <style jsx global>{`
      .monarch-client-preview{--mcp-navy:#26394f;--mcp-blue:#3f6380;--mcp-gold:#b99c6d;--mcp-ink:#26313d;--mcp-muted:#78828c;min-height:100vh;background:#f6f7f8;color:var(--mcp-ink);font-family:'DM Sans',sans-serif;display:flex}
      .monarch-client-preview *{box-sizing:border-box}.mcp-sidebar{width:258px;flex:0 0 258px;background:#fff;border-right:1px solid #e8eaec;min-height:100vh;padding:27px 18px;display:flex;flex-direction:column}
      .mcp-brand{display:flex;align-items:center;gap:11px;padding:2px 8px 30px;color:var(--mcp-navy)}.mcp-mark{width:38px;height:38px;border:1px solid var(--mcp-gold);display:grid;place-items:center;font:22px Georgia,serif}.mcp-brand b{display:block;font-size:13px;letter-spacing:.13em}.mcp-brand small{display:block;color:var(--mcp-gold);font-size:8px;letter-spacing:.3em;margin-top:4px}
      .mcp-workspace{font-size:9px;letter-spacing:.11em;color:#687786;background:#f5f5f2;padding:12px 10px;margin-bottom:28px}.mcp-workspace i,.mcp-status i{display:inline-block;width:7px;height:7px;background:#9baf9d;border-radius:50%;margin-right:8px}
      .mcp-label{font-size:9px;letter-spacing:.18em;color:#9aa1a7;font-weight:700;padding:0 10px}.mcp-sidebar nav{display:grid;gap:4px}.mcp-sidebar nav button{display:flex;align-items:center;gap:12px;width:100%;border:0;background:transparent;color:#687583;padding:12px 11px;text-align:left;font-size:12px;cursor:pointer}.mcp-sidebar nav button.active{background:#f0f2f3;color:var(--mcp-navy);font-weight:700;border-left:2px solid var(--mcp-gold)}.mcp-sidebar nav button i{font-style:normal;margin-left:auto;background:#eee8dd;color:#786344;border-radius:20px;padding:3px 7px;font-size:9px}
      .mcp-side-foot{margin-top:auto;border-top:1px solid #eceeef;padding:20px 8px 0;display:grid;gap:5px}.mcp-side-foot b{font-size:11px;color:var(--mcp-navy)}.mcp-side-foot small{font-size:10px;color:var(--mcp-muted)}
      .mcp-main{min-width:0;flex:1}.mcp-topbar{height:76px;background:#fff;border-bottom:1px solid #e8eaec;display:flex;align-items:center;justify-content:space-between;padding:0 34px}.mcp-crumb{font-size:11px;color:#8b949d}.mcp-crumb span{padding:0 10px;color:#c4c8cc}.mcp-crumb b{color:var(--mcp-navy)}.mcp-top-actions{display:flex;align-items:center;gap:18px}.mcp-status{font-size:9px;letter-spacing:.12em;color:#687583}.mcp-bell,.mcp-menu{border:0;background:transparent;color:#667482}.mcp-avatar{width:34px;height:34px;border-radius:50%;display:grid;place-items:center;background:#e9e4d9;color:#5e513c;font-size:10px;font-weight:700}.mcp-menu{display:none}
      .mcp-content{max-width:1440px;margin:auto;padding:30px 36px 24px}.mcp-preview-banner{display:flex;align-items:center;justify-content:space-between;gap:15px;background:#f0f3f4;border:1px solid #e2e7e9;padding:13px 16px;margin-bottom:31px}.mcp-preview-banner>div{display:flex;align-items:center;gap:11px;color:var(--mcp-blue)}.mcp-preview-banner span{font-size:9px;letter-spacing:.1em;font-weight:700}.mcp-preview-banner small{display:block;font-size:10px;letter-spacing:0;font-weight:400;color:#75818b;margin-top:3px}.mcp-preview-banner>span{color:#71808b;white-space:nowrap}
      .mcp-welcome{display:flex;justify-content:space-between;align-items:end;margin-bottom:25px}.mcp-eyebrow{font-size:9px;letter-spacing:.2em;color:var(--mcp-gold);font-weight:700;margin:0 0 10px}.mcp-welcome h1{font:500 32px 'Playfair Display',Georgia,serif;color:var(--mcp-navy);margin:0 0 7px}.mcp-welcome p:not(.mcp-eyebrow){font-size:12px;color:var(--mcp-muted);margin:0}.mcp-date{font-size:9px;letter-spacing:.12em;color:#9099a0}
      .mcp-stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:15px;margin-bottom:19px}.mcp-stat,.mcp-panel{background:#fff;border:1px solid #e8eaec}.mcp-stat{padding:19px 20px}.mcp-stat>div{display:flex;align-items:center;justify-content:space-between;color:#78838d;font-size:11px}.mcp-stat>div i{font-style:normal;color:var(--mcp-gold)}.mcp-stat strong{display:block;font-size:29px;font-weight:500;color:var(--mcp-navy);margin:17px 0 5px}.mcp-stat>small{font-size:9px;color:#a0a7ad}
      .mcp-grid{display:grid;grid-template-columns:minmax(0,1.55fr) minmax(260px,.8fr);gap:16px;margin-bottom:17px}.mcp-panel{padding:21px;margin-bottom:17px;min-width:0}.mcp-panel-head{display:flex;justify-content:space-between;align-items:center;gap:15px;margin-bottom:17px}.mcp-panel-head h2{font-size:14px;color:var(--mcp-navy);margin:0 0 5px}.mcp-panel-head p{font-size:10px;color:#929ba3;margin:0}.mcp-panel-head button{display:flex;align-items:center;gap:5px;border:0;background:transparent;color:var(--mcp-blue);font-size:10px;font-weight:700;cursor:pointer}
      .mcp-table-wrap{width:100%;overflow-x:auto}.mcp-table-wrap table{width:100%;border-collapse:collapse;text-align:left;white-space:nowrap}.mcp-table-wrap th{font-size:8px;letter-spacing:.1em;color:#9aa2a9;font-weight:700;padding:12px 10px;border-bottom:1px solid #edf0f1}.mcp-table-wrap td{font-size:10px;color:#687583;padding:14px 10px;border-bottom:1px solid #f0f1f2}.mcp-table-wrap td b{display:block;color:#344354;font-size:10px}.mcp-table-wrap td small{display:block;color:#9aa2a9;font-size:9px;margin-top:4px}.mcp-tag{display:inline-block;padding:5px 8px;background:#f0f2f3;color:#697986;font-size:8px;border-radius:2px}.mcp-tag.new{background:#f4eee2;color:#927849}.mcp-tag.contacted{background:#eaf1ec;color:#5d8066}.mcp-tag.in-review{background:#edf1f5;color:#617b91}
      .mcp-summary-row{display:flex;align-items:center;gap:11px;padding:17px 3px;border-bottom:1px solid #eef0f1;color:#7d8992;font-size:11px}.mcp-summary-row:last-child{border:0}.mcp-summary-row b{margin-left:auto;color:var(--mcp-navy);font-weight:600}.mcp-summary-row :global(svg){color:var(--mcp-gold)}
      .mcp-search{display:flex;align-items:center;gap:9px;border:1px solid #e4e7e9;padding:10px 12px;margin-bottom:13px;color:#89949d;max-width:360px}.mcp-search input{border:0;outline:0;width:100%;font-size:11px;color:var(--mcp-ink)}
      .mcp-empty{min-height:260px;display:flex;flex-direction:column;align-items:flex-start;justify-content:center}.mcp-empty :global(svg){color:var(--mcp-gold);width:25px;height:25px}.mcp-empty h2{font-size:17px;color:var(--mcp-navy);margin:18px 0 7px}.mcp-empty p{max-width:520px;color:var(--mcp-muted);font-size:12px;line-height:1.8}.mcp-empty b{font-size:11px;color:var(--mcp-blue);font-weight:600;margin-top:5px}
      .mcp-booking{display:flex;align-items:center;gap:14px;padding:17px 4px;border-bottom:1px solid #eef0f1}.mcp-booking :global(svg){color:var(--mcp-gold)}.mcp-booking div{display:grid;gap:5px}.mcp-booking b{font-size:11px;color:var(--mcp-navy)}.mcp-booking small{font-size:10px;color:var(--mcp-muted)}.mcp-booking>span{margin-left:auto;font-size:9px;color:#7b8a7d}
      .mcp-footer{display:flex;justify-content:space-between;gap:12px;padding:15px 2px;color:#9aa2a9;font-size:9px}
      @media(max-width:1050px){.mcp-sidebar{width:230px;flex-basis:230px}.mcp-content{padding:25px 22px}.mcp-stats{grid-template-columns:repeat(2,minmax(0,1fr))}.mcp-grid{grid-template-columns:1fr}}
      @media(max-width:720px){.monarch-client-preview{display:block}.mcp-sidebar{position:fixed;z-index:50;top:0;bottom:0;left:0;transform:translateX(-100%);transition:transform .2s ease;box-shadow:8px 0 35px #1d2d3b20}.mcp-sidebar.is-open{transform:translateX(0)}.mcp-topbar{height:65px;padding:0 17px;gap:12px}.mcp-menu{display:block}.mcp-crumb{margin-right:auto;font-size:10px}.mcp-top-actions{gap:10px}.mcp-status{font-size:8px}.mcp-content{padding:18px 14px}.mcp-preview-banner{align-items:flex-start}.mcp-preview-banner small{max-width:230px;line-height:1.5}.mcp-welcome{align-items:flex-start;gap:10px}.mcp-welcome h1{font-size:27px}.mcp-date{display:none}.mcp-stats{gap:9px}.mcp-stat{padding:14px}.mcp-stat strong{font-size:25px}.mcp-panel{padding:15px}.mcp-panel-head{align-items:flex-start}.mcp-footer{flex-direction:column}.mcp-top-actions .mcp-bell{display:none}}
    `}</style>
  </main>;
}

function PropertyTable({rows}:{rows:{name:string;location:string;type:string;price:string;status:string}[]}) {
  return <div className="mcp-table-wrap"><table><thead><tr><th>PROPERTY</th><th>LOCATION</th><th>TYPE</th><th>ASKING PRICE</th><th>STATUS</th></tr></thead><tbody>{rows.map(p=><tr key={p.name}><td><b>{p.name}</b></td><td><MapPin size={12} style={{display:"inline",marginRight:5}}/>{p.location}</td><td>{p.type}</td><td><b>{p.price}</b></td><td><span className="mcp-tag">{p.status}</span></td></tr>)}</tbody></table>{!rows.length&&<p style={{padding:16,color:"#78828c",fontSize:12}}>No matching sample properties.</p>}</div>;
}
