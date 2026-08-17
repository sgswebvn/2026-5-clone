import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, Mail, MapPin } from 'lucide-react';
import { NewsletterForm } from '../home/NewsletterForm';
import { FOOTER_LINKS_COL1, FOOTER_LINKS_COL2 } from '../../data/siteData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="contact" className="w-full bg-[#c47677] text-[#f0ece3] pt-14 pb-10 px-4 sm:px-6 lg:px-10 border-t border-white/20">
      <div className="max-w-6xl mx-auto">
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 pb-12 border-b border-white/20">
          {/* Column 1: Brand & Newsletter Form (5 cols) */}
          <div className="lg:col-span-5 space-y-4 pr-0 lg:pr-6">
            <Link to="/" className="flex flex-col items-start mb-4">
              <span className="font-script text-3xl sm:text-4xl text-[#f0ece3] leading-none">
                La Bêtise
              </span>
              <span className="text-[9px] uppercase tracking-[0.25em] text-[#f0ece3]/80 font-light mt-0.5 pl-1">
                Hoàn Toàn Kín Đáo
              </span>
            </Link>
            <NewsletterForm />
          </div>

          {/* Column 2: Navigation Links 1 (2 cols) */}
          <div className="lg:col-span-2 space-y-2.5">
            <h4 className="font-cinzel text-xs font-semibold uppercase tracking-[0.14em] text-[#f0ece3] mb-3">
              Thương Hiệu
            </h4>
            <ul className="space-y-2">
              {FOOTER_LINKS_COL1.map((link, idx) => (
                <li key={idx}>
                  <Link
                    to={link.href}
                    className="text-xs text-[#f0ece3]/80 hover:text-white transition-colors tracking-wide"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Navigation Links 2 / Policies (2 cols) */}
          <div className="lg:col-span-2 space-y-2.5">
            <h4 className="font-cinzel text-xs font-semibold uppercase tracking-[0.14em] text-[#f0ece3] mb-3">
              Chính Sách
            </h4>
            <ul className="space-y-2">
              {FOOTER_LINKS_COL2.map((link, idx) => (
                <li key={idx}>
                  <Link
                    to={link.href}
                    className="text-xs text-[#f0ece3]/80 hover:text-white transition-colors tracking-wide"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Location & Contact Info (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-cinzel text-xs font-semibold uppercase tracking-[0.14em] text-[#f0ece3] mb-3">
              ​Khu Vực Île de France
            </h4>
            
            <div className="space-y-1.5 text-xs text-[#f0ece3]/85 leading-relaxed font-light">
              <p className="flex items-center space-x-1.5 uppercase">
                <MapPin size={13} className="text-[#f0ece3] flex-shrink-0" />
                <span>93200 saint-denis, pháp</span>
              </p>
              <p className="pt-1.5">
                <a
                  href="mailto:services@labetise.fr"
                  className="flex items-center space-x-1.5 text-[#f0ece3] hover:underline transition-colors"
                >
                  <Mail size={13} className="text-[#f0ece3] flex-shrink-0" />
                  <span>Địa chỉ Email: services@labetise.fr</span>
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <p className="text-[11px] text-[#f0ece3]/80 tracking-wider">
            (c) Bản quyền 2026 La Bêtise. Mọi quyền được bảo lưu
          </p>

          <button
            onClick={scrollToTop}
            className="flex items-center space-x-1 text-xs text-[#f0ece3] hover:text-white transition-colors tracking-widest uppercase font-medium group"
          >
            <span>Lên đầu trang</span>
            <ArrowUp size={13} className="transition-transform group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
