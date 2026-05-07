import { Product } from "@/types/product";

export const products: Product[] = [
  // ===================== MÁY LẠNH =====================
  {
    id: "ml-001",
    slug: "arcticflow-pro-inverter-1-5hp",
    name: "ArcticFlow Pro Inverter 1.5HP",
    nameEn: "ArcticFlow Pro Inverter 1.5HP Air Conditioner",
    category: "may-lanh",
    categoryLabel: "Máy lạnh",
    price: 8990000,
    originalPrice: 10500000,
    image: "/assets/products/ml-001-main.png",
    images: [
      "/assets/products/ml-001-main.png",
      "/assets/products/ml-001-feature.png",
      "/assets/products/ml-001-room.jpg",
    ],
    badge: "sale",
    energyRating: "A+++",
    shortDesc:
      "Máy lạnh inverter tiết kiệm điện tối đa, làm lạnh nhanh trong 8 phút, phù hợp phòng 18–22 m².",
    description:
      "ArcticFlow Pro Inverter 1.5HP là giải pháp làm mát đỉnh cao cho không gian sống hiện đại. Công nghệ inverter thế hệ mới giúp tiết kiệm điện đến 60% so với máy lạnh thường, trong khi vẫn duy trì nhiệt độ ổn định và không khí trong lành suốt 24/7.",
    specs: [
      { label: "Công suất", value: "1.5 HP (12.000 BTU)" },
      { label: "Diện tích phòng", value: "18 – 22 m²" },
      { label: "Điện năng tiêu thụ", value: "1.05 kWh" },
      { label: "Đánh giá năng lượng", value: "A+++" },
      { label: "Loại gas", value: "R32 (thân thiện môi trường)" },
      { label: "Mức ồn (trong nhà)", value: "19 dB" },
      { label: "Wifi/App", value: "Có (iOS & Android)" },
      { label: "Bảo hành", value: "10 năm máy nén" },
    ],
    features: [
      "Công nghệ Inverter thế hệ mới, tiết kiệm điện đến 60%",
      "Làm lạnh nhanh trong vòng 8 phút",
      "Lọc không khí 5 lớp với màng HEPA",
      "Kết nối WiFi, điều khiển qua ứng dụng di động",
      "Chế độ ngủ thông minh – tự động điều chỉnh nhiệt độ ban đêm",
      "Tự vệ sinh cuộn lạnh tự động",
    ],
  },
  {
    id: "ml-002",
    slug: "arcticflow-elite-inverter-2hp",
    name: "ArcticFlow Elite Inverter 2HP",
    nameEn: "ArcticFlow Elite Inverter 2HP Air Conditioner",
    category: "may-lanh",
    categoryLabel: "Máy lạnh",
    price: 12490000,
    originalPrice: undefined,
    image: "/assets/products/ml-002-main.png",
    images: [
      "/assets/products/ml-002-main.png",
      "/assets/products/ml-002-feature.png",
      "/assets/products/ml-002-room.jpg",
    ],
    badge: "new",
    energyRating: "A+++",
    shortDesc:
      "Dòng Elite cao cấp với khả năng làm lạnh mạnh mẽ, dành cho phòng rộng 24–30 m².",
    description:
      "ArcticFlow Elite Inverter 2HP được thiết kế cho những không gian rộng lớn đòi hỏi hiệu suất làm mát vượt trội. Tích hợp cảm biến AI tự động điều chỉnh nhiệt độ theo số người trong phòng và điều kiện thời tiết ngoài trời.",
    specs: [
      { label: "Công suất", value: "2 HP (18.000 BTU)" },
      { label: "Diện tích phòng", value: "24 – 30 m²" },
      { label: "Điện năng tiêu thụ", value: "1.45 kWh" },
      { label: "Đánh giá năng lượng", value: "A+++" },
      { label: "Loại gas", value: "R32" },
      { label: "Mức ồn (trong nhà)", value: "21 dB" },
      { label: "Wifi/App", value: "Có (iOS & Android)" },
      { label: "Bảo hành", value: "10 năm máy nén" },
    ],
    features: [
      "Cảm biến AI thông minh tự động điều chỉnh theo môi trường",
      "Công nghệ làm lạnh kép – đạt nhiệt độ mục tiêu cực nhanh",
      "Lọc bụi nano bạc kháng khuẩn, khử mùi",
      "Điều khiển giọng nói (Google Assistant & Alexa)",
      "Bảng điều khiển OLED cảm ứng sang trọng",
      "Chế độ chống đóng băng cuộn lạnh tự động",
    ],
  },
  {
    id: "ml-003",
    slug: "arcticflow-slim-inverter-1hp",
    name: "ArcticFlow Slim Inverter 1HP",
    nameEn: "ArcticFlow Slim Inverter 1HP Air Conditioner",
    category: "may-lanh",
    categoryLabel: "Máy lạnh",
    price: 6490000,
    originalPrice: 7200000,
    image: "/assets/products/ml-003-main.png",
    images: [
      "/assets/products/ml-003-main.png",
      "/assets/products/ml-003-feature.png",
      "/assets/products/ml-003-room.jpg",
    ],
    badge: "hot",
    energyRating: "A++",
    shortDesc:
      "Thiết kế siêu mỏng 19 cm, lý tưởng cho phòng nhỏ 10–14 m² với giá thành tốt nhất.",
    description:
      "ArcticFlow Slim Inverter 1HP là lựa chọn hoàn hảo cho các phòng nhỏ với thiết kế cực kỳ tinh gọn. Dù nhỏ gọn nhưng vẫn đảm bảo hiệu suất làm mát ổn định và tiết kiệm điện đáng kể.",
    specs: [
      { label: "Công suất", value: "1 HP (9.000 BTU)" },
      { label: "Diện tích phòng", value: "10 – 14 m²" },
      { label: "Điện năng tiêu thụ", value: "0.72 kWh" },
      { label: "Đánh giá năng lượng", value: "A++" },
      { label: "Loại gas", value: "R32" },
      { label: "Mức ồn (trong nhà)", value: "18 dB" },
      { label: "Wifi/App", value: "Không" },
      { label: "Bảo hành", value: "5 năm máy nén" },
    ],
    features: [
      "Thiết kế siêu mỏng chỉ 19 cm – lắp được mọi không gian",
      "Hoạt động siêu yên tĩnh 18 dB – không ảnh hưởng giấc ngủ",
      "Bộ lọc bụi có thể tháo rời và vệ sinh dễ dàng",
      "Chế độ làm khô không khí – chống ẩm mốc",
      "Bảng điều khiển LED đơn giản, dễ sử dụng",
    ],
  },

  // ===================== MÁY GIẶT =====================
  {
    id: "mg-001",
    slug: "arcticflow-wash-pro-9kg",
    name: "ArcticFlow Wash Pro 9kg",
    nameEn: "ArcticFlow Wash Pro 9kg Front-Load Washing Machine",
    category: "may-giat",
    categoryLabel: "Máy giặt",
    price: 9490000,
    originalPrice: 11000000,
    image: "/assets/products/mg-001-main.png",
    images: [
      "/assets/products/mg-001-main.png",
      "/assets/products/mg-001-feature.png",
      "/assets/products/mg-001-room.jpg",
    ],
    badge: "sale",
    energyRating: "A+++",
    shortDesc:
      "Máy giặt cửa ngang 9kg, 1400 vòng/phút, khô quần áo nhanh hơn 30% với hơi nước diệt khuẩn.",
    description:
      "ArcticFlow Wash Pro 9kg được thiết kế cho gia đình 4–6 người với dung lượng 9kg và tốc độ vắt 1400 vòng/phút. Công nghệ hơi nước Steam Wash diệt 99.9% vi khuẩn và loại bỏ mùi mà không cần giặt lại.",
    specs: [
      { label: "Dung lượng giặt", value: "9 kg" },
      { label: "Tốc độ vắt", value: "1400 vòng/phút" },
      { label: "Số chương trình giặt", value: "16 chương trình" },
      { label: "Điện năng tiêu thụ", value: "1.05 kWh/chu kỳ" },
      { label: "Đánh giá năng lượng", value: "A+++" },
      { label: "Mức ồn giặt/vắt", value: "52/74 dB" },
      { label: "Wifi/App", value: "Có (iOS & Android)" },
      { label: "Bảo hành", value: "3 năm toàn máy" },
    ],
    features: [
      "Công nghệ Steam Wash – diệt 99.9% vi khuẩn và dị ứng nguyên",
      "AI AddWash – thêm quần áo sau khi đã khởi động giặt",
      "Tự cân bằng tải – giảm rung và tiếng ồn đáng kể",
      "Kết nối WiFi, điều khiển và theo dõi từ xa qua app",
      "Công nghệ Direct Drive Motor – bảo hành 10 năm động cơ",
      "Chương trình giặt nhanh 15 phút cho quần áo ít bẩn",
    ],
  },
  {
    id: "mg-002",
    slug: "arcticflow-wash-turbo-12kg",
    name: "ArcticFlow Wash Turbo 12kg",
    nameEn: "ArcticFlow Wash Turbo 12kg Front-Load Washing Machine",
    category: "may-giat",
    categoryLabel: "Máy giặt",
    price: 14990000,
    originalPrice: undefined,
    image: "/assets/products/mg-002-main.png",
    images: [
      "/assets/products/mg-002-main.png",
      "/assets/products/mg-002-feature.png",
      "/assets/products/mg-002-room.jpg",
    ],
    badge: "new",
    energyRating: "A+++",
    shortDesc:
      "Dung lượng khủng 12kg cho gia đình đông người, kết hợp sấy khô hoàn toàn, hệ thống AI phân loại vải tự động.",
    description:
      "ArcticFlow Wash Turbo 12kg là đỉnh cao trong dòng máy giặt gia dụng. Dung lượng 12kg phù hợp cho gia đình đông thành viên, kết hợp chức năng giặt–sấy hoàn toàn trong một thiết bị duy nhất.",
    specs: [
      { label: "Dung lượng giặt", value: "12 kg" },
      { label: "Dung lượng sấy", value: "8 kg" },
      { label: "Tốc độ vắt", value: "1600 vòng/phút" },
      { label: "Số chương trình", value: "24 chương trình" },
      { label: "Điện năng tiêu thụ", value: "1.45 kWh/chu kỳ" },
      { label: "Đánh giá năng lượng", value: "A+++" },
      { label: "Wifi/App", value: "Có (iOS & Android)" },
      { label: "Bảo hành", value: "5 năm toàn máy" },
    ],
    features: [
      "Kết hợp giặt và sấy hoàn toàn – không cần phơi quần áo",
      "AI FabricSense – nhận diện loại vải và tự điều chỉnh chương trình",
      "Công nghệ Aqua Wash – sử dụng ít nước hơn 30% so với thế hệ trước",
      "Cửa kính chịu nhiệt với tay cầm inox sang trọng",
      "Màn hình cảm ứng TFT 7 inch tích hợp",
      "Hẹn giờ thông minh – giặt xong đúng giờ bạn về nhà",
    ],
  },
  {
    id: "mg-003",
    slug: "arcticflow-wash-compact-7kg",
    name: "ArcticFlow Wash Compact 7kg",
    nameEn: "ArcticFlow Wash Compact 7kg Top-Load Washing Machine",
    category: "may-giat",
    categoryLabel: "Máy giặt",
    price: 5990000,
    originalPrice: 6800000,
    image: "/assets/products/mg-003-main.png",
    images: [
      "/assets/products/mg-003-main.png",
      "/assets/products/mg-003-feature.png",
      "/assets/products/mg-003-room.jpg",
    ],
    badge: "hot",
    energyRating: "A++",
    shortDesc:
      "Máy giặt cửa trên 7kg tiết kiệm không gian, phù hợp căn hộ nhỏ và gia đình 2–3 người.",
    description:
      "ArcticFlow Wash Compact 7kg là lựa chọn lý tưởng cho căn hộ nhỏ và gia đình trẻ. Thiết kế cửa trên tiết kiệm diện tích, dễ dàng thêm quần áo sau khi đã bắt đầu chu trình giặt.",
    specs: [
      { label: "Dung lượng giặt", value: "7 kg" },
      { label: "Tốc độ vắt", value: "700 vòng/phút" },
      { label: "Số chương trình giặt", value: "8 chương trình" },
      { label: "Điện năng tiêu thụ", value: "0.52 kWh/chu kỳ" },
      { label: "Đánh giá năng lượng", value: "A++" },
      { label: "Mức ồn giặt/vắt", value: "49/68 dB" },
      { label: "Wifi/App", value: "Không" },
      { label: "Bảo hành", value: "2 năm toàn máy" },
    ],
    features: [
      "Thiết kế cửa trên – tiết kiệm diện tích tối đa",
      "Hệ thống giặt Pulsator Double Storm – sạch vết bẩn hiệu quả",
      "Thùng giặt không lỗ – ngăn chặn mốc và vi khuẩn tích tụ",
      "Mực nước tự động điều chỉnh theo lượng quần áo",
      "Nắp kính trong suốt – quan sát quần áo trong quá trình giặt",
    ],
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(category: "may-lanh" | "may-giat"): Product[] {
  return products.filter((p) => p.category === category);
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND",
  }).format(price);
}

export function getAllSlugs(): { category: string; slug: string }[] {
  return products.map((p) => ({ category: p.category, slug: p.slug }));
}
