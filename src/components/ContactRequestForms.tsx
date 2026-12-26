"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { getSupabase } from "@/lib/supabase";

const phone = "923336656665";
const categories = ["Buy Property", "Rent Property", "Plot", "House", "Construction", "Interior Design", "Other"];

type RequestMode = "enquiry" | "meeting";

export default function ContactRequestForms({ initialCategory = categories[0] }: { initialCategory?: string }) {
  const [mode, setMode] = useState<RequestMode>("enquiry");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [number, setNumber] = useState("");
  const [category, setCategory] = useState(initialCategory);
  const [location, setLocation] = useState("");
  const [budget, setBudget] = useState("");
  const [message, setMessage] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [meetingType, setMeetingType] = useState("Online");
  const [status, setStatus] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [whatsappUrl, setWhatsappUrl] = useState("");
  const [propertyId, setPropertyId] = useState<string | null>(null);
  const [propertyTitle, setPropertyTitle] = useState("");

  useEffect(() => {
    const loadSelectedDesign = () => {
      try {
        const selectedDesign = sessionStorage.getItem("monarch-interior-design-enquiry");
        if (selectedDesign) {
          setMessage((current) => current ? current + "\\n\\n" + selectedDesign : selectedDesign);
          sessionStorage.removeItem("monarch-interior-design-enquiry");
        }
      } catch { /* session storage may be unavailable */ }
    };
    loadSelectedDesign();
    window.addEventListener("monarch-design-selected", loadSelectedDesign);
    return () => window.removeEventListener("monarch-design-selected", loadSelectedDesign);
  }, []);

  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get("propertyId");
    const supabase = getSupabase();
    if (!id || !supabase) return;
    let active = true;
    void supabase.from("properties").select("id,title,location,listing_type").eq("id", id).eq("status", "published").maybeSingle().then(({ data }) => {
      if (!active || !data) return;
      setPropertyId(data.id);
      setPropertyTitle(data.title);
      setCategory(data.listing_type === "rent" ? "Rent Property" : "Buy Property");
      setLocation(data.location || "");
      setMessage((current) => current || "I am enquiring about " + data.title + ". Please share the complete property details and availability.");
    });
    return () => { active = false; };
  }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;
    setSubmitting(true);

    const details = mode === "meeting"
      ? [
          "Assalam-o-Alaikum, I would like to request a consultation meeting with Monarch Marketing.",
          "Name: " + name,
          "Email: " + email,
          "WhatsApp: " + number,
          "Meeting preference: " + meetingType,
          "Preferred date: " + date,
          "Preferred time: " + time,
          location ? "Preferred location: " + location : "",
          message ? "Notes: " + message : "",
          "Please confirm availability."
        ]
      : [
          "Assalam-o-Alaikum, I would like to enquire with Monarch Marketing.",
          "Name: " + name,
          "Email: " + email,
          "WhatsApp: " + number,
          "Interested in: " + category,
          propertyTitle ? "Property: " + propertyTitle : "",
          location ? "Preferred location: " + location : "",
          budget ? "Budget: " + budget : "",
          message ? "Message: " + message : ""
        ];
    const whatsappMessage = details.filter(Boolean).join("\n");

    const supabase = getSupabase();
    if (!supabase) {
      setStatus("We could not save your request. Please try again later or contact Monarch using the WhatsApp button.");
      setSubmitting(false);
      return;
    }

    const subject = mode === "meeting" ? "Meeting request — " + meetingType : propertyTitle ? "Property enquiry — " + propertyTitle : category;
    const recordMessage = [
      mode === "meeting" ? "Meeting request" : "",
      mode === "meeting" ? "Meeting type: " + meetingType : "",
      mode === "meeting" ? "Preferred date: " + date : "",
      mode === "meeting" ? "Preferred time: " + time : "",
      location ? "Preferred location: " + location : "",
      budget && mode === "enquiry" ? "Budget: " + budget : "",
      message.trim()
    ].filter(Boolean).join("\n") || subject;

    const { error } = await supabase.from("enquiries").insert({
      customer_name: name.trim(),
      email: email.trim(),
      phone: number.trim(),
      property_id: propertyId,
      subject,
      message: recordMessage,
    });

    if (error) {
      setStatus("We could not save your request: " + error.message);
    } else {
      setWhatsappUrl("https://wa.me/" + phone + "?text=" + encodeURIComponent(whatsappMessage));
      setStatus("Your request has been saved for the Monarch team. WhatsApp is optional; use the button below only if you also want to message us. Meeting requests require confirmation.");
    }
    setSubmitting(false);
  }

  return (
    <div className="contact-request-panel">
      <div className="contact-request-tabs" role="tablist" aria-label="Contact option">
        <button type="button" role="tab" aria-selected={mode === "enquiry"} className={mode === "enquiry" ? "active" : ""} onClick={() => { setMode("enquiry"); setStatus(""); }}>Send an enquiry</button>
        <button type="button" role="tab" aria-selected={mode === "meeting"} className={mode === "meeting" ? "active" : ""} onClick={() => { setMode("meeting"); setStatus(""); }}>Arrange a meeting</button>
      </div>
      <p className="muted contact-request-intro">
        {mode === "meeting"
          ? "Request a consultation. Your preferred slot is a request, not a confirmed booking; Monarch will confirm availability."
          : "Tell us what you are looking for. Your enquiry will be saved directly to the Monarch team inbox."}
      </p>
      <form onSubmit={submit} className="contact-request-form">
        <label>Full name<input required maxLength={100} autoComplete="name" value={name} onChange={e => setName(e.target.value)} placeholder="Your name" /></label>
        <label>Email address<input required type="email" maxLength={254} autoComplete="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" /></label>
        <label>WhatsApp number<input required type="tel" maxLength={30} autoComplete="tel" value={number} onChange={e => setNumber(e.target.value)} placeholder="03xx xxxxxxx" /></label>
        {mode === "enquiry" ? (
          <>
            <label>I'm interested in<select value={category} onChange={e => setCategory(e.target.value)}>{categories.map(item => <option key={item} value={item}>{item}</option>)}</select></label>
            <label>Preferred location <span>(optional)</span><input maxLength={120} value={location} onChange={e => setLocation(e.target.value)} placeholder="e.g. B-17, Faisal Hills" /></label>
            <label>Budget <span>(optional)</span><input maxLength={100} value={budget} onChange={e => setBudget(e.target.value)} placeholder="Your approximate budget" /></label>
            <label>Message <span>(optional)</span><textarea rows={3} maxLength={1500} value={message} onChange={e => setMessage(e.target.value)} placeholder="Tell us a little about your requirements" /></label>
          </>
        ) : (
          <>
            <label>Meeting type<select value={meetingType} onChange={e => setMeetingType(e.target.value)}><option>Online</option><option>In-person</option><option>Phone call</option></select></label>
            <div className="contact-request-two-col">
              <label>Preferred date<input required type="date" min={new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10)} value={date} onChange={e => setDate(e.target.value)} /></label>
              <label>Preferred time<select required value={time} onChange={e => setTime(e.target.value)}><option value="">Choose a time</option><option>10:00 AM – 12:00 PM</option><option>12:00 PM – 2:00 PM</option><option>2:00 PM – 4:00 PM</option><option>4:00 PM – 6:00 PM</option></select></label>
            </div>
            <label>Location / meeting area <span>(optional)</span><input maxLength={120} value={location} onChange={e => setLocation(e.target.value)} placeholder="e.g. Islamabad / Online" /></label>
            <label>Anything we should know? <span>(optional)</span><textarea rows={3} maxLength={1500} value={message} onChange={e => setMessage(e.target.value)} placeholder="Your questions or preferred discussion topic" /></label>
          </>
        )}
        <button className="btn btn-primary" type="submit" disabled={submitting}>{submitting ? "Preparing…" : mode === "meeting" ? "Request a meeting ↗" : "Submit enquiry ↗"}</button>
      </form>
      {status && <p className="contact-request-status" role="status">{status}</p>}
      {whatsappUrl && <a className="btn btn-primary contact-request-whatsapp" href={whatsappUrl} target="_blank" rel="noopener noreferrer">Message on WhatsApp ↗</a>}
      <p className="contact-request-footnote">Your request is saved to the Monarch Admin Dashboard. WhatsApp is optional. Meeting times are subject to confirmation. See our <Link href="/privacy/">privacy notice</Link>.</p>
    </div>
  );
}
