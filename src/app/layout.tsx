import type { Metadata } from 'next';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
export const metadata: Metadata = { title: 'Monarch Marketing | Find Your Property. Build Your Dream Home.', description: 'Discover property opportunities and custom home construction with Monarch Marketing in Islamabad.' };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="en"><body><Header/>{children}<Footer/></body></html>; }
