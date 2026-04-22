import Link from 'next/link';
import Image from 'next/image';
import { Search, LayoutDashboard } from 'lucide-react';

export default function HeroSection() {
  return (
    <section className="relative pt-16 pb-24 lg:pt-24 lg:pb-32 overflow-hidden bg-surface-container-low">
      <div className="max-w-7xl mx-auto px-gutter relative z-10 flex flex-col lg:flex-row items-center gap-12">
        <div className="flex-1 flex flex-col gap-6 text-center lg:text-left">
          <h1 className="font-h1 text-h1 text-on-background lg:text-[48px] lg:leading-[1.1] tracking-tight">
            Kontrak.in: Solusi ERP Mini untuk mengoptimalkan pasar hunian akar rumput.
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto lg:mx-0">
            Jembatan penghubung antara manajemen kontrakan modern bagi pemilik, dan pengalaman pencarian serta sewa yang transparan bagi penyewa.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mt-4">
            <Link
              href="/tenant"
              className="w-full sm:w-auto flex items-center justify-center gap-2 bg-primary text-on-primary px-8 py-4 rounded-lg font-label-md text-label-md hover:bg-primary/90 transition-colors shadow-sm"
            >
              <Search className="w-6 h-6" />
              Cari Kontrakan
            </Link>
            <Link
              href="/dashboard/data-pintu"
              className="w-full sm:w-auto flex items-center justify-center gap-2 bg-surface text-primary border border-outline px-8 py-4 rounded-lg font-label-md text-label-md hover:bg-surface-variant transition-colors"
            >
              <LayoutDashboard className="w-6 h-6" />
              Kelola Properti
            </Link>
          </div>
        </div>
        <div className="flex-1 w-full max-w-lg lg:max-w-none relative">
          <div className="aspect-square lg:aspect-[4/3] rounded-2xl overflow-hidden shadow-lg border border-outline-variant relative bg-surface">
            <Image
              alt="Modern dashboard interface on a laptop next to a mobile phone showing a clean property listing app, soft natural lighting"
              className="w-full h-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBDie8tLDn1ztJZFq-SOIe1C9zBq2-62rdhznyQ5XCEmUZgHxC0RgLBTUslvchPPO_Rwcu17tR2KimZpeZmPTkmC8nusB_aLqjqStd3S09eR6Z6gYUJIOBRU5jHDFvsJ-Z5xI7uXNgkw_FCwLZxrqcPQOnEri2THslklZDQ8XYqfXGyDtDGxXAyMgOVw_ncTC26Oa-EoVRmkIJbX-m9EHpPEPcBpLE9aD1fZsutCBVtldabnCTnoNZMLOgLVpP6xwWWeVkPtBmQe0vx"
              width={800}
              height={600}
              priority
            />
          </div>
          <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-primary-container blur-[100px] opacity-30 rounded-full"></div>
        </div>
      </div>
    </section>
  );
}
