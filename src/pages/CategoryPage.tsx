import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, SlidersHorizontal, ArrowUpDown } from 'lucide-react';
import { PRODUCTS } from '../data/siteData';
import { ProductCard } from '../components/home/ProductCard';
import { TrustBadges } from '../components/home/TrustBadges';

export const CategoryPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('recommended');

  const filteredAndSortedProducts = useMemo(() => {
    let result = [...PRODUCTS];

    if (selectedCategory === 'combo') {
      result = result.filter(p => p.category === 'combo');
    } else if (selectedCategory === 'nipple-covers') {
      result = result.filter(p => p.category === 'nipple-covers');
    }

    if (sortBy === 'price-low') {
      result.sort((a, b) => a.salePrice - b.salePrice);
    } else if (sortBy === 'price-high') {
      result.sort((a, b) => b.salePrice - a.salePrice);
    } else if (sortBy === 'name') {
      result.sort((a, b) => a.title.localeCompare(b.title));
    }

    return result;
  }, [selectedCategory, sortBy]);

  return (
    <div className="w-full bg-[#f0ece3] min-h-screen">
      {/* Breadcrumb Row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
        <nav className="flex items-center space-x-2 text-xs text-[#525150] uppercase tracking-wider font-medium">
          <Link to="/" className="hover:text-[#c47677] transition-colors">
            Trang Chủ
          </Link>
          <ChevronRight size={13} className="text-[#dab1ad]" />
          <span className="text-[#151414] font-semibold">Tất Cả Sản Phẩm</span>
        </nav>
      </div>

      {/* Category Header Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-10 text-center">
        <h1 className="font-cinzel text-3xl sm:text-4xl md:text-5xl font-normal uppercase tracking-[0.08em] text-[#8c4e50] mb-3">
          TẤT CẢ SẢN PHẨM
        </h1>
        <p className="text-xs sm:text-sm text-[#525150] max-w-2xl mx-auto font-light leading-relaxed">
          Khám phá bộ sưu tập miếng dán ngực và nội y tàng hình cao cấp từ La Bêtise Paris. Tự do diện mọi trang phục hở lưng và cắt xẻ táo bạo nhất.
        </p>
        <div className="w-16 h-[1.5px] bg-[#c47677] mx-auto mt-4" />
      </div>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        {/* Filters & Sorter Bar */}
        <div className="bg-white/80 border border-[#dab1ad]/40 rounded-xs p-4 sm:p-5 mb-10 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-2xs">
          {/* Category Pills */}
          <div className="flex items-center space-x-2 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#151414] flex items-center mr-1 flex-shrink-0">
              <SlidersHorizontal size={14} className="mr-1.5 text-[#c47677]" /> Lọc theo:
            </span>
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-3.5 py-1.5 rounded-xs text-xs font-medium uppercase tracking-wider transition-all ${
                selectedCategory === 'all'
                  ? 'bg-[#c47677] text-white shadow-2xs'
                  : 'bg-[#f0ece3] text-[#151414] hover:bg-[#dab1ad]/40'
              }`}
            >
              Tất Cả ({PRODUCTS.length})
            </button>
            <button
              onClick={() => setSelectedCategory('combo')}
              className={`px-3.5 py-1.5 rounded-xs text-xs font-medium uppercase tracking-wider transition-all ${
                selectedCategory === 'combo'
                  ? 'bg-[#c47677] text-white shadow-2xs'
                  : 'bg-[#f0ece3] text-[#151414] hover:bg-[#dab1ad]/40'
              }`}
            >
              Gói Tiết Kiệm
            </button>
            <button
              onClick={() => setSelectedCategory('nipple-covers')}
              className={`px-3.5 py-1.5 rounded-xs text-xs font-medium uppercase tracking-wider transition-all ${
                selectedCategory === 'nipple-covers'
                  ? 'bg-[#c47677] text-white shadow-2xs'
                  : 'bg-[#f0ece3] text-[#151414] hover:bg-[#dab1ad]/40'
              }`}
            >
              Miếng Dán Silicone
            </button>
          </div>

          {/* Sorter */}
          <div className="flex items-center space-x-2 w-full sm:w-auto justify-end">
            <span className="text-xs text-[#525150] flex items-center flex-shrink-0">
              <ArrowUpDown size={13} className="mr-1 text-[#c47677]" /> Sắp xếp:
            </span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-[#f0ece3] border border-[#dab1ad] rounded-xs px-3 py-1.5 text-xs text-[#151414] focus:outline-hidden focus:border-[#c47677] cursor-pointer"
            >
              <option value="recommended">Đề xuất nổi bật</option>
              <option value="price-low">Giá: Thấp đến Cao</option>
              <option value="price-high">Giá: Cao đến Thấp</option>
              <option value="name">Tên sản phẩm A-Z</option>
            </select>
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {filteredAndSortedProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}
        </div>
      </div>

      {/* Trust Badges */}
      <TrustBadges />
    </div>
  );
};
