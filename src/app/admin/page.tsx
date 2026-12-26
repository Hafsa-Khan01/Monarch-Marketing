"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import { getSupabase } from "@/lib/supabase";
import MapCanvas, { type MapPinRecord } from "@/components/MapCanvas";
import { LayoutDashboard, Building2, KeyRound, MessageSquareText, Users, CalendarDays, CreditCard, WandSparkles, Settings, Search, Bell, Plus, ArrowUpRight, MapPin, Menu, X, Home, LogOut, Loader2, ShieldCheck, AlertCircle } from "lucide-react";

type Section = "Overview"|"Properties"|"Rentals"|"Enquiries"|"Customers"|"Bookings"|"Payments"|"Home Designs"|"Maps"|"Settings";
type Property = {id:string;title:string;location:string;listing_type:string;price:number|null;currency:string;status:string;created_at:string;cover_image:string|null;gallery:string[]};
type Enquiry = {id:string;customer_name:string;email:string;phone:string|null;message:string|null;subject:string|null;status:string;created_at:string};
type Customer = {id:string;full_name:string|null;email:string|null;created_at:string};
type Booking = {id:string;customer_name:string;email:string;booking_type:string;scheduled_at:string|null;status:string;created_at:string};
type Payment = {id:string;amount:number;currency:string;status:string;provider:string|null;created_at:string};
type Design = {id:string;name:string;user_id:string;updated_at:string;design:{space?:string;style?:string}};
const nav = [["Overview",LayoutDashboard],["Properties",Building2],["Rentals",KeyRound],["Enquiries",MessageSquareText],["Customers",Users],["Bookings",CalendarDays],["Payments",CreditCard],["Home Designs",WandSparkles],["Maps",MapPin],["Settings",Settings]] as const;

export default function Admin(){
  const [active,setActive]=useState<Section>("Overview");
 const [loading,setLoading]=useState(true);
 const [authorized,setAuthorized]=useState(false);
 const [email,setEmail]=useState("");
 const [password,setPassword]=useState("");
 const [error,setError]=useState("");
 const [busy,setBusy]=useState(false);
 const [mobileOpen,setMobileOpen]=useState(false);
 const [query,setQuery]=useState("");
 const [properties,setProperties]=useState<Property[]>([]);
 const [enquiries,setEnquiries]=useState<Enquiry[]>([]);
 const [enquiryTotal,setEnquiryTotal]=useState(0);
 const [enquiryLoading,setEnquiryLoading]=useState(false);
 const [customers,setCustomers]=useState<Customer[]>([]);const [bookings,setBookings]=useState<Booking[]>([]);const [payments,setPayments]=useState<Payment[]>([]);const [designs,setDesigns]=useState<Design[]>([]);
 const [counts,setCounts]=useState({customers:0,bookings:0,payments:0,designs:0});
 const [showCreate,setShowCreate]=useState(false);
 const [editingProperty,setEditingProperty]=useState<Property|null>(null);
 const [propertyImages,setPropertyImages]=useState<File[]>([]);
 const [photoDragActive,setPhotoDragActive]=useState(false);
 const [draft,setDraft]=useState({title:"",location:"",listing_type:"sale",price:"",status:"draft"});
 const [mapPins,setMapPins]=useState<MapPinRecord[]>([]);
 const [mapArea,setMapArea]=useState("Faisal Hills");
 const [editingPin,setEditingPin]=useState<string|null>(null);
 const [pinDraft,setPinDraft]=useState({title:"",details:"",area:"Faisal Hills",latitude:"",longitude:""});
 const [mapError,setMapError]=useState("");
 const supabase=getSupabase();

 async function loadWorkspace(){
  if(!supabase){setLoading(false);setError("Supabase is not configured. Add the project URL and publishable key to GitHub Actions secrets.");return;}
  const {data:{session}}=await supabase.auth.getSession();
  if(!session){setLoading(false);setAuthorized(false);return;}
  const {data:profile,error:profileError}=await supabase.from("profiles").select("role,full_name,email").eq("id",session.user.id).single();
  if(profileError||profile?.role!=="admin"){await supabase.auth.signOut();setLoading(false);setAuthorized(false);setError("This account does not have Monarch administrator access.");return;}
  setEmail(session.user.email || "");
  setAuthorized(true);
  const [p,e,c,b,pay,d]=await Promise.all([
   supabase.from("properties").select("id,title,location,listing_type,price,currency,status,created_at,cover_image,gallery").order("created_at",{ascending:false}),
   supabase.from("enquiries").select("id,customer_name,email,phone,message,subject,status,created_at",{count:"exact"}).order("created_at",{ascending:false}).range(0,49),
   supabase.from("profiles").select("id,full_name,email,created_at",{count:"exact"}).eq("role","customer").order("created_at",{ascending:false}).limit(50),
   supabase.from("bookings").select("id,customer_name,email,booking_type,scheduled_at,status,created_at",{count:"exact"}).order("created_at",{ascending:false}).limit(50),
   supabase.from("payments").select("id,amount,currency,status,provider,created_at",{count:"exact"}).order("created_at",{ascending:false}).limit(50),
   supabase.from("home_designs").select("id,name,user_id,updated_at,design",{count:"exact"}).order("updated_at",{ascending:false}).limit(50)
  ]);
  const loadError=[p.error,e.error,c.error,b.error,pay.error,d.error].find(Boolean);
  if(loadError){setError(loadError.message||"Unable to load one or more workspace modules. Check the Supabase schema and Row Level Security policies.");}
  setProperties(p.data||[]);setEnquiries(e.data||[]);setEnquiryTotal(e.count??(e.data?.length||0));setCustomers(c.data||[]);setBookings(b.data||[]);setPayments(pay.data||[]);setDesigns(d.data||[]);
  setCounts({customers:c.count||0,bookings:b.count||0,payments:pay.count||0,designs:d.count||0});
  const {data:locations,error:locationsError}=await supabase.from("map_locations").select("id,title,details,area,latitude,longitude").order("created_at",{ascending:false});
  if(locationsError){setMapError("Map pins database is not ready. Run the Maps SQL setup script in Supabase SQL Editor.");}
  else {setMapPins((locations||[]) as MapPinRecord[]);setMapError("");}
  setLoading(false);
 }
 useEffect(()=>{void loadWorkspace();},[]);
 async function signIn(ev:FormEvent){ev.preventDefault();if(!supabase)return;setBusy(true);setError("");const {error}=await supabase.auth.signInWithPassword({email,password});if(error){setError(error.message);setBusy(false);return;}await loadWorkspace();setBusy(false);}
 async function signOut(){if(supabase)await supabase.auth.signOut();setAuthorized(false);setActive("Overview");}
 async function createProperty(ev:FormEvent){
  ev.preventDefault();if(!supabase)return;
  setError("");
  const invalidImage=propertyImages.find(file=>!["image/jpeg","image/png","image/webp","image/avif"].includes(file.type)||file.size>8*1024*1024);
  if(invalidImage){setError(!["image/jpeg","image/png","image/webp","image/avif"].includes(invalidImage.type)?"Only JPG, PNG, WEBP and AVIF images are supported.":"Each property image must be 8 MB or smaller.");return;}
  setBusy(true);
  const {data:created,error:createError}=await supabase.from("properties").insert({title:draft.title,location:draft.location,listing_type:draft.listing_type,price:draft.price?Number(draft.price):null,status:draft.status}).select("id").single();
  if(createError){setError(createError.message);setBusy(false);return;}
  if(propertyImages.length){
   const bucket=process.env.NEXT_PUBLIC_SUPABASE_PROPERTY_BUCKET||"property-images";
   const urls:string[]=[];
   for(const file of propertyImages){
    const ext=(file.name.split(".").pop()||"jpg").toLowerCase().replace(/[^a-z0-9]/g,"")||"jpg";
    const path=`${created.id}/${crypto.randomUUID()}.${ext}`;
    const {error:uploadError}=await supabase.storage.from(bucket).upload(path,file,{contentType:file.type,upsert:false});
    if(uploadError){setError(`Property saved, but image upload failed: ${uploadError.message}. Check Storage permissions and retry the photos.`);setBusy(false);await loadWorkspace();return;}
    urls.push(supabase.storage.from(bucket).getPublicUrl(path).data.publicUrl);
   }
   const {error:updateError}=await supabase.from("properties").update({cover_image:urls[0],gallery:urls}).eq("id",created.id);
   if(updateError){setError("Property and photos uploaded, but image links could not be saved: "+updateError.message);setBusy(false);await loadWorkspace();return;}
  }
  setShowCreate(false);setPropertyImages([]);setDraft({title:"",location:"",listing_type:"sale",price:"",status:"draft"});await loadWorkspace();setBusy(false);
 }
 async function saveMapPin(ev:FormEvent){
  ev.preventDefault();if(!supabase)return;
  const latitude=Number(pinDraft.latitude),longitude=Number(pinDraft.longitude);
  if(!pinDraft.title.trim()||!pinDraft.area||!Number.isFinite(latitude)||!Number.isFinite(longitude)||latitude< -90||latitude>90||longitude< -180||longitude>180){setMapError("Please add a title, choose an area and drop a valid pin on the map.");return;}
  setBusy(true);setMapError("");
  const payload={title:pinDraft.title.trim(),details:pinDraft.details.trim()||null,area:pinDraft.area,latitude,longitude};
  const result=editingPin?await supabase.from("map_locations").update(payload).eq("id",editingPin):await supabase.from("map_locations").insert(payload);
  if(result.error){setMapError(result.error.message);setBusy(false);return;}
  setEditingPin(null);setPinDraft({title:"",details:"",area:"Faisal Hills",latitude:"",longitude:""});await loadWorkspace();setBusy(false);
 }
 function editMapPin(pin:MapPinRecord){
  setEditingPin(pin.id);setMapArea(pin.area);
  setPinDraft({title:pin.title,details:pin.details||"",area:pin.area,latitude:String(pin.latitude),longitude:String(pin.longitude)});
 }
 async function deleteMapPin(id:string){
  if(!supabase||!window.confirm("Delete this map pin from the live website?"))return;
  const {error}=await supabase.from("map_locations").delete().eq("id",id);
  if(error){setMapError(error.message);return;}
  if(editingPin===id){setEditingPin(null);setPinDraft({title:"",details:"",area:"Faisal Hills",latitude:"",longitude:""});}
  await loadWorkspace();
 }
 async function loadMoreEnquiries(){if(!supabase||enquiryLoading||enquiries.length>=enquiryTotal)return;setEnquiryLoading(true);const {data,error}=await supabase.from("enquiries").select("id,customer_name,email,phone,message,subject,status,created_at").order("created_at",{ascending:false}).range(enquiries.length,enquiries.length+49);if(error)setError(error.message);else setEnquiries(current=>[...current,...(data||[])]);setEnquiryLoading(false);}
 async function updateEnquiry(id:string,status:string){if(!supabase)return;const {error}=await supabase.from("enquiries").update({status}).eq("id",id);if(error)setError(error.message);else await loadWorkspace();}
 async function updateBooking(id:string,status:string){if(!supabase)return;const {error}=await supabase.from("bookings").update({status}).eq("id",id);if(error)setError(error.message);else await loadWorkspace();}
 async function updatePropertyStatus(id:string,status:string){if(!supabase)return;const {error}=await supabase.from("properties").update({status}).eq("id",id);if(error)setError(error.message);else await loadWorkspace();}
 async function openEditProperty(property:Property){
  setEditingProperty(property);
  setDraft({title:property.title,location:property.location,listing_type:property.listing_type,price:property.price===null?"":String(property.price),status:property.status});
  setPropertyImages([]);
  setError("");
  setShowCreate(true);
 }
 async function saveProperty(ev:FormEvent){
  ev.preventDefault();if(!supabase)return;
  setError("");
  const invalidImage=propertyImages.find(file=>!["image/jpeg","image/png","image/webp","image/avif"].includes(file.type)||file.size>8*1024*1024);
  if(invalidImage){setError(!["image/jpeg","image/png","image/webp","image/avif"].includes(invalidImage.type)?"Only JPG, PNG, WEBP and AVIF images are supported.":"Each property image must be 8 MB or smaller.");return;}
  setBusy(true);
  const payload={title:draft.title,location:draft.location,listing_type:draft.listing_type,price:draft.price?Number(draft.price):null,status:draft.status};
  if(editingProperty){
   const {error:updateError}=await supabase.from("properties").update(payload).eq("id",editingProperty.id);
   if(updateError){setError(updateError.message);setBusy(false);return;}
   if(propertyImages.length){
    const bucket=process.env.NEXT_PUBLIC_SUPABASE_PROPERTY_BUCKET||"property-images";
    const urls:string[]=[];
    for(const file of propertyImages){
     const ext=(file.name.split(".").pop()||"jpg").toLowerCase().replace(/[^a-z0-9]/g,"")||"jpg";
     const path=`${editingProperty.id}/${crypto.randomUUID()}.${ext}`;
     const {error:uploadError}=await supabase.storage.from(bucket).upload(path,file,{contentType:file.type,upsert:false});
     if(uploadError){setError(`Property details saved, but photo upload failed: ${uploadError.message}`);setBusy(false);await loadWorkspace();return;}
     urls.push(supabase.storage.from(bucket).getPublicUrl(path).data.publicUrl);
    }
    const gallery=[...(editingProperty.gallery||[]),...urls];
    const {error:photoError}=await supabase.from("properties").update({cover_image:editingProperty.cover_image||urls[0],gallery}).eq("id",editingProperty.id);
    if(photoError){setError("Property updated and photos uploaded, but photo links could not be saved: "+photoError.message);setBusy(false);await loadWorkspace();return;}
   }
  }else{
   const {data:created,error:createError}=await supabase.from("properties").insert(payload).select("id").single();
   if(createError){setError(createError.message);setBusy(false);return;}
   if(propertyImages.length){
    const bucket=process.env.NEXT_PUBLIC_SUPABASE_PROPERTY_BUCKET||"property-images";
    const urls:string[]=[];
    for(const file of propertyImages){
     const ext=(file.name.split(".").pop()||"jpg").toLowerCase().replace(/[^a-z0-9]/g,"")||"jpg";
     const path=`${created.id}/${crypto.randomUUID()}.${ext}`;
     const {error:uploadError}=await supabase.storage.from(bucket).upload(path,file,{contentType:file.type,upsert:false});
     if(uploadError){setError(`Property saved, but image upload failed: ${uploadError.message}. Check Storage permissions and retry the photos.`);setBusy(false);await loadWorkspace();return;}
     urls.push(supabase.storage.from(bucket).getPublicUrl(path).data.publicUrl);
    }
    const {error:photoError}=await supabase.from("properties").update({cover_image:urls[0],gallery:urls}).eq("id",created.id);
    if(photoError){setError("Property and photos uploaded, but image links could not be saved: "+photoError.message);setBusy(false);await loadWorkspace();return;}
   }
  }
  setShowCreate(false);setEditingProperty(null);setPropertyImages([]);setDraft({title:"",location:"",listing_type:"sale",price:"",status:"draft"});await loadWorkspace();setBusy(false);
 }

 const filtered=useMemo(()=>properties.filter(x=>(x.title+" "+x.location).toLowerCase().includes(query.toLowerCase())),[properties,query]);
 const money=(v:number|null,c:string)=>v===null?"Price on request":new Intl.NumberFormat("en-PK",{style:"currency",currency:c,maximumFractionDigits:0}).format(v);
 if(loading)return <main className="monarch-admin admin-auth-screen"><Loader2 className="admin-spinner"/><p>Verifying secure workspace…</p></main>;
 if(!authorized)return <main className="monarch-admin admin-auth-screen"><section className="admin-login-card"><div className="admin-brand admin-login-brand"><span><strong>MONARCH</strong><small>MARKETING</small></span></div><div className="admin-login-shield"><ShieldCheck/></div><p className="admin-eyebrow">RESTRICTED WORKSPACE</p><h1>Administrator sign in</h1><p className="admin-subtitle">Sign in with an authorised Monarch administrator account.</p><form onSubmit={signIn} className="admin-login-form"><label>Email address</label><input type="email" autoComplete="username" required value={email} onChange={e=>setEmail(e.target.value)} placeholder="admin@monarchmarketing.com"/><label>Password</label><input type="password" autoComplete="current-password" required value={password} onChange={e=>setPassword(e.target.value)} placeholder="Your password"/><button className="admin-primary-button" disabled={busy||!supabase}>{busy?<Loader2 className="admin-spinner"/>:"Sign in securely"}</button></form>{error&&<p className="admin-auth-error"><AlertCircle size={15}/>{error}</p>}{!supabase&&<p className="admin-auth-help">Project connection is not configured yet. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in GitHub repository Actions secrets, then redeploy.</p>}<a className="admin-back-link" href="../">← Back to Monarch Marketing</a></section></main>;
 return <main className="monarch-admin">
  <aside className={"admin-sidebar "+(mobileOpen?"is-open":"")}><div className="admin-brand"><span><strong>MONARCH</strong><small>MARKETING</small></span></div><div className="admin-workspace"><i/> SECURE MANAGEMENT</div><p className="admin-nav-label">WORKSPACE</p><nav className="admin-nav">{nav.map(([label,Icon])=><button key={label} className={active===label?"active":""} onClick={()=>{setActive(label);setMobileOpen(false);}}><Icon size={18}/><span>{label}</span>{label==="Enquiries"&&enquiries.length>0&&<i>{enquiries.length}</i>}</button>)}</nav><div className="admin-sidebar-bottom"><b>Need assistance?</b><small>Contact your workspace owner</small></div><div className="admin-profile"><div className="admin-avatar">MA</div><div><b>Monarch Admin</b><small>{email}</small></div><button onClick={signOut} aria-label="Sign out"><LogOut size={16}/></button></div></aside>
  <section className="admin-main"><header className="admin-topbar"><button className="admin-mobile-menu" onClick={()=>setMobileOpen(!mobileOpen)}>{mobileOpen?<X/>:<Menu/>}</button><div className="admin-breadcrumb">Monarch Marketing <span>/</span> <b>{active}</b></div><div className="admin-top-actions"><span className="admin-preview-pill admin-live-pill">SECURE WORKSPACE</span><button className="admin-icon-button"><Bell size={18}/></button><div className="admin-top-avatar">MA</div></div></header>
  <div className="admin-content"><div className="admin-welcome-row"><div><p className="admin-eyebrow">MONARCH MANAGEMENT</p><h1>{active==="Overview"?"Good day, Admin":active}</h1><p className="admin-subtitle">Live business records from your secure Monarch workspace.</p></div>{(active==="Properties"||active==="Overview")&&<button className="admin-primary-button" onClick={()=>{setEditingProperty(null);setDraft({title:"",location:"",listing_type:"sale",price:"",status:"draft"});setPropertyImages([]);setShowCreate(true);}}><Plus size={17}/> Add property</button>}</div>
  {error&&<div className="admin-notice admin-error-notice"><AlertCircle size={17}/><div>{error}</div></div>}
  {active==="Overview"&&<><div className="admin-stat-grid"><Stat title="Total properties" value={String(properties.length)} icon={<Building2/>}/><Stat title="Active rentals" value={String(properties.filter(x=>x.listing_type==="rent"&&x.status==="published").length)} icon={<KeyRound/>}/><Stat title="New enquiries (recent)" value={String(enquiries.filter(x=>x.status==="new").length)} icon={<MessageSquareText/>}/><Stat title="Customers" value={String(counts.customers)} icon={<Users/>}/></div><div className="admin-overview-grid"><div className="admin-panel"><div className="admin-panel-heading"><div><h2>Recent enquiries</h2><p>Live customer enquiries</p></div><button onClick={()=>setActive("Enquiries")}>View all <ArrowUpRight size={15}/></button></div><div className="admin-table-wrap"><table><thead><tr><th>CONTACT</th><th>SUBJECT</th><th>RECEIVED</th><th>STATUS</th></tr></thead><tbody>{enquiries.slice(0,5).map(e=><tr key={e.id}><td><b>{e.customer_name}</b><small className="admin-cell-sub">{e.email}</small></td><td>{e.subject||"General enquiry"}</td><td>{new Date(e.created_at).toLocaleDateString()}</td><td><span className={"admin-status "+(e.status==="new"?"new":"")}>{e.status.replace("_"," ")}</span></td></tr>)}</tbody></table>{!enquiries.length&&<p className="admin-no-results">No enquiries have been received yet.</p>}</div></div><div className="admin-panel admin-quick-panel"><div className="admin-panel-heading"><div><h2>Workspace summary</h2><p>Live record counts</p></div></div>{[["Bookings",counts.bookings,CalendarDays],["Payments",counts.payments,CreditCard],["Home designs",counts.designs,WandSparkles]].map(([label,count,Icon]:any)=><div className="admin-summary-row" key={label}><Icon size={17}/><span>{label}</span><b>{count}</b></div>)}</div></div><div className="admin-panel"><div className="admin-panel-heading"><div><h2>Property portfolio</h2><p>Latest records stored in Supabase</p></div><button onClick={()=>setActive("Properties")}>Manage properties <ArrowUpRight size={15}/></button></div><ListingTable rows={properties.slice(0,5)} money={money} onStatusChange={updatePropertyStatus} onEdit={openEditProperty}/></div></>}
  {active==="Properties"&&<div className="admin-panel"><div className="admin-panel-heading"><div><h2>All properties</h2><p>Create and manage real property inventory.</p></div><button className="admin-primary-button" onClick={()=>{setEditingProperty(null);setDraft({title:"",location:"",listing_type:"sale",price:"",status:"draft"});setPropertyImages([]);setShowCreate(true);}}><Plus size={16}/> New listing</button></div><div className="admin-search"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search title or location…"/></div><ListingTable rows={filtered} money={money} onStatusChange={updatePropertyStatus} onEdit={openEditProperty}/></div>}
  {active==="Rentals"&&<div className="admin-panel"><div className="admin-panel-heading"><div><h2>Rental inventory</h2><p>Live rental properties from your database.</p></div></div><ListingTable rows={properties.filter(x=>x.listing_type==="rent")} money={money} onStatusChange={updatePropertyStatus} onEdit={openEditProperty}/></div>}
  {active==="Enquiries"&&<div className="admin-panel"><div className="admin-panel-heading"><div><h2>Customer enquiries</h2><p>Review incoming website leads and update their status.</p></div></div><div className="admin-table-wrap"><table><thead><tr><th>CONTACT</th><th>PHONE</th><th>MESSAGE / MEETING DETAILS</th><th>STATUS</th><th>UPDATE</th><th>CONTACT</th></tr></thead><tbody>{enquiries.map(e=><tr key={e.id}><td><b>{e.customer_name}</b><small className="admin-cell-sub">{e.email}</small></td><td>{e.phone||"—"}</td><td style={{maxWidth:360,whiteSpace:"normal",lineHeight:1.6}}>{e.message||e.subject||"—"}</td><td><span className="admin-status">{e.status.replace("_"," ")}</span></td><td><select value={e.status} onChange={v=>updateEnquiry(e.id,v.target.value)}><option value="new">New</option><option value="in_review">In review</option><option value="contacted">Contacted</option><option value="closed">Closed</option></select></td><td>{e.phone?<a className="admin-secondary-button" href={"https://wa.me/"+(e.phone.replace(/[^0-9]/g,"").startsWith("0")?"92"+e.phone.replace(/[^0-9]/g,"").slice(1):e.phone.replace(/[^0-9]/g,"").startsWith("92")?e.phone.replace(/[^0-9]/g,""):e.phone.replace(/[^0-9]/g,""))} target="_blank" rel="noopener noreferrer">WhatsApp ↗</a>:"—"}</td></tr>)}</tbody></table>{!enquiries.length&&<p className="admin-no-results">No enquiries yet.</p>}</div>{enquiries.length<enquiryTotal&&<div style={{display:"flex",justifyContent:"center",paddingTop:18}}><button className="admin-secondary-button" type="button" onClick={loadMoreEnquiries} disabled={enquiryLoading}>{enquiryLoading?"Loading…":`Load older enquiries (${enquiries.length} of ${enquiryTotal})`}</button></div>}</div>}
  {active==="Customers"&&<div className="admin-panel"><div className="admin-panel-heading"><div><h2>Customer accounts</h2><p>Registered customer profiles · latest 50</p></div><b>{counts.customers} total</b></div><div className="admin-table-wrap"><table><thead><tr><th>CUSTOMER</th><th>EMAIL</th><th>REGISTERED</th></tr></thead><tbody>{customers.map(x=><tr key={x.id}><td><b>{x.full_name||"Customer"}</b></td><td>{x.email||"—"}</td><td>{new Date(x.created_at).toLocaleDateString()}</td></tr>)}</tbody></table>{!customers.length&&<p className="admin-no-results">No customer accounts have been registered.</p>}</div></div>}
  {active==="Bookings"&&<div className="admin-panel"><div className="admin-panel-heading"><div><h2>Bookings</h2><p>Customer consultation and property requests · latest 50</p></div><b>{counts.bookings} total</b></div><div className="admin-table-wrap"><table><thead><tr><th>CUSTOMER</th><th>TYPE</th><th>SCHEDULED</th><th>STATUS</th></tr></thead><tbody>{bookings.map(x=><tr key={x.id}><td><b>{x.customer_name}</b><small className="admin-cell-sub">{x.email}</small></td><td>{x.booking_type}</td><td>{x.scheduled_at?new Date(x.scheduled_at).toLocaleString():"Not scheduled"}</td><td><select value={x.status} onChange={e=>updateBooking(x.id,e.target.value)}><option value="requested">Requested</option><option value="confirmed">Confirmed</option><option value="completed">Completed</option><option value="cancelled">Cancelled</option></select></td></tr>)}</tbody></table>{!bookings.length&&<p className="admin-no-results">No bookings have been received.</p>}</div></div>}
  {active==="Payments"&&<div className="admin-panel"><div className="admin-panel-heading"><div><h2>Payment records</h2><p>Read-only ledger · no payment gateway is connected</p></div><b>{counts.payments} total</b></div><div className="admin-table-wrap"><table><thead><tr><th>REFERENCE</th><th>PROVIDER</th><th>AMOUNT</th><th>STATUS</th><th>DATE</th></tr></thead><tbody>{payments.map(x=><tr key={x.id}><td>{x.id.slice(0,8).toUpperCase()}</td><td>{x.provider||"Not specified"}</td><td>{money(x.amount,x.currency)}</td><td><span className={"admin-status "+(x.status==="paid"?"published":"draft")}>{x.status}</span></td><td>{new Date(x.created_at).toLocaleDateString()}</td></tr>)}</tbody></table>{!payments.length&&<p className="admin-no-results">No payment records exist. Online payments are not enabled.</p>}</div></div>}
  {active==="Home Designs"&&<div className="admin-panel"><div className="admin-panel-heading"><div><h2>Customer design studio</h2><p>Saved room, bathroom and outdoor concepts · latest 50</p></div><b>{counts.designs} total</b></div><div className="admin-table-wrap"><table><thead><tr><th>DESIGN</th><th>SPACE</th><th>STYLE</th><th>OWNER ID</th><th>LAST UPDATED</th></tr></thead><tbody>{designs.map(x=><tr key={x.id}><td><b>{x.name}</b></td><td>{x.design?.space||"Home concept"}</td><td>{x.design?.style||"—"}</td><td>{x.user_id.slice(0,8).toUpperCase()}</td><td>{new Date(x.updated_at).toLocaleDateString()}</td></tr>)}</tbody></table>{!designs.length&&<p className="admin-no-results">No saved home designs yet.</p>}</div></div>}
  {active==="Maps"&&<div className="admin-map-layout">
   <div className="admin-panel">
    <div className="admin-panel-heading"><div><h2>{editingPin?"Edit map pin":"Add a location pin"}</h2><p>Click anywhere on the map to drop or move the pin. Add a title and optional details, then save it to the live website.</p></div></div>
    <div className="admin-map-area-select"><label htmlFor="map-pin-area">Area</label><select id="map-pin-area" value={pinDraft.area} onChange={e=>{setPinDraft({...pinDraft,area:e.target.value});setMapArea(e.target.value);}}><option>Faisal Hills</option><option>B-17 / Multi Gardens</option><option>Faisal Margalla City</option></select></div>
    <MapCanvas pins={[...mapPins,...(pinDraft.latitude&&pinDraft.longitude?[{id:"draft",title:pinDraft.title||"New pin (unsaved)",details:pinDraft.details||"Unsaved location",area:pinDraft.area,latitude:Number(pinDraft.latitude),longitude:Number(pinDraft.longitude)}]:[])]} selectedArea={mapArea} height={460} onMapClick={(latitude,longitude)=>setPinDraft(current=>({...current,area:mapArea,latitude:latitude.toFixed(6),longitude:longitude.toFixed(6)}))}/>
    <form className="admin-map-pin-form" onSubmit={saveMapPin}>
     <label>Pin title</label><input required maxLength={120} value={pinDraft.title} onChange={e=>setPinDraft({...pinDraft,title:e.target.value})} placeholder="e.g. Main entrance, Sector location"/>
     <label>Details (optional)</label><textarea rows={3} maxLength={600} value={pinDraft.details} onChange={e=>setPinDraft({...pinDraft,details:e.target.value})} placeholder="Add helpful information for website visitors"/>
     <div className="admin-map-coordinates"><div><label>Latitude</label><input required type="number" step="any" value={pinDraft.latitude} onChange={e=>setPinDraft({...pinDraft,latitude:e.target.value})}/></div><div><label>Longitude</label><input required type="number" step="any" value={pinDraft.longitude} onChange={e=>setPinDraft({...pinDraft,longitude:e.target.value})}/></div></div>
     <p className="admin-map-help">Click the map to set coordinates automatically. You can fine-tune them in the fields above.</p>
     {mapError&&<p className="admin-auth-error"><AlertCircle size={15}/>{mapError}</p>}
     <div className="admin-modal-actions"><button type="button" className="admin-secondary-button" onClick={()=>{setEditingPin(null);setPinDraft({title:"",details:"",area:"Faisal Hills",latitude:"",longitude:""});setMapArea("Faisal Hills");}}>Clear</button><button className="admin-primary-button" disabled={busy||!pinDraft.latitude||!pinDraft.longitude}>{busy?"Saving…":editingPin?"Update pin":"Save pin to website"}</button></div>
    </form>
   </div>
   <div className="admin-panel">
    <div className="admin-panel-heading"><div><h2>Website map pins</h2><p>{mapPins.length} saved location{mapPins.length===1?"":"s"}</p></div></div>
    {!mapPins.length&&<p className="admin-no-results">No pins added yet. Click the map to place your first location.</p>}
    <div className="admin-map-pin-list">{mapPins.map(pin=><article className="admin-map-pin-item" key={pin.id}><div><b>{pin.title}</b><small>{pin.area} · {pin.latitude.toFixed(5)}, {pin.longitude.toFixed(5)}</small>{pin.details&&<p>{pin.details}</p>}</div><div className="admin-map-pin-actions"><button type="button" className="admin-secondary-button" onClick={()=>editMapPin(pin)}>Edit</button><button type="button" className="admin-secondary-button" onClick={()=>deleteMapPin(pin.id)}>Delete</button></div></article>)}</div>
   </div>
  </div>}
  {active==="Settings"&&<div className="admin-panel admin-empty-state"><ShieldCheck/><h2>Security and workspace settings</h2><p>Administrator access is protected by Supabase Auth and database Row Level Security. Promote additional administrators only through the trusted SQL editor.</p></div>}
  <footer className="admin-footer"><span>© {new Date().getFullYear()} Monarch Marketing</span><span>Authenticated workspace · Supabase</span></footer></div></section>
  {showCreate&&<div className="admin-modal-backdrop"><form className="admin-create-modal" onSubmit={saveProperty}><div className="admin-panel-heading"><div><h2>{editingProperty?"Edit property listing":"Create property listing"}</h2><p>{editingProperty?"Update listing details and add more photos. Existing photos are kept.":"Save a new record to the live inventory."}</p></div><button type="button" onClick={()=>{setShowCreate(false);setEditingProperty(null);setPropertyImages([]);}}>×</button></div><label>Property title</label><input required value={draft.title} onChange={e=>setDraft({...draft,title:e.target.value})}/><label>Location</label><input required value={draft.location} onChange={e=>setDraft({...draft,location:e.target.value})}/><div className="admin-form-grid"><div><label>Listing type</label><select value={draft.listing_type} onChange={e=>setDraft({...draft,listing_type:e.target.value})}><option value="sale">For sale</option><option value="rent">For rent</option></select></div><div><label>Price (PKR)</label><input type="number" min="0" value={draft.price} onChange={e=>setDraft({...draft,price:e.target.value})}/></div></div><label>Property photos</label><div onDragOver={e=>{e.preventDefault();setPhotoDragActive(true);}} onDragEnter={e=>{e.preventDefault();setPhotoDragActive(true);}} onDragLeave={e=>{e.preventDefault();setPhotoDragActive(false);}} onDrop={e=>{e.preventDefault();setPhotoDragActive(false);if(e.dataTransfer.files?.length)setPropertyImages(current=>[...current,...Array.from(e.dataTransfer.files)]);}} style={{border:"1.5px dashed "+(photoDragActive?"#a78bb8":"#c9c2d3"),background:photoDragActive?"#f3eef7":"#faf9fc",borderRadius:14,padding:"22px 16px",textAlign:"center",transition:"background .18s,border-color .18s"}}><div style={{fontSize:26,lineHeight:1.3,marginBottom:7}}>⇧</div><b style={{display:"block",fontSize:14,color:"#29243b"}}>{photoDragActive?"Drop photos here":"Drag & drop property photos"}</b><small style={{display:"block",margin:"6px 0 12px",color:"#777184"}}>or choose images from your device</small><label htmlFor="property-photo-picker" className="admin-secondary-button" style={{display:"inline-flex",alignItems:"center",justifyContent:"center",cursor:"pointer"}}>Choose photos</label><input id="property-photo-picker" type="file" accept="image/jpeg,image/png,image/webp,image/avif" multiple style={{display:"none"}} onChange={e=>{if(e.target.files?.length)setPropertyImages(current=>[...current,...Array.from(e.target.files||[])]);e.target.value="";}}/></div><small className="admin-cell-sub">{editingProperty?"New photos will be added; existing photos are kept. First photo becomes cover only if no cover exists.":"First image becomes the cover photo."} JPG, PNG, WEBP or AVIF · max 8 MB each.</small>{propertyImages.length>0&&<p className="admin-cell-sub">{propertyImages.length} new photo(s) selected</p>}<label>Visibility</label><select value={draft.status} onChange={e=>setDraft({...draft,status:e.target.value})}><option value="draft">Draft</option><option value="published">Published</option></select><div className="admin-modal-actions"><button type="button" className="admin-secondary-button" onClick={()=>{setShowCreate(false);setEditingProperty(null);setPropertyImages([]);}}>Cancel</button><button className="admin-primary-button" disabled={busy}>{busy?"Saving…":editingProperty?"Save changes":"Save property"}</button></div></form></div>}
 </main>;
}
function Stat({title,value,icon}:{title:string;value:string;icon:React.ReactNode}){return <div className="admin-stat-card"><div className="admin-stat-top"><span>{title}</span><i>{icon}</i></div><strong>{value}</strong><div className="admin-stat-bottom"><small>Live database count</small></div></div>}
function ListingTable({rows,money,onStatusChange,onEdit}:{rows:Property[];money:(v:number|null,c:string)=>string;onStatusChange:(id:string,status:string)=>void;onEdit:(property:Property)=>void}){return <div className="admin-table-wrap"><table><thead><tr><th>PROPERTY</th><th>LOCATION</th><th>TYPE</th><th>PRICE</th><th>VISIBILITY</th><th>ACTION</th></tr></thead><tbody>{rows.map(r=><tr key={r.id}><td><div className="admin-property-name"><span><Home size={17}/></span><div><b>{r.title}</b><small>{r.id.slice(0,8).toUpperCase()}</small></div></div></td><td><MapPin size={13} className="admin-inline-icon"/>{r.location}</td><td>{r.listing_type==="rent"?"For rent":"For sale"}</td><td><b>{money(r.price,r.currency)}</b></td><td><select aria-label={"Visibility for "+r.title} value={r.status} onChange={e=>onStatusChange(r.id,e.target.value)}><option value="draft">Draft</option><option value="published">Published</option><option value="archived">Archived</option></select></td><td><button type="button" className="admin-secondary-button" onClick={()=>onEdit(r)}>Edit</button></td></tr>)}</tbody></table>{!rows.length&&<p className="admin-no-results">No records found. Add your first property to begin.</p>}</div>}
function DataSection({title,description,rowsLabel,count}:{title:string;description:string;rowsLabel:string;count:number}){return <div className="admin-panel admin-empty-state"><div className="admin-empty-icon"><ShieldCheck/></div><h2>{title}</h2><p>{description}</p><b>{rowsLabel}: {count}</b><p>Detailed record management for this module is the next integration step.</p></div>}
