import { QrCode, Building, Wallet } from 'lucide-react';

export default function PendingPaymentCard() {
  return (
    <section className="bg-surface rounded-xl border border-outline-variant shadow-sm p-md relative overflow-hidden">
      <div className="absolute top-0 right-0 w-24 h-24 bg-error-container rounded-bl-full opacity-50"></div>
      <div className="flex justify-between items-start mb-lg relative z-10">
        <div>
          <h2 className="font-label-md text-label-md text-on-surface-variant mb-xs">Tagihan Bulan Ini</h2>
          <p className="font-h3 text-h3 text-on-surface">Rp 1.500.000</p>
        </div>
        <span className="bg-error-container text-on-error-container font-label-sm text-label-sm px-2 py-1 rounded-full border border-error/20">Menunggak</span>
      </div>
      <div className="space-y-md relative z-10">
        <p className="font-body-sm text-body-sm text-outline">Jatuh tempo: 5 Okt 2024</p>
        <div className="space-y-sm">
          <label className="font-label-sm text-label-sm text-on-surface-variant">Metode Pembayaran</label>
          <div className="grid grid-cols-3 gap-sm">
            <button className="flex flex-col items-center justify-center p-sm border border-outline-variant rounded-lg bg-surface-container-lowest hover:border-primary hover:bg-surface-container-low transition-colors">
              <QrCode className="text-secondary mb-xs w-6 h-6" />
              <span className="font-label-sm text-label-sm text-on-surface-variant mt-1">QRIS</span>
            </button>
            <button className="flex flex-col items-center justify-center p-sm border border-primary bg-surface-container-low rounded-lg transition-colors">
              <Building className="text-primary mb-xs w-6 h-6" />
              <span className="font-label-sm text-label-sm text-primary font-bold mt-1">VA Bank</span>
            </button>
            <button className="flex flex-col items-center justify-center p-sm border border-outline-variant rounded-lg bg-surface-container-lowest hover:border-primary hover:bg-surface-container-low transition-colors">
              <Wallet className="text-secondary mb-xs w-6 h-6" />
              <span className="font-label-sm text-label-sm text-on-surface-variant mt-1">E-Wallet</span>
            </button>
          </div>
        </div>
        <button className="w-full bg-primary text-on-primary font-label-md text-label-md py-3 rounded-lg shadow-sm hover:opacity-90 transition-opacity">
          Bayar Sekarang
        </button>
      </div>
    </section>
  );
}
