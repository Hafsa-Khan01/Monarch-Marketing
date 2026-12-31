import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Properties for Sale in Islamabad',
  description: 'Explore houses and residential property options in Islamabad, including B-17, Multi Gardens, Faisal Hills and Faisal Margalla City with Monarch Marketing.',
  alternates: { canonical: '/properties/' },
};

export default function PropertiesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
