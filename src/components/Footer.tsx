import Link from 'next/link';
import CustomerAccount from '@/components/CustomerAccount';

const groups = [
  { title:'Property', links:[['Property Sales','/properties'],['Rentals','/rentals'],['Maps','/maps'],['Villas','/villas']] },
  { title:'Home services', links:[['Construction','/construction'],['Interior design','/design'],['Imagine your home','/imagine']] },
  { title:'Discover Monarch', links:[['About','/about'],['Journal / Blogs','/blog'],['Contact','/contact'],['Privacy notice','/privacy']] },
  { title:'Follow Monarch', links:[['Facebook','https://www.facebook.com/themonarchmarketing/'],['Instagram','https://www.instagram.com/monarchmarketing23/'],['YouTube','https://www.youtube.com/@themonarchmarketing'],['TikTok','https://www.tiktok.com/@monarchmarketing23']] },
];

function SocialIcon({ name }: { name: string }) {
  const common = { viewBox: '0 0 24 24', width: 17, height: 17, 'aria-hidden': true as const, focusable: false as const };
  if (name === 'Facebook') return <svg {...common}><path fill="currentColor" d="M13.5 21v-8h2.7l.4-3.1h-3.1v-2c0-.9.3-1.5 1.6-1.5h1.7V3.6c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.1H7.3V13h2.8v8h3.4Z" /></svg>;
  if (name === 'Instagram') return <svg {...common}><rect x="3.2" y="3.2" width="17.6" height="17.6" rx="5" fill="none" stroke="currentColor" strokeWidth="1.9"/><circle cx="12" cy="12" r="4.1" fill="none" stroke="currentColor" strokeWidth="1.9"/><circle cx="17.7" cy="6.6" r="1.15" fill="currentColor"/></svg>;
  if (name === 'YouTube') return <svg {...common}><path fill="currentColor" d="M23.2 7a3 3 0 0 0-2.1-2.1C19.2 4.4 12 4.4 12 4.4s-7.2 0-9.1.5A3 3 0 0 0 .8 7 31 31 0 0 0 .3 12a31 31 0 0 0 .5 5 3 3 0 0 0 2.1 2.1c1.9.5 9.1.5 9.1.5s7.2 0 9.1-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-5 31 31 0 0 0-.5-5ZM9.6 15.6V8.4l6.2 3.6-6.2 3.6Z"/></svg>;
  return <svg {...common}><path fill="currentColor" d="M19.6 7.2a5.2 5.2 0 0 1-3.2-1.1 5.1 5.1 0 0 1-1.7-2.7h-3.3v12.2a2.9 2.9 0 1 1-2-2.8V9.4a6.3 6.3 0 1 0 5.3 6.2V9.2a8.5 8.5 0 0 0 4.9 1.5V7.2Z"/></svg>;
}

export default function Footer(){
 return <footer className="monarch-footer">
  <div className="container">
   <div className="monarch-footer-top">
    <div className="monarch-footer-brand"><img className="monarch-footer-logo" src="/Monarch-Marketing/videos/Logo%20MM.png" alt="Monarch Marketing" /><p>Property, rentals, construction and interior design in Islamabad.</p><Link href="/contact" className="monarch-footer-cta">Start a conversation ↗</Link><div className="monarch-footer-account"><span>Already have an account?</span><CustomerAccount /></div></div>
    {groups.map(group=><div className="monarch-footer-group" key={group.title}><h2>{group.title}</h2>{group.links.map(([label,href])=>href.startsWith('https://')?<a className="monarch-footer-social-link" key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={`Follow Monarch on ${label} — opens in a new tab`}><SocialIcon name={label}/><span>{label}</span><span className="monarch-footer-social-arrow" aria-hidden="true">↗</span></a>:<Link key={label} href={href}>{label}</Link>)}</div>)}
   </div>
   <div className="monarch-footer-bottom"><span>© {new Date().getFullYear()} Monarch Marketing. All rights reserved.</span><span>Islamabad · Pakistan</span></div>
  </div>
 </footer>;
}
