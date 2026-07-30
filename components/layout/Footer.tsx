import Link from 'next/link';
import { Shield } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 py-12 px-4 transition-colors">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-md bg-zinc-900 dark:bg-zinc-100 flex items-center justify-center text-white dark:text-zinc-950">
            <Shield className="w-4 h-4 fill-current" />
          </div>
          <span className="font-extrabold text-sm text-zinc-900 dark:text-zinc-100">
            Spam <span className="text-zinc-500">Dr</span>
          </span>
          <span className="text-xs text-zinc-500 font-mono ml-2">
            © {new Date().getFullYear()} Enterprise Security Inc.
          </span>
        </div>

        <div className="flex items-center gap-6 text-xs text-zinc-500">
          <Link href="/scan" className="hover:text-zinc-900 dark:hover:text-zinc-200">Scan Center</Link>
          <Link href="/history" className="hover:text-zinc-900 dark:hover:text-zinc-200">Logs</Link>
          <Link href="/threat-intel" className="hover:text-zinc-900 dark:hover:text-zinc-200">Threat Intel</Link>
          <Link href="/api-docs" className="hover:text-zinc-900 dark:hover:text-zinc-200">API Docs</Link>
          <Link href="/extension" className="hover:text-zinc-900 dark:hover:text-zinc-200">Extension</Link>
        </div>

      </div>
    </footer>
  );
}
