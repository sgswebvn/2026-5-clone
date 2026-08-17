import React from 'react';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight, ShieldCheck } from 'lucide-react';
import { useCart } from '../../context/CartContext';

export const CartDrawer: React.FC = () => {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    removeFromCart,
    updateQuantity,
    subtotal,
    freeShippingThreshold,
    freeShippingProgress,
    totalItems,
  } = useCart();

  if (!isCartOpen) return null;

  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - subtotal);

  return (
    <div className="fixed inset-0 z-50 animate-fade-in">
      {/* Backdrop */}
      <div
        onClick={() => setIsCartOpen(false)}
        className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
      />

      {/* Drawer */}
      <div className="fixed inset-y-0 right-0 max-w-md w-full bg-[#f0ece3] shadow-2xl flex flex-col z-10">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-[#dab1ad]/40 bg-[#f0ece3]">
          <div className="flex items-center space-x-2">
            <ShoppingBag size={20} className="text-[#c47677]" />
            <h2 className="font-cinzel text-lg tracking-wider uppercase font-semibold text-[#151414]">
              Giỏ Hàng Của Bạn ({totalItems})
            </h2>
          </div>
          <button
            onClick={() => setIsCartOpen(false)}
            className="p-1.5 text-[#151414] hover:text-[#c47677] transition-colors"
          >
            <X size={22} />
          </button>
        </div>

        {/* Free Shipping Progress Bar */}
        <div className="p-4 bg-white/60 border-b border-[#dab1ad]/30">
          <div className="flex justify-between items-center text-xs font-medium tracking-wide mb-2 text-[#151414]">
            {remainingForFreeShipping > 0 ? (
              <span>
                Mua thêm <span className="font-bold text-[#c47677]">€{remainingForFreeShipping.toFixed(2)}</span> để được <strong>MIỄN PHÍ Vận Chuyển</strong>!
              </span>
            ) : (
              <span className="text-emerald-700 font-semibold flex items-center gap-1">
                <ShieldCheck size={14} /> Bạn đã đủ điều kiện MIỄN PHÍ Vận Chuyển!
              </span>
            )}
            <span className="text-[11px] text-[#767574]">Mục tiêu: €50.00</span>
          </div>
          <div className="w-full h-2 bg-[#dab1ad]/30 rounded-full overflow-hidden">
            <div
              className="h-full bg-[#c47677] transition-all duration-500 rounded-full"
              style={{ width: `${freeShippingProgress}%` }}
            />
          </div>
        </div>

        {/* Cart Items List */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-16 h-16 rounded-full bg-[#dab1ad]/20 flex items-center justify-center mb-4 text-[#c47677]">
                <ShoppingBag size={28} />
              </div>
              <h3 className="font-cinzel text-base font-semibold text-[#151414] mb-2">
                Giỏ hàng của bạn đang trống
              </h3>
              <p className="text-xs text-[#525150] mb-6 max-w-xs">
                Khám phá các sản phẩm miếng dán nội y cao cấp của chúng tôi để tự tin diện mọi trang phục.
              </p>
              <button
                onClick={() => setIsCartOpen(false)}
                className="btn-luxury-rose text-xs py-2.5 px-6"
              >
                Khám Phá Sản Phẩm
              </button>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={item.product.id}
                className="flex items-center space-x-4 bg-white/80 p-3.5 rounded border border-[#dab1ad]/30 shadow-xs transition-all hover:shadow-sm"
              >
                {/* Product Thumbnail */}
                <div className="w-18 h-18 bg-[#f0ece3] rounded p-1 flex-shrink-0 flex items-center justify-center border border-[#dab1ad]/20">
                  <img
                    src={item.product.image}
                    alt={item.product.title}
                    className="w-full h-full object-contain"
                  />
                </div>

                {/* Details */}
                <div className="flex-1 min-w-0">
                  <span className="inline-block text-[10px] uppercase font-bold tracking-wider text-[#c47677] mb-0.5">
                    {item.product.badge}
                  </span>
                  <h4 className="text-xs font-semibold text-[#151414] truncate mb-1">
                    {item.product.shortTitle}
                  </h4>
                  <div className="flex items-center space-x-2">
                    <span className="text-xs font-bold text-[#151414]">
                      €{item.product.salePrice.toFixed(2)}
                    </span>
                    {item.product.regularPrice > item.product.salePrice && (
                      <span className="text-[11px] text-[#767574] line-through">
                        €{item.product.regularPrice.toFixed(2)}
                      </span>
                    )}
                  </div>

                  {/* Quantity Controls */}
                  <div className="flex items-center space-x-3 mt-2">
                    <div className="flex items-center border border-[#dab1ad]/60 rounded bg-white">
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                        className="p-1 text-[#151414] hover:text-[#c47677] transition-colors"
                      >
                        <Minus size={12} />
                      </button>
                      <span className="px-2 text-xs font-medium text-[#151414]">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                        className="p-1 text-[#151414] hover:text-[#c47677] transition-colors"
                      >
                        <Plus size={12} />
                      </button>
                    </div>

                    <button
                      onClick={() => removeFromCart(item.product.id)}
                      className="text-xs text-[#767574] hover:text-red-600 transition-colors p-1"
                      title="Xóa"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>

                {/* Total for item */}
                <div className="text-right">
                  <span className="text-xs font-bold text-[#151414]">
                    €{(item.product.salePrice * item.quantity).toFixed(2)}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Checkout Section */}
        {cart.length > 0 && (
          <div className="p-6 bg-white border-t border-[#dab1ad]/40 space-y-4">
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs text-[#525150]">
                <span>Thuế GTGT</span>
                <span>Đã bao gồm</span>
              </div>
              <div className="flex justify-between text-xs text-[#525150]">
                <span>Phí vận chuyển</span>
                <span>{subtotal >= 50 ? 'MIỄN PHÍ' : 'Tính khi thanh toán'}</span>
              </div>
              <div className="flex justify-between text-sm font-bold text-[#151414] pt-2 border-t border-[#dab1ad]/20">
                <span className="font-cinzel">Tổng Tạm Tính</span>
                <span>€{subtotal.toFixed(2)}</span>
              </div>
            </div>

            <button
              onClick={() => alert(`Chuyển đến trang Thanh Toán Stripe an toàn (${totalItems} sản phẩm). Tổng tiền: €${subtotal.toFixed(2)}`)}
              className="w-full btn-luxury-rose py-3.5 text-xs font-semibold flex items-center justify-center space-x-2 tracking-widest shadow-md"
            >
              <span>Thanh Toán • €{subtotal.toFixed(2)}</span>
              <ArrowRight size={16} />
            </button>

            <div className="flex items-center justify-center space-x-2 text-[11px] text-[#767574]">
              <ShieldCheck size={14} className="text-emerald-600" />
              <span>Bảo mật và mã hóa thanh toán chuẩn quốc tế</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
