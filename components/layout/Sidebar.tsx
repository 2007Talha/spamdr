'use client';

import type { ComponentType } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  ShieldAlert,
  History,
  Radio,
  Settings,
  Code2,
  Download,
  Lock,
  ChevronRight,
} from 'lucide-react';

interface NavItem {
  name: string;
  href: string;
  icon: ComponentType<{ className?: string }>;
}

const CORE_ITEMS: NavItem[] = [
  { name: 'Scan Center', href: '/scan', icon: ShieldAlert },
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Scan History', href: '/history', icon: History },
  { name: 'Threat Intel', href: '/threat-intel', icon: Radio },
];

const SYSTEM_ITEMS: NavItem[] = [
  { name: 'API Console', href: '/api-docs', icon: Code2 },
  { name: 'Extension', href: '/extension', icon: Download },
  { name: 'Admin Blocklist', href: '/admin', icon: Lock },
  { name: 'Settings', href: '/settings', icon: Settings },
];

function SidebarGroup({
  title,
  items,
  pathname,
}: {
  title: string;
  items: NavItem[];
  pathname: string;
}) {
  return (
    <div>
      <h2 className="px-3 text-[10px] font-bold tracking-widest text-slate-400 dark:text-slate-500 uppercase">
        {title}
      </h2>
      <nav aria-label={title} className="mt-2 space-y-1">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive ? 'page' : undefined}
              className={`flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                isActive
                  ? 'bg-emerald-600 text-white shadow-sm shadow-emerald-600/20'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/60'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Icon className="w-4 h-4" aria-hidden="true" />
                <span>{item.name}</span>
              </div>
              {isActive && <ChevronRight className="w-3.5 h-3.5 opacity-80" aria-hidden="true" />}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside
      aria-label="Platform Sidebar"
      className="w-64 shrink-0 hidden lg:block border-r border-slate-200/80 dark:border-slate-800/80 bg-white/70 dark:bg-[#06070A]/70 backdrop-blur-md p-4 min-h-[calc(100vh-4rem)]"
    >
      <div className="space-y-6 sticky top-20">
        <SidebarGroup title="Defense Workspace" items={CORE_ITEMS} pathname={pathname} />
        <SidebarGroup title="Developer &amp; Controls" items={SYSTEM_ITEMS} pathname={pathname} />

        <div className="p-3.5 rounded-2xl border border-emerald-500/25 bg-emerald-500/[0.06] space-y-1.5">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold text-slate-800 dark:text-slate-100">AI Shield Engine</span>
            <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" aria-hidden="true" />
              READY
            </span>
          </div>
          <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-snug">
            Gemini AI + Deterministic Guardrails with &lt;5ms LRU cache active.
          </p>
        </div>
      </div>
    </aside>
  );
}
