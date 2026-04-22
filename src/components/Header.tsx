import Link from 'next/link';
import { Search, Menu } from 'lucide-react';

export default function Header() {
  return (
    <header className="bg-white/90 dark:bg-slate-900/90 backdrop-blur-md sticky top-0 z-50 w-full border-b border-slate-200 dark:border-slate-800 shadow-sm font-[family-name:var(--font-plus-jakarta-sans)] text-sm font-medium">
      <div className="flex justify-between items-center px-4 md:px-8 h-16 w-full max-w-7xl mx-auto">
        <div className="flex items-center gap-4 md:gap-8">
          <Link href="/" className="text-xl font-bold text-teal-600 dark:text-teal-400 tracking-tight shrink-0">
            Kontrak.in
          </Link>
          <nav className="hidden md:flex items-center gap-6">
            <div className="relative flex items-center">
              <Search size={18} className="absolute left-2 text-slate-400" />
              <input
                className="pl-8 pr-3 py-1.5 bg-slate-100 dark:bg-slate-800 border-transparent rounded-full text-sm focus:border-teal-500 focus:ring-1 focus:ring-teal-500 w-48 transition-all"
                placeholder="Cari..."
                type="text"
              />
            </div>
            <Link href="/tenant" className="text-slate-600 dark:text-slate-400 hover:text-teal-500 transition-colors">
              Cari Kost
            </Link>
            <Link href="#" className="text-slate-600 dark:text-slate-400 hover:text-teal-500 transition-colors">
              Bantuan
            </Link>
          </nav>
        </div>
        <div className="flex items-center gap-2 md:gap-4">
          <Link href="/tenant" className="hidden md:block text-slate-600 dark:text-slate-400 hover:text-teal-500 transition-colors px-3 py-2">
            Masuk
          </Link>
          <Link href="/dashboard/data-pintu" className="hidden sm:block bg-teal-600 text-white px-4 py-2 rounded-lg hover:opacity-80 transition-opacity font-semibold text-nowrap">
            Daftar Properti
          </Link>
          <button className="md:hidden p-2 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>
    </header>
  );
}
