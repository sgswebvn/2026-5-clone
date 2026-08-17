import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Sparkles, Droplets, Wind, ShieldCheck } from 'lucide-react';
import { TrustBadges } from '../components/home/TrustBadges';

export const UsageCarePage: React.FC = () => {
  const steps = [
    {
      number: "01",
      icon: <Sparkles className="text-[#c47677]" size={24} />,
      title: "Chuẩn Bị Làn Da",
      desc: "Đảm bảo vùng da ngực sạch sẽ và khô ráo hoàn toàn trước khi dán. Không thoa kem dưỡng ẩm, dầu dưỡng thể, nước hoa hoặc phấn trước khi sử dụng vì dầu sẽ làm giảm độ dính của keo."
    },
    {
      number: "02",
      icon: <ShieldCheck className="text-[#c47677]" size={24} />,
      title: "Cách Dán Kín Đáo",
      desc: "Bóc lớp màng bảo vệ trong suốt. Đặt tâm miếng dán lên vị trí chính giữa và nhẹ nhàng vuốt phẳng dần ra các mép viền để miếng dán ôm khít tự nhiên vào da mà không để lại bọt khí."
    },
    {
      number: "03",
      icon: <Droplets className="text-[#c47677]" size={24} />,
      title: "Vệ Sinh Dễ Dàng",
      desc: "Sau khi sử dụng, gỡ nhẹ nhàng từ mép ngoài. Rửa sạch bằng nước ấm và một lượng nhỏ xà phòng dịu nhẹ (hoặc sữa tắm không chứa dầu). Dùng đầu ngón tay xoa tròn nhẹ để làm sạch bụi bẩn."
    },
    {
      number: "04",
      icon: <Wind className="text-[#c47677]" size={24} />,
      title: "Làm Khô & Tái Sử Dụng Đến 30 Lần",
      desc: "Để miếng dán tự khô tự nhiên trên mặt phẳng nơi khô ráo, tránh ánh nắng trực tiếp hoặc nhiệt độ cao. Khi khô hoàn toàn, keo dán sẽ tự phục hồi độ bám dính như mới. Dán lại màng bảo vệ và cất vào hộp."
    }
  ];

  return (
    <div className="w-full bg-[#f0ece3] min-h-screen">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
        <nav className="flex items-center space-x-2 text-xs text-[#525150] uppercase tracking-wider font-medium">
          <Link to="/" className="hover:text-[#c47677] transition-colors">
            Trang Chủ
          </Link>
          <ChevronRight size={13} className="text-[#dab1ad]" />
          <span className="text-[#151414] font-semibold">Sử Dụng & Bảo Quản</span>
        </nav>
      </div>

      {/* Hero */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center pt-8 pb-14">
        <h1 className="font-cinzel text-3xl sm:text-4xl font-normal uppercase tracking-wide text-[#8c4e50] mb-3">
          HƯỚNG DẪN SỬ DỤNG & BẢO QUẢN
        </h1>
        <p className="text-xs sm:text-sm text-[#525150] font-light leading-relaxed max-w-xl mx-auto">
          Quy trình 4 bước đơn giản giúp bạn bảo quản và kéo dài tuổi thọ miếng dán ngực La Bêtise lên đến 30 lần sử dụng bền bỉ.
        </p>
        <div className="w-16 h-[1.5px] bg-[#c47677] mx-auto mt-4" />
      </div>

      {/* 4 Steps Grid */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {steps.map((s, idx) => (
            <div
              key={idx}
              className="bg-white/80 p-8 rounded-xs border border-[#dab1ad]/40 shadow-xs relative overflow-hidden"
            >
              <span className="absolute top-4 right-6 font-cinzel text-4xl font-bold text-[#dab1ad]/30">
                {s.number}
              </span>
              <div className="mb-4">{s.icon}</div>
              <h3 className="font-cinzel text-lg font-bold text-[#151414] mb-2 uppercase">
                {s.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#525150] leading-relaxed font-light">
                {s.desc}
              </p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <Link
            to="/category/all-products"
            className="inline-block bg-[#c47677] hover:bg-[#a85859] text-white text-xs font-semibold tracking-[0.2em] uppercase px-10 py-4 rounded-xs shadow-xs hover:shadow-md transition-all"
          >
            MUA SẢN PHẨM NGAY
          </Link>
        </div>
      </div>

      <TrustBadges />
    </div>
  );
};
