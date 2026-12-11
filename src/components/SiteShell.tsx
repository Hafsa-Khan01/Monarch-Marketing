"use client";

import { usePathname } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

export default function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdminRoute = pathname === "/admin" || pathname.startsWith("/admin/");
  return <>
    {!isAdminRoute && <Header />}
    {children}
    {!isAdminRoute && <Footer />}
    {!isAdminRoute && <WhatsAppButton />}
  </>;
}
