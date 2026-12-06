import Link from 'next/link';
import SpamDrLogo from '@/components/ui/SpamDrLogo';

export default function Footer() {
  return (
    <footer
      role="contentinfo"
      className="border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 py-12 px-4 transition-colors"
    >
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <SpamDrLogo size="sm" showIcon={false} showText={true} />
          <span className="text-xs text-zinc-500 font-mono border-l border-zinc-200 dark:border-zinc-800 pl-3">
            © {new Date().getFullYear()} UGZ Devs. All rights reserved.
          </span>
        </div>

        <nav aria-label="Footer Navigation" className="flex flex-wrap items-center gap-6 text-xs text-zinc-500">
          <Link href="/scan" className="hover:text-zinc-900 dark:hover:text-zinc-200">Scan Center</Link>
          <Link href="/history" className="hover:text-zinc-900 dark:hover:text-zinc-200">Logs</Link>
          <Link href="/threat-intel" className="hover:text-zinc-900 dark:hover:text-zinc-200">Threat Intel</Link>
          <Link href="/api-docs" className="hover:text-zinc-900 dark:hover:text-zinc-200">API Docs</Link>
          <Link href="/extension" className="hover:text-zinc-900 dark:hover:text-zinc-200">Extension</Link>
        </nav>
      </div>
    </footer>
  );
}
