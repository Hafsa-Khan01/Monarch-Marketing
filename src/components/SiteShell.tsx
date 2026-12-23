"use client";
import { usePathname } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import InquiryCTA from "@/components/InquiryCTA";
import DemoNotice from "@/components/DemoNotice";

export default function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdminRoute = pathname === "/admin" || pathname.startsWith("/admin/");
  return <>
    {!isAdminRoute && <DemoNotice />}
    {!isAdminRoute && <Header />}
    {children}
    {!isAdminRoute && <Footer />}
    {!isAdminRoute && <InquiryCTA />}
    {!isAdminRoute && <WhatsAppButton />}
  </>;
}
