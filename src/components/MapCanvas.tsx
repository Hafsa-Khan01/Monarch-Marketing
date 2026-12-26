"use client";

import { useEffect, useRef } from "react";

export type MapPinRecord = { id:string; title:string; details:string|null; area:string; latitude:number; longitude:number };

declare global { interface Window { L?: any } }

let leafletPromise:Promise<any>|null=null;
function loadLeaflet(){
 if(typeof window==="undefined") return Promise.reject(new Error("Map is only available in a browser."));
 if(window.L) return Promise.resolve(window.L);
 if(!leafletPromise){
  leafletPromise=new Promise((resolve,reject)=>{
   if(!document.querySelector('link[data-monarch-leaflet]')){
    const link=document.createElement("link");link.rel="stylesheet";link.href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";link.dataset.monarchLeaflet="true";document.head.appendChild(link);
   }
   const existing=document.querySelector('script[data-monarch-leaflet]') as HTMLScriptElement|null;
   if(existing){existing.addEventListener("load",()=>resolve(window.L));existing.addEventListener("error",()=>reject(new Error("Map library could not be loaded.")));return;}
   const script=document.createElement("script");script.src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";script.async=true;script.dataset.monarchLeaflet="true";script.onload=()=>resolve(window.L);script.onerror=()=>reject(new Error("Map library could not be loaded."));document.body.appendChild(script);
  });
 }
 return leafletPromise;
}

const regionBounds:[[number,number],[number,number]]=[[33.645,72.835],[33.785,73.065]];
const areaCenters:Record<string,[number,number]>={
 "Faisal Hills":[33.742,72.889],
 "B-17 / Multi Gardens":[33.676,72.935],
 "Faisal Margalla City":[33.701,72.996],
};

export default function MapCanvas({pins=[],onMapClick,selectedArea="All three areas",height=560}:{pins?:MapPinRecord[];onMapClick?:(latitude:number,longitude:number)=>void;selectedArea?:string;height?:number}){
 const element=useRef<HTMLDivElement>(null);
 const mapRef=useRef<any>(null);
 const clickRef=useRef(onMapClick);
 clickRef.current=onMapClick;
 useEffect(()=>{
  let alive=true;
  let map:any;
  loadLeaflet().then(L=>{
   if(!alive||!element.current)return;
   map=L.map(element.current,{scrollWheelZoom:true,zoomControl:true});
   mapRef.current=map;
   L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:19,attribution:'© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">OpenStreetMap</a> contributors'}).addTo(map);
   if(selectedArea==="All three areas")map.fitBounds(regionBounds,{padding:[24,24]});
   else map.setView(areaCenters[selectedArea]||areaCenters["Faisal Hills"],14);
   map.on("click",(event:any)=>clickRef.current?.(event.latlng.lat,event.latlng.lng));
   pins.forEach(pin=>{
    const marker=L.marker([pin.latitude,pin.longitude]).addTo(map);
    marker.bindPopup('<strong>'+escapeHtml(pin.title)+'</strong>'+(pin.details?'<br/>'+escapeHtml(pin.details):'')+'<br/><small>'+escapeHtml(pin.area)+'</small>');
   });
   window.setTimeout(()=>map.invalidateSize(),120);
  }).catch(()=>{if(element.current)element.current.dataset.mapError="true";});
  return ()=>{alive=false;if(map){map.remove();mapRef.current=null;}};
 },[pins,selectedArea]);
 return <div ref={element} role="application" aria-label="Interactive map of Faisal Hills, B-17 Multi Gardens and Faisal Margalla City" style={{width:"100%",height,borderRadius:14,background:"#e8ece9"}} data-map-error="false"/>;
}
function escapeHtml(value:string){return value.replace(/[&<>"']/g,char=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]||char));}
