import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Rental Properties in Islamabad',
  description: 'Discuss rental home requirements in Islamabad with Monarch Marketing. Explore options around B-17, Multi Gardens, Faisal Hills and nearby communities.',
  alternates: { canonical: '/rentals/' },
};

export default function RentalsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
