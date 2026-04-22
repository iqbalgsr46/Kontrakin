"use client";

import { Download, Share2 } from 'lucide-react';
import { useState } from 'react';

export default function BannerForm() {
  const [property, setProperty] = useState('Kost Melati Putih');
  const [unit, setUnit] = useState('Semua Unit Kosong (General)');
  const [headline, setHeadline] = useState('TERIMA KOST PUTRI');
  const [subtext, setSubtext] = useState('Kamar Mandi Dalam, AC, WiFi Cepat');
  const [price, setPrice] = useState('1.500.000 / Bulan');
  const [size, setSize] = useState('portrait');

  return (
    <div className="lg:col-span-4 flex flex-col gap-lg">
      <div className="bg-surface-container-lowest rounded-xl shadow-sm border border-outline-variant p-lg">
        <h2 className="font-h3 text-h3 text-on-background mb-md border-b border-outline-variant pb-sm">Pengaturan Spanduk</h2>
        <form className="flex flex-col gap-md">
          {/* Select Property */}
          <div className="flex flex-col gap-xs">
            <label className="font-label-sm text-label-sm text-on-surface-variant">Pilih Properti</label>
            <div className="relative">
              <select 
                value={property}
                onChange={(e) => setProperty(e.target.value)}
                className="w-full appearance-none bg-surface-container-lowest border border-outline-variant rounded-lg px-md py-sm pr-10 font-body-md text-body-md text-on-background focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
              >
                <option>Kost Melati Putih</option>
                <option>Kontrakan Pak Haji (Blok A)</option>
              </select>
              <div className="absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant pointer-events-none">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
              </div>
            </div>
          </div>

          {/* Select Unit */}
          <div className="flex flex-col gap-xs">
            <label className="font-label-sm text-label-sm text-on-surface-variant">Target Unit (QR Code Link)</label>
            <div className="relative">
              <select 
                value={unit}
                onChange={(e) => setUnit(e.target.value)}
                className="w-full appearance-none bg-surface-container-lowest border border-outline-variant rounded-lg px-md py-sm pr-10 font-body-md text-body-md text-on-background focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
              >
                <option>Semua Unit Kosong (General)</option>
                <option>Kamar 102 (Kosong)</option>
                <option>Kamar 105 (Kosong)</option>
              </select>
              <div className="absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant pointer-events-none">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
              </div>
            </div>
          </div>

          {/* Headline Text */}
          <div className="flex flex-col gap-xs mt-2">
            <label className="font-label-sm text-label-sm text-on-surface-variant">Teks Utama (Headline)</label>
            <input 
              className="w-full bg-surface-container-lowest border border-outline-variant rounded-lg px-md py-sm font-body-md text-body-md text-on-background focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary" 
              type="text" 
              value={headline}
              onChange={(e) => setHeadline(e.target.value)}
            />
          </div>

          {/* Sub-Headline Text */}
          <div className="flex flex-col gap-xs">
            <label className="font-label-sm text-label-sm text-on-surface-variant">Fasilitas / Sub-teks</label>
            <input 
              className="w-full bg-surface-container-lowest border border-outline-variant rounded-lg px-md py-sm font-body-md text-body-md text-on-background focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary" 
              type="text" 
              value={subtext}
              onChange={(e) => setSubtext(e.target.value)}
            />
          </div>

          {/* Price Info */}
          <div className="flex flex-col gap-xs">
            <label className="font-label-sm text-label-sm text-on-surface-variant">Harga Tampil (Opsional)</label>
            <div className="flex items-center gap-2">
              <span className="bg-surface-container px-sm py-sm rounded border border-outline-variant font-label-md text-label-md text-on-surface-variant">Rp</span>
              <input 
                className="w-full bg-surface-container-lowest border border-outline-variant rounded-lg px-md py-sm font-body-md text-body-md text-on-background focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary" 
                type="text" 
                value={price}
                onChange={(e) => setPrice(e.target.value)}
              />
            </div>
          </div>

          {/* Format & Size */}
          <div className="flex flex-col gap-xs mt-2">
            <label className="font-label-sm text-label-sm text-on-surface-variant">Ukuran Cetak</label>
            <div className="grid grid-cols-2 gap-2">
              <label className={`flex items-center gap-2 border px-sm py-2 rounded-lg cursor-pointer transition-colors ${size === 'portrait' ? 'border-primary bg-surface-container' : 'border-outline-variant bg-surface-container-lowest opacity-70'}`}>
                <input 
                  className="text-primary focus:ring-primary h-4 w-4" 
                  name="size" 
                  type="radio" 
                  checked={size === 'portrait'}
                  onChange={() => setSize('portrait')}
                />
                <span className="font-label-sm text-label-sm text-on-background">Potrait (60x160cm)</span>
              </label>
              <label className={`flex items-center gap-2 border px-sm py-2 rounded-lg cursor-pointer transition-colors ${size === 'landscape' ? 'border-primary bg-surface-container' : 'border-outline-variant bg-surface-container-lowest opacity-70'}`}>
                <input 
                  className="text-primary focus:ring-primary h-4 w-4" 
                  name="size" 
                  type="radio" 
                  checked={size === 'landscape'}
                  onChange={() => setSize('landscape')}
                />
                <span className="font-label-sm text-label-sm text-on-background">Landscape (2x1m)</span>
              </label>
            </div>
          </div>
        </form>
      </div>

      {/* Action Buttons */}
      <div className="bg-surface-container-lowest rounded-xl shadow-sm border border-outline-variant p-lg flex flex-col gap-sm">
        <button className="w-full bg-primary hover:bg-surface-tint text-on-primary font-label-md text-label-md py-3 rounded-lg transition-colors flex items-center justify-center gap-2 shadow-sm">
          <Download size={20} />
          Unduh PDF High-Res (CMYK)
        </button>
        <button className="w-full bg-transparent hover:bg-surface-container text-primary border border-primary font-label-md text-label-md py-3 rounded-lg transition-colors flex items-center justify-center gap-2">
          <Share2 size={20} />
          Bagikan ke Percetakan
        </button>
      </div>
    </div>
  );
}
