import React, { ReactNode } from 'react';

export type StatVariant = 'total' | 'lunas' | 'menunggak' | 'kosong';

interface StatBentoCardProps {
  title: string;
  value: string | number;
  unit: string;
  variant: StatVariant;
  icon?: ReactNode;
}

export default function StatBentoCard({ title, value, unit, variant, icon }: StatBentoCardProps) {
  let borderClass = 'border-outline-variant';
  let dotClass = '';
  let unitClass = 'text-on-surface-variant';

  switch (variant) {
    case 'lunas':
      borderClass = 'border-outline-variant border-l-4 border-l-primary-container';
      dotClass = 'bg-primary-container';
      break;
    case 'menunggak':
      borderClass = 'border-outline-variant border-l-4 border-l-error';
      dotClass = 'bg-error';
      unitClass = 'text-error';
      break;
    case 'kosong':
      borderClass = 'border-outline-variant border-l-4 border-l-outline';
      dotClass = 'bg-outline';
      break;
    case 'total':
    default:
      borderClass = 'border-outline-variant';
      break;
  }

  return (
    <div className={`bg-surface-container-lowest p-md rounded-xl flex flex-col justify-between border shadow-sm ${borderClass}`}>
      <span className="font-label-sm text-label-sm text-on-surface-variant mb-sm flex items-center gap-2">
        {variant === 'total' && icon ? icon : (
           variant !== 'total' && <span className={`w-2 h-2 rounded-full ${dotClass}`}></span>
        )}
        {title}
      </span>
      <div className="flex items-baseline gap-2">
        <span className="font-h1 text-h1 text-on-surface">{value}</span>
        <span className={`font-body-sm text-body-sm ${unitClass}`}>{unit}</span>
      </div>
    </div>
  );
}
