import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ChevronRight,
  Star,
  ShoppingBag,
  Check,
  ShieldCheck,
  RefreshCw,
  Feather,
  Truck,
  ChevronDown,
  ChevronUp,
  CreditCard
} from 'lucide-react';
import { PRODUCTS } from '../data/siteData';
import { useCart } from '../context/CartContext';
import { ProductCard } from '../components/home/ProductCard';
import { TrustBadges } from '../components/home/TrustBadges';

export const ProductDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { addToCart } = useCart();

  // Find product by id or slug
  const product = PRODUCTS.find(p => p.id === id || p.slug === id) || PRODUCTS[0];

  const [selectedImage, setSelectedImage] = useState<string>(product.image);
  const [quantity, setQuantity] = useState<number>(1);
  const [isAdded, setIsAdded] = useState<boolean>(false);

  // Accordion open/close states
  const [openAccordions, setOpenAccordions] = useState<{ [key: string]: boolean }>({
    info: true,
    usage: false,
    shipping: false,
    reviews: true
  });

  const toggleAccordion = (key: string) => {
    setOpenAccordions(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 1500);
  };

  const handleBuyNow = () => {
    addToCart(product, quantity);
    alert(`Chuyển trực tiếp đến cổng thanh toán Stripe cho sản phẩm "${product.shortTitle}". Tổng tiền: €${(product.salePrice * quantity).toFixed(2)}`);
  };

  const relatedProducts = PRODUCTS.filter(p => p.id !== product.id).slice(0, 3);

  return (
    <div className="w-full bg-[#f0ece3] min-h-screen">
      {/* Breadcrumbs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
        <nav className="flex items-center space-x-2 text-xs text-[#525150] uppercase tracking-wider font-medium overflow-x-auto">
          <Link to="/" className="hover:text-[#c47677] transition-colors flex-shrink-0">
            Trang Chủ
          </Link>
          <ChevronRight size={13} className="text-[#dab1ad] flex-shrink-0" />
          <Link to="/category/all-products" className="hover:text-[#c47677] transition-colors flex-shrink-0">
            Cửa Hàng
          </Link>
          <ChevronRight size={13} className="text-[#dab1ad] flex-shrink-0" />
          <span className="text-[#151414] font-semibold truncate">{product.shortTitle}</span>
        </nav>
      </div>

      {/* Product Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          {/* Left Column: Image Gallery (7 cols) */}
          <div className="lg:col-span-7 space-y-4">
            {/* Main Stage Image Container */}
            <div className="relative w-full aspect-square bg-white rounded-xs border border-[#dab1ad]/40 overflow-hidden p-8 flex items-center justify-center shadow-xs group">
              <img
                src={selectedImage}
                alt={product.title}
                className="max-h-full max-w-full object-contain transition-transform duration-500 group-hover:scale-108"
              />
              <span className="absolute top-4 left-4 bg-[#f0ece3] text-[#151414] text-xs font-semibold tracking-widest uppercase px-3.5 py-1.5 border border-[#dab1ad]/60 rounded-xs shadow-2xs">
                {product.badge}
              </span>
            </div>

            {/* Thumbnail Navigation Strip */}
            {product.gallery && product.gallery.length > 1 && (
              <div className="flex items-center space-x-3 overflow-x-auto pb-2">
                {product.gallery.map((imgSrc, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImage(imgSrc)}
                    className={`w-20 h-20 bg-white rounded-xs p-2 border flex items-center justify-center transition-all ${
                      selectedImage === imgSrc
                        ? 'border-[#c47677] shadow-sm ring-1 ring-[#c47677]'
                        : 'border-[#dab1ad]/40 opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={imgSrc} alt="" className="max-h-full max-w-full object-contain" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Column: Product Info & Purchase (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            {/* Header info */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs uppercase tracking-widest font-bold text-[#c47677]">
                  La Bêtise Paris
                </span>
                <div className="flex items-center space-x-1 text-amber-500">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} className="fill-amber-400 text-amber-400" />
                  ))}
                  <span className="text-xs font-medium text-[#525150] ml-1.5">
                    {product.rating} ({product.reviewCount} đánh giá)
                  </span>
                </div>
              </div>

              <h1 className="font-cinzel text-2xl sm:text-3xl font-bold text-[#151414] leading-tight mb-2">
                {product.title}
              </h1>

              {product.subtitle && (
                <p className="text-xs sm:text-sm font-semibold text-[#c47677] italic mb-3">
                  {product.subtitle}
                </p>
              )}

              {/* Price Row */}
              <div className="flex items-baseline space-x-3 py-2 border-y border-[#dab1ad]/30">
                <span className="font-cinzel text-2xl sm:text-3xl font-bold text-[#151414]">
                  €{product.salePrice.toFixed(2)}
                </span>
                <span className="text-base text-[#767574] line-through">
                  €{product.regularPrice.toFixed(2)}
                </span>
                <span className="text-xs uppercase font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded">
                  Tiết kiệm €{(product.regularPrice - product.salePrice).toFixed(2)}
                </span>
              </div>
              <p className="text-[11px] text-[#767574] uppercase tracking-wider mt-1">
                {product.note}
              </p>
            </div>

            {/* Description */}
            <p className="text-xs sm:text-sm text-[#525150] leading-relaxed font-light">
              {product.description}
            </p>

            {/* Key Feature Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 p-3.5 bg-white/70 rounded-xs border border-[#dab1ad]/30 text-[11px] text-[#151414]">
              <div className="flex items-center space-x-2">
                <Feather size={16} className="text-[#c47677] flex-shrink-0" />
                <span>Viền tàng hình 0.2mm</span>
              </div>
              <div className="flex items-center space-x-2">
                <RefreshCw size={16} className="text-[#c47677] flex-shrink-0" />
                <span>Tái sử dụng 30 lần</span>
              </div>
              <div className="flex items-center space-x-2">
                <ShieldCheck size={16} className="text-[#c47677] flex-shrink-0" />
                <span>100% Không Latex</span>
              </div>
            </div>

            {/* Purchase Control Area */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center space-x-3">
                {/* Quantity */}
                <div className="flex items-center border border-[#dab1ad] rounded-xs bg-white">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-3.5 py-3 text-xs font-bold text-[#151414] hover:text-[#c47677] transition-colors"
                  >
                    -
                  </button>
                  <span className="px-3 py-3 text-xs font-semibold text-[#151414] min-w-[32px] text-center">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-3.5 py-3 text-xs font-bold text-[#151414] hover:text-[#c47677] transition-colors"
                  >
                    +
                  </button>
                </div>

                {/* Add to Cart Button */}
                <button
                  onClick={handleAddToCart}
                  className={`flex-1 py-3.5 px-6 text-xs font-semibold tracking-[0.16em] uppercase transition-all duration-300 flex items-center justify-center space-x-2 shadow-xs ${
                    isAdded
                      ? 'bg-emerald-700 text-white'
                      : 'bg-[#c47677] hover:bg-[#a85859] text-white hover:shadow-md'
                  }`}
                >
                  {isAdded ? (
                    <>
                      <Check size={16} />
                      <span>Đã Thêm Vào Giỏ Hàng !</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag size={16} />
                      <span>Thêm Vào Giỏ • €{(product.salePrice * quantity).toFixed(2)}</span>
                    </>
                  )}
                </button>
              </div>

              {/* Buy Now Direct Button */}
              <button
                onClick={handleBuyNow}
                className="w-full bg-[#151414] hover:bg-[#383838] text-white py-3.5 text-xs font-semibold uppercase tracking-[0.16em] rounded-xs shadow-xs hover:shadow-md transition-all flex items-center justify-center space-x-2"
              >
                <CreditCard size={16} />
                <span>Mua Ngay Bằng 1 Cú Nhấp</span>
              </button>
            </div>

            {/* Shipping hint */}
            <div className="flex items-center space-x-2 text-xs text-[#525150] pt-1">
              <Truck size={15} className="text-emerald-700" />
              <span>Miễn phí giao hàng tiêu chuẩn cho đơn hàng từ 50€</span>
            </div>

            {/* Accordion Tabs */}
            <div className="border-t border-[#dab1ad]/40 pt-4 space-y-3">
              {/* Tab 1: Product Info */}
              <div className="border border-[#dab1ad]/30 rounded-xs bg-white/70 overflow-hidden">
                <button
                  onClick={() => toggleAccordion('info')}
                  className="w-full flex items-center justify-between p-4 text-left font-semibold text-xs uppercase tracking-wider text-[#151414]"
                >
                  <span>Thông Tin Chi Tiết Sản Phẩm</span>
                  {openAccordions.info ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                </button>
                {openAccordions.info && (
                  <div className="px-4 pb-4 text-xs text-[#525150] space-y-2 border-t border-[#dab1ad]/20 pt-3">
                    <ul className="list-disc pl-4 space-y-1.5 font-light">
                      {product.details.map((item, i) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* Tab 2: Usage & Care */}
              <div className="border border-[#dab1ad]/30 rounded-xs bg-white/70 overflow-hidden">
                <button
                  onClick={() => toggleAccordion('usage')}
                  className="w-full flex items-center justify-between p-4 text-left font-semibold text-xs uppercase tracking-wider text-[#151414]"
                >
                  <span>Hướng Dẫn Sử Dụng & Bảo Quản</span>
                  {openAccordions.usage ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                </button>
                {openAccordions.usage && (
                  <div className="px-4 pb-4 text-xs text-[#525150] space-y-2 border-t border-[#dab1ad]/20 pt-3">
                    <ul className="list-disc pl-4 space-y-1.5 font-light">
                      {product.usageCare.map((item, i) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* Tab 3: Shipping & Returns */}
              <div className="border border-[#dab1ad]/30 rounded-xs bg-white/70 overflow-hidden">
                <button
                  onClick={() => toggleAccordion('shipping')}
                  className="w-full flex items-center justify-between p-4 text-left font-semibold text-xs uppercase tracking-wider text-[#151414]"
                >
                  <span>Chính Sách Giao Hàng & Đổi Trả</span>
                  {openAccordions.shipping ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                </button>
                {openAccordions.shipping && (
                  <div className="px-4 pb-4 text-xs text-[#525150] space-y-2 border-t border-[#dab1ad]/20 pt-3">
                    <ul className="list-disc pl-4 space-y-1.5 font-light">
                      {product.shippingReturn.map((item, i) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* Tab 4: Customer Reviews */}
              <div className="border border-[#dab1ad]/30 rounded-xs bg-white/70 overflow-hidden">
                <button
                  onClick={() => toggleAccordion('reviews')}
                  className="w-full flex items-center justify-between p-4 text-left font-semibold text-xs uppercase tracking-wider text-[#151414]"
                >
                  <span>Đánh Giá Từ Khách Hàng (5.0 / 5.0)</span>
                  {openAccordions.reviews ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                </button>
                {openAccordions.reviews && (
                  <div className="px-4 pb-4 text-xs text-[#525150] space-y-3 border-t border-[#dab1ad]/20 pt-3">
                    <div className="p-3 bg-[#f0ece3]/60 rounded-xs">
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-bold text-[#151414]">Camille L. (Paris, France)</span>
                        <div className="flex text-amber-400">★★★★★</div>
                      </div>
                      <p className="italic font-light">
                        "Miếng dán siêu mỏng và tàng hình hoàn toàn dưới đầm lụa trắng của tôi. Keo dính rất chắc dù tôi nhảy suốt cả buổi tiệc tối!"
                      </p>
                    </div>
                    <div className="p-3 bg-[#f0ece3]/60 rounded-xs">
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-bold text-[#151414]">Sophie M. (Lyon, France)</span>
                        <div className="flex text-amber-400">★★★★★</div>
                      </div>
                      <p className="italic font-light">
                        "Tôi có ngực cúp D và miếng AIRLight này nâng đỡ cực kỳ thoải mái, không hề có cảm giác nặng nề hay ngứa ngáy."
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Related Products Section */}
        <div className="mt-20 pt-12 border-t border-[#dab1ad]/40">
          <h2 className="font-cinzel text-xl sm:text-2xl font-bold uppercase tracking-[0.1em] text-[#8c4e50] text-center mb-10">
            SẢN PHẨM TƯƠNG TỰ
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </div>

      {/* Trust Badges */}
      <TrustBadges />
    </div>
  );
};
