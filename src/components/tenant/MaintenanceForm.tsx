"use client";

import { useState } from 'react';
import { Camera } from 'lucide-react';

export default function MaintenanceForm() {
  const [category, setCategory] = useState("Air & Ledeng");
  const [description, setDescription] = useState("");

  const handleSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    console.log({ category, description });
  };

  return (
    <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-md shadow-sm">
      <form className="space-y-md" onSubmit={handleSubmit}>
        <div className="space-y-xs">
          <label className="font-label-sm text-label-sm text-on-surface-variant">Kategori Kerusakan</label>
          <select 
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full border border-outline-variant rounded-lg px-3 py-2 font-body-sm text-body-sm bg-surface-container-lowest focus:border-primary focus:ring-1 focus:ring-primary outline-none"
          >
            <option>Air & Ledeng</option>
            <option>Kelistrikan</option>
            <option>Bangunan (Bocor, Retak)</option>
            <option>Lainnya</option>
          </select>
        </div>
        <div className="space-y-xs">
          <label className="font-label-sm text-label-sm text-on-surface-variant">Deskripsi</label>
          <textarea 
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full border border-outline-variant rounded-lg px-3 py-2 font-body-sm text-body-sm bg-surface-container-lowest focus:border-primary focus:ring-1 focus:ring-primary outline-none" 
            placeholder="Jelaskan detail kerusakan..." 
            rows={3}
          />
        </div>
        <div className="space-y-xs">
          <label className="font-label-sm text-label-sm text-on-surface-variant">Foto (Opsional)</label>
          <div className="border-2 border-dashed border-outline-variant rounded-lg p-md flex flex-col items-center justify-center text-center bg-surface-container hover:bg-surface-variant transition-colors cursor-pointer">
            <Camera className="text-outline mb-xs" />
            <span className="font-body-sm text-body-sm text-outline">Upload foto kerusakan</span>
          </div>
        </div>
        <button 
          type="submit"
          className="w-full bg-secondary text-on-secondary font-label-md text-label-md py-3 rounded-lg shadow-sm hover:opacity-90 transition-opacity" 
        >
          Kirim Laporan
        </button>
      </form>
    </div>
  );
}
