import React from 'react';

export const PhilosophySection: React.FC = () => {
  return (
    <section id="philosophy" className="w-full py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#f0ece3] overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          {/* Left Column: Brand Story & Philosophy */}
          <div className="space-y-6 text-left">
            <div>
              <p className="font-script text-3xl sm:text-4xl lg:text-5xl text-[#c47677] mb-1.5 leading-none">
                Triết Lý Của Chúng Tôi
              </p>
              <h2 className="font-cinzel text-xl sm:text-2xl lg:text-3xl font-normal uppercase tracking-wide text-[#8c4e50] leading-snug">
                Nghệ Thuật Của Sự Ẩn Mình Để Tôn Vinh Vẻ Đẹp Của Bạn
              </h2>
            </div>

            <h3 className="text-base sm:text-lg font-medium tracking-wide text-[#151414]">
              Sự Tự Do, Được Định Nghĩa Bởi Phụ Nữ
            </h3>

            <p className="text-xs sm:text-sm text-[#525150] leading-relaxed font-light">
              Trong suốt một thời gian dài, nội y luôn là một sự gò bó. Những chiếc gọng siết chặt, dây áo hằn sâu và những quy chuẩn áp đặt những gì chúng ta nên khoe ra hay giấu đi. Tại La Bêtise, chúng tôi tin rằng nét trang sức đẹp nhất của người phụ nữ chính là sự thanh thoát, tự tin tự nhiên khi nàng được tự do chuyển động.
            </p>

            <div className="pt-2">
              <a
                href="#brand"
                className="inline-block bg-[#c47677] hover:bg-[#a85859] text-white text-xs font-medium tracking-[0.2em] uppercase px-8 py-3.5 sm:py-4 rounded-xs shadow-xs hover:shadow-md transition-all duration-300 transform hover:-translate-y-0.5"
              >
                Tìm Hiểu Thêm Về Thương Hiệu ...
              </a>
            </div>
          </div>

          {/* Right Column: Editorial Photo with Layered Stamp */}
          <div className="relative flex justify-center items-center">
            {/* Main Editorial Image */}
            <div className="relative rounded-xs overflow-hidden shadow-md border border-[#dab1ad]/40 bg-white">
              <img
                src="https://static.wixstatic.com/media/6e2f03_f55ade4513d54904b8a02aaea30fa5e9~mv2.jpg/v1/crop/x_0,y_861,w_2000,h_1278/fill/w_629,h_402,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/pexels-87684773-10148788_edited.jpg"
                alt="Triết lý thương hiệu La Bêtise"
                className="w-full h-auto object-cover"
                loading="lazy"
              />
            </div>

            {/* Overlaid Stamp / Badge */}
            <div className="absolute -bottom-4 -right-2 sm:-bottom-6 sm:-right-4 w-20 sm:w-24 md:w-28 rounded-xs overflow-hidden shadow-lg border border-white bg-white">
              <img
                src="https://static.wixstatic.com/media/6e2f03_36c1ab6b610d4c9282bba939e402cea4~mv2.jpg/v1/fill/w_180,h_250,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/6e2f03_36c1ab6b610d4c9282bba939e402cea4~mv2.jpg"
                alt="Chất lượng đảm bảo La Bêtise"
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
