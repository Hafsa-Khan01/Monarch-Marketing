"use client";
import { usePathname } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import InquiryCTA from "@/components/InquiryCTA";

export default function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdminRoute =
    pathname === "/admin" ||
    pathname.startsWith("/admin/") ||
    pathname === "/admin-preview" ||
    pathname.startsWith("/admin-preview/");
  const isContactPage = pathname === "/contact" || pathname === "/contact/";
  return <>
    {!isAdminRoute && <Header />}
    {children}
    {!isAdminRoute && <Footer />}
    {!isAdminRoute && !isContactPage && <InquiryCTA />}
    {!isAdminRoute && <WhatsAppButton />}
  </>;
}
