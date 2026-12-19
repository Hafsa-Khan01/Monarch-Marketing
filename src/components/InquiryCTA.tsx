"use client";
import { useState } from 'react';

const categories = ['Flat / Apartment','Plot','House','Buy Property','Rent Property','Construction','Interior Designing','Other'];
const phone = '923336656665';

export default function InquiryCTA() {
  const [open,setOpen] = useState(false);
  const [name,setName] = useState('');
  const [number,setNumber] = useState('');
  const [category,setCategory] = useState('Flat / Apartment');
  const [location,setLocation] = useState('');
  const [message,setMessage] = useState('');
  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const text = [
      'Assalam-o-Alaikum, I would like to enquire with Monarch Marketing.',
      'Name: '+name,
      'WhatsApp: '+number,
      'Interested in: '+category,
      location ? 'Preferred location: '+location : '',
      message ? 'Message: '+message : ''
    ].filter(Boolean).join('\n');
    window.open('https://wa.me/'+phone+'?text='+encodeURIComponent(text),'_blank','noopener,noreferrer');
  }
  return <>
    <button type="button" onClick={()=>setOpen(true)} aria-haspopup="dialog" className="monarch-cta-trigger">Inquire Now <span>↗</span></button>
    {open && <div className="monarch-inquiry-overlay" role="presentation" onMouseDown={e=>{if(e.target===e.currentTarget)setOpen(false)}}>
      <section className="monarch-inquiry-modal" role="dialog" aria-modal="true" aria-labelledby="monarch-inquiry-title">
        <button type="button" className="monarch-inquiry-close" aria-label="Close inquiry form" onClick={()=>setOpen(false)}>×</button>
        <div className="eyebrow">MONARCH MARKETING · QUICK ENQUIRY</div>
        <h2 id="monarch-inquiry-title" className="serif">How can we help?</h2>
        <p className="muted">Share a few details. Your WhatsApp message will be prepared for you to review and send.</p>
        <form onSubmit={submit} className="monarch-inquiry-form">
          <label>Your name<input required value={name} onChange={e=>setName(e.target.value)} placeholder="Enter your name" /></label>
          <label>WhatsApp number<input required type="tel" value={number} onChange={e=>setNumber(e.target.value)} placeholder="e.g. 03xx xxxxxxx" /></label>
          <label>I'm interested in<select value={category} onChange={e=>setCategory(e.target.value)}>{categories.map(x=><option key={x}>{x}</option>)}</select></label>
          <label>Preferred location <span>(optional)</span><input value={location} onChange={e=>setLocation(e.target.value)} placeholder="e.g. B-17, Faisal Hills" /></label>
          <label>Message <span>(optional)</span><textarea rows={2} value={message} onChange={e=>setMessage(e.target.value)} placeholder="Any specific requirement?" /></label>
          <button className="btn btn-primary" type="submit">Continue to WhatsApp ↗</button>
        </form>
        <p className="monarch-inquiry-note">WhatsApp opens with your details pre-filled. You will need to press Send in WhatsApp.</p>
      </section>
    </div>}
  </>;
}
