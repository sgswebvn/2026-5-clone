import React from 'react';

export const HeroSection: React.FC = () => {
  return (
    <section className="w-full bg-[#f2ded9]">
      <div className="grid grid-cols-1 md:grid-cols-2 min-h-[460px] sm:min-h-[520px] lg:min-h-[580px]">
        {/* Left Column: Soft Pink Background with Title & CTA */}
        <div className="flex flex-col items-center justify-center text-center p-8 sm:p-12 lg:p-16 bg-[#f2ded9]">
          <h1 className="font-cinzel text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-normal tracking-[0.08em] uppercase text-[#8c4e50] mb-8 leading-snug">
            KHÁM PHÁ CÁC ƯU ĐÃI
          </h1>

          <a
            href="#store"
            className="inline-block bg-[#c47677] hover:bg-[#a85859] text-white text-xs sm:text-[13px] font-medium tracking-[0.2em] uppercase px-8 sm:px-10 py-3.5 sm:py-4 rounded-xs shadow-xs hover:shadow-md transition-all duration-300 transform hover:-translate-y-0.5"
          >
            KHÁM PHÁ SẢN PHẨM
          </a>
        </div>

        {/* Right Column: Hero Image of Women with Product */}
        <div className="relative w-full h-[360px] md:h-auto min-h-[360px] overflow-hidden bg-[#f0ece3]">
          <img
            src="https://static.wixstatic.com/media/6e2f03_1af3932cc9d94d218e941d5c10e65365~mv2.jpg/v1/fill/w_1000,h_800,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/6e2f03_1af3932cc9d94d218e941d5c10e65365~mv2.jpg"
            alt="La Bêtise - Khám phá các ưu đãi"
            className="w-full h-full object-cover object-center"
          />
        </div>
      </div>
    </section>
  );
};
