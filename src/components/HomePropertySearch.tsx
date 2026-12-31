"use client";

import { useState } from 'react';
import type { FormEvent } from 'react';
import { useRouter } from 'next/navigation';

const areas = ['All areas', 'Faisal Hills', 'Multi Gardens', 'Faisal Margalla City'];
const types = ['Any type', 'House', 'Apartment', 'Plot', 'Commercial'];

export default function HomePropertySearch() {
  const router = useRouter();
  const [mode, setMode] = useState<'buy' | 'rent'>('buy');
  const [area, setArea] = useState('All areas');
  const [type, setType] = useState('Any type');
  const [budget, setBudget] = useState('Any');

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const params = new URLSearchParams();
    if (area !== 'All areas') params.set('area', area);
    if (type !== 'Any type') params.set('type', type);
    if (budget !== 'Any') params.set('budget', budget);
    router.push(`${mode === 'buy' ? '/properties' : '/rentals'}${params.size ? `?${params.toString()}` : ''}`);
  }

  return (
    <section aria-label="Find a property" className="home-discovery">
      <div className="container">
        <div className="home-discovery-panel">
          <div className="home-discovery-heading">
            <div><div className="eyebrow">FIND YOUR NEXT PLACE</div><h2 className="serif">Start with what you need.</h2></div>
            <p>Search Monarch’s Islamabad focus areas or contact our team for current availability.</p>
          </div>
          <div className="home-discovery-tabs" role="group" aria-label="Listing purpose">
            <button type="button" aria-pressed={mode === 'buy'} className={mode === 'buy' ? 'active' : ''} onClick={() => { setMode('buy'); setBudget('Any'); }}>Buy</button>
            <button type="button" aria-pressed={mode === 'rent'} className={mode === 'rent' ? 'active' : ''} onClick={() => { setMode('rent'); setBudget('Any'); }}>Rent</button>
          </div>
          <form className="home-discovery-form" onSubmit={submit}>
            <label>LOCATION<select value={area} onChange={event => setArea(event.target.value)}><option value="All areas">All focus areas</option>{areas.slice(1).map(item => <option key={item} value={item}>{item === 'Multi Gardens' ? 'Multi Gardens (B-17)' : item}</option>)}</select></label>
            <label>PROPERTY TYPE<select value={type} onChange={event => setType(event.target.value)}>{types.map(item => <option key={item}>{item}</option>)}</select></label>
            <label>{mode === 'buy' ? 'MAXIMUM PRICE' : 'MONTHLY RENT'}<select value={budget} onChange={event => setBudget(event.target.value)}><option value="Any">Any budget</option>{(mode === 'buy' ? [['15000000','PKR 15 million'],['20000000','PKR 20 million'],['25000000','PKR 25 million'],['30000000','PKR 30 million']] : [['60000','PKR 60,000'],['90000','PKR 90,000'],['120000','PKR 120,000'],['150000','PKR 150,000']]).map(([value,label]) => <option key={value} value={value}>{label}</option>)}</select></label>
            <button className="btn btn-primary" type="submit">Search {mode === 'buy' ? 'properties' : 'rentals'} <span>↗</span></button>
          </form>
          <div className="home-discovery-shortcuts"><span>EXPLORE:</span><a href="/properties">All properties</a><a href="/rentals">Rental homes</a><a href="/maps">Area maps</a><a href="/contact">Request a property</a></div>
        </div>
      </div>
      <style jsx>{`
        .home-discovery{position:relative;z-index:2;margin-top:-42px;padding-bottom:28px}
        .home-discovery-panel{background:rgba(255,255,255,.97);border:1px solid #e7e2da;box-shadow:0 18px 55px rgba(28,39,50,.12);padding:clamp(20px,3vw,34px)}
        .home-discovery-heading{display:flex;align-items:end;justify-content:space-between;gap:20px}
        .home-discovery-heading h2{font-size:clamp(27px,3vw,38px);font-weight:500;color:var(--navy);margin:9px 0 0}
        .home-discovery-heading p{max-width:330px;color:var(--muted);font-size:12px;line-height:1.8;margin:0}
        .home-discovery-tabs{display:flex;gap:5px;margin:23px 0 15px;border-bottom:1px solid #e8e5df}
        .home-discovery-tabs button{border:0;border-bottom:2px solid transparent;background:transparent;color:var(--muted);padding:10px 18px;font-size:12px;font-weight:700;cursor:pointer}
        .home-discovery-tabs button.active{color:var(--navy);border-bottom-color:var(--gold)}
        .home-discovery-form{display:grid;grid-template-columns:1.2fr 1fr 1fr auto;gap:12px;align-items:end}
        .home-discovery-form label{display:grid;gap:7px;color:#65727e;font-size:9px;font-weight:700;letter-spacing:.1em}
        .home-discovery-form select{width:100%;min-height:48px;padding:0 12px;border:1px solid #dcdedc;background:#fff;color:var(--ink);font-size:12px}
        .home-discovery-form .btn{min-height:48px;white-space:nowrap}
        .home-discovery-shortcuts{display:flex;gap:18px;align-items:center;flex-wrap:wrap;margin-top:18px;font-size:10px}
        .home-discovery-shortcuts span{color:#89919a;font-size:9px;letter-spacing:.12em;font-weight:700}
        .home-discovery-shortcuts a{color:var(--navy);border-bottom:1px solid #d9c9a8;padding-bottom:3px}
        @media(max-width:760px){.home-discovery{margin-top:-24px}.home-discovery-heading{display:block}.home-discovery-heading p{margin-top:10px}.home-discovery-form{grid-template-columns:1fr 1fr}.home-discovery-form .btn{grid-column:1/-1}.home-discovery-shortcuts{gap:12px}}
        @media(max-width:440px){.home-discovery-form{grid-template-columns:1fr}}
      `}</style>
    </section>
  );
}
