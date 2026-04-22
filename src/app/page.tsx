import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import TenantFeatures from '@/components/TenantFeatures';
import OwnerFeatures from '@/components/OwnerFeatures';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="bg-background text-on-background min-h-screen flex flex-col font-body-md text-body-md">
      <Header />
      <main className="flex-grow">
        <HeroSection />
        <TenantFeatures />
        <OwnerFeatures />
      </main>
      <Footer />
    </div>
  );
}
