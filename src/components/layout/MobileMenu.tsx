import React from 'react';
import { Link } from 'react-router-dom';
import { X, Search, ShoppingBag } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { NAV_LINKS } from '../../data/siteData';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenSearch: () => void;
}

export const MobileMenu: React.FC<MobileMenuProps> = ({ isOpen, onClose, onOpenSearch }) => {
  const { setIsCartOpen, totalItems } = useCart();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 md:hidden animate-fade-in">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
      />

      {/* Slide-out Menu */}
      <div className="fixed inset-y-0 left-0 max-w-xs w-full bg-[#f0ece3] shadow-2xl flex flex-col z-10">
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-[#dab1ad]/40">
          <Link to="/" onClick={onClose} className="flex flex-col">
            <span className="font-script text-3xl text-[#c47677] leading-none">
              La Bêtise
            </span>
            <span className="text-[9px] uppercase tracking-[0.2em] text-[#525150] font-light mt-0.5">
              Hoàn Toàn Kín Đáo
            </span>
          </Link>
          <button
            onClick={onClose}
            className="p-1.5 text-[#151414] hover:text-[#c47677] transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        {/* Search Quick Action */}
        <div className="p-4 bg-white/40 border-b border-[#dab1ad]/30">
          <button
            onClick={() => {
              onClose();
              onOpenSearch();
            }}
            className="w-full flex items-center justify-center space-x-2 py-2 px-4 rounded bg-white border border-[#dab1ad]/60 text-xs font-semibold uppercase tracking-wider text-[#151414]"
          >
            <Search size={14} className="text-[#c47677]" />
            <span>Tìm kiếm sản phẩm</span>
          </button>
        </div>

        {/* Nav Links */}
        <nav className="flex-1 overflow-y-auto py-6 px-6 space-y-3">
          {NAV_LINKS.map((link, idx) => (
            <Link
              key={idx}
              to={link.href}
              onClick={onClose}
              className="block text-xs tracking-[0.16em] uppercase font-semibold text-[#151414] hover:text-[#c47677] py-2.5 border-b border-[#dab1ad]/20 transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <Link
            to="/contact"
            onClick={onClose}
            className="block text-xs tracking-[0.16em] uppercase font-semibold text-[#151414] hover:text-[#c47677] py-2.5 border-b border-[#dab1ad]/20 transition-colors"
          >
            LIÊN HỆ
          </Link>
          <Link
            to="/faqs"
            onClick={onClose}
            className="block text-xs tracking-[0.16em] uppercase font-semibold text-[#151414] hover:text-[#c47677] py-2.5 border-b border-[#dab1ad]/20 transition-colors"
          >
            HỎI ĐÁP (FAQ)
          </Link>
        </nav>

        {/* Footer Actions */}
        <div className="p-6 border-t border-[#dab1ad]/40 space-y-3 bg-white/30">
          <button
            onClick={() => {
              onClose();
              setIsCartOpen(true);
            }}
            className="w-full btn-luxury-rose py-3 flex items-center justify-center space-x-2 text-xs"
          >
            <ShoppingBag size={16} />
            <span>Xem Giỏ Hàng ({totalItems})</span>
          </button>

          <div className="text-center pt-2">
            <p className="text-[11px] uppercase tracking-widest text-[#525150]">
              La Bêtise • Paris, France
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
