import React from 'react';
import { Link } from 'react-router-dom';
import { ProductCard } from './ProductCard';
import { PRODUCTS } from '../../data/siteData';

export const FeaturedProducts: React.FC = () => {
  return (
    <section id="store" className="w-full py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#f0ece3]">
      <div className="max-w-7xl mx-auto">
        {/* Section Heading */}
        <div className="text-center mb-12 sm:mb-14">
          <h2 className="font-cinzel text-xl sm:text-2xl md:text-3xl font-normal uppercase tracking-[0.1em] text-[#8c4e50] mb-2">
            BỘ SƯU TẬP NỘI Y TÀNG HÌNH CHO NÀNG
          </h2>
        </div>

        {/* Products Grid (Top 3 on Home) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 max-w-5xl mx-auto">
          {PRODUCTS.slice(0, 3).map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}
        </div>

        {/* Bottom CTA Button navigating to /category/all-products */}
        <div className="mt-12 sm:mt-14 text-center">
          <Link
            to="/category/all-products"
            className="inline-block bg-[#c47677] hover:bg-[#a85859] text-white text-xs sm:text-[13px] font-medium tracking-[0.2em] uppercase px-8 sm:px-10 py-3.5 sm:py-4 rounded-xs shadow-xs hover:shadow-md transition-all duration-300 transform hover:-translate-y-0.5"
          >
            XEM TẤT CẢ SẢN PHẨM
          </Link>
        </div>
      </div>
    </section>
  );
};
