import type { Metadata } from "next";
import ProductListingPage from "@/components/ProductListingPage";
import { getProductsByCategory } from "@/lib/products";

export const metadata: Metadata = {
  title: "Máy giặt chính hãng – Giặt sạch, tiết kiệm nước",
  description:
    "Mua máy giặt ArcticFlow chính hãng: cửa ngang & cửa trên 7kg–12kg, công nghệ hơi nước diệt khuẩn, tiết kiệm điện A+++, bảo hành lên đến 5 năm toàn máy.",
  keywords: [
    "máy giặt",
    "máy giặt cửa ngang",
    "máy giặt cửa trên",
    "mua máy giặt",
    "máy giặt 9kg",
    "máy giặt 12kg",
    "ArcticFlow máy giặt",
  ],
  alternates: { canonical: "https://arcticflow.vn/may-giat" },
  openGraph: {
    title: "Máy giặt chính hãng – ArcticFlow",
    description:
      "Máy giặt cửa ngang & cửa trên 7kg–12kg, hơi nước diệt khuẩn, A+++. Bảo hành 5 năm.",
    url: "https://arcticflow.vn/may-giat",
  },
};

export default function MayGiatPage() {
  const products = getProductsByCategory("may-giat");

  return (
    <ProductListingPage
      category="may-giat"
      title="Máy giặt"
      description="Máy giặt thế hệ mới với công nghệ hơi nước Steam Wash diệt 99.9% vi khuẩn, tiết kiệm điện A+++, tốc độ vắt cao, kết nối thông minh. Dung lượng 7kg đến 12kg phù hợp mọi quy mô gia đình."
      products={products}
    />
  );
}
