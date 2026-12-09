"use client";
import { useState } from "react";
import { LayoutDashboard, Building2, KeyRound, MessageSquareText, Users, CalendarDays, CreditCard, WandSparkles, Settings, Search, Bell, Plus, ArrowUpRight, MoreHorizontal, MapPin, Menu, X, Home, CheckCircle2, CircleDollarSign } from "lucide-react";

const nav = [
  ["Overview", LayoutDashboard], ["Properties", Building2], ["Rentals", KeyRound],
  ["Enquiries", MessageSquareText], ["Customers", Users], ["Bookings", CalendarDays],
  ["Payments", CreditCard], ["AI Designs", WandSparkles], ["Settings", Settings]
] as const;
const listings = [
  { name: "Contemporary family residence", code: "MM-001", area: "B-17, Islamabad", type: "For sale", price: "PKR 3.85 Cr", status: "Published" },
  { name: "Modern 1-kanal home", code: "MM-002", area: "Faisal Hills", type: "For sale", price: "PKR 2.45 Cr", status: "Draft" },
  { name: "Executive apartment", code: "MM-003", area: "Multi Gardens", type: "For rent", price: "PKR 95,000/mo", status: "Published" }
];
const enquiries = [
  ["Ayesha R.", "Family residence · B-17", "Today, 10:42 AM", "New"],
  ["Usman K.", "Rental · Multi Gardens", "Today, 9:18 AM", "In review"],
  ["Sara M.", "Imagine Your Home", "Yesterday", "Contacted"]
];

export default function Admin() {
  const [active, setActive] = useState("Overview");
  const [query, setQuery] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const filtered = listings.filter(x => (x.name + x.code + x.area).toLowerCase().includes(query.toLowerCase()));
  return <main className="monarch-admin">
    <aside className={"admin-sidebar " + (mobileOpen ? "is-open" : "")}>
      <div className="admin-brand"><span className="admin-brand-mark">MM</span><span><strong>MONARCH</strong><small>MARKETING</small></span></div>
      <div className="admin-workspace"><i/> MANAGEMENT PORTAL</div>
      <p className="admin-nav-label">WORKSPACE</p>
      <nav className="admin-nav">{nav.map(([label, Icon]) => <button key={label} className={active === label ? "active" : ""} onClick={() => {setActive(label);setMobileOpen(false);}}><Icon size={18}/><span>{label}</span>{label === "Enquiries" && <i>3</i>}</button>)}</nav>
      <div className="admin-sidebar-bottom"><b>Need assistance?</b><small>Contact your workspace owner</small></div>
      <div className="admin-profile"><div className="admin-avatar">MM</div><div><b>Monarch Admin</b><small>Workspace administrator</small></div><MoreHorizontal size={18}/></div>
    </aside>
    <section className="admin-main">
      <header className="admin-topbar"><button className="admin-mobile-menu" onClick={() => setMobileOpen(!mobileOpen)}>{mobileOpen ? <X/> : <Menu/>}</button><div className="admin-breadcrumb">Monarch Marketing <span>/</span> <b>{active}</b></div><div className="admin-top-actions"><span className="admin-preview-pill">PREVIEW DATA</span><button className="admin-icon-button"><Bell size={18}/></button><div className="admin-top-avatar">MM</div></div></header>
      <div className="admin-content">
        <div className="admin-welcome-row"><div><p className="admin-eyebrow">MONARCH MANAGEMENT</p><h1>{active === "Overview" ? "Good day, Admin" : active}</h1><p className="admin-subtitle">{active === "Overview" ? "Here’s what’s happening across your property business." : "Manage your " + active.toLowerCase() + " workspace from one place."}</p></div><button className="admin-primary-button" onClick={() => setActive("Properties")}><Plus size={17}/> Add property</button></div>
        <div className="admin-notice"><CheckCircle2 size={18}/><div><b>Dashboard interface preview</b><p>Figures and records shown here are sample content. Secure Supabase authentication and live database tables must be connected before using real client data.</p></div></div>
        {active === "Overview" && <>
          <div className="admin-stat-grid">
            <Stat title="Total properties" value="24" change="+8.2%" icon={<Building2/>}/>
            <Stat title="Active rentals" value="08" change="2 new" icon={<KeyRound/>}/>
            <Stat title="New enquiries" value="18" change="+12.5%" icon={<MessageSquareText/>}/>
            <Stat title="Booking revenue" value="PKR 1.24M" change="Sample" icon={<CircleDollarSign/>}/>
          </div>
          <div className="admin-overview-grid">
            <div className="admin-panel"><div className="admin-panel-heading"><div><h2>Recent enquiries</h2><p>Latest customer interest across your listings</p></div><button onClick={() => setActive("Enquiries")}>View all <ArrowUpRight size={15}/></button></div>
              <div className="admin-table-wrap"><table><thead><tr><th>CONTACT</th><th>INTEREST</th><th>RECEIVED</th><th>STATUS</th></tr></thead><tbody>{enquiries.map(e => <tr key={e[0]}><td><b>{e[0]}</b></td><td>{e[1]}</td><td>{e[2]}</td><td><span className={"admin-status " + (e[3] === "New" ? "new" : "")}>{e[3]}</span></td></tr>)}</tbody></table></div>
            </div>
            <div className="admin-panel admin-quick-panel"><div className="admin-panel-heading"><div><h2>Quick actions</h2><p>Common workspace tasks</p></div></div>
              <button onClick={() => setActive("Properties")}><span><Building2/></span><div><b>Add a property</b><small>Create a new listing</small></div><ArrowUpRight/></button>
              <button onClick={() => setActive("Enquiries")}><span><MessageSquareText/></span><div><b>Review enquiries</b><small>Respond to customer leads</small></div><ArrowUpRight/></button>
              <button onClick={() => setActive("AI Designs")}><span><WandSparkles/></span><div><b>AI design requests</b><small>View home design activity</small></div><ArrowUpRight/></button>
            </div>
          </div>
          <div className="admin-panel"><div className="admin-panel-heading"><div><h2>Property portfolio</h2><p>Recent listing activity · sample records</p></div><button onClick={() => setActive("Properties")}>Manage properties <ArrowUpRight size={15}/></button></div><ListingTable rows={listings.slice(0,2)}/></div>
        </>}
        {active === "Properties" && <div className="admin-panel"><div className="admin-panel-heading"><div><h2>All properties</h2><p>Manage sale listings, details and visibility.</p></div><button className="admin-primary-button" onClick={() => alert("Property creation will be enabled after secure database actions are connected.")}><Plus size={16}/> New listing</button></div><div className="admin-search"><Search size={17}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search by title, ID or location..."/></div><ListingTable rows={filtered}/></div>}
        {active !== "Overview" && active !== "Properties" && <div className="admin-panel admin-empty-state"><div className="admin-empty-icon">{active === "Rentals" ? <KeyRound/> : active === "Enquiries" ? <MessageSquareText/> : active === "Customers" ? <Users/> : active === "Bookings" ? <CalendarDays/> : active === "Payments" ? <CreditCard/> : active === "AI Designs" ? <WandSparkles/> : <Settings/>}</div><h2>{active} workspace</h2><p>This section is included in the dashboard navigation. Live records, secure actions and role permissions will be connected during database integration.</p><span>DATABASE CONNECTION REQUIRED</span></div>}
        <footer className="admin-footer"><span>© {new Date().getFullYear()} Monarch Marketing</span><span>Secure workspace · Preview interface</span></footer>
      </div>
    </section>
  </main>;
}
function Stat({title,value,change,icon}:{title:string;value:string;change:string;icon:React.ReactNode}) {
 return <div className="admin-stat-card"><div className="admin-stat-top"><span>{title}</span><i>{icon}</i></div><strong>{value}</strong><div className="admin-stat-bottom"><b>{change}</b><small>Illustrative metric</small></div></div>;
}
function ListingTable({rows}:{rows:typeof listings}) {
 return <div className="admin-table-wrap"><table><thead><tr><th>PROPERTY</th><th>LOCATION</th><th>TYPE</th><th>PRICE</th><th>STATUS</th><th/></tr></thead><tbody>{rows.map(r=><tr key={r.code}><td><div className="admin-property-name"><span><Home size={17}/></span><div><b>{r.name}</b><small>{r.code}</small></div></div></td><td><MapPin size={13} className="admin-inline-icon"/>{r.area}</td><td>{r.type}</td><td><b>{r.price}</b></td><td><span className={"admin-status " + (r.status === "Published" ? "published" : "draft")}>{r.status}</span></td><td><button className="admin-row-menu"><MoreHorizontal size={18}/></button></td></tr>)}</tbody></table>{rows.length===0 && <p className="admin-no-results">No matching properties found.</p>}</div>;
}
