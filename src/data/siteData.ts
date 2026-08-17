export interface Product {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  badge: string;
  subtitle?: string;
  regularPrice: number;
  salePrice: number;
  image: string;
  gallery: string[];
  description: string;
  details: string[];
  usageCare: string[];
  shippingReturn: string[];
  note: string;
  rating: number;
  reviewCount: number;
  category: string;
  inStock: boolean;
}

export interface TrustItem {
  id: string;
  icon: string;
  title: string;
}

export const LOGO_URL = "https://static.wixstatic.com/media/6e2f03_f7eaea8788914db4988ad9ee358d5b4f~mv2.png/v1/crop/x_0,y_45,w_616,h_307/fill/w_245,h_122,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/Screenshot%202026-06-17%20at%2009_16_27.png";

export const ANNOUNCEMENT_TEXT = "KHAI TRƯƠNG THỊ TRƯỜNG HOA KỲ SẮP TỚI - CALIFORNIA HÃY ĐÓN CHỜ !";

export const NAV_LINKS = [
  { label: "TRANG CHỦ", href: "/" },
  { label: "CỬA HÀNG", href: "/category/all-products" },
  { label: "THẺ QUÀ TẶNG", href: "/gift-card" },
  { label: "THƯƠNG HIỆU", href: "/brand" },
  { label: "SỬ DỤNG & BẢO QUẢN", href: "/usage-care" },
];

export const PRODUCTS: Product[] = [
  {
    id: "pack-ultime",
    slug: "pack-ultime-linvisible-airlight-la-protection-sans-latex",
    title: "Bộ Đôi Đỉnh Cao : Miếng Dán AIRLight Tàng Hình + Miếng Bảo Vệ Không Chứa Latex (2 Cặp)",
    shortTitle: "Bộ Đôi Đỉnh Cao (2 Cặp)",
    badge: "Gói Đỉnh Cao",
    category: "combo",
    regularPrice: 59.80,
    salePrice: 49.90,
    image: "https://static.wixstatic.com/media/6e2f03_21b8ad85e9c843e68e6a7f8002ed0977~mv2.png/v1/fill/w_500,h_500,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/6e2f03_21b8ad85e9c843e68e6a7f8002ed0977~mv2.png",
    gallery: [
      "https://static.wixstatic.com/media/6e2f03_21b8ad85e9c843e68e6a7f8002ed0977~mv2.png/v1/fill/w_800,h_800,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/6e2f03_21b8ad85e9c843e68e6a7f8002ed0977~mv2.png",
      "https://static.wixstatic.com/media/6e2f03_20f1e28f18684ee2af49d7136e459739~mv2.png/v1/fill/w_800,h_800,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/6e2f03_20f1e28f18684ee2af49d7136e459739~mv2.png",
      "https://static.wixstatic.com/media/6e2f03_7c709930d6224fada68a7f633eaf1588~mv2.jpeg/v1/fill/w_800,h_800,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/6e2f03_7c709930d6224fada68a7f633eaf1588~mv2.jpeg"
    ],
    note: "Đã bao gồm thuế GTGT",
    description: "Bộ đôi kín đáo hoàn hảo nhất của La Bêtise. Gói sản phẩm bao gồm 1 cặp miếng dán AIRLight siêu mỏng và 1 cặp bảo vệ không chứa latex, đáp ứng toàn diện cho mọi trang phục từ đầm dạ hội hở lưng đến áo lụa mỏng manh nhất.",
    details: [
      "Chất liệu: Silicone y tế cao cấp 100% không chứa Latex",
      "Kích thước đường kính: 8cm - độ dày viền siêu mỏng 0.2mm",
      "Độ bám dính sinh học chịu mồ hôi và nước tối ưu",
      "Tái sử dụng lên đến 30 lần với quy trình vệ sinh đơn giản",
      "Hộp đựng bảo quản cao cấp chuẩn du lịch"
    ],
    usageCare: [
      "1. Làm sạch và lau khô da hoàn toàn trước khi dán (không thoa kem dưỡng hoặc dầu body).",
      "2. Bóc lớp màng bảo vệ và dán nhẹ nhàng từ giữa ra viền ngoài.",
      "3. Sau khi dùng, rửa sạch nhẹ nhàng bằng nước ấm và xà phòng dịu nhẹ.",
      "4. Để khô tự nhiên nơi thoáng mát và dán lại màng bảo vệ để tái sử dụng."
    ],
    shippingReturn: [
      "Giao hàng tiêu chuẩn miễn phí cho đơn hàng từ 50€",
      "Đóng gói kín đáo, trang trọng chuẩn thời trang Pháp",
      "Chính sách đổi trả trong vòng 14 ngày đối với sản phẩm chưa mở niêm phong vệ sinh"
    ],
    rating: 5.0,
    reviewCount: 28,
    inStock: true
  },
  {
    id: "insolente-discretion-2-pair",
    slug: "linsolente-discretion-ii-2-paires",
    title: "Miếng Dán Tinh Tế Kín Đáo II (Combo 2 Cặp Tiết Kiệm)",
    shortTitle: "Tinh Tế Kín Đáo II (2 Cặp)",
    badge: "Bán Chạy Nhất",
    category: "nipple-covers",
    regularPrice: 69.80,
    salePrice: 54.90,
    image: "https://static.wixstatic.com/media/6e2f03_20f1e28f18684ee2af49d7136e459739~mv2.png/v1/fill/w_500,h_500,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/6e2f03_20f1e28f18684ee2af49d7136e459739~mv2.png",
    gallery: [
      "https://static.wixstatic.com/media/6e2f03_20f1e28f18684ee2af49d7136e459739~mv2.png/v1/fill/w_800,h_800,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/6e2f03_20f1e28f18684ee2af49d7136e459739~mv2.png",
      "https://static.wixstatic.com/media/6e2f03_21b8ad85e9c843e68e6a7f8002ed0977~mv2.png/v1/fill/w_800,h_800,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/6e2f03_21b8ad85e9c843e68e6a7f8002ed0977~mv2.png"
    ],
    note: "Đã bao gồm thuế GTGT",
    description: "Bộ combo 2 cặp miếng dán L'insolente Discrétion II thế hệ mới. Cải tiến độ bám dính và độ mềm mại, mang lại cảm giác nhẹ tênh như không mặc cho phái đẹp suốt cả ngày dài năng động.",
    details: [
      "Bao gồm: 2 Cặp miếng dán thế hệ mới",
      "Độ mỏng tàng hình tiệp màu da tự nhiên",
      "Keo y tế kháng nước và mồ hôi chuẩn EU",
      "Tái sử dụng mỗi cặp đến 30 lần"
    ],
    usageCare: [
      "Vệ sinh bằng nước ấm sau mỗi lần sử dụng",
      "Bảo quản trong hộp kèm theo để chống bám bụi"
    ],
    shippingReturn: [
      "Miễn phí vận chuyển toàn quốc từ 50€",
      "Đổi trả an tâm trong 14 ngày"
    ],
    rating: 4.9,
    reviewCount: 34,
    inStock: true
  },
  {
    id: "insolente-discretion-1-pair",
    slug: "the-insolent-discretion-ii-1-pair",
    title: "Miếng Dán Tinh Tế Kín Đáo II (1 Cặp)",
    shortTitle: "Tinh Tế Kín Đáo II (1 Cặp)",
    badge: "Mới Ra Mắt",
    category: "nipple-covers",
    regularPrice: 34.90,
    salePrice: 29.90,
    image: "https://static.wixstatic.com/media/6e2f03_20f1e28f18684ee2af49d7136e459739~mv2.png/v1/fill/w_500,h_500,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/6e2f03_20f1e28f18684ee2af49d7136e459739~mv2.png",
    gallery: [
      "https://static.wixstatic.com/media/6e2f03_20f1e28f18684ee2af49d7136e459739~mv2.png/v1/fill/w_800,h_800,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/6e2f03_20f1e28f18684ee2af49d7136e459739~mv2.png"
    ],
    note: "Đã bao gồm thuế GTGT",
    description: "Viền vuốt mỏng ôm sát tự nhiên như làn da thật, thiết kế tàng hình 100% dưới mọi trang phục hở lưng, đầm lụa hay váy khoét sâu. Keo dán silicone y tế không gây kích ứng.",
    details: [
      "Quy cách: 1 Cặp (2 Miếng)",
      "Độ dính chuẩn da liễu Pháp an toàn cho làn da nhạy cảm",
      "Không gọng, không dây áo, tự do tuyệt đối"
    ],
    usageCare: [
      "Không sử dụng trên da đang trầy xước hoặc kích ứng",
      "Rửa tay và làm sạch miếng dán sau mỗi lần mặc"
    ],
    shippingReturn: [
      "Đơn hàng được chuẩn bị và gửi trong 24h",
      "Đổi trả trong 14 ngày đối với sản phẩm còn nguyên hộp"
    ],
    rating: 4.8,
    reviewCount: 19,
    inStock: true
  },
  {
    id: "airlight-discretion",
    slug: "airlight-la-betise-linsolente-discretion",
    title: "Miếng Dán AIRLight La Bêtise Kín Đáo Tuyệt Đối",
    shortTitle: "AIRLight La Bêtise",
    badge: "Thiết Kế AIRLight",
    subtitle: "Lý tưởng cho kích cỡ cúp ngực lên đến cúp E.",
    category: "nipple-covers",
    regularPrice: 34.90,
    salePrice: 29.90,
    image: "https://static.wixstatic.com/media/6e2f03_7c709930d6224fada68a7f633eaf1588~mv2.jpeg/v1/fill/w_500,h_500,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/6e2f03_7c709930d6224fada68a7f633eaf1588~mv2.jpeg",
    gallery: [
      "https://static.wixstatic.com/media/6e2f03_7c709930d6224fada68a7f633eaf1588~mv2.jpeg/v1/fill/w_800,h_800,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/6e2f03_7c709930d6224fada68a7f633eaf1588~mv2.jpeg",
      "https://static.wixstatic.com/media/6e2f03_21b8ad85e9c843e68e6a7f8002ed0977~mv2.png/v1/fill/w_800,h_800,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/6e2f03_21b8ad85e9c843e68e6a7f8002ed0977~mv2.png"
    ],
    note: "Đã bao gồm thuế GTGT",
    description: "Nâng đỡ và che chở hoàn hảo cho mọi dáng ngực, đặc biệt khuyên dùng cho kích cỡ ngực từ cúp A đến cúp E. Bề mặt phủ mịn công nghệ AIRLight không bóng lóa dưới ánh đèn flash hay ánh nắng mặt trời.",
    details: [
      "Công nghệ AIRLight siêu nhẹ giảm áp lực lên da",
      "Độ che phủ tăng cường phù hợp cúp ngực lớn đến size E",
      "Tái sử dụng 30 lần với độ dính phục hồi nguyên vẹn sau khi giặt"
    ],
    usageCare: [
      "Rửa sạch nhẹ nhàng bằng nước ấm sau khi sử dụng",
      "Bảo quản nơi khô ráo, tránh ánh nắng trực tiếp"
    ],
    shippingReturn: [
      "Miễn phí vận chuyển từ 50€",
      "Bảo hành chất lượng từ La Bêtise Paris"
    ],
    rating: 5.0,
    reviewCount: 42,
    inStock: true
  }
];

export const TRUST_ITEMS: TrustItem[] = [
  {
    id: "stripe",
    icon: "https://static.wixstatic.com/media/6e2f03_a681576f7a9244ac8aa5eec7eb8354ad~mv2.png/v1/fill/w_82,h_64,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/6e2f03_a681576f7a9244ac8aa5eec7eb8354ad~mv2.png",
    title: "thanh toán an toàn qua Stripe"
  },
  {
    id: "support",
    icon: "https://static.wixstatic.com/media/6e2f03_2a5fa9d333c84105997603636588e088~mv2.png/v1/fill/w_71,h_64,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/6e2f03_2a5fa9d333c84105997603636588e088~mv2.png",
    title: "Chăm sóc khách hàng services@labetise.fr"
  },
  {
    id: "return",
    icon: "https://static.wixstatic.com/media/6e2f03_68492fbe3f33457db5df54d303639802~mv2.png/v1/fill/w_58,h_64,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/6e2f03_68492fbe3f33457db5df54d303639802~mv2.png",
    title: "đổi trả miễn phí trong 14 ngày"
  },
  {
    id: "shipping",
    icon: "https://static.wixstatic.com/media/6e2f03_56c87215b24f44baa230353573ae20ab~mv2.png/v1/fill/w_88,h_64,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/6e2f03_56c87215b24f44baa230353573ae20ab~mv2.png",
    title: "Miễn phí vận chuyển tiêu chuẩn từ 50€"
  }
];

export const FOOTER_LINKS_COL1 = [
  { label: "Cửa Hàng", href: "/category/all-products" },
  { label: "Thương Hiệu", href: "/brand" },
  { label: "Sử Dụng & Bảo Quản", href: "/usage-care" },
  { label: "Liên Hệ", href: "/contact" },
];

export const FOOTER_LINKS_COL2 = [
  { label: "Câu Hỏi Thường Gặp (FAQ)", href: "/faqs" },
  { label: "Điều Khoản & Điều Kiện", href: "/terms" },
  { label: "Chính Sách Bảo Mật", href: "/privacy" },
  { label: "Chính Sách Bán Hàng", href: "/sales-policy" },
  { label: "Chính Sách Đổi Trả", href: "/returns" },
  { label: "Khả Năng Tiếp Cận", href: "/accessibility" },
  { label: "Thông Báo Pháp Lý", href: "/legal" },
];
