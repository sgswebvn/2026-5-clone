import React from 'react';
import { TRUST_ITEMS } from '../../data/siteData';

export const TrustBadges: React.FC = () => {
  return (
    <section className="w-full py-10 sm:py-14 bg-[#c47677] text-[#f0ece3] border-t border-white/20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-6 items-center">
          {TRUST_ITEMS.map((item) => (
            <div
              key={item.id}
              className="flex flex-col items-center text-center p-3"
            >
              {/* Icon */}
              <div className="h-16 w-16 mb-3 flex items-center justify-center">
                <img
                  src={item.icon}
                  alt={item.title}
                  className="max-h-full max-w-full object-contain"
                  loading="lazy"
                />
              </div>

              {/* Title */}
              <h3 className="font-cinzel text-[11px] sm:text-[12px] font-semibold tracking-[0.08em] uppercase text-[#f0ece3] leading-snug">
                {item.title}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
