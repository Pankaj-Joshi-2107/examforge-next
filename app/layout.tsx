import type { Metadata } from 'next';
import dynamic from 'next/dynamic';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import './globals.css';

const Providers = dynamic(() => import('@/components/providers/Providers').then((m) => m.Providers), { ssr: false });

export const metadata: Metadata = {
  title: 'ExamForge AI - No Master Paper. No Mass Leak. No Compromised Exam.',
  description: 'ExamForge replaces a single vulnerable exam paper with millions of equivalent personalized assessments. Zero-trust examination architecture.',
  manifest: '/manifest.json',
  other: {
    'mobile-web-app-capable': 'yes',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js" defer />
        <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js" defer />
        <script src="https://cdnjs.cloudflare.com/ajax/libs/animejs/3.2.2/anime.min.js" defer />
      </head>
      <body className="min-h-screen">
        <Providers>
          <Navbar />
          <main className="pt-[72px]">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
