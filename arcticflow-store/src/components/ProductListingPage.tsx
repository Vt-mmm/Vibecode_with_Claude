import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import type { Product } from "@/types/product";

interface ProductListingPageProps {
  category: "may-lanh" | "may-giat";
  title: string;
  description: string;
  products: Product[];
}

const categoryMeta = {
  "may-lanh": {
    icon: "ac_unit",
    breadcrumb: "Máy lạnh",
    heroDesc:
      "Công nghệ inverter tiết kiệm điện A+++, làm lạnh nhanh, vận hành siêu êm cho không gian sống hiện đại.",
    heroImage: "/assets/categories/may-lanh-category.jpg",
  },
  "may-giat": {
    icon: "local_laundry_service",
    breadcrumb: "Máy giặt",
    heroDesc:
      "Máy giặt thế hệ mới – diệt khuẩn bằng hơi nước, giặt sạch hoàn toàn, kết nối thông minh qua ứng dụng.",
    heroImage: "/assets/categories/may-giat-category.jpg",
  },
};

export default function ProductListingPage({
  category,
  title,
  description,
  products,
}: ProductListingPageProps) {
  const meta = categoryMeta[category];

  return (
    <>
      <Header />
      <main>
        {/* Breadcrumb */}
        <nav
          className="max-w-[1280px] mx-auto px-6 pt-6 pb-2"
          aria-label="Breadcrumb"
        >
          <ol
            className="flex items-center gap-2 text-sm"
            itemScope
            itemType="https://schema.org/BreadcrumbList"
          >
            <li
              itemProp="itemListElement"
              itemScope
              itemType="https://schema.org/ListItem"
            >
              <Link
                href="/"
                itemProp="item"
                className="hover:opacity-80 transition-opacity"
                style={{ color: "var(--color-on-surface-variant)" }}
              >
                <span itemProp="name">Trang chủ</span>
              </Link>
              <meta itemProp="position" content="1" />
            </li>
            <li aria-hidden="true" style={{ color: "var(--color-outline)" }}>
              /
            </li>
            <li
              itemProp="itemListElement"
              itemScope
              itemType="https://schema.org/ListItem"
            >
              <span
                itemProp="name"
                className="font-medium"
                style={{ color: "var(--color-on-surface)" }}
                aria-current="page"
              >
                {meta.breadcrumb}
              </span>
              <meta itemProp="position" content="2" />
            </li>
          </ol>
        </nav>

        {/* Hero */}
        <section
          className="max-w-[1280px] mx-auto px-6 py-8 md:py-12"
          aria-labelledby="category-title"
        >
          <div className="flex items-start gap-4">
            <div
              className="hidden md:flex w-12 h-12 items-center justify-center rounded-xl flex-shrink-0"
              style={{
                backgroundColor: "var(--color-secondary-container)",
                color: "var(--color-primary)",
              }}
              aria-hidden="true"
            >
              <span className="material-symbols-filled text-2xl">{meta.icon}</span>
            </div>
            <div>
              <h1
                id="category-title"
                className="text-3xl md:text-4xl font-bold mb-3"
                style={{ color: "var(--color-on-surface)" }}
              >
                {title}
              </h1>
              <p
                className="text-base md:text-lg leading-relaxed max-w-2xl"
                style={{ color: "var(--color-on-surface-variant)" }}
              >
                {description}
              </p>
            </div>
          </div>
        </section>

        {/* Products grid */}
        <section
          className="max-w-[1280px] mx-auto px-6 pb-16"
          aria-labelledby="products-heading"
        >
          <div className="flex items-center justify-between mb-6">
            <h2
              id="products-heading"
              className="text-lg font-semibold"
              style={{ color: "var(--color-on-surface)" }}
            >
              {products.length} sản phẩm
            </h2>
          </div>

          {products.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <span
                className="material-symbols-outlined text-6xl block mb-4"
                style={{ color: "var(--color-outline)" }}
              >
                inventory_2
              </span>
              <p style={{ color: "var(--color-on-surface-variant)" }}>
                Chưa có sản phẩm nào trong danh mục này.
              </p>
            </div>
          )}
        </section>

        {/* Contact CTA */}
        <section
          className="py-12"
          style={{ backgroundColor: "var(--color-surface-container-low)" }}
        >
          <div className="max-w-[1280px] mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h2
                className="text-xl font-bold mb-1"
                style={{ color: "var(--color-on-surface)" }}
              >
                Không tìm thấy sản phẩm phù hợp?
              </h2>
              <p
                className="text-sm"
                style={{ color: "var(--color-on-surface-variant)" }}
              >
                Liên hệ để được tư vấn và báo giá theo nhu cầu của bạn.
              </p>
            </div>
            <Link
              href="/lien-he"
              className="flex-shrink-0 inline-flex items-center gap-2 text-white px-6 py-3 rounded-full font-medium text-sm transition-all hover:opacity-90 active:scale-95"
              style={{ backgroundColor: "var(--color-primary)" }}
            >
              <span className="material-symbols-outlined text-base">chat</span>
              Nhận tư vấn ngay
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
