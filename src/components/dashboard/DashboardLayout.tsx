"use client";

import { useState } from 'react';
import SideNavBar from './SideNavBar';
import TopAppBar from './TopAppBar';

interface DashboardLayoutProps {
  children: React.ReactNode;
  title?: string;
}

export default function DashboardLayout({ children, title }: DashboardLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen w-full overflow-hidden bg-background font-body-md text-body-md antialiased text-on-background">
      <SideNavBar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <main className="flex-1 lg:ml-[280px] flex flex-col h-full overflow-hidden bg-background transition-all">
        <TopAppBar title={title} onMenuToggle={() => setSidebarOpen(!sidebarOpen)} />
        <div className="flex-1 overflow-y-auto p-4 lg:p-margin-desktop">
          {children}
        </div>
      </main>
    </div>
  );
}
