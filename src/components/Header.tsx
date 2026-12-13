"use client";
import Link from 'next/link';
import { useState } from 'react';
import CustomerAccount from '@/components/CustomerAccount';

export default function Header(){
 const [open,setOpen]=useState(false);
 const links=[['Buy / Properties','/properties'],['Rent','/rentals'],['Locations','/locations/faisal-hills'],['Construction','/construction'],['Design','/design'],['Blog','/blog'],['Reviews','/reviews'],['About','/about'],['Contact','/contact']];
 return <header className="site-header">
  <div className="container site-header-inner">
   <Link href="/" className="brand-lockup" onClick={()=>setOpen(false)}><div className="brand-mark">MM</div><div><div className="brand-name serif">MONARCH</div><div className="brand-sub">MARKETING</div></div></Link>
   <nav className="desktop-nav">{links.map(([label,href])=><Link key={href} href={href}>{label}</Link>)}</nav>
   <div className="header-actions"><CustomerAccount/><button className="mobile-menu-toggle" aria-label="Toggle navigation" aria-expanded={open} onClick={()=>setOpen(!open)}>{open?'Close':'Menu'} <span aria-hidden="true">{open?'×':'☰'}</span></button></div>
  </div>
  {open&&<nav className="mobile-nav container">{links.map(([label,href])=><Link key={href} href={href} onClick={()=>setOpen(false)}>{label}</Link>)}</nav>}
 </header>
}
