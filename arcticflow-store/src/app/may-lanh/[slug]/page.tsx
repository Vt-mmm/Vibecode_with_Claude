import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { getProductBySlug, getProductsByCategory, formatPrice, products } from "@/lib/products";
import ProductCard from "@/components/ProductCard";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return products
    .filter((p) => p.category === "may-lanh")
    .map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return {};

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : null;

  return {
    title: `${product.name} – Giá ${formatPrice(product.price)}${discount ? ` (Giảm ${discount}%)` : ""}`,
    description: product.shortDesc,
    keywords: [
      product.name,
      "máy lạnh inverter",
      "mua máy lạnh",
      product.energyRating,
      "ArcticFlow",
    ],
    alternates: {
      canonical: `https://arcticflow.vn/may-lanh/${product.slug}`,
    },
    openGraph: {
      title: product.name,
      description: product.shortDesc,
      url: `https://arcticflow.vn/may-lanh/${product.slug}`,
      images: [{ url: product.image, alt: product.name }],
    },
  };
}

export default async function ProductDetailPage({ params }: Props) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product || product.category !== "may-lanh") notFound();

  const related = getProductsByCategory("may-lanh")
    .filter((p) => p.slug !== slug)
    .slice(0, 3);

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : null;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.nameEn,
    description: product.description,
    image: product.images,
    brand: { "@type": "Brand", name: "ArcticFlow" },
    offers: {
      "@type": "Offer",
      priceCurrency: "VND",
      price: product.price,
      availability: "https://schema.org/InStock",
      seller: { "@type": "Organization", name: "ArcticFlow Vietnam" },
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      reviewCount: "128",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />
      <main>
        {/* Breadcrumb */}
        <nav
          className="max-w-[1280px] mx-auto px-6 pt-6 pb-2"
          aria-label="Breadcrumb"
        >
          <ol
            className="flex items-center gap-2 text-sm flex-wrap"
            itemScope
            itemType="https://schema.org/BreadcrumbList"
          >
            {[
              { href: "/", label: "Trang chủ", pos: 1 },
              { href: "/may-lanh", label: "Máy lạnh", pos: 2 },
            ].map((item) => (
              <li
                key={item.href}
                className="flex items-center gap-2"
                itemProp="itemListElement"
                itemScope
                itemType="https://schema.org/ListItem"
              >
                <Link
                  href={item.href}
                  itemProp="item"
                  className="hover:opacity-80 transition-opacity"
                  style={{ color: "var(--color-on-surface-variant)" }}
                >
                  <span itemProp="name">{item.label}</span>
                </Link>
                <meta itemProp="position" content={String(item.pos)} />
                <span style={{ color: "var(--color-outline)" }}>/</span>
              </li>
            ))}
            <li
              itemProp="itemListElement"
              itemScope
              itemType="https://schema.org/ListItem"
            >
              <span
                className="font-medium"
                style={{ color: "var(--color-on-surface)" }}
                itemProp="name"
                aria-current="page"
              >
                {product.name}
              </span>
              <meta itemProp="position" content="3" />
            </li>
          </ol>
        </nav>

        {/* Product hero */}
        <section
          className="max-w-[1280px] mx-auto px-6 py-8 grid md:grid-cols-2 gap-10"
          aria-labelledby="product-title"
        >
          {/* Images */}
          <div className="space-y-3">
            <div
              className="relative h-80 md:h-[440px] rounded-2xl overflow-hidden"
              style={{ backgroundColor: "var(--color-surface-container-low)" }}
            >
              <Image
                src={product.images[0]}
                alt={product.name}
                fill
                className="object-cover"
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              {product.badge && (
                <span
                  className="absolute top-4 left-4 text-xs font-bold px-3 py-1 rounded-full"
                  style={
                    product.badge === "sale"
                      ? { backgroundColor: "#ebc300", color: "#231b00" }
                      : product.badge === "new"
                      ? { backgroundColor: "var(--color-primary)", color: "#fff" }
                      : { backgroundColor: "#ba1a1a", color: "#fff" }
                  }
                >
                  {product.badge === "sale" ? "Giảm giá" : product.badge === "new" ? "Mới" : "Hot"}
                </span>
              )}
            </div>

            {/* Thumbnail strip */}
            {product.images.length > 1 && (
              <div className="flex gap-2 overflow-x-auto">
                {product.images.map((img, i) => (
                  <div
                    key={i}
                    className="relative flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2"
                    style={{
                      borderColor:
                        i === 0
                          ? "var(--color-primary)"
                          : "var(--color-outline-variant)",
                    }}
                  >
                    <Image
                      src={img}
                      alt={`${product.name} - ảnh ${i + 1}`}
                      fill
                      className="object-cover"
                      sizes="80px"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Info */}
          <div className="flex flex-col gap-5">
            <div>
              <p
                className="text-sm font-medium uppercase tracking-wide mb-1"
                style={{ color: "var(--color-on-surface-variant)" }}
              >
                {product.categoryLabel}
              </p>
              <h1
                id="product-title"
                className="text-2xl md:text-3xl font-bold leading-snug"
                style={{ color: "var(--color-on-surface)" }}
              >
                {product.name}
              </h1>
            </div>

            {/* Rating */}
            <div className="flex items-center gap-2">
              <div
                className="flex"
                role="img"
                aria-label="Đánh giá 4.9 trên 5 sao"
              >
                {[1, 2, 3, 4, 5].map((s) => (
                  <span
                    key={s}
                    className="material-symbols-filled text-base"
                    style={{ color: s <= 4 ? "#ebc300" : "var(--color-outline-variant)" }}
                  >
                    star
                  </span>
                ))}
              </div>
              <span
                className="text-sm"
                style={{ color: "var(--color-on-surface-variant)" }}
              >
                4.9 (128 đánh giá)
              </span>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-3 flex-wrap">
              <span
                className="text-3xl font-bold"
                style={{ color: "var(--color-primary)" }}
              >
                {formatPrice(product.price)}
              </span>
              {product.originalPrice && (
                <>
                  <span
                    className="text-base line-through"
                    style={{ color: "var(--color-outline)" }}
                  >
                    {formatPrice(product.originalPrice)}
                  </span>
                  {discount && (
                    <span
                      className="text-sm font-bold px-2 py-0.5 rounded"
                      style={{ backgroundColor: "#ffdad6", color: "#ba1a1a" }}
                    >
                      -{discount}%
                    </span>
                  )}
                </>
              )}
            </div>

            {/* Short desc */}
            <p
              className="text-base leading-relaxed"
              style={{ color: "var(--color-on-surface-variant)" }}
            >
              {product.shortDesc}
            </p>

            {/* Energy + quick specs */}
            <div
              className="rounded-xl p-4 flex flex-col gap-3"
              style={{ backgroundColor: "var(--color-surface-container-low)" }}
            >
              <div className="flex items-center gap-3">
                <span
                  className="text-sm font-bold px-3 py-1 rounded-lg text-white"
                  style={{ backgroundColor: "#2e7d32" }}
                >
                  {product.energyRating}
                </span>
                <span
                  className="text-sm font-medium"
                  style={{ color: "var(--color-on-surface)" }}
                >
                  Nhãn năng lượng quốc gia
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {product.specs.slice(0, 4).map((spec) => (
                  <div key={spec.label} className="flex flex-col">
                    <span
                      className="text-xs"
                      style={{ color: "var(--color-on-surface-variant)" }}
                    >
                      {spec.label}
                    </span>
                    <span
                      className="text-sm font-semibold"
                      style={{ color: "var(--color-on-surface)" }}
                    >
                      {spec.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div className="flex gap-3">
              <Link
                href="/lien-he"
                className="flex-1 text-center text-white py-3 rounded-full font-medium text-sm transition-all hover:opacity-90 active:scale-95"
                style={{ backgroundColor: "var(--color-primary)" }}
              >
                Nhận báo giá ngay
              </Link>
              <Link
                href="/lien-he"
                className="flex-1 text-center py-3 rounded-full font-medium text-sm border-2 transition-all hover:opacity-80"
                style={{
                  color: "var(--color-primary)",
                  borderColor: "var(--color-primary)",
                }}
              >
                Tư vấn miễn phí
              </Link>
            </div>

            {/* Trust */}
            <div className="flex flex-wrap gap-4">
              {[
                { icon: "verified", text: "Chính hãng 100%" },
                { icon: "local_shipping", text: "Lắp đặt tận nơi" },
                { icon: "workspace_premium", text: "Bảo hành chính hãng" },
              ].map((item) => (
                <div
                  key={item.text}
                  className="flex items-center gap-1.5 text-xs font-medium"
                  style={{ color: "var(--color-on-surface-variant)" }}
                >
                  <span
                    className="material-symbols-filled text-base"
                    style={{ color: "var(--color-primary)" }}
                  >
                    {item.icon}
                  </span>
                  {item.text}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Description + Specs + Features */}
        <section
          className="max-w-[1280px] mx-auto px-6 pb-16 grid md:grid-cols-3 gap-8"
          aria-label="Thông tin sản phẩm"
        >
          {/* Description */}
          <div className="md:col-span-2 space-y-8">
            <div>
              <h2
                className="text-xl font-bold mb-4"
                style={{ color: "var(--color-on-surface)" }}
              >
                Mô tả sản phẩm
              </h2>
              <p
                className="text-base leading-relaxed"
                style={{ color: "var(--color-on-surface-variant)" }}
              >
                {product.description}
              </p>
            </div>

            <div>
              <h2
                className="text-xl font-bold mb-4"
                style={{ color: "var(--color-on-surface)" }}
              >
                Tính năng nổi bật
              </h2>
              <ul className="flex flex-col gap-3">
                {product.features.map((f) => (
                  <li key={f} className="flex items-start gap-3">
                    <span
                      className="material-symbols-filled text-base mt-0.5 flex-shrink-0"
                      style={{ color: "var(--color-primary)" }}
                    >
                      check_circle
                    </span>
                    <span
                      className="text-sm leading-relaxed"
                      style={{ color: "var(--color-on-surface-variant)" }}
                    >
                      {f}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Specs */}
          <div>
            <h2
              className="text-xl font-bold mb-4"
              style={{ color: "var(--color-on-surface)" }}
            >
              Thông số kỹ thuật
            </h2>
            <div
              className="rounded-xl overflow-hidden border"
              style={{ borderColor: "var(--color-outline-variant)" }}
            >
              {product.specs.map((spec, i) => (
                <div
                  key={spec.label}
                  className="flex justify-between items-center px-4 py-3 text-sm"
                  style={{
                    backgroundColor:
                      i % 2 === 0
                        ? "var(--color-surface-container-low)"
                        : "white",
                    borderBottomColor: "var(--color-outline-variant)",
                    borderBottomWidth: i < product.specs.length - 1 ? 1 : 0,
                    borderBottomStyle: "solid",
                  }}
                >
                  <span style={{ color: "var(--color-on-surface-variant)" }}>
                    {spec.label}
                  </span>
                  <span
                    className="font-medium text-right"
                    style={{ color: "var(--color-on-surface)" }}
                  >
                    {spec.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Related products */}
        {related.length > 0 && (
          <section
            className="py-12"
            style={{ backgroundColor: "var(--color-surface-container-low)" }}
            aria-labelledby="related-heading"
          >
            <div className="max-w-[1280px] mx-auto px-6">
              <h2
                id="related-heading"
                className="text-xl font-bold mb-6"
                style={{ color: "var(--color-on-surface)" }}
              >
                Sản phẩm liên quan
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {related.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
