"use client";
import { useState } from 'react';
import Link from 'next/link';
import { getSupabase } from '@/lib/supabase';

const categories = ['Flat / Apartment','Plot','House','Buy Property','Rent Property','Construction','Interior Designing','Other'];
const phone = '923336656665';

export default function InquiryCTA() {
  const [open,setOpen] = useState(false);
  const [name,setName] = useState('');
  const [email,setEmail] = useState('');
  const [number,setNumber] = useState('');
  const [category,setCategory] = useState('Flat / Apartment');
  const [location,setLocation] = useState('');
  const [message,setMessage] = useState('');
  const [saveMessage,setSaveMessage] = useState('');
  const [website,setWebsite] = useState('');
  const [submitting,setSubmitting] = useState(false);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (website.trim() || submitting) return;
    setSubmitting(true);
    const details = [
      'Assalam-o-Alaikum, I would like to enquire with Monarch Marketing.',
      'Name: '+name,
      'Email: '+email,
      'WhatsApp: '+number,
      'Interested in: '+category,
      location ? 'Preferred location: '+location : '',
      message ? 'Message: '+message : ''
    ].filter(Boolean);
    const text = details.join('\n');

    // Open WhatsApp directly from the user gesture so popup blockers do not
    // prevent the customer from completing the enquiry.
    window.open('https://wa.me/'+phone+'?text='+encodeURIComponent(text),'_blank','noopener,noreferrer');

    const supabase = getSupabase();
    if (!supabase) {
      setSaveMessage('WhatsApp is ready. Online enquiry storage will be available after the Supabase project is configured.');
      setSubmitting(false);
      return;
    }

    const { error } = await supabase.from('enquiries').insert({
      customer_name: name.trim(),
      email: email.trim(),
      phone: number.trim(),
      subject: category,
      message: [location ? 'Preferred location: '+location : '', message.trim()].filter(Boolean).join('\n') || category,
      source: 'website'
    });
    setSaveMessage(error
      ? 'WhatsApp is ready, but the online enquiry record could not be saved. Please send your message in WhatsApp.'
      : 'Your enquiry details were also recorded. Please press Send in WhatsApp to contact Monarch.');
    setSubmitting(false);
  }

  return <>
    <button type="button" onClick={()=>{setOpen(true);setSaveMessage('');}} aria-haspopup="dialog" className="monarch-cta-trigger">Enquire Now <span>↗</span></button>
    {open && <div className="monarch-inquiry-overlay" role="presentation" onMouseDown={e=>{if(e.target===e.currentTarget)setOpen(false)}}>
      <section className="monarch-inquiry-modal" role="dialog" aria-modal="true" aria-labelledby="monarch-inquiry-title">
        <button type="button" className="monarch-inquiry-close" aria-label="Close inquiry form" onClick={()=>setOpen(false)}>×</button>
        <div className="eyebrow">MONARCH MARKETING · QUICK ENQUIRY</div>
        <h2 id="monarch-inquiry-title" className="serif">How can we help?</h2>
        <p className="muted">Share a few details. Your WhatsApp message will be prepared for you to review and send.</p>
        <form onSubmit={submit} className="monarch-inquiry-form">
          <input name="website" type="text" value={website} onChange={e=>setWebsite(e.target.value)} tabIndex={-1} autoComplete="off" aria-hidden="true" style={{position:'absolute',left:'-10000px',width:1,height:1,opacity:0}} />
          <label>Your name<input required maxLength={100} value={name} onChange={e=>setName(e.target.value)} placeholder="Enter your name" /></label>
          <label>Email address<input required type="email" maxLength={254} value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com" /></label>
          <label>WhatsApp number<input required type="tel" maxLength={30} value={number} onChange={e=>setNumber(e.target.value)} placeholder="e.g. 03xx xxxxxxx" /></label>
          <label>I'm interested in<select value={category} onChange={e=>setCategory(e.target.value)}>{categories.map(x=><option key={x}>{x}</option>)}</select></label>
          <label>Preferred location <span>(optional)</span><input maxLength={120} value={location} onChange={e=>setLocation(e.target.value)} placeholder="e.g. B-17, Faisal Hills" /></label>
          <label>Message <span>(optional)</span><textarea rows={2} maxLength={1500} value={message} onChange={e=>setMessage(e.target.value)} placeholder="Any specific requirement?" /></label>
          <button className="btn btn-primary" type="submit" disabled={submitting}>{submitting?'Preparing your enquiry…':'Continue to WhatsApp ↗'}</button>
        </form>
        {saveMessage && <p className="monarch-inquiry-note" role="status">{saveMessage}</p>}
        {!saveMessage && <p className="monarch-inquiry-note">WhatsApp opens with your details pre-filled. You will need to press Send in WhatsApp. If Supabase is configured, the enquiry is also recorded for admin follow-up. <Link href="/privacy">Privacy notice</Link>.</p>}
      </section>
    </div>}
  </>;
}
