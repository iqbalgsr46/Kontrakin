"use client";

import React from 'react';
import { useState } from 'react';
import SideNavBar from '../SideNavBar';
import { Menu } from 'lucide-react';

interface BannerGeneratorLayoutProps {
  children: React.ReactNode;
}

export default function BannerGeneratorLayout({ children }: BannerGeneratorLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex bg-background text-on-background min-h-screen font-body-md text-body-md antialiased">
      <SideNavBar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <main className="flex-1 lg:ml-[280px] min-h-screen w-full max-w-[1440px] mx-auto p-4 lg:p-margin-desktop transition-all">
        {/* Mobile header with hamburger */}
        <div className="lg:hidden flex items-center gap-2 mb-4">
          <button 
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 -ml-1 text-on-surface-variant hover:text-primary hover:bg-surface-container-low rounded-lg transition-colors"
          >
            <Menu size={24} />
          </button>
          <span className="font-h3 text-h3 text-on-background">Banner Generator</span>
        </div>
        {children}
      </main>
    </div>
  );
}
