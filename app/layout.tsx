import type { Metadata } from 'next';
import './globals.css';
import Header from '@/components/layout/Header';
import CyberBackground from '@/components/ui/CyberBackground';

export const metadata: Metadata = {
  title: 'Spam Dr - Free AI-Powered Spam & Phishing Detection by UGZ Devs',
  description: '100% Free AI-powered cybersecurity platform that detects legitimate, suspicious, phishing, scam, and malware threats across URLs, emails, SMS, QR codes, and files.',
  icons: {
    icon: '/logo.png',
    shortcut: '/logo.png',
    apple: '/logo.png',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark" style={{ colorScheme: 'dark' }}>
      <body className="min-h-screen bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 antialiased selection:bg-zinc-900 selection:text-white dark:selection:bg-zinc-100 dark:selection:text-zinc-900">
        <CyberBackground />
        <Header />
        <main className="min-h-[calc(100vh-4rem)]">
          {children}
        </main>
      </body>
    </html>
  );
}
