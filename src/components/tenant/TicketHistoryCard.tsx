import React from 'react';

export interface TicketHistoryCardProps {
  title: string;
  date: string;
  status: 'Proses' | 'Selesai';
  icon: React.ReactNode;
}

export default function TicketHistoryCard({ title, date, status, icon }: TicketHistoryCardProps) {
  const isProcess = status === 'Proses';
  
  return (
    <div className={`bg-surface border border-outline-variant rounded-lg p-sm flex items-center justify-between shadow-sm ${!isProcess ? 'opacity-70' : ''}`}>
      <div className="flex items-center gap-sm">
        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${isProcess ? 'bg-surface-variant text-on-surface-variant fill-on-surface-variant' : 'bg-surface-container-low text-outline fill-outline'}`}>
          {icon}
        </div>
        <div>
          <p className="font-label-md text-label-md text-on-surface">{title}</p>
          <p className="font-body-sm text-[10px] text-outline">{date}</p>
        </div>
      </div>
      <span className={`font-label-sm text-[10px] px-2 py-1 rounded-full border border-outline-variant ${isProcess ? 'bg-surface-variant text-on-surface-variant' : 'bg-surface-container text-outline'}`}>
        {status}
      </span>
    </div>
  );
}
