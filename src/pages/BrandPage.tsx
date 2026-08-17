import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Heart, Feather, ShieldCheck } from 'lucide-react';
import { TrustBadges } from '../components/home/TrustBadges';

export const BrandPage: React.FC = () => {
  return (
    <div className="w-full bg-[#f0ece3] min-h-screen">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
        <nav className="flex items-center space-x-2 text-xs text-[#525150] uppercase tracking-wider font-medium">
          <Link to="/" className="hover:text-[#c47677] transition-colors">
            Trang Chủ
          </Link>
          <ChevronRight size={13} className="text-[#dab1ad]" />
          <span className="text-[#151414] font-semibold">Thương Hiệu</span>
        </nav>
      </div>

      {/* Main Brand Hero */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center pt-8 pb-16">
        <p className="font-script text-4xl sm:text-5xl lg:text-6xl text-[#c47677] mb-3">
          La Marque
        </p>
        <h1 className="font-cinzel text-2xl sm:text-4xl font-normal uppercase tracking-wide text-[#8c4e50] mb-6">
          VẺ ĐẸP NỮ TÍNH TRÊN HẾT • TỰ DO VÀ KÍN ĐÁO
        </h1>
        <p className="text-sm sm:text-base text-[#525150] font-light leading-relaxed">
          Được sinh ra tại kinh đô thời trang Paris, La Bêtise là biểu tượng cho cuộc cách mạng giải phóng phụ nữ khỏi những chiếc áo lót gọng siết chặt và dây đai gò bó. Chúng tôi tạo ra các sản phẩm nội y tàng hình cao cấp nhất để phụ nữ tự tin thể hiện vẻ đẹp của chính mình.
        </p>
        <div className="w-20 h-[1.5px] bg-[#c47677] mx-auto mt-6" />
      </div>

      {/* Magazine Editorial Section */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center bg-white/80 p-8 sm:p-12 rounded-xs border border-[#dab1ad]/40 shadow-xs mb-14">
          <div className="space-y-4 text-left">
            <h2 className="font-cinzel text-xl sm:text-2xl font-bold uppercase text-[#8c4e50]">
              Tinh Hoa Thủ Công & Thiết Kế Pháp
            </h2>
            <p className="text-xs sm:text-sm text-[#525150] leading-relaxed font-light">
              Mỗi miếng dán ngực La Bêtise được nghiên cứu qua hàng trăm giờ thử nghiệm lâm sàng cùng các chuyên gia da liễu hàng đầu tại Pháp. Chúng tôi sử dụng chất liệu silicone y tế tinh khiết 100% không chứa latex, đạt tiêu chuẩn khắt khe nhất của Liên minh Châu Âu.
            </p>
            <div className="pt-2 flex flex-col space-y-2 text-xs text-[#151414]">
              <div className="flex items-center space-x-2">
                <Feather size={16} className="text-[#c47677]" />
                <span>Độ mỏng tàng hình 0.2mm tiệp màu da tự nhiên</span>
              </div>
              <div className="flex items-center space-x-2">
                <ShieldCheck size={16} className="text-[#c47677]" />
                <span>Không gây kích ứng da, an toàn tuyệt đối</span>
              </div>
              <div className="flex items-center space-x-2">
                <Heart size={16} className="text-[#c47677]" />
                <span>Thiết kế tôn vinh sự thoải mái của phái đẹp</span>
              </div>
            </div>
          </div>

          <div className="rounded-xs overflow-hidden shadow-lg border border-[#dab1ad]/40">
            <img
              src="https://static.wixstatic.com/media/6e2f03_f55ade4513d54904b8a02aaea30fa5e9~mv2.jpg/v1/crop/x_0,y_861,w_2000,h_1278/fill/w_800,h_512,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/pexels-87684773-10148788_edited.jpg"
              alt="La Bêtise Brand Heritage"
              className="w-full h-auto object-cover"
            />
          </div>
        </div>

        {/* CTA to Store */}
        <div className="text-center">
          <Link
            to="/category/all-products"
            className="inline-block bg-[#c47677] hover:bg-[#a85859] text-white text-xs font-semibold tracking-[0.2em] uppercase px-10 py-4 rounded-xs shadow-xs hover:shadow-md transition-all"
          >
            KHÁM PHÁ CỬA HÀNG
          </Link>
        </div>
      </div>

      <TrustBadges />
    </div>
  );
};
