"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getSupabase } from "@/lib/supabase";

type PropertyRecord = {
  id: string;
  title: string;
  slug: string | null;
  description: string;
  property_type: string;
  listing_type: "sale" | "rent";
  price: number | null;
  currency: string;
  bedrooms: number | null;
  bathrooms: number | null;
  area_value: number | null;
  area_unit: string | null;
  location: string;
  address: string | null;
  cover_image: string | null;
  gallery: string[] | null;
  featured: boolean;
  created_at: string;
};

const fallbackImage = "/Monarch-Marketing/videos/properties-modern-villa.webp";
const money = (price: number | null, currency: string, listingType: string) => {
  if (price === null) return listingType === "rent" ? "Rent on request" : "Price on request";
  return new Intl.NumberFormat("en-PK", { style: "currency", currency: currency || "PKR", maximumFractionDigits: 0 }).format(price) + (listingType === "rent" ? " / month" : "");
};

export default function PropertyDetailPage() {
  const [property, setProperty] = useState<PropertyRecord | null>(null);
  const [selectedImage, setSelectedImage] = useState("");
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    let active = true;
    const id = new URLSearchParams(window.location.search).get("id");
    const supabase = getSupabase();
    if (!id || !supabase) {
      setNotFound(true);
      setLoading(false);
      return () => { active = false; };
    }
    void supabase.from("properties").select("id,title,slug,description,property_type,listing_type,price,currency,bedrooms,bathrooms,area_value,area_unit,location,address,cover_image,gallery,featured,created_at").eq("id", id).eq("status", "published").maybeSingle().then(({ data, error }) => {
      if (!active) return;
      if (error || !data) {
        setNotFound(true);
      } else {
        const record = data as PropertyRecord;
        setProperty(record);
        setSelectedImage(record.cover_image || record.gallery?.[0] || fallbackImage);
      }
      setLoading(false);
    });
    return () => { active = false; };
  }, []);

  if (loading) return <main style={{ minHeight: "65vh", display: "grid", placeItems: "center", background: "#f7f7f5", color: "var(--navy)" }}>Loading property details…</main>;
  if (notFound || !property) return <main style={{ minHeight: "65vh", display: "grid", placeItems: "center", padding: 30, background: "#f7f7f5", textAlign: "center" }}><div><p className="eyebrow">PROPERTY NOT AVAILABLE</p><h1 className="serif" style={{ color: "var(--navy)", fontSize: 38 }}>This listing could not be found.</h1><p className="muted">It may have been unpublished or the link may be incomplete.</p><Link href="/properties/" className="btn btn-primary" style={{ display: "inline-flex", marginTop: 14 }}>Browse properties ↗</Link></div></main>;

  const photos = Array.from(new Set([property.cover_image, ...(property.gallery || [])].filter((photo): photo is string => Boolean(photo))));
  const type = (property.property_type || "Property").replace(/^./, (letter) => letter.toUpperCase());
  const contactHref = "/contact/?propertyId=" + encodeURIComponent(property.id);

  return (
    <main className="property-detail-page" style={{ background: "#f7f7f5", minHeight: "80vh", color: "var(--navy)" }}>
      <div className="container" style={{ paddingTop: 24, paddingBottom: 76 }}>
        <nav aria-label="Breadcrumb" style={{ fontSize: 12, color: "#75818b", marginBottom: 20 }}><Link href="/">Home</Link> <span aria-hidden="true"> / </span><Link href={property.listing_type === "rent" ? "/rentals/" : "/properties/"}>{property.listing_type === "rent" ? "Rentals" : "Properties"}</Link> <span aria-hidden="true"> / </span><span>{property.title}</span></nav>
        <div className="property-detail-layout" style={{ display: "grid", gridTemplateColumns: "minmax(0,1.55fr) minmax(280px,.8fr)", gap: 26, alignItems: "start" }}>
          <section>
            <div className="property-photo-gallery" style={{ display: "grid", gridTemplateColumns: photos.length > 1 ? "minmax(0,1.65fr) minmax(0,1fr)" : "minmax(0,1fr)", gridTemplateRows: photos.length > 2 ? "repeat(2,minmax(150px,1fr))" : "minmax(280px,auto)", gap: 9 }}>
              <button type="button" onClick={() => setLightboxOpen(true)} aria-label="Open full-size property photo" style={{ position: "relative", gridRow: photos.length > 1 ? "span 2" : "auto", minHeight: 300, padding: 0, border: 0, background: "#e8e7e2", overflow: "hidden", cursor: "zoom-in" }}>
                <img src={selectedImage || fallbackImage} alt={property.title} style={{ width: "100%", height: "100%", minHeight: 300, maxHeight: 620, objectFit: "contain", display: "block" }} onError={(event) => { event.currentTarget.src = fallbackImage; }} />
                <span style={{ position: "absolute", top: 16, left: 16, background: "#fff", padding: "9px 12px", fontSize: 10, fontWeight: 800, letterSpacing: ".1em" }}>{property.listing_type === "rent" ? "FOR RENT" : "FOR SALE"}</span>
                {property.featured && <span style={{ position: "absolute", top: 16, right: 16, background: "#d9c49c", color: "#182b3d", padding: "9px 12px", fontSize: 10, fontWeight: 800, letterSpacing: ".08em" }}>FEATURED</span>}
                <span style={{ position: "absolute", right: 12, bottom: 12, background: "rgba(18,34,49,.82)", color: "#fff", padding: "8px 11px", fontSize: 11 }}>View full image ↗</span>
              </button>
              {photos.slice(0, 4).filter((photo) => photo !== selectedImage).slice(0, 3).map((photo, index) => <button type="button" key={photo} onClick={() => setSelectedImage(photo)} aria-label={"Show property photo " + (index + 2)} style={{ position: "relative", minHeight: 145, padding: 0, border: selectedImage === photo ? "2px solid var(--navy)" : "1px solid #deded8", background: "#e8e7e2", overflow: "hidden", cursor: "pointer" }}><img src={photo} alt={property.title + " photo " + (index + 2)} style={{ width: "100%", height: "100%", minHeight: 145, objectFit: "contain", display: "block" }} /></button>)}
              {photos.length > 4 && <button type="button" onClick={() => setLightboxOpen(true)} style={{ border: 0, background: "var(--navy)", color: "#fff", minHeight: 80, cursor: "pointer", fontSize: 13 }}>View all {photos.length} photos ↗</button>}
            </div>
            {lightboxOpen && <div role="dialog" aria-modal="true" aria-label="Full-size property photos" onClick={() => setLightboxOpen(false)} style={{ position: "fixed", inset: 0, zIndex: 9999, background: "rgba(8,15,23,.94)", display: "grid", placeItems: "center", padding: 24, cursor: "zoom-out" }}><button type="button" onClick={() => setLightboxOpen(false)} aria-label="Close full-size photo" style={{ position: "absolute", top: 18, right: 22, color: "#fff", background: "transparent", border: 0, fontSize: 32, cursor: "pointer" }}>×</button><img src={selectedImage || fallbackImage} alt={property.title + " full-size"} onClick={(event) => event.stopPropagation()} style={{ maxWidth: "96vw", maxHeight: "88vh", width: "auto", height: "auto", objectFit: "contain", display: "block" }} /></div>}
            <section style={{ background: "#fff", padding: "26px 28px", marginTop: 22, border: "1px solid #e8e7e2" }}>
              <p className="eyebrow">PROPERTY OVERVIEW</p><h2 className="serif" style={{ fontSize: 30, fontWeight: 500, margin: "8px 0 14px" }}>About this property</h2>
              <p style={{ color: "#596775", fontSize: 14, lineHeight: 1.9, whiteSpace: "pre-line", margin: 0 }}>{property.description?.trim() || "A detailed description has not yet been provided for this listing. Contact Monarch Marketing for further information and to arrange a property discussion."}</p>
            </section>
            <section style={{ background: "#fff", padding: "26px 28px", marginTop: 18, border: "1px solid #e8e7e2" }}>
              <p className="eyebrow">LOCATION</p><h2 className="serif" style={{ fontSize: 27, fontWeight: 500, margin: "8px 0 10px" }}>{property.location}</h2>
              {property.address && <p style={{ color: "#65727e", fontSize: 13, lineHeight: 1.7 }}>{property.address}</p>}
              <a href={"https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent([property.address, property.location].filter(Boolean).join(", "))} target="_blank" rel="noopener noreferrer" className="btn btn-outline" style={{ display: "inline-flex", marginTop: 8 }}>View location on map ↗</a>
            </section>
          </section>
          <aside className="property-detail-summary" style={{ background: "#fff", border: "1px solid #e5e5e1", padding: 25, position: "sticky", top: 24 }}>
            <p className="eyebrow">{property.listing_type === "rent" ? "RENTAL LISTING" : "PROPERTY FOR SALE"}</p>
            <h1 className="serif" style={{ fontSize: "clamp(28px,3vw,38px)", lineHeight: 1.15, fontWeight: 500, margin: "10px 0" }}>{property.title}</h1>
            <p style={{ color: "#71808c", fontSize: 13, margin: "0 0 18px" }}>{property.location} · {type}</p>
            <div style={{ fontSize: 25, fontWeight: 750, color: "var(--navy)", paddingBottom: 20, borderBottom: "1px solid #ecece8" }}>{money(property.price, property.currency, property.listing_type)}</div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(2,minmax(0,1fr))", gap: 12, padding: "20px 0", borderBottom: "1px solid #ecece8" }}>
              {[["Bedrooms", property.bedrooms === null ? "On request" : String(property.bedrooms)], ["Bathrooms", property.bathrooms === null ? "On request" : String(property.bathrooms)], ["Area", property.area_value === null ? "On request" : String(property.area_value) + " " + (property.area_unit || "")], ["Property type", type]].map(([label, value]) => <div key={label} style={{ background: "#f7f7f5", padding: 12 }}><div style={{ fontSize: 10, color: "#78838b", textTransform: "uppercase", letterSpacing: ".07em" }}>{label}</div><strong style={{ display: "block", marginTop: 6, fontSize: 14 }}>{value}</strong></div>)}
            </div>
            <p style={{ color: "#65727e", fontSize: 12, lineHeight: 1.7 }}>Ask our team for verified availability, further property details and a viewing appointment.</p>
            <Link href={contactHref} className="btn btn-primary" style={{ display: "flex", justifyContent: "center", marginTop: 16 }}>Enquire about this property ↗</Link>
            <a href={"https://wa.me/923336656665?text=" + encodeURIComponent("Assalam-o-Alaikum, I would like to enquire about " + property.title + " (" + property.location + "). Please share further details.")} target="_blank" rel="noopener noreferrer" className="btn btn-outline" style={{ display: "flex", justifyContent: "center", marginTop: 10 }}>Ask on WhatsApp ↗</a>
            <p style={{ fontSize: 10, color: "#87919a", lineHeight: 1.7, marginTop: 16 }}>Property information is supplied by Monarch Marketing. Availability and details should be confirmed directly before making a decision.</p>
          </aside>
        </div>
      </div>
      <style jsx global>{`
/* Property detail page: keep the global transparent header out of the content flow. */
.site-header:has(+ main.property-detail-page) {
  position: relative !important;
  inset: auto !important;
  width: 100% !important;
  z-index: 50 !important;
  background: rgba(255,255,255,.98) !important;
  border-bottom: 1px solid #e6e8e9 !important;
  box-shadow: 0 4px 18px rgba(25,40,55,.045) !important;
  backdrop-filter: blur(14px) !important;
}
.site-header:has(+ main.property-detail-page) .brand-name,
.site-header:has(+ main.property-detail-page) .desktop-nav a,
.site-header:has(+ main.property-detail-page) .mobile-menu-toggle {
  color: #26394f !important;
}
.site-header:has(+ main.property-detail-page) .mobile-menu-toggle {
  border-color: #d9dce0 !important;
}
.property-detail-page { position: relative; isolation: isolate; }
.property-detail-page > .container {
  width: min(1180px, calc(100% - 48px));
  padding-top: 30px !important;
}
.property-detail-page .property-detail-layout {
  grid-template-columns: minmax(0, 1.55fr) minmax(280px, .8fr);
  gap: clamp(18px, 2.2vw, 28px);
}
.property-detail-page .property-detail-layout > section,
.property-detail-page .property-detail-layout > aside,
.property-detail-page .property-detail-layout section {
  min-width: 0;
}
.property-detail-page .property-detail-summary {
  align-self: start;
  overflow-wrap: anywhere;
}
.property-detail-page h1,
.property-detail-page h2,
.property-detail-page p {
  overflow-wrap: break-word;
}
.property-detail-page .property-photo-gallery {
  min-width: 0;
}
.property-detail-page .property-photo-gallery > button {
  min-width: 0;
}
@media (max-width: 920px) {
  .property-detail-page .property-detail-layout {
    grid-template-columns: minmax(0, 1fr) !important;
  }
  .property-detail-page .property-detail-summary {
    position: static !important;
  }
}
@media (max-width: 760px) {
  .property-detail-page > .container {
    width: calc(100% - 30px);
    padding-top: 22px !important;
    padding-bottom: 48px !important;
  }
  .property-detail-page .property-detail-layout > section {
    min-width: 0;
  }
  .property-detail-page .property-detail-layout > section > section {
    padding: 22px 20px !important;
  }
  .property-detail-page .property-photo-gallery {
    grid-template-columns: minmax(0, 1fr) !important;
    grid-template-rows: auto !important;
  }
  .property-detail-page .property-photo-gallery > button {
    grid-row: auto !important;
    min-height: 220px !important;
  }
  .property-detail-page .property-photo-gallery > button img {
    max-height: 420px !important;
    min-height: 220px !important;
  }
  .property-detail-page .property-detail-summary {
    padding: 22px !important;
  }
}
@media (max-width: 420px) {
  .property-detail-page > .container { width: calc(100% - 24px); }
  .property-detail-page .property-detail-summary { padding: 18px !important; }
  .property-detail-page .property-detail-summary .btn { font-size: 10px; padding-inline: 10px; }
}
`}</style>
    </main>
  );
}
