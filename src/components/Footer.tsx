import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-slate-50 dark:bg-slate-950 w-full py-12 px-8 flex flex-col items-center gap-6 border-t border-slate-200 dark:border-slate-800 font-[family-name:var(--font-plus-jakarta-sans)] text-xs">
      <Link href="/" className="text-lg font-bold text-slate-900 dark:text-white hover:text-teal-600 transition-colors">
        Kontrak.in
      </Link>
      <nav className="flex flex-wrap justify-center gap-6">
        <Link href="/" className="text-slate-500 hover:underline">
          Tentang Kami
        </Link>
        <Link href="/tenant" className="text-slate-500 hover:underline">
          Portal Penyewa
        </Link>
        <Link href="/dashboard/data-pintu" className="text-slate-500 hover:underline">
          Portal Pemilik
        </Link>
        <Link href="/dashboard/promosi" className="text-slate-500 hover:underline">
          Pemasaran O2O
        </Link>
      </nav>
      <div className="text-slate-500 text-center mt-4">
        © 2024 Kontrak.in - Solusi Sewa Aman & Teratur.
      </div>
    </footer>
  );
}
