"use client";

import { useRef, useState } from "react";
import { getSupabase } from "@/lib/supabase";

const styles = ["Warm minimal", "Modern luxury", "Contemporary", "Classic", "Scandinavian", "Natural earthy"];
const spaces = ["Living room", "Bedroom", "Kitchen", "Bathroom", "Dining room", "Garden", "Porch", "Terrace"];

export default function RoomPhotoRedesign() {
  const inputRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState("");
  const [result, setResult] = useState("");
  const [style, setStyle] = useState(styles[0]);
  const [space, setSpace] = useState(spaces[0]);
  const [brief, setBrief] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);

  function choosePhoto(next: File | undefined) {
    setMessage("");
    setResult("");
    setConsent(false);
    if (!next) return;
    setFile(null);
    setPreview("");
    const extension = next.name.split(".").pop()?.toLowerCase();
    const mimeByExtension: Record<string, string> = { jpg: "image/jpeg", jpeg: "image/jpeg", png: "image/png", webp: "image/webp" };
    const acceptedType = ["image/jpeg", "image/jpg", "image/png", "image/webp"].includes(next.type)
      ? (next.type === "image/jpg" ? "image/jpeg" : next.type)
      : mimeByExtension[extension || ""];
    if (!acceptedType) {
      setMessage("This file is not a supported image. Please choose a JPG, PNG or WebP photo.");
      if (inputRef.current) inputRef.current.value = "";
      return;
    }
    if (next.size === 0 || next.size > 4 * 1024 * 1024) {
      setMessage("Please use a photo larger than 0 bytes and smaller than 4 MB.");
      if (inputRef.current) inputRef.current.value = "";
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const value = typeof reader.result === "string" ? reader.result : "";
      const base64 = value.includes(",") ? value.slice(value.indexOf(",") + 1) : "";
      if (!base64) {
        setFile(null);
        setMessage("The selected photo could not be read. Please choose it again.");
        return;
      }
      setFile(next);
      setPreview("data:" + acceptedType + ";base64," + base64);
    };
    reader.onerror = () => {
      setFile(null);
      setPreview("");
      setMessage("The selected photo could not be read. Please try another image.");
    };
    reader.readAsDataURL(next);
  }

  function useGeneratedConcept() {
    try { sessionStorage.setItem("monarch-interior-design-enquiry", `AI photo redesign: ${space}\nStyle: ${style}\nCustomer uploaded a room photo and generated an AI concept. Please discuss the visual direction during consultation.`); } catch { /* ignore unavailable session storage */ }
    window.dispatchEvent(new Event("monarch-design-selected"));
    document.getElementById("interior-consultation")?.scrollIntoView({ behavior: "smooth" });
  }

  async function redesign() {
    if (!file || !preview) return;
    setBusy(true);
    setMessage("");
    setResult("");
    try {
      const supabase = getSupabase();
      if (!supabase) throw new Error("The secure AI service is not connected yet. Please try again later.");
      const { data: sessionData } = await supabase.auth.getSession();
      if (!sessionData.session) throw new Error("Please sign in to use AI photo redesign.");
      const { data, error } = await supabase.functions.invoke("redesign-room", {
        body: { image: preview, room: space, style, brief: brief.trim().slice(0, 400) },
      });
      if (error) {
        let detail = error.message;
        try {
          const response = (error as { context?: Response }).context;
          if (response) {
            const body = await response.clone().json();
            if (typeof body?.error === "string") detail = body.error;
          }
        } catch { /* use the SDK error message when no JSON body is available */ }
        throw new Error(detail || "The AI service could not complete the request.");
      }
      if (!data?.image) throw new Error(data?.error || "The AI service did not return an image.");
      setResult(data.image);
      setMessage(data.testMode
        ? "Connection verified. RenderThink test mode returns a watermarked sample, not a real room redesign. A live key and prepaid balance are needed for real AI concepts."
        : "Your redesigned concept is ready. This is an AI visual suggestion, not a construction plan.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Could not generate the redesign. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <section aria-labelledby="ai-room-redesign-title" style={{ marginTop: 26, background: "#fff", border: "1px solid #e4dfd6", padding: "clamp(22px,3vw,32px)" }}>
      <div style={{ maxWidth: 760 }}>
        <div className="eyebrow">AI PHOTO REDESIGN</div>
        <div style={{ display: "inline-flex", alignItems: "center", marginTop: 12, padding: "6px 11px", border: "1px solid #d9c6a8", color: "#826a48", fontSize: 10, letterSpacing: ".16em", fontWeight: 600 }}>COMING SOON</div>
        <h3 id="ai-room-redesign-title" className="serif" style={{ color: "var(--navy)", fontSize: "clamp(26px,3vw,34px)", fontWeight: 500, margin: "12px 0 9px" }}>See a fresh direction for your own space.</h3>
        <p className="muted" style={{ fontSize: 12, lineHeight: 1.8, margin: 0 }}>AI Photo Redesign is being prepared for launch. Soon, you’ll be able to upload a room photo, choose a space and design style, and explore a new visual direction for your home.</p>
      </div>
    </section>
  );
}

const selectStyle: React.CSSProperties = { width: "100%", padding: "11px 12px", border: "1px solid #ded9d0", background: "#faf9f6", color: "#26394f", fontSize: 12 };
