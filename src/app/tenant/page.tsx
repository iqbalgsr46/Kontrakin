import MobileAppLayout from '@/components/tenant/MobileAppLayout';
import WelcomeHeader from '@/components/tenant/WelcomeHeader';
import PendingPaymentCard from '@/components/tenant/PendingPaymentCard';
import MaintenanceForm from '@/components/tenant/MaintenanceForm';
import TicketHistoryCard from '@/components/tenant/TicketHistoryCard';
import { Droplet, Zap } from 'lucide-react';

export default function TenantDashboardPage() {
  return (
    <MobileAppLayout>
      {/* Welcome Section */}
      <WelcomeHeader />

      {/* Pending Payment Card (High Priority) */}
      <PendingPaymentCard />

      {/* Lapor Rusak Section */}
      <section className="space-y-md">
        <div className="flex justify-between items-end mb-sm">
          <h2 className="font-h3 text-h3 text-on-surface">Lapor Rusak</h2>
        </div>
        
        {/* Submit New Ticket Form */}
        <MaintenanceForm />

        {/* Maintenance Tracker */}
        <div className="space-y-sm mt-lg">
          <h3 className="font-label-md text-label-md text-on-surface-variant">Riwayat Laporan</h3>
          
          {/* Ticket Card 1 (Proses) */}
          <TicketHistoryCard 
            title="Kran Bocor"
            date="2 Hari yang lalu"
            status="Proses"
            icon={<Droplet size={20} />}
          />

          {/* Ticket Card 2 (Selesai) */}
          <TicketHistoryCard 
            title="Lampu Mati"
            date="15 Sep 2024"
            status="Selesai"
            icon={<Zap size={20} />}
          />
        </div>
      </section>
    </MobileAppLayout>
  );
}
