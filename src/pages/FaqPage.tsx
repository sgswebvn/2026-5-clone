import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, ChevronDown, ChevronUp } from 'lucide-react';
import { TrustBadges } from '../components/home/TrustBadges';

export const FaqPage: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: "Miếng dán ngực La Bêtise có thể tái sử dụng bao nhiêu lần?",
      a: "Với chất liệu silicone y tế cao cấp, miếng dán ngực La Bêtise có thể tái sử dụng lên đến 30 lần nếu bạn tuân thủ đúng quy trình rửa bằng nước ấm, xà phòng dịu nhẹ và để khô tự nhiên sau mỗi lần dùng."
    },
    {
      q: "Sản phẩm có phù hợp với người có cúp ngực lớn (C, D, E) không?",
      a: "Hoàn toàn phù hợp! Dòng sản phẩm AIRLight La Bêtise được thiết kế cấu trúc vòm nâng đặc biệt, đã được kiểm nghiệm hiệu quả và khuyên dùng cho các kích cỡ cúp ngực lên đến size E."
    },
    {
      q: "Miếng dán có bị rơi khi ra mồ hôi hoặc vận động mạnh không?",
      a: "Keo dán sinh học y tế của La Bêtise có khả năng chống thấm nước và mồ hôi vượt trội. Chỉ cần đảm bảo da của bạn sạch và khô ráo hoàn toàn (không thoa kem hay dầu) trước khi dán, sản phẩm sẽ bám dính chắc chắn suốt cả ngày."
    },
    {
      q: "Chính sách giao hàng và đổi trả như thế nào?",
      a: "Chúng tôi miễn phí giao hàng tiêu chuẩn cho tất cả đơn hàng từ 50€. Đối với các đơn hàng cần đổi trả, chúng tôi hỗ trợ đổi trả trong vòng 14 ngày đối với sản phẩm còn nguyên bao bì và tem niêm phong vệ sinh."
    },
    {
      q: "Làm thế nào để chọn đúng kích cỡ?",
      a: "Miếng dán của chúng tôi có kích thước chuẩn đường kính 8cm với viền vuốt mỏng 0.2mm, được thiết kế để che phủ và nâng đỡ tối ưu cho mọi kích cỡ cúp ngực từ A đến E."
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
          <span className="text-[#151414] font-semibold">Câu Hỏi Thường Gặp</span>
        </nav>
      </div>

      {/* Hero */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center pt-8 pb-12">
        <h1 className="font-cinzel text-3xl sm:text-4xl font-normal uppercase tracking-wide text-[#8c4e50] mb-3">
          CÂU HỎI THƯỜNG GẶP (FAQ)
        </h1>
        <p className="text-xs sm:text-sm text-[#525150] font-light leading-relaxed max-w-xl mx-auto">
          Tổng hợp tất cả các thắc mắc phổ biến nhất về cách sử dụng, kích cỡ, độ bám dính và chính sách giao hàng của La Bêtise.
        </p>
        <div className="w-16 h-[1.5px] bg-[#c47677] mx-auto mt-4" />
      </div>

      {/* Accordion FAQ List */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 space-y-4">
        {faqs.map((faq, idx) => (
          <div
            key={idx}
            className="bg-white/85 rounded-xs border border-[#dab1ad]/40 overflow-hidden shadow-2xs"
          >
            <button
              onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
              className="w-full flex items-center justify-between p-5 text-left transition-colors hover:bg-white"
            >
              <span className="font-cinzel text-sm sm:text-base font-semibold text-[#151414] pr-4">
                {faq.q}
              </span>
              {openIndex === idx ? (
                <ChevronUp size={18} className="text-[#c47677] flex-shrink-0" />
              ) : (
                <ChevronDown size={18} className="text-[#525150] flex-shrink-0" />
              )}
            </button>

            {openIndex === idx && (
              <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-[#525150] leading-relaxed font-light border-t border-[#dab1ad]/20">
                {faq.a}
              </div>
            )}
          </div>
        ))}
      </div>

      <TrustBadges />
    </div>
  );
};
