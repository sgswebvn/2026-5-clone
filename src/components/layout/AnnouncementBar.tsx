import React from 'react';
import { ANNOUNCEMENT_TEXT } from '../../data/siteData';

export const AnnouncementBar: React.FC = () => {
  return (
    <div className="w-full bg-[#f0ece3] border-b border-[#dab1ad]/30 py-2 sm:py-2.5 px-4 text-center">
      <p className="text-[11px] sm:text-[12px] tracking-[0.2em] uppercase text-[#151414] font-medium font-cinzel">
        {ANNOUNCEMENT_TEXT}
      </p>
    </div>
  );
};
