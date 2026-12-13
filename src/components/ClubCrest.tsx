import React from 'react';
import { CLUB_CREST_IMAGE } from '../data/mockData';

interface ClubCrestProps {
  className?: string;
  size?: number;
}

export const ClubCrest: React.FC<ClubCrestProps> = ({ className = '', size = 40 }) => {
  return (
    <div
      style={{ width: size, height: size }}
      className={`rounded-full overflow-hidden bg-[#121216] border border-[#D4AF37]/50 shrink-0 shadow-md flex items-center justify-center ${className}`}
    >
      <img
        src={CLUB_CREST_IMAGE}
        alt="Bezbets FC Official Club Crest"
        referrerPolicy="no-referrer"
        className="w-full h-full object-cover scale-105"
      />
    </div>
  );
};
