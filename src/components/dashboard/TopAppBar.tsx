import { Search, Bell, Menu } from 'lucide-react';

interface TopAppBarProps {
  title?: string;
  onMenuToggle?: () => void;
}

export default function TopAppBar({ title = "Data Pintu", onMenuToggle }: TopAppBarProps) {
  return (
    <header className="h-16 flex items-center justify-between px-4 lg:px-margin-desktop border-b border-outline-variant bg-surface-container-lowest sticky top-0 z-30">
      <div className="flex items-center gap-sm">
        {/* Hamburger - mobile only */}
        <button 
          onClick={onMenuToggle}
          className="lg:hidden p-2 -ml-1 text-on-surface-variant hover:text-primary hover:bg-surface-container-low rounded-lg transition-colors"
        >
          <Menu size={24} />
        </button>
        <h1 className="font-h2 text-h2 text-on-surface">{title}</h1>
      </div>
      <div className="flex items-center gap-sm lg:gap-lg">
        {/* Search */}
        <div className="relative hidden md:block w-64">
          <Search size={20} className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant" />
          <input 
            className="w-full pl-10 pr-4 py-2 bg-surface-container-low border border-outline-variant rounded-lg font-body-sm text-body-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all" 
            placeholder="Cari penyewa atau kamar..." 
            type="text"
          />
        </div>
        <button className="relative p-2 text-on-surface-variant hover:text-primary transition-colors">
          <Bell size={24} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-error rounded-full border border-surface-container-lowest"></span>
        </button>
      </div>
    </header>
  );
}
