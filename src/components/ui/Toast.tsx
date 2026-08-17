import React, { useEffect } from 'react';
import { ShoppingBag, X } from 'lucide-react';
import { useCart } from '../../context/CartContext';

export const Toast: React.FC = () => {
  const { toastMessage, setToastMessage, setIsCartOpen } = useCart();

  useEffect(() => {
    if (toastMessage) {
      const timer = setTimeout(() => {
        setToastMessage(null);
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [toastMessage, setToastMessage]);

  if (!toastMessage) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-fade-in max-w-sm w-full bg-[#151414] text-white p-4 rounded-xs shadow-2xl border border-white/20 flex items-center justify-between space-x-3">
      <div className="flex items-center space-x-3">
        <div className="w-8 h-8 rounded-full bg-[#c47677] flex items-center justify-center text-white flex-shrink-0">
          <ShoppingBag size={16} />
        </div>
        <p className="text-xs font-medium tracking-wide text-zinc-100">
          {toastMessage}
        </p>
      </div>

      <div className="flex items-center space-x-2">
        <button
          onClick={() => {
            setToastMessage(null);
            setIsCartOpen(true);
          }}
          className="text-xs text-[#c47677] hover:underline uppercase font-bold tracking-wider"
        >
          Xem
        </button>
        <button
          onClick={() => setToastMessage(null)}
          className="text-zinc-400 hover:text-white p-1"
          aria-label="Đóng"
        >
          <X size={16} />
        </button>
      </div>
    </div>
  );
};
