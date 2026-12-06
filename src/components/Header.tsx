"use client";
import Link from 'next/link';
import { useState } from 'react';
import CustomerAccount from '@/components/CustomerAccount';

export default function Header(){
 const [open,setOpen]=useState(false);
 const links=[['Properties','/properties'],['Faisal Hills','/locations/faisal-hills'],['B-17 Islamabad','/locations/b-17'],['Multi Gardens','/locations/multi-gardens'],['Construction','/construction'],['Imagine Your Home','/imagine'],['About Us','/about'],['Contact','/contact']];
 return <header style={{borderBottom:'1px solid #ecebe7',background:'#fff',position:'sticky',top:0,zIndex:50}}>
  <div className="container" style={{minHeight:82,display:'flex',alignItems:'center',justifyContent:'space-between',gap:18}}>
   <Link href="/" style={{display:'flex',alignItems:'center',gap:12,flexShrink:0}} onClick={()=>setOpen(false)}><div style={{width:43,height:43,border:'1px solid var(--gold)',display:'grid',placeItems:'center',color:'var(--navy)',fontFamily:'Georgia',fontSize:17}}>MM</div><div><div className="serif" style={{fontSize:22,color:'var(--navy)',lineHeight:1}}>MONARCH</div><div style={{fontSize:9,letterSpacing:'.32em',color:'var(--gold)',marginTop:5}}>MARKETING</div></div></Link>
   <nav className="desktop-nav" style={{display:'flex',alignItems:'center',gap:17,fontSize:11,fontWeight:600}}>{links.map(([label,href])=><Link key={href} href={href}>{label}</Link>)}<Link href="/admin" className="btn btn-outline" style={{padding:'9px 12px'}}>Admin</Link></nav>
   <div className="header-actions"><CustomerAccount/><button className="mobile-menu-toggle" aria-label="Toggle navigation" aria-expanded={open} onClick={()=>setOpen(!open)}>{open?'Close':'Menu'} <span aria-hidden="true">{open?'×':'☰'}</span></button></div>
  </div>
  {open&&<nav className="mobile-nav container">{links.map(([label,href])=><Link key={href} href={href} onClick={()=>setOpen(false)}>{label}</Link>)}<Link href="/admin" onClick={()=>setOpen(false)}>Admin sign-in</Link></nav>}
 </header>
}
