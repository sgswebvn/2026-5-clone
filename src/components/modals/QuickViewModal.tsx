import React, { useState } from 'react';
import { X, ShoppingBag, Check, Star, ShieldCheck, RefreshCw, Feather } from 'lucide-react';
import type { Product } from '../../data/siteData';
import { useCart } from '../../context/CartContext';

interface QuickViewModalProps {
  product: Product | null;
  onClose: () => void;
}

export const QuickViewModal: React.FC<QuickViewModalProps> = ({ product, onClose }) => {
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [isAdded, setIsAdded] = useState(false);

  if (!product) return null;

  const handleAdd = () => {
    addToCart(product, quantity);
    setIsAdded(true);
    setTimeout(() => {
      setIsAdded(false);
      onClose();
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 animate-fade-in flex items-center justify-center p-4 sm:p-6 md:p-10">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/70 backdrop-blur-xs transition-opacity"
      />

      {/* Modal Dialog */}
      <div className="relative w-full max-w-3xl bg-[#f0ece3] rounded-xs shadow-2xl border border-[#dab1ad]/60 overflow-hidden z-10 max-h-[90vh] flex flex-col md:flex-row">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 z-20 p-2 rounded-full bg-white/80 text-[#151414] hover:text-[#c47677] transition-colors shadow-sm"
        >
          <X size={20} />
        </button>

        {/* Left: Product Image */}
        <div className="w-full md:w-1/2 bg-[#fdfcfb] p-8 flex items-center justify-center border-b md:border-b-0 md:border-r border-[#dab1ad]/30">
          <img
            src={product.image}
            alt={product.title}
            className="max-h-72 sm:max-h-80 w-auto object-contain transition-transform duration-500 hover:scale-108"
          />
        </div>

        {/* Right: Details & Purchase Actions */}
        <div className="w-full md:w-1/2 p-6 sm:p-8 overflow-y-auto flex flex-col justify-between bg-[#f0ece3]">
          <div className="space-y-4">
            {/* Badge & Stars */}
            <div className="flex items-center justify-between">
              <span className="inline-block bg-white text-[#c47677] text-[11px] font-bold tracking-[0.14em] uppercase px-3 py-1 border border-[#dab1ad]/50 rounded-xs">
                {product.badge}
              </span>
              <div className="flex items-center text-amber-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} className="fill-amber-400 text-amber-400" />
                ))}
                <span className="text-xs text-[#525150] ml-1.5 font-medium">(5.0)</span>
              </div>
            </div>

            {/* Title */}
            <div>
              <h3 className="font-cinzel text-lg sm:text-xl font-bold text-[#151414] leading-snug">
                {product.title}
              </h3>
              {product.subtitle && (
                <p className="text-xs text-[#c47677] font-semibold italic mt-1">
                  {product.subtitle}
                </p>
              )}
            </div>

            {/* Price */}
            <div className="flex items-baseline space-x-3">
              <span className="font-cinzel text-xl sm:text-2xl font-bold text-[#151414]">
                €{product.salePrice.toFixed(2)}
              </span>
              <span className="text-sm text-[#767574] line-through">
                €{product.regularPrice.toFixed(2)}
              </span>
              <span className="text-[11px] uppercase tracking-wider text-emerald-700 font-semibold">
                Tiết kiệm €{(product.regularPrice - product.salePrice).toFixed(2)}
              </span>
            </div>

            <p className="text-[11px] text-[#767574] uppercase tracking-wide">
              {product.note}
            </p>

            {/* Description */}
            <p className="text-xs sm:text-sm text-[#525150] leading-relaxed">
              {product.description}
            </p>

            {/* Highlights */}
            <div className="grid grid-cols-2 gap-2 pt-2 border-t border-[#dab1ad]/30 text-[11px] text-[#151414]">
              <div className="flex items-center space-x-1.5">
                <Feather size={14} className="text-[#c47677]" />
                <span>Viền siêu mỏng tàng hình</span>
              </div>
              <div className="flex items-center space-x-1.5">
                <RefreshCw size={14} className="text-[#c47677]" />
                <span>Tái sử dụng đến 30 lần</span>
              </div>
              <div className="flex items-center space-x-1.5">
                <ShieldCheck size={14} className="text-[#c47677]" />
                <span>Silicone y tế cao cấp</span>
              </div>
            </div>
          </div>

          {/* Action Row */}
          <div className="pt-6 space-y-3">
            <div className="flex items-center space-x-3">
              <div className="flex items-center border border-[#dab1ad] rounded bg-white">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3 py-2 text-xs font-bold text-[#151414] hover:text-[#c47677]"
                >
                  -
                </button>
                <span className="px-3 py-2 text-xs font-semibold text-[#151414] min-w-[28px] text-center">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-3 py-2 text-xs font-bold text-[#151414] hover:text-[#c47677]"
                >
                  +
                </button>
              </div>

              <button
                onClick={handleAdd}
                className={`flex-1 py-3 px-6 text-xs font-semibold tracking-[0.15em] uppercase transition-all duration-300 flex items-center justify-center space-x-2 ${
                  isAdded
                    ? 'bg-emerald-700 text-white'
                    : 'bg-[#c47677] hover:bg-[#a85859] text-white shadow-md'
                }`}
              >
                {isAdded ? (
                  <>
                    <Check size={16} />
                    <span>Đã Thêm Vào Giỏ</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag size={16} />
                    <span>Thêm Vào Giỏ • €{(product.salePrice * quantity).toFixed(2)}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
