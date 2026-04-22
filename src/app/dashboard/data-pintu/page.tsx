import DashboardLayout from '@/components/dashboard/DashboardLayout';
import StatBentoCard from '@/components/dashboard/StatBentoCard';
import RoomCard from '@/components/dashboard/RoomCard';
import { Building2, Filter, ArrowUpDown } from 'lucide-react';

export default function DataPintuPage() {
  return (
    <DashboardLayout title="Data Pintu">
      {/* Quick Stats Bento */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-sm md:gap-md mb-lg md:mb-xl">
        <StatBentoCard
          title="Total Pintu"
          value={42}
          unit="Unit"
          variant="total"
          icon={<Building2 size={16} />}
        />
        <StatBentoCard
          title="Terisi Lunas"
          value={36}
          unit="Unit"
          variant="lunas"
        />
        <StatBentoCard
          title="Menunggak"
          value={4}
          unit="Tindakan Diperlukan"
          variant="menunggak"
        />
        <StatBentoCard
          title="Kosong"
          value={2}
          unit="Siap Disewa"
          variant="kosong"
        />
      </div>

      {/* Toolbar */}
      <div className="flex items-center justify-between mb-lg">
        <div className="flex gap-2">
          <button className="px-4 py-2 bg-surface-container-lowest border border-outline-variant rounded-lg font-label-md text-label-md text-on-surface flex items-center gap-2 hover:bg-surface-container-low transition-colors">
            <Filter size={18} /> Filter Status
          </button>
          <button className="px-4 py-2 bg-surface-container-lowest border border-outline-variant rounded-lg font-label-md text-label-md text-on-surface flex items-center gap-2 hover:bg-surface-container-low transition-colors">
            <ArrowUpDown size={18} /> Urutkan
          </button>
        </div>
      </div>

      {/* Property Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-lg">
        {/* Card: Lunas */}
        <RoomCard
          roomNumber="Kamar A-01"
          type="Tipe Standar AC"
          status="lunas"
          tenantName="Siti Aminah"
          dueDate="Jatuh tempo: 15 Okt 2024"
          price="Rp 1.500.000"
          avatarUrl="https://lh3.googleusercontent.com/aida-public/AB6AXuCbTrZoKqV74K2cS7E-PNOP9QVjP7XZQ6I3In6Qvvn69AUoUdxST5Yc9IONtinSU4dP8jI9ycov8Df-2Pe9eDn6hwHQzNIBrW9TcgGjMSpiURWwS8DMsBT5Gen7FdxcdOGFxfEENSYlxt48EYpqhFpOTDdthVXStQ_qv-pGjjlISKLTQ7i5mwtigWorUo572MOTGK-KfuT5PYSeo4i4zFmR3V2r6vGp52VpUu9ecQBAaoY_f8zLMCMqfhEo2XpPnihcVX5FtGNuPNNG"
        />

        {/* Card: Menunggak */}
        <RoomCard
          roomNumber="Kamar A-02"
          type="Tipe Standar AC"
          status="menunggak"
          tenantName="Ahmad Ridwan"
          lateText="Terlambat 3 Hari"
          price="Rp 1.500.000"
          avatarUrl="https://lh3.googleusercontent.com/aida-public/AB6AXuDomkAQZvY-Yg_MU4eLdskdJ1RJ18OlEbAyUp90ftC14XaOCGPHWqwLt1eHLSNchkKU2knUGIwt3PqdV7hCmK9NWo8LupXUC647sEzD0I333UiQ1gnJFDJPKO2-HnEs6QqTty0BbdUdPPUw4LPHbrCfvWO9sSvXguP87-dF-Fx-TrDapYYhoEst9ZrxqehY8mcVGItbsDYfG2jpQ7IRd_tr-1iuJME-6_cqN0gOFmQHfvgsL08Dqs3gfziaOPQIy1c0OBWvM4GjjR55"
        />

        {/* Card: Kosong */}
        <RoomCard
          roomNumber="Kamar B-01"
          type="Tipe Eksklusif"
          status="kosong"
          basePrice="Rp 2.200.000"
        />
      </div>
    </DashboardLayout>
  );
}
