"use client";
import Link from 'next/link';
import { useState } from 'react';

const links = [
  ['Property Sales','/properties'],
  ['Rentals','/rentals'],
  ['Construction','/construction'],
  ['Interiors','/design'],
  ['Imagine Your Home','/imagine'],
  ['Villas','/villas'],
  ['Maps','/maps'],
  ['About','/about'],
  ['Contact','/contact'],
];

export default function Header() {
  const [open,setOpen] = useState(false);
  return <header className="site-header monarch-header">
    <div className="container site-header-inner">
      <Link href="/" className="brand-lockup" aria-label="Monarch Marketing home" onClick={()=>setOpen(false)}>
        <img className="monarch-brand-logo" src="/Monarch-Marketing/videos/Logo%20MM.png" alt="" /><span className="brand-wordmark monarch-header-wordmark"><span className="brand-name serif">MONARCH</span><span className="brand-sub">MARKETING</span></span>
      </Link>
      <nav className="desktop-nav" aria-label="Main navigation">{links.map(([label,href])=><Link key={href} href={href}>{label}</Link>)}</nav>
      <div className="header-actions">
        <Link className="header-account" href="/account" onClick={()=>setOpen(false)}>Account</Link>
        <button className="mobile-menu-toggle" aria-label="Toggle navigation" aria-expanded={open} onClick={()=>setOpen(!open)}>{open?'Close':'Menu'} <span aria-hidden="true">{open?'×':'☰'}</span></button>
      </div>
    </div>
    {open&&<nav className="mobile-nav container" aria-label="Mobile navigation">
      {links.map(([label,href])=><Link key={href} href={href} onClick={()=>setOpen(false)}>{label}</Link>)}
      <Link href="/account" onClick={()=>setOpen(false)}>Account</Link>
    </nav>}
  </header>;
}
