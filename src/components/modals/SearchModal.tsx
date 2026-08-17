import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X, ShoppingBag } from 'lucide-react';
import { PRODUCTS, type Product } from '../../data/siteData';
import { useCart } from '../../context/CartContext';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const { addToCart } = useCart();
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const filteredProducts = PRODUCTS.filter(
    (p) =>
      p.title.toLowerCase().includes(query.toLowerCase()) ||
      p.badge.toLowerCase().includes(query.toLowerCase()) ||
      p.description.toLowerCase().includes(query.toLowerCase())
  );

  const handleSelectProduct = (product: Product) => {
    onClose();
    navigate(`/product/${product.id}`);
  };

  return (
    <div className="fixed inset-0 z-50 animate-fade-in flex items-start justify-center pt-16 sm:pt-24 px-4">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
      />

      {/* Modal Dialog */}
      <div className="relative w-full max-w-2xl bg-[#f0ece3] rounded-xs shadow-2xl border border-[#dab1ad]/50 overflow-hidden z-10">
        {/* Search Input Bar */}
        <div className="p-4 sm:p-6 border-b border-[#dab1ad]/40 flex items-center space-x-3 bg-white">
          <Search size={22} className="text-[#c47677] flex-shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm kiếm sản phẩm (AIRLight, Gói Đỉnh Cao, Miếng dán...)..."
            className="w-full text-sm sm:text-base text-[#151414] placeholder-[#767574] bg-transparent focus:outline-hidden"
          />
          <button
            onClick={onClose}
            className="p-1.5 text-[#151414] hover:text-[#c47677] transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Results Body */}
        <div className="max-h-[60vh] overflow-y-auto p-4 sm:p-6">
          <div className="text-xs uppercase tracking-wider text-[#525150] mb-4 font-semibold">
            {query
              ? `Kết quả tìm kiếm cho "${query}" (${filteredProducts.length})`
              : 'Sản Phẩm Nổi Bật'}
          </div>

          <div className="space-y-3">
            {filteredProducts.length === 0 ? (
              <div className="text-center py-8 text-xs text-[#525150]">
                Không tìm thấy sản phẩm nào phù hợp với từ khóa của bạn.
              </div>
            ) : (
              filteredProducts.map((product) => (
                <div
                  key={product.id}
                  className="flex items-center justify-between p-3 bg-white rounded-xs border border-[#dab1ad]/30 hover:border-[#c47677] transition-all hover:shadow-xs group"
                >
                  <div
                    onClick={() => handleSelectProduct(product)}
                    className="flex items-center space-x-3 flex-1 cursor-pointer"
                  >
                    <div className="w-14 h-14 bg-[#f0ece3] rounded p-1 flex-shrink-0 flex items-center justify-center">
                      <img
                        src={product.image}
                        alt={product.title}
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <div className="min-w-0">
                      <span className="text-[10px] uppercase font-bold text-[#c47677] block">
                        {product.badge}
                      </span>
                      <h4 className="text-xs sm:text-sm font-semibold text-[#151414] group-hover:text-[#c47677] transition-colors truncate">
                        {product.title}
                      </h4>
                      <div className="flex items-center space-x-2 text-xs">
                        <span className="font-bold text-[#151414]">€{product.salePrice.toFixed(2)}</span>
                        <span className="text-[#767574] line-through">€{product.regularPrice.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      addToCart(product, 1);
                      onClose();
                    }}
                    className="btn-luxury-dark py-2 px-3 text-[11px] flex-shrink-0 ml-2"
                  >
                    <ShoppingBag size={13} className="mr-1 inline" />
                    <span>Thêm</span>
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
