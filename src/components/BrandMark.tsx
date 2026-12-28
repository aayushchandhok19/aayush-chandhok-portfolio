import React from 'react';
import { PERSONAL_INFO } from '../data/profile';

interface BrandMarkProps {
  compact?: boolean;
}

export const BrandMark: React.FC<BrandMarkProps> = ({ compact = false }) => {
  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <span
        aria-hidden="true"
        className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-[#0F1F3D] font-display text-xs font-bold tracking-tight text-white dark:bg-[#1E3A8A] dark:text-slate-50"
      >
        {PERSONAL_INFO.initials}
      </span>
      {!compact && (
        <span className="font-display text-[15px] font-bold tracking-tight text-[#0B1526] dark:text-slate-50">
          {PERSONAL_INFO.fullName}
        </span>
      )}
    </span>
  );
};
