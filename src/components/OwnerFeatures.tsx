import Image from 'next/image';
import { DoorOpen, ReceiptText, LineChart } from 'lucide-react';

export default function OwnerFeatures() {
  return (
    <section className="py-20 bg-surface-container-low border-t border-outline-variant" id="kelola">
      <div className="max-w-7xl mx-auto px-gutter">
        <div className="flex flex-col lg:flex-row-reverse items-center gap-16">
          {/* Text Content */}
          <div className="flex-1 flex flex-col gap-8">
            <div>
              <h2 className="font-h2 text-h2 text-on-background mb-4">Bagi Pemilik Properti</h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant">
                Tinggalkan buku catatan manual. Automasi seluruh proses manajemen pintu, keuangan, dan komunikasi penyewa dalam satu sistem ERP mini yang tangguh.
              </p>
            </div>
            <div className="flex flex-col gap-6">
              <div className="flex gap-4 items-start">
                <div className="mt-1 w-8 h-8 rounded-full bg-primary-container flex items-center justify-center text-on-primary-container shrink-0">
                  <DoorOpen size={18} />
                </div>
                <div>
                  <h4 className="font-label-md text-label-md text-on-background mb-1">Manajemen Pintu Real-time</h4>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    Pantau status kamar kosong, berpenghuni, atau dalam perbaikan dalam satu dasbor visual.
                  </p>
                </div>
              </div>
              <div className="flex gap-4 items-start">
                <div className="mt-1 w-8 h-8 rounded-full bg-primary-container flex items-center justify-center text-on-primary-container shrink-0">
                  <ReceiptText size={18} />
                </div>
                <div>
                  <h4 className="font-label-md text-label-md text-on-background mb-1">Penagihan Otomatis</h4>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    Sistem mengirimkan pengingat tagihan WhatsApp otomatis kepada penyewa sebelum jatuh tempo.
                  </p>
                </div>
              </div>
              <div className="flex gap-4 items-start">
                <div className="mt-1 w-8 h-8 rounded-full bg-primary-container flex items-center justify-center text-on-primary-container shrink-0">
                  <LineChart size={18} />
                </div>
                <div>
                  <h4 className="font-label-md text-label-md text-on-background mb-1">Laporan Keuangan</h4>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    Dapatkan ringkasan pendapatan dan pengeluaran bulanan yang rapi untuk memantau ROI properti Anda.
                  </p>
                </div>
              </div>
            </div>
          </div>
          {/* Image Content */}
          <div className="flex-1 w-full relative">
            {/* Background shape */}
            <div className="absolute inset-0 bg-primary/5 rounded-3xl transform rotate-3 scale-105 -z-10"></div>
            <div className="bg-surface border border-outline-variant p-4 rounded-2xl shadow-lg relative z-10">
              <Image
                alt="Clean dashboard showing data charts, financial graphs, and performance metrics on a white background"
                className="w-full h-auto rounded-xl border border-surface-container"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBbi-5FvE0wwIth6cc4gxpcEzexkzD9GGi6S4jjBD2OiTJVyDfmHB3F-D6ixx6-X0D72mQWXZ4HM9plahmv7HcUEGuNKexM3IIsWJKVprf_2hoxzzH7ue-2dI3IhEt5emGMzl_yLEIze2fhy9lnye0vCuQbaKIAkZ-UovRr8Dfe1iyjVYMg7kJf7IDcMH4nnBCaTlEqxn3r7sK67I7-AnUduNIyvHeyx8FjlWSH01tmLjfS3dwcPxFBP31Rr7-E96kSKRSzrOkiz-jC"
                width={800}
                height={600}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
