import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Crypto Research Dictionary',
  description:
    'A plain-English and technical glossary of cryptocurrency and blockchain terms, by Crypto Research Australia.',
  openGraph: {
    title: 'Crypto Research Dictionary',
    description: 'Understand crypto — from beginner to advanced.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900 font-sans">{children}</body>
    </html>
  );
}
