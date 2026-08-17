import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Mail, MapPin, Phone, Send, CheckCircle2 } from 'lucide-react';
import { TrustBadges } from '../components/home/TrustBadges';

export const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="w-full bg-[#f0ece3] min-h-screen">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
        <nav className="flex items-center space-x-2 text-xs text-[#525150] uppercase tracking-wider font-medium">
          <Link to="/" className="hover:text-[#c47677] transition-colors">
            Trang Chủ
          </Link>
          <ChevronRight size={13} className="text-[#dab1ad]" />
          <span className="text-[#151414] font-semibold">Liên Hệ</span>
        </nav>
      </div>

      {/* Header */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center pt-8 pb-12">
        <h1 className="font-cinzel text-3xl sm:text-4xl font-normal uppercase tracking-wide text-[#8c4e50] mb-3">
          LIÊN HỆ VỚI LA BÊTISE
        </h1>
        <p className="text-xs sm:text-sm text-[#525150] font-light leading-relaxed max-w-xl mx-auto">
          Đội ngũ chăm sóc khách hàng tại Paris luôn sẵn sàng giải đáp mọi thắc mắc của bạn về sản phẩm và đơn hàng.
        </p>
        <div className="w-16 h-[1.5px] bg-[#c47677] mx-auto mt-4" />
      </div>

      {/* Grid: Info + Form */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Info: 5 cols */}
          <div className="md:col-span-5 bg-white/80 p-8 rounded-xs border border-[#dab1ad]/40 shadow-xs space-y-6">
            <h2 className="font-cinzel text-lg font-bold uppercase text-[#151414]">
              Thông Tin Liên Hệ
            </h2>

            <div className="space-y-4 text-xs text-[#525150] leading-relaxed font-light">
              <div className="flex items-start space-x-3">
                <MapPin size={18} className="text-[#c47677] flex-shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-[#151414] font-semibold uppercase">Trụ sở chính</strong>
                  <span>93200 Saint-Denis, Île de France, Pháp</span>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <Mail size={18} className="text-[#c47677] flex-shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-[#151414] font-semibold uppercase">Email Hỗ Trợ</strong>
                  <a href="mailto:services@labetise.fr" className="text-[#c47677] hover:underline">
                    services@labetise.fr
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <Phone size={18} className="text-[#c47677] flex-shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-[#151414] font-semibold uppercase">Thời Gian Làm Việc</strong>
                  <span>Thứ 2 - Thứ 6: 09:00 - 18:00 (Giờ Paris)</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form: 7 cols */}
          <div className="md:col-span-7 bg-white/80 p-8 rounded-xs border border-[#dab1ad]/40 shadow-xs">
            <h2 className="font-cinzel text-lg font-bold uppercase text-[#151414] mb-4">
              Gửi Tin Nhắn Cho Chúng Tôi
            </h2>

            {submitted ? (
              <div className="bg-emerald-50 border border-emerald-500/40 p-6 rounded-xs text-emerald-900 text-center space-y-2 animate-fade-in">
                <CheckCircle2 size={32} className="text-emerald-600 mx-auto" />
                <h3 className="font-semibold text-sm">Tin nhắn đã được gửi thành công!</h3>
                <p className="text-xs text-emerald-800">
                  Cảm ơn bạn đã liên hệ. Đội ngũ La Bêtise sẽ phản hồi qua email trong vòng 24 giờ làm việc.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-medium uppercase tracking-wider text-[#151414] mb-1">
                      Họ và Tên*
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Nguyễn Thị An"
                      className="w-full bg-white border border-[#dab1ad] rounded-xs px-3.5 py-2 text-xs text-[#151414] focus:outline-hidden focus:border-[#c47677]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium uppercase tracking-wider text-[#151414] mb-1">
                      Email*
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="an.nguyen@example.com"
                      className="w-full bg-white border border-[#dab1ad] rounded-xs px-3.5 py-2 text-xs text-[#151414] focus:outline-hidden focus:border-[#c47677]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-medium uppercase tracking-wider text-[#151414] mb-1">
                    Tiêu Đề
                  </label>
                  <input
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Tư vấn kích cỡ / Đơn hàng..."
                    className="w-full bg-white border border-[#dab1ad] rounded-xs px-3.5 py-2 text-xs text-[#151414] focus:outline-hidden focus:border-[#c47677]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-medium uppercase tracking-wider text-[#151414] mb-1">
                    Nội Dung Tin Nhắn*
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Viết nội dung tin nhắn của bạn..."
                    className="w-full bg-white border border-[#dab1ad] rounded-xs p-3 text-xs text-[#151414] focus:outline-hidden focus:border-[#c47677]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#c47677] hover:bg-[#a85859] text-white py-3.5 text-xs font-semibold uppercase tracking-[0.16em] rounded-xs shadow-xs hover:shadow-md transition-all flex items-center justify-center space-x-2"
                >
                  <span>Gửi Tin Nhắn</span>
                  <Send size={14} />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      <TrustBadges />
    </div>
  );
};
