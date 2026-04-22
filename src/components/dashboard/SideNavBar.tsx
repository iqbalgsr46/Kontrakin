"use client";

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  DoorOpen, 
  Banknote, 
  LineChart, 
  Megaphone, 
  Plus, 
  Settings, 
  LogOut,
  X
} from 'lucide-react';

interface SideNavBarProps {
  isOpen: boolean;
  onClose: () => void;
}

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard, exact: true },
  { href: '/dashboard/data-pintu', label: 'Data Pintu', icon: DoorOpen, exact: false },
  { href: '/dashboard/keuangan', label: 'Keuangan', icon: Banknote, exact: false },
  { href: '/dashboard/laporan', label: 'Laporan', icon: LineChart, exact: false },
  { href: '/dashboard/promosi', label: 'Promosi', icon: Megaphone, exact: false },
];

export default function SideNavBar({ isOpen, onClose }: SideNavBarProps) {
  const pathname = usePathname();

  const isActive = (href: string, exact: boolean) => {
    if (exact) return pathname === href;
    return pathname?.startsWith(href) ?? false;
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/40 z-30 lg:hidden backdrop-blur-sm transition-opacity"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 
        fixed left-0 top-0 h-full w-[280px] flex flex-col py-6 px-4 z-40
        transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        lg:translate-x-0
      `}>
        {/* Header */}
        <div className="flex items-center justify-between mb-8 px-2">
          <Link href="/" className="flex items-center gap-3 group" onClick={onClose}>
            <Image
              alt="Owner Photo"
              className="w-10 h-10 rounded-full object-cover shadow-sm"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCFW2BnrrkGX1aMGlriXyclQ3uYJugHWs6y3zIfXKmzC7TQsP5G7Bk0ZwLyh23g4HI72ZKg5OWraS336ZnxWpQnacNhg9Wfje3KoavWApPGu_oIyOfyyPrsUckiNq5ge8K2yKlmVbPvVZiNa-KQ5k_mOww5MJ7LXezoe__VcWdIVFJEimBrPsT404L3uQtomuUyM9bi5e6hvrC3Ln9XjDZCjWNPct-oSaT_XZm2nkbrVi2CAnt2Px8SXQgwfPtBwJb1sYj7Rhz5JdB2"
              width={40}
              height={40}
            />
            <div>
              <h2 className="text-lg font-black text-teal-600 font-h3 text-h3 leading-tight tracking-tight group-hover:text-teal-700 transition-colors">Juragan Kontrakan</h2>
              <span className="font-label-sm text-label-sm text-slate-500">Premium Plan</span>
            </div>
          </Link>
          {/* Close button - mobile only */}
          <button 
            onClick={onClose}
            className="lg:hidden p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Primary Navigation */}
        <nav className="flex-1 space-y-1">
          {navItems.map((item) => {
            const active = isActive(item.href, item.exact);
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className={`flex items-center gap-3 px-4 py-3 rounded-l-lg transition-all font-[family-name:var(--font-plus-jakarta-sans)] text-sm ${
                  active
                    ? 'bg-teal-50 dark:bg-teal-900/30 text-teal-700 dark:text-teal-300 font-bold border-r-4 border-teal-600 scale-[0.98]'
                    : 'text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 font-medium'
                }`}
              >
                <Icon size={20} className={active ? 'fill-current opacity-20' : ''} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* CTA & Footer Nav */}
        <div className="mt-auto space-y-4 pt-4">
          <button className="w-full bg-teal-600 hover:bg-teal-700 text-white font-[family-name:var(--font-plus-jakarta-sans)] text-sm font-semibold py-2.5 rounded-lg flex items-center justify-center gap-2 transition-colors shadow-sm">
            <Plus size={18} strokeWidth={2.5} />
            Tambah Unit Baru
          </button>
          <div className="space-y-1 border-t border-slate-200 dark:border-slate-800 pt-4">
            <Link 
              href="/dashboard/pengaturan" 
              onClick={onClose}
              className="flex items-center gap-3 px-4 py-2 rounded-lg text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 font-[family-name:var(--font-plus-jakarta-sans)] text-sm transition-colors"
            >
              <Settings size={20} />
              <span className="font-medium">Pengaturan</span>
            </Link>
            <Link 
              href="/"
              onClick={onClose}
              className="w-full flex items-center gap-3 px-4 py-2 rounded-lg text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 font-[family-name:var(--font-plus-jakarta-sans)] text-sm transition-colors"
            >
              <LogOut size={20} />
              <span className="font-medium">Keluar</span>
            </Link>
          </div>
        </div>
      </aside>
    </>
  );
}
