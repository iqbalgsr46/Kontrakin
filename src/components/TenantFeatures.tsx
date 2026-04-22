import { ShieldCheck, Banknote, Wrench } from 'lucide-react';

export default function TenantFeatures() {
  return (
    <section className="py-20 bg-background" id="cari">
      <div className="max-w-7xl mx-auto px-gutter">
        <div className="mb-12 text-center">
          <h2 className="font-h2 text-h2 text-on-background mb-4">Bagi Pencari Kontrakan</h2>
          <p className="font-body-md text-body-md text-on-surface-variant max-w-2xl mx-auto">
            Pengalaman mencari dan menyewa hunian yang jujur, aman, dan tanpa kerumitan.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[minmax(250px,auto)]">
          {/* Feature 1: Transparent */}
          <div className="bg-surface rounded-2xl p-8 border border-outline-variant shadow-sm hover:shadow-md transition-shadow flex flex-col gap-4 md:col-span-2">
            <div className="w-12 h-12 rounded-xl bg-surface-container flex items-center justify-center text-primary">
              <ShieldCheck className="w-6 h-6 fill-primary/20" />
            </div>
            <h3 className="font-h3 text-h3 text-on-background">Informasi Transparan (No Survei Zonk)</h3>
            <p className="font-body-md text-body-md text-on-surface-variant flex-grow">
              Kami memverifikasi setiap properti. Foto asli, rincian fasilitas yang akurat, dan lokasi pasti. Jangan buang waktu survei ke tempat yang tidak sesuai deskripsi.
            </p>
          </div>
          {/* Feature 2: Online Payments */}
          <div className="bg-surface rounded-2xl p-8 border border-outline-variant shadow-sm hover:shadow-md transition-shadow flex flex-col gap-4 bg-gradient-to-br from-surface to-surface-container-low">
            <div className="w-12 h-12 rounded-xl bg-secondary-container flex items-center justify-center text-on-secondary-container">
              <Banknote className="w-6 h-6 fill-on-secondary-container/20" />
            </div>
            <h3 className="font-h3 text-h3 text-on-background">Pembayaran Online</h3>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Bayar uang sewa tepat waktu melalui berbagai metode pembayaran digital langsung dari ponsel Anda.
            </p>
          </div>
          {/* Feature 3: Digital Reporting */}
          <div className="bg-surface rounded-2xl p-8 border border-outline-variant shadow-sm hover:shadow-md transition-shadow flex flex-col gap-4">
            <div className="w-12 h-12 rounded-xl bg-error-container flex items-center justify-center text-on-error-container">
              <Wrench className="w-6 h-6 fill-on-error-container/20" />
            </div>
            <h3 className="font-h3 text-h3 text-on-background">Laporan Digital</h3>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Keran bocor? Lampu mati? Buat tiket laporan kerusakan langsung di aplikasi dan pantau status perbaikannya.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
