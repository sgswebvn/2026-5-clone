import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Gift, Check, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { TrustBadges } from '../components/home/TrustBadges';

export const GiftCardPage: React.FC = () => {
  const [selectedAmount, setSelectedAmount] = useState<number>(50);
  const [recipientEmail, setRecipientEmail] = useState<string>('');
  const [recipientName, setRecipientName] = useState<string>('');
  const [message, setMessage] = useState<string>('');
  const [isAdded, setIsAdded] = useState<boolean>(false);
  const { addToCart } = useCart();

  const amounts = [25, 50, 75, 100];

  const handleAddGiftCard = (e: React.FormEvent) => {
    e.preventDefault();
    const giftCardProduct = {
      id: `gift-card-${selectedAmount}`,
      slug: `the-qua-tang-${selectedAmount}`,
      title: `Thẻ Quà Tặng Điện Tử La Bêtise (${selectedAmount}€)`,
      shortTitle: `Thẻ Quà Tặng ${selectedAmount}€`,
      badge: "Quà Tặng",
      category: "gift-card",
      regularPrice: selectedAmount,
      salePrice: selectedAmount,
      image: "https://static.wixstatic.com/media/6e2f03_f7eaea8788914db4988ad9ee358d5b4f~mv2.png/v1/fill/w_500,h_500,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/Screenshot%202026-06-17%20at%2009_16_27.png",
      gallery: [],
      note: "Gửi qua email ngay lập tức",
      description: `Thẻ quà tặng La Bêtise trị giá ${selectedAmount}€. Dành tặng cho người phụ nữ bạn yêu thương với trải nghiệm nội y tự do và kín đáo chuẩn Pháp.`,
      details: ["Áp dụng cho mọi sản phẩm trên website", "Hạn sử dụng 1 năm kể từ ngày mua"],
      usageCare: [],
      shippingReturn: [],
      rating: 5,
      reviewCount: 15,
      inStock: true
    };

    addToCart(giftCardProduct, 1);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 1500);
  };

  return (
    <div className="w-full bg-[#f0ece3] min-h-screen">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
        <nav className="flex items-center space-x-2 text-xs text-[#525150] uppercase tracking-wider font-medium">
          <Link to="/" className="hover:text-[#c47677] transition-colors">
            Trang Chủ
          </Link>
          <ChevronRight size={13} className="text-[#dab1ad]" />
          <span className="text-[#151414] font-semibold">Thẻ Quà Tặng</span>
        </nav>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-14 items-start">
          {/* Left: Card Preview */}
          <div className="bg-gradient-to-br from-[#c47677] to-[#8c4e50] text-white p-8 sm:p-10 rounded-xs shadow-xl relative overflow-hidden flex flex-col justify-between aspect-[1.58/1]">
            <div className="flex justify-between items-start">
              <div>
                <span className="font-script text-3xl sm:text-4xl">La Bêtise</span>
                <p className="text-[10px] uppercase tracking-widest text-white/80">E-Gift Card</p>
              </div>
              <Gift size={28} className="text-white/80" />
            </div>

            <div>
              <p className="text-3xl sm:text-4xl font-cinzel font-bold tracking-tight mb-1">
                €{selectedAmount}.00
              </p>
              <p className="text-xs text-white/80 uppercase tracking-widest">
                Paris • France
              </p>
            </div>
          </div>

          {/* Right: Form selector */}
          <div className="bg-white/80 p-8 rounded-xs border border-[#dab1ad]/40 shadow-xs space-y-6">
            <div>
              <h1 className="font-cinzel text-xl sm:text-2xl font-bold uppercase text-[#8c4e50] mb-2">
                THẺ QUÀ TẶNG ĐIỆN TỬ
              </h1>
              <p className="text-xs text-[#525150] font-light leading-relaxed">
                Món quà tinh tế dành cho người thân yêu. Mã quà tặng sẽ được gửi tự động qua email kèm lời chúc riêng của bạn.
              </p>
            </div>

            <form onSubmit={handleAddGiftCard} className="space-y-4">
              {/* Amounts */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#151414] mb-2">
                  Chọn Mệnh Giá:
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {amounts.map((amt) => (
                    <button
                      type="button"
                      key={amt}
                      onClick={() => setSelectedAmount(amt)}
                      className={`py-2.5 text-xs font-bold rounded-xs border transition-all ${
                        selectedAmount === amt
                          ? 'bg-[#c47677] text-white border-[#c47677] shadow-xs'
                          : 'bg-white text-[#151414] border-[#dab1ad]/60 hover:border-[#c47677]'
                      }`}
                    >
                      €{amt}
                    </button>
                  ))}
                </div>
              </div>

              {/* Recipient info */}
              <div>
                <label className="block text-[11px] font-medium uppercase tracking-wider text-[#151414] mb-1">
                  Tên Người Nhận (Tùy chọn)
                </label>
                <input
                  type="text"
                  value={recipientName}
                  onChange={(e) => setRecipientName(e.target.value)}
                  placeholder="Ví dụ: Hoàng Lan"
                  className="w-full bg-white border border-[#dab1ad] rounded-xs px-3.5 py-2 text-xs text-[#151414] focus:outline-hidden focus:border-[#c47677]"
                />
              </div>

              <div>
                <label className="block text-[11px] font-medium uppercase tracking-wider text-[#151414] mb-1">
                  Email Người Nhận*
                </label>
                <input
                  type="email"
                  required
                  value={recipientEmail}
                  onChange={(e) => setRecipientEmail(e.target.value)}
                  placeholder="nguoi-nhan@example.com"
                  className="w-full bg-white border border-[#dab1ad] rounded-xs px-3.5 py-2 text-xs text-[#151414] focus:outline-hidden focus:border-[#c47677]"
                />
              </div>

              <div>
                <label className="block text-[11px] font-medium uppercase tracking-wider text-[#151414] mb-1">
                  Lời Chúc Của Bạn (Tùy chọn)
                </label>
                <textarea
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Gửi gắm lời yêu thương..."
                  className="w-full bg-white border border-[#dab1ad] rounded-xs p-3 text-xs text-[#151414] focus:outline-hidden focus:border-[#c47677]"
                />
              </div>

              <button
                type="submit"
                className={`w-full py-3.5 px-6 text-xs font-semibold tracking-[0.16em] uppercase rounded-xs transition-all flex items-center justify-center space-x-2 shadow-xs ${
                  isAdded
                    ? 'bg-emerald-700 text-white'
                    : 'bg-[#c47677] hover:bg-[#a85859] text-white hover:shadow-md'
                }`}
              >
                {isAdded ? (
                  <>
                    <Check size={16} />
                    <span>Đã Thêm Thẻ Quà Tặng !</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag size={16} />
                    <span>Thêm Vào Giỏ Hàng • €{selectedAmount}.00</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>

      <TrustBadges />
    </div>
  );
};
