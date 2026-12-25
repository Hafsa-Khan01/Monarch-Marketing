"use client";
import Link from 'next/link';
import { useState } from 'react';

const links = [
  ['Property Sales','/properties'],
  ['Rentals','/rentals'],
  ['Construction','/construction'],
  ['Interiors','/design'],
  ['Imagine Your Home','/imagine'],
  ['Areas','/locations'],
  ['About','/about'],
  ['Contact','/contact'],
];

const whatsappUrl = 'https://wa.me/923336656665?text=Assalam-o-Alaikum%2C%20I%20would%20like%20to%20know%20more%20about%20Monarch%20Marketing.';

export default function Header() {
  const [open,setOpen] = useState(false);
  return <header className="site-header monarch-header">
    <div className="container site-header-inner">
      <Link href="/" className="brand-lockup" aria-label="Monarch Marketing home" onClick={()=>setOpen(false)}>
        <img className="monarch-brand-logo" src="/Monarch-Marketing/videos/Logo%20MM.png" alt="" /><span className="brand-wordmark monarch-header-wordmark"><span className="brand-name serif">MONARCH</span><span className="brand-sub">MARKETING</span></span>
      </Link>
      <nav className="desktop-nav" aria-label="Main navigation">{links.map(([label,href])=><Link key={href} href={href}>{label}</Link>)}</nav>
      <div className="header-actions">
        <a className="header-whatsapp" href={whatsappUrl} target="_blank" rel="noopener noreferrer" aria-label="Chat with Monarch Marketing on WhatsApp">WhatsApp <span aria-hidden="true">↗</span></a>
        <button className="mobile-menu-toggle" aria-label="Toggle navigation" aria-expanded={open} onClick={()=>setOpen(!open)}>{open?'Close':'Menu'} <span aria-hidden="true">{open?'×':'☰'}</span></button>
      </div>
    </div>
    {open&&<nav className="mobile-nav container" aria-label="Mobile navigation">
      {links.map(([label,href])=><Link key={href} href={href} onClick={()=>setOpen(false)}>{label}</Link>)}
      <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" onClick={()=>setOpen(false)}>Chat on WhatsApp ↗</a>
    </nav>}
  </header>;
}
