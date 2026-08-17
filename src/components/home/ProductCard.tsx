import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Check } from 'lucide-react';
import type { Product } from '../../data/siteData';
import { useCart } from '../../context/CartContext';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();
  const [isAdded, setIsAdded] = useState(false);
  const navigate = useNavigate();

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 1500);
  };

  return (
    <div
      onClick={() => navigate(`/product/${product.id}`)}
      className="group bg-white rounded-xs border border-[#dab1ad]/40 overflow-hidden shadow-2xs hover:shadow-lg transition-all duration-300 flex flex-col cursor-pointer"
    >
      {/* Badge & Product Image */}
      <div className="relative w-full pt-[100%] bg-white overflow-hidden">
        {/* Badge */}
        <div className="absolute top-3 left-3 z-10">
          <span className="inline-block bg-[#f0ece3] text-[#151414] text-[10px] font-semibold tracking-[0.12em] uppercase px-2.5 py-1 border border-[#dab1ad]/60 rounded-xs shadow-2xs">
            {product.badge}
          </span>
        </div>

        {/* Product Image */}
        <img
          src={product.image}
          alt={product.title}
          className="absolute inset-0 w-full h-full object-contain p-6 transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
      </div>

      {/* Product Information */}
      <div className="p-5 flex-1 flex flex-col justify-between text-center bg-white border-t border-[#dab1ad]/20">
        <div>
          {product.subtitle && (
            <p className="text-[12px] font-medium text-[#c47677] tracking-wide mb-1 italic">
              {product.subtitle}
            </p>
          )}

          <h3 className="text-[13px] sm:text-[14px] font-medium text-[#151414] line-clamp-2 leading-snug tracking-wide mb-2.5 min-h-[38px] group-hover:text-[#c47677] transition-colors">
            <Link to={`/product/${product.id}`}>{product.title}</Link>
          </h3>

          {/* Pricing */}
          <div className="flex items-center justify-center space-x-2 text-xs sm:text-[13px] mb-1">
            <span className="text-[#767574] line-through">
              €{product.regularPrice.toFixed(2)}
            </span>
            <span className="font-bold text-[#151414]">
              €{product.salePrice.toFixed(2)}
            </span>
          </div>

          <p className="text-[10px] text-[#767574] tracking-wide mb-4 uppercase">
            {product.note}
          </p>
        </div>

        {/* Add to Cart Button */}
        <button
          onClick={handleAdd}
          className={`w-full py-2.5 px-4 text-xs font-semibold tracking-[0.14em] uppercase transition-all duration-200 flex items-center justify-center space-x-1.5 ${
            isAdded
              ? 'bg-emerald-700 text-white'
              : 'bg-[#c47677] hover:bg-[#a85859] text-white shadow-2xs'
          }`}
        >
          {isAdded ? (
            <>
              <Check size={14} />
              <span>Đã Thêm !</span>
            </>
          ) : (
            <span>Thêm Vào Giỏ Hàng</span>
          )}
        </button>
      </div>
    </div>
  );
};
