import type { Metadata } from "next";
import ProductListingPage from "@/components/ProductListingPage";
import { getProductsByCategory } from "@/lib/products";

export const metadata: Metadata = {
  title: "Máy lạnh Inverter chính hãng – Tiết kiệm điện A+++",
  description:
    "Mua máy lạnh inverter ArcticFlow chính hãng: tiết kiệm điện A+++, làm lạnh nhanh, bảo hành 10 năm máy nén. Nhiều model từ 1HP đến 3HP, phù hợp mọi diện tích phòng.",
  keywords: [
    "máy lạnh inverter",
    "máy lạnh tiết kiệm điện",
    "mua máy lạnh",
    "máy lạnh 1HP",
    "máy lạnh 1.5HP",
    "máy lạnh 2HP",
    "ArcticFlow máy lạnh",
  ],
  alternates: { canonical: "https://arcticflow.vn/may-lanh" },
  openGraph: {
    title: "Máy lạnh Inverter chính hãng – ArcticFlow",
    description:
      "Máy lạnh inverter tiết kiệm điện A+++, bảo hành 10 năm. Xem các model từ 1HP đến 3HP.",
    url: "https://arcticflow.vn/may-lanh",
  },
};

export default function MayLanhPage() {
  const products = getProductsByCategory("may-lanh");

  return (
    <ProductListingPage
      category="may-lanh"
      title="Máy lạnh Inverter"
      description="Công nghệ Inverter thế hệ mới – tiết kiệm điện đến 60%, đạt tiêu chuẩn năng lượng A+++. Làm lạnh nhanh, vận hành siêu êm, kết nối WiFi thông minh cho không gian sống hiện đại của bạn."
      products={products}
    />
  );
}
