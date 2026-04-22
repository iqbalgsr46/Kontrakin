import BannerGeneratorLayout from '@/components/dashboard/banner-generator/BannerGeneratorLayout';
import BannerForm from '@/components/dashboard/banner-generator/BannerForm';
import BannerMockup from '@/components/dashboard/banner-generator/BannerMockup';
import { Printer, History } from 'lucide-react';

export default function BannerGeneratorPage() {
  return (
    <BannerGeneratorLayout>
      {/* Page Header */}
      <header className="mb-lg lg:mb-xl flex flex-col sm:flex-row sm:justify-between sm:items-end gap-4">
        <div>
          <div className="hidden lg:flex items-center gap-2 mb-2 text-on-surface-variant">
            <Printer size={20} />
            <span className="font-label-md text-label-md uppercase tracking-wider">O2O Marketing Tools</span>
          </div>
          <h1 className="hidden lg:block font-h1 text-h1 text-on-background mb-1">Banner Generator</h1>
          <p className="font-body-sm lg:font-body-lg text-body-sm lg:text-body-lg text-on-surface-variant max-w-2xl">
            Buat spanduk cetak dengan QR Code unik. Calon penyewa dapat langsung scan spanduk di lokasi untuk melihat detail unit dan melakukan booking.
          </p>
        </div>
        <div className="flex items-center gap-sm">
          <button className="flex items-center gap-2 px-md py-sm rounded-lg border border-outline-variant bg-surface-container-lowest text-on-background font-label-md text-label-md hover:bg-surface-container transition-colors shadow-sm text-nowrap">
            <History size={18} />
            Riwayat Cetak
          </button>
        </div>
      </header>

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-lg lg:gap-xl">
        {/* Left Column: Controls (col-span-4) */}
        <BannerForm />

        {/* Right Column: Preview Mockup (col-span-8) */}
        <BannerMockup />
      </div>
    </BannerGeneratorLayout>
  );
}
