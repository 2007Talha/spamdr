import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';
import Header from '@/components/layout/Header';
import CyberBackground from '@/components/ui/CyberBackground';
import SkipToContent from '@/components/ui/SkipToContent';

export const metadata: Metadata = {
  title: 'Spam Dr - AI-Powered Digital Scam & Phishing Assessment',
  description:
    'Identify and assess digital scams including phishing messages, fraudulent websites, fake offers, suspicious emails, and social-engineering attempts with clear, actionable guidance.',
  icons: {
    icon: '/icon.svg',
    shortcut: '/icon.svg',
    apple: '/icon.svg',
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="dark" style={{ colorScheme: 'dark' }}>
      <body className="min-h-screen bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 antialiased selection:bg-zinc-900 selection:text-white dark:selection:bg-zinc-100 dark:selection:text-zinc-900">
        <SkipToContent />
        <CyberBackground />
        <Header />
        <main id="main-content" tabIndex={-1} className="min-h-[calc(100vh-4rem)] outline-none">
          {children}
        </main>
      </body>
    </html>
  );
}
