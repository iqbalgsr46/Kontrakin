import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ReceiptText, Wrench, History, User } from 'lucide-react';

interface MobileAppLayoutProps {
  children: React.ReactNode;
}

export default function MobileAppLayout({ children }: MobileAppLayoutProps) {
  return (
    <div className="bg-background text-on-background font-body-md antialiased min-h-screen flex justify-center pb-24 md:pb-0">
      {/* Mobile Container (Max-width for desktop view to simulate mobile) */}
      <div className="w-full max-w-md bg-surface-bright min-h-screen shadow-lg relative flex flex-col">
        {/* TopAppBar */}
        <header className="bg-white/90 dark:bg-slate-900/90 backdrop-blur-md w-full top-0 sticky z-50 border-b border-slate-200 dark:border-slate-800 shadow-sm flex justify-between items-center px-4 h-16">
          <div className="flex items-center gap-4">
            <Link href="/" className="text-xl font-bold text-teal-600 dark:text-teal-400 tracking-tight hover:text-teal-700 transition-colors">
              Kontrak.in
            </Link>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/dashboard/data-pintu" className="text-xs font-semibold text-teal-600 hover:text-teal-700 transition-colors font-[family-name:var(--font-plus-jakarta-sans)]">
              Portal Pemilik
            </Link>
            <Image
              alt="User Profile Avatar"
              className="w-8 h-8 rounded-full border border-slate-200 object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDXwMCoNcIFbZPySDlsuM_RV9HiYyMpebG9xc11f5jZlwTm2FJPucdUBtzztBSFcLhdLvpuq9jtg4H9Yev2HUMGGnn-x2G5L72PLaW3-FWwlsLuZYtoREbag30Z-jTqTk0yBVyKKKisr9KHJDSrDeRbBa_AAq9FDdxClnhH-j0nmAzMt6d7mhOljMy5FgbeyJqFFxAGZhIadOAEyypzARmscxFXOAzSwrWLNhGGlfRdOkzon9ODZrVp86tcX1CiN-mV-iY4ehf_kOOR"
              width={32}
              height={32}
            />
          </div>
        </header>

        {/* Main Content Canvas */}
        <main className="flex-1 overflow-y-auto px-margin-mobile py-lg space-y-xl">
          {children}
        </main>

        {/* BottomNavBar */}
        <nav className="bg-white/95 dark:bg-slate-900/95 backdrop-blur-lg fixed bottom-0 w-full max-w-md rounded-t-2xl z-50 border-t border-slate-100 dark:border-slate-800 shadow-[0_-4px_12px_rgba(0,0,0,0.05)] flex justify-around items-center px-4 pb-4 pt-2">
          <Link href="/tenant" className="flex flex-col items-center justify-center bg-teal-100 dark:bg-teal-900/50 text-teal-800 dark:text-teal-100 rounded-xl px-4 py-1.5 active:bg-slate-100 scale-95 transition-all duration-150">
            <ReceiptText size={24} />
            <span className="font-[family-name:var(--font-plus-jakarta-sans)] text-[10px] font-medium mt-1">Tagihan</span>
          </Link>
          <Link href="/tenant" className="flex flex-col items-center justify-center text-slate-400 dark:text-slate-500 active:bg-slate-100 hover:text-teal-500 transition-colors px-4 py-1.5 rounded-xl">
            <Wrench size={24} />
            <span className="font-[family-name:var(--font-plus-jakarta-sans)] text-[10px] font-medium mt-1">Lapor</span>
          </Link>
          <Link href="/tenant" className="flex flex-col items-center justify-center text-slate-400 dark:text-slate-500 active:bg-slate-100 hover:text-teal-500 transition-colors px-4 py-1.5 rounded-xl">
            <History size={24} />
            <span className="font-[family-name:var(--font-plus-jakarta-sans)] text-[10px] font-medium mt-1">Riwayat</span>
          </Link>
          <Link href="/" className="flex flex-col items-center justify-center text-slate-400 dark:text-slate-500 active:bg-slate-100 hover:text-teal-500 transition-colors px-4 py-1.5 rounded-xl">
            <User size={24} />
            <span className="font-[family-name:var(--font-plus-jakarta-sans)] text-[10px] font-medium mt-1">Profil</span>
          </Link>
        </nav>
      </div>
    </div>
  );
}
