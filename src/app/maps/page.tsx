"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import MapCanvas, { type MapPinRecord } from "@/components/MapCanvas";
import { getSupabase } from "@/lib/supabase";

const areas=["All three areas","Faisal Hills","B-17 / Multi Gardens","Faisal Margalla City"];
const areaGuides=[
 ["Faisal Hills","/locations/faisal-hills","Explore the Faisal Hills area guide."],
 ["B-17 / Multi Gardens","/locations/multi-gardens","Explore Multi Gardens and B-17."],
 ["Faisal Margalla City","/locations/faisal-margalla-city","Explore the Faisal Margalla City area guide."]
];

export default function MapsPage(){
 const [selected,setSelected]=useState(areas[0]);
 const [pins,setPins]=useState<MapPinRecord[]>([]);
 const [mapNotice,setMapNotice]=useState("");
 useEffect(()=>{
  const supabase=getSupabase();
  if(!supabase)return;
  let active=true;
  supabase.from("map_locations").select("id,title,details,area,latitude,longitude").order("created_at",{ascending:true}).then(({data,error})=>{
   if(!active)return;
   if(error){setMapNotice("Location pins will appear here once the map locations database is enabled.");return;}
   setPins((data||[]) as MapPinRecord[]);
  });
  return ()=>{active=false;};
 },[]);
 return <main className="maps-page" style={{background:"#f5f3ee",minHeight:"80vh",overflowX:"clip"}}>
  <section className="maps-hero" style={{position:"relative",minHeight:"clamp(460px,60vh,620px)",display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",textAlign:"center",backgroundColor:"#26394f",padding:"clamp(138px,17vh,176px) 0 84px"}}>
   <img className="maps-hero-image" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTyU2Xfa1FD-nWkj9GEZAb8upMoTKo5X_edUPkzdPvGYQ&s=10" alt="" aria-hidden="true"/>
   <div className="container" style={{width:"100%",position:"relative",zIndex:2,display:"flex",flexDirection:"column",alignItems:"center"}}>
    <div className="eyebrow" style={{color:"#d5e2eb",letterSpacing:".18em",textAlign:"center"}}>MONARCH MARKETING · MAP EXPERIENCE</div>
    <h1 className="serif" style={{maxWidth:800,fontSize:"clamp(42px,6vw,72px)",lineHeight:1.04,fontWeight:500,margin:"18px auto"}}>Step into the map.</h1>
    <p style={{maxWidth:600,color:"#f0f3f5",fontSize:15,lineHeight:1.85,margin:"0 auto"}}>Explore Faisal Hills, B-17 Multi Gardens and Faisal Margalla City in one connected map experience.</p>
   </div>
   <div style={{position:"absolute",inset:0,background:"linear-gradient(90deg,rgba(13,27,40,.52),rgba(13,27,40,.18)),linear-gradient(0deg,rgba(13,27,40,.38),transparent 48%)",zIndex:1,pointerEvents:"none"}}/>
  </section>
  <section style={{padding:"34px 0 0"}}>
   <div className="container" style={{width:"100%",paddingBottom:24,textAlign:"center"}}>
    <div className="eyebrow">YOUR FOCUS AREAS</div>
    <h2 className="serif" style={{color:"#26394f",fontSize:"clamp(27px,3vw,38px)",fontWeight:500,margin:"8px 0"}}>{selected==="All three areas"?"Explore all three communities":selected}</h2>
    <p style={{color:"#65727e",fontSize:13,lineHeight:1.7,margin:"6px auto 0",maxWidth:680}}>The map opens already framed around all three areas. Select an area to zoom in, or explore the location pins added by Monarch Marketing.</p>
    <div style={{display:"flex",justifyContent:"center",gap:9,flexWrap:"wrap",marginTop:22}} aria-label="Choose map area">
     {areas.map(area=><button key={area} type="button" onClick={()=>setSelected(area)} aria-pressed={selected===area} style={{border:selected===area?"1px solid #26394f":"1px solid #d8d8d2",background:selected===area?"#26394f":"#fff",color:selected===area?"#fff":"#26394f",padding:"11px 16px",borderRadius:999,fontSize:12,lineHeight:1.4,cursor:"pointer"}}>{area}</button>)}
    </div>
   </div>
   <div style={{padding:"18px clamp(12px,3vw,42px) 0",background:"linear-gradient(180deg,#f5f3ee 0%,#eeece6 100%)"}}>
    <div style={{width:"100%",maxWidth:1600,margin:"0 auto",overflow:"hidden",borderRadius:22,background:"#e7e8e4",border:"1px solid rgba(38,57,79,.12)",boxShadow:"0 18px 48px rgba(38,57,79,.10)"}}>
     <MapCanvas pins={pins} selectedArea={selected} height={680}/>
     <div style={{padding:"14px 20px 16px",background:"#fff"}}>
      <p style={{color:"#65727e",fontSize:11,lineHeight:1.7,margin:"0 auto",textAlign:"center",maxWidth:900}}>Map locations are indicative and do not confirm property boundaries, access, availability or approvals. © OpenStreetMap contributors.</p>
      {mapNotice&&<p style={{color:"#9a8055",fontSize:11,textAlign:"center",margin:"8px 0 0"}}>{mapNotice}</p>}
     </div>
    </div>
   </div>
   <div className="container" style={{paddingTop:42,paddingBottom:76}}>
    <div className="eyebrow" style={{textAlign:"center"}}>EXPLORE AREA GUIDES</div>
    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,260px),1fr))",gap:16,marginTop:16}}>
     {areaGuides.map(([name,href,description])=><Link key={href} href={href} style={{display:"flex",flexDirection:"column",alignItems:"center",textAlign:"center",gap:10,minWidth:0,minHeight:126,boxSizing:"border-box",background:"#fff",border:"1px solid #e5e2dc",padding:"22px 24px",color:"#26394f",textDecoration:"none",overflowWrap:"anywhere"}}><strong style={{display:"block",fontSize:15,lineHeight:1.45}}>{name}</strong><span style={{fontSize:12,color:"#65727e",lineHeight:1.6}}>{description}</span><span style={{fontSize:12,color:"#6885a0",fontWeight:700,marginTop:"auto"}}>View area guide ↗</span></Link>)}
    </div>
   </div>
  </section>
 </main>;
}
