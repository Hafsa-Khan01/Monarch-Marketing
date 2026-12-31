"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getSupabase } from "@/lib/supabase";

type PropertyRow = {
  id: string | number;
  title: string;
  property_type: string | null;
  price: number | null;
  bedrooms: number | null;
  bathrooms: number | null;
  area_value: number | null;
  area_unit: string | null;
  location: string | null;
  cover_image: string | null;
};

type AreaGroup = "faisal-hills" | "multi-gardens" | "faisal-margalla-city";

const areaNames: Record<AreaGroup, string> = {
  "faisal-hills": "Faisal Hills",
  "multi-gardens": "Multi Gardens · including B-17",
  "faisal-margalla-city": "Faisal Margalla City",
};

function matchesArea(location: string | null, group: AreaGroup) {
  const value = (location || "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  if (group === "faisal-hills") return value.includes("faisal hills");
  if (group === "faisal-margalla-city") return value.includes("faisal margalla");
  return value.includes("multi gardens") || value.includes("b 17") || value === "b17" || value.startsWith("b 17 ");
}

const money = (value: number | null) =>
  value === null ? "Price on request" : "PKR " + Number(value).toLocaleString("en-PK");

export default function AreaPropertyListings({ areaGroup }: { areaGroup: AreaGroup }) {
  const [properties, setProperties] = useState<PropertyRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [available, setAvailable] = useState(false);

  useEffect(() => {
    let active = true;
    const supabase = getSupabase();
    if (!supabase) {
      setLoading(false);
      return () => { active = false; };
    }

    void supabase
      .from("properties")
      .select("id,title,property_type,price,bedrooms,bathrooms,area_value,area_unit,location,cover_image")
      .eq("status", "published")
      .eq("listing_type", "sale")
      .order("created_at", { ascending: false })
      .then(({ data, error }) => {
        if (!active) return;
        if (!error && data) {
          setProperties((data as PropertyRow[]).filter((property) => matchesArea(property.location, areaGroup)));
          setAvailable(true);
        }
        setLoading(false);
      });

    return () => { active = false; };
  }, [areaGroup]);

  return (
    <section className="section" style={{ background: "#fff" }}>
      <div className="container">
        <div className="eyebrow">PUBLISHED PROPERTY INVENTORY</div>
        <h2 className="serif" style={{ color: "var(--navy)", fontSize: "clamp(30px,4vw,40px)", fontWeight: 500, margin: "10px 0 8px" }}>
          Homes in {areaNames[areaGroup]}
        </h2>
        <p className="muted" style={{ fontSize: 13, lineHeight: 1.8, margin: "0 0 24px" }}>
          Listings added through the Monarch Admin Dashboard appear here automatically once published.
        </p>

        {loading ? (
          <p className="muted">Loading published properties…</p>
        ) : !available ? (
          <p className="muted">Property inventory is temporarily unavailable. Please try again later.</p>
        ) : properties.length === 0 ? (
          <div style={{ border: "1px solid #e7e5df", padding: 22, background: "#faf9f6" }}>
            <p className="muted" style={{ margin: 0, lineHeight: 1.8 }}>There are no published sale properties in this area right now. New listings will appear here automatically when published in the Admin Dashboard.</p>
          </div>
        ) : (
          <div style={{ display: "grid", gap: 14 }}>
            {properties.map((property) => (
              <article className="property-inventory-card" key={property.id} style={{ display: "grid", gridTemplateColumns: "minmax(190px,38%) 1fr", background: "#fff", border: "1px solid #e5e5e1", overflow: "hidden", minHeight: 210 }}>
                <Link href={"/property/?id=" + encodeURIComponent(String(property.id))} aria-label={"View details for " + property.title} style={{ display: "grid", placeItems: "center", minHeight: 210, aspectRatio: "4 / 3", backgroundColor: "#e9e7e1", overflow: "hidden" }}><img src={property.cover_image || "/Monarch-Marketing/videos/properties-modern-villa.webp"} alt={property.title} loading="lazy" decoding="async" style={{ width: "100%", height: "100%", objectFit: "contain", display: "block" }} /></Link>
                <div style={{ padding: "20px 22px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
                  <div style={{ fontSize: 10, color: "#75818b", letterSpacing: ".08em" }}>{property.location || areaNames[areaGroup]} · {(property.property_type || "House").replace(/^./, (value) => value.toUpperCase())}</div>
                  <h3 className="serif" style={{ fontSize: 23, fontWeight: 500, color: "var(--navy)", margin: "8px 0" }}><Link href={"/property/?id=" + encodeURIComponent(String(property.id))}>{property.title}</Link></h3>
                  <div style={{ fontSize: 19, fontWeight: 700, color: "var(--navy)" }}>{money(property.price === null ? null : Number(property.price))}</div>
                  <div style={{ display: "flex", gap: 16, flexWrap: "wrap", borderTop: "1px solid #ecece8", paddingTop: 13, marginTop: 13, fontSize: 11, color: "#65727e" }}>
                    <span>▣ {property.bedrooms === null ? "Beds on request" : property.bedrooms + " beds"}</span>
                    <span>▤ {property.bathrooms === null ? "Baths on request" : property.bathrooms + " baths"}</span>
                    <span>⌂ {property.area_value ? String(property.area_value) + " " + (property.area_unit || "") : "Area on request"}</span>
                  </div>
                  <Link href={"/property/?id=" + encodeURIComponent(String(property.id))} className="btn btn-outline" style={{ alignSelf: "flex-start", marginTop: 16 }}>View full property details ↗</Link>
                </div>
              </article>
            ))}
          </div>
        )}

        <p className="muted" style={{ fontSize: 10, lineHeight: 1.8, marginTop: 22 }}>
          Only published property records are shown. Please confirm availability and property details directly before making a decision.
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "8px 18px", marginTop: 8 }}>
          <Link href="/properties" style={{ color: "var(--navy)", fontSize: 12, fontWeight: 700 }}>View all properties ↗</Link>
          <Link href="/locations/b-17" style={{ color: "var(--navy)", fontSize: 12 }}>B-17 property guide</Link>
          <Link href="/locations/faisal-hills" style={{ color: "var(--navy)", fontSize: 12 }}>Faisal Hills guide</Link>
          <Link href="/locations/multi-gardens" style={{ color: "var(--navy)", fontSize: 12 }}>Multi Gardens guide</Link>
          <Link href="/locations/faisal-margalla-city" style={{ color: "var(--navy)", fontSize: 12 }}>Faisal Margalla City guide</Link>
        </div>
      </div>
      <style jsx>{`@media(max-width:640px){article{grid-template-columns:1fr!important}article>div:first-child{min-height:210px!important}}`}</style>
    </section>
  );
}
