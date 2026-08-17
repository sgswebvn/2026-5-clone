import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Search, User, Menu, ChevronDown, Heart } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { NAV_LINKS } from '../../data/siteData';

interface HeaderProps {
  onOpenSearch: () => void;
  onOpenMobileMenu: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenSearch, onOpenMobileMenu }) => {
  const { totalItems, setIsCartOpen } = useCart();
  const [isPlusDropdownOpen, setIsPlusDropdownOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full bg-[#c47677] text-white shadow-xs transition-all">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex items-center justify-between h-20 sm:h-24">
          {/* Left: Brand Logo */}
          <div className="flex items-center space-x-3">
            <button
              onClick={onOpenMobileMenu}
              className="lg:hidden p-1.5 text-white hover:text-white/80 transition-colors"
              aria-label="Mở menu"
            >
              <Menu size={24} />
            </button>

            <Link to="/" className="flex flex-col items-start group">
              <span className="font-script text-3xl sm:text-4xl lg:text-[42px] tracking-wide text-white leading-none">
                La Bêtise
              </span>
              <span className="text-[9px] sm:text-[10px] uppercase tracking-[0.25em] text-white/90 font-light mt-0.5 pl-1">
                Hoàn Toàn Kín Đáo
              </span>
            </Link>
          </div>

          {/* Center: Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-6 xl:space-x-8">
            {NAV_LINKS.map((link, idx) => (
              <Link
                key={idx}
                to={link.href}
                className="text-[12px] xl:text-[13px] tracking-[0.14em] uppercase font-medium text-white hover:text-white/80 transition-colors"
              >
                {link.label}
              </Link>
            ))}

            {/* PLUS / XEM THÊM Dropdown */}
            <div className="relative">
              <button
                onClick={() => setIsPlusDropdownOpen(!isPlusDropdownOpen)}
                className="flex items-center space-x-1 text-[12px] xl:text-[13px] tracking-[0.14em] uppercase font-medium text-white hover:text-white/80 transition-colors py-1"
              >
                <span>XEM THÊM</span>
                <ChevronDown size={13} className={`transition-transform duration-200 ${isPlusDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              {isPlusDropdownOpen && (
                <div className="absolute left-0 mt-2 w-52 bg-white border border-[#dab1ad]/50 rounded-xs shadow-xl py-2 z-50 animate-fade-in text-[#151414]">
                  <Link
                    to="/contact"
                    onClick={() => setIsPlusDropdownOpen(false)}
                    className="block px-4 py-2 text-xs tracking-wider uppercase hover:bg-[#f0ece3] hover:text-[#c47677] transition-colors"
                  >
                    Liên Hệ
                  </Link>
                  <Link
                    to="/faqs"
                    onClick={() => setIsPlusDropdownOpen(false)}
                    className="block px-4 py-2 text-xs tracking-wider uppercase hover:bg-[#f0ece3] hover:text-[#c47677] transition-colors"
                  >
                    Hỏi Đáp (FAQ)
                  </Link>
                  <Link
                    to="/category/all-products"
                    onClick={() => setIsPlusDropdownOpen(false)}
                    className="block px-4 py-2 text-xs tracking-wider uppercase hover:bg-[#f0ece3] hover:text-[#c47677] transition-colors"
                  >
                    Hướng Dẫn Chọn Size
                  </Link>
                </div>
              )}
            </div>
          </nav>

          {/* Right Action Tools: Search, Account, Wishlist, Cart */}
          <div className="flex items-center space-x-3 sm:space-x-4">
            {/* Search Trigger */}
            <button
              onClick={onOpenSearch}
              className="p-2 text-white hover:text-white/80 transition-colors"
              aria-label="Tìm kiếm"
            >
              <Search size={19} />
            </button>

            {/* User Account Login */}
            <button
              onClick={() => alert("Đăng Nhập / Tài Khoản Khách Hàng - La Bêtise")}
              className="p-2 text-white hover:text-white/80 transition-colors flex items-center justify-center"
              aria-label="Tài khoản"
            >
              <div className="w-7 h-7 rounded-full border border-white flex items-center justify-center">
                <User size={15} />
              </div>
            </button>

            {/* Wishlist Heart */}
            <button
              onClick={() => alert("Danh sách yêu thích của bạn trống")}
              className="hidden sm:block p-2 text-white hover:text-white/80 transition-colors"
              aria-label="Yêu thích"
            >
              <Heart size={19} />
            </button>

            {/* Cart Icon & Badge */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 text-white hover:text-white/80 transition-colors group"
              aria-label="Xem giỏ hàng"
            >
              <ShoppingBag size={21} className="transition-transform group-hover:scale-105" />
              {totalItems > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-white text-[#c47677] text-[10px] font-bold w-4.5 h-4.5 rounded-full flex items-center justify-center shadow-xs">
                  {totalItems}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
