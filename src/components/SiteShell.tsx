"use client";
import { usePathname } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import InquiryCTA from "@/components/InquiryCTA";

export default function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() || "/";
  // Next may expose the configured GitHub Pages basePath in the browser path.
  // Match the route by its final segment so the standalone dashboard stays
  // isolated in both local development and the published sub-path deployment.
  const normalizedPath = pathname.replace(/\\/+$/, "");
  const isAdminRoute =
    normalizedPath === "/admin" ||
    normalizedPath.endsWith("/admin") ||
    normalizedPath === "/admin-preview" ||
    normalizedPath.endsWith("/admin-preview");
  const isContactPage = normalizedPath === "/contact" || normalizedPath.endsWith("/contact");
  return <>
    {!isAdminRoute && <Header />}
    {children}
    {!isAdminRoute && <Footer />}
    {!isAdminRoute && !isContactPage && <InquiryCTA />}
    {!isAdminRoute && <WhatsAppButton />}
  </>;
}
