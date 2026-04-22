import Image from 'next/image';
import { MessageSquare, MoreHorizontal, DoorOpen } from 'lucide-react';

export type RoomStatus = 'lunas' | 'menunggak' | 'kosong';

export interface RoomCardProps {
  roomNumber: string;
  type: string;
  status: RoomStatus;
  tenantName?: string;
  dueDate?: string;
  lateText?: string;
  price?: number | string;
  basePrice?: number | string;
  avatarUrl?: string;
}

export default function RoomCard({
  roomNumber,
  type,
  status,
  tenantName,
  dueDate,
  lateText,
  price,
  basePrice,
  avatarUrl,
}: RoomCardProps) {
  // Styles depending on status
  let cardBorder = 'border-outline-variant hover:shadow-[0_4px_12px_rgba(0,0,0,0.05)]';
  let badgeClass = '';
  let badgeLabel = '';

  switch (status) {
    case 'lunas':
      badgeClass = 'bg-primary-container text-on-primary-container border border-primary-container/20';
      badgeLabel = 'Lunas';
      break;
    case 'menunggak':
      cardBorder = 'border-error/30 hover:shadow-[0_4px_12px_rgba(0,0,0,0.05)]';
      badgeClass = 'bg-error-container text-on-error-container border border-error/20';
      badgeLabel = 'Menunggak';
      break;
    case 'kosong':
      cardBorder = 'border-dashed border-outline-variant opacity-80 hover:opacity-100 transition-opacity';
      badgeClass = 'bg-surface-variant text-on-surface-variant';
      badgeLabel = 'Kosong';
      break;
  }

  return (
    <div className={`bg-surface-container-lowest border rounded-xl p-lg flex flex-col gap-md transition-all shadow-sm ${cardBorder}`}>
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <h3 className="font-h3 text-h3 text-on-surface">{roomNumber}</h3>
          <p className="font-body-sm text-body-sm text-on-surface-variant">{type}</p>
        </div>
        <span className={`px-3 py-1 rounded-full font-label-sm text-label-sm ${badgeClass}`}>
          {badgeLabel}
        </span>
      </div>

      {/* Middle Content */}
      {status !== 'kosong' ? (
        <div className="flex items-center gap-3 py-3 border-y border-outline-variant/50">
          {avatarUrl ? (
            <Image
              alt="Tenant Avatar"
              src={avatarUrl}
              width={48}
              height={48}
              className="w-12 h-12 rounded-full object-cover bg-surface-variant"
            />
          ) : (
            <div className="w-12 h-12 rounded-full bg-surface-variant" />
          )}
          <div>
            <p className="font-label-md text-label-md text-on-surface">{tenantName}</p>
            {status === 'lunas' && (
              <p className="font-body-sm text-body-sm text-on-surface-variant">{dueDate}</p>
            )}
            {status === 'menunggak' && (
              <p className="font-body-sm text-body-sm text-error">{lateText}</p>
            )}
          </div>
        </div>
      ) : (
        <div className="flex items-center justify-center gap-3 py-6 border-y border-outline-variant/50 border-dashed text-on-surface-variant">
          <DoorOpen size={32} className="opacity-50" />
          <p className="font-body-sm text-body-sm text-center">Unit siap disewakan</p>
        </div>
      )}

      {/* Footer */}
      <div className="flex justify-between items-center mt-auto pt-2">
        {status !== 'kosong' ? (
          <>
            <p className="font-label-md text-label-md text-on-surface">
              {price}<span className="font-body-sm text-body-sm text-on-surface-variant font-normal">/bln</span>
            </p>
            <div className="flex gap-1">
              {status === 'lunas' ? (
                <button className="p-2 text-on-surface-variant hover:text-primary hover:bg-surface-container-low rounded-lg transition-colors" title="Chat">
                  <MessageSquare size={20} />
                </button>
              ) : (
                <button className="px-3 py-1.5 bg-error/10 text-error font-label-sm text-label-sm rounded-lg hover:bg-error/20 transition-colors">
                  Tagih
                </button>
              )}
              <button className="p-2 text-on-surface-variant hover:text-primary hover:bg-surface-container-low rounded-lg transition-colors" title="Detail">
                <MoreHorizontal size={20} />
              </button>
            </div>
          </>
        ) : (
          <>
            <p className="font-label-md text-label-md text-on-surface-variant">Harga Dasar: {basePrice}</p>
            <button className="px-4 py-1.5 border border-primary text-primary font-label-sm text-label-sm rounded-lg hover:bg-primary/5 transition-colors">
              Promosikan
            </button>
          </>
        )}
      </div>
    </div>
  );
}
