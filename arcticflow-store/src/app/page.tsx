import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { products } from "@/lib/products";

export const metadata: Metadata = {
  title: "ArcticFlow – Máy lạnh & Máy giặt chính hãng",
  description:
    "ArcticFlow chuyên cung cấp máy lạnh inverter, máy giặt chính hãng tiết kiệm điện, bảo hành lên đến 10 năm. Giao hàng toàn quốc, lắp đặt miễn phí.",
  alternates: { canonical: "https://arcticflow.vn" },
};

const features = [
  {
    icon: "bolt",
    title: "Tiết kiệm A+++",
    desc: "Công nghệ Inverter giảm hóa đơn điện lên đến 60% so với máy thường.",
  },
  {
    icon: "build",
    title: "Lắp đặt chuyên nghiệp",
    desc: "Đội ngũ kỹ thuật viên được chứng nhận, lắp đặt chuẩn kỹ thuật, bảo đảm hiệu suất tối đa.",
  },
  {
    icon: "verified_user",
    title: "Bảo hành 10 năm",
    desc: "Bảo hành dài hạn lên đến 10 năm máy nén – cam kết chất lượng lâu dài.",
  },
  {
    icon: "local_shipping",
    title: "Giao hàng toàn quốc",
    desc: "Giao tận nơi miễn phí tại TP.HCM & Hà Nội. Vận chuyển toàn quốc trong 2–5 ngày.",
  },
];

const featuredProducts = products.slice(0, 4);

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        {/* ── Hero ── */}
        <section
          className="max-w-[1280px] mx-auto px-6 py-16 md:py-24 grid md:grid-cols-2 gap-10 items-center"
          aria-labelledby="hero-heading"
        >
          <div className="flex flex-col gap-6">
            <span
              className="inline-flex w-fit items-center gap-2 text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full"
              style={{
                backgroundColor: "var(--color-secondary-container)",
                color: "var(--color-primary)",
              }}
            >
              <span className="material-symbols-outlined text-sm">ac_unit</span>
              Thương hiệu uy tín #1
            </span>

            <h1
              id="hero-heading"
              className="text-4xl md:text-5xl font-bold leading-tight tracking-tight"
              style={{ color: "var(--color-on-surface)" }}
            >
              Kỹ thuật vượt trội.{" "}
              <span style={{ color: "var(--color-primary)" }}>
                Làm mát hoàn hảo.
              </span>
            </h1>

            <p
              className="text-lg leading-relaxed max-w-lg"
              style={{ color: "var(--color-on-surface-variant)" }}
            >
              Máy lạnh inverter và máy giặt thế hệ mới – tiết kiệm điện, làm
              sạch hiệu quả, thiết kế hiện đại cho không gian sống của bạn.
            </p>

            <div className="flex gap-3 flex-wrap">
              <Link
                href="/may-lanh"
                className="inline-flex items-center gap-2 text-white px-6 py-3 rounded-full font-medium text-sm transition-all duration-200 hover:opacity-90 active:scale-95"
                style={{ backgroundColor: "var(--color-primary)" }}
              >
                <span className="material-symbols-outlined text-base">ac_unit</span>
                Xem máy lạnh
              </Link>
              <Link
                href="/may-giat"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-medium text-sm border-2 transition-all duration-200 hover:opacity-80"
                style={{
                  color: "var(--color-primary)",
                  borderColor: "var(--color-primary)",
                }}
              >
                <span className="material-symbols-outlined text-base">local_laundry_service</span>
                Xem máy giặt
              </Link>
            </div>

            {/* Trust badges */}
            <div className="flex gap-6 flex-wrap mt-2">
              {[
                { icon: "star", text: "4.9/5 từ 2.400+ đánh giá" },
                { icon: "workspace_premium", text: "Chính hãng 100%" },
              ].map((item) => (
                <div
                  key={item.text}
                  className="flex items-center gap-1.5 text-sm font-medium"
                  style={{ color: "var(--color-on-surface-variant)" }}
                >
                  <span
                    className="material-symbols-outlined text-base"
                    style={{ color: "var(--color-primary)" }}
                  >
                    {item.icon}
                  </span>
                  {item.text}
                </div>
              ))}
            </div>
          </div>

          {/* Hero image */}
          <div
            className="relative h-[420px] md:h-[520px] w-full rounded-2xl overflow-hidden"
            style={{ boxShadow: "0 8px 40px rgba(0,102,204,0.12)" }}
          >
            <Image
              src="/assets/marketing/home-hero-appliances.jpg"
              alt="Bộ sản phẩm máy lạnh và máy giặt ArcticFlow thiết kế hiện đại"
              fill
              className="object-cover"
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </section>

        {/* ── Features ── */}
        <section
          className="py-16"
          style={{ backgroundColor: "var(--color-surface-container-low)" }}
          aria-labelledby="features-heading"
        >
          <div className="max-w-[1280px] mx-auto px-6">
            <div className="text-center mb-12">
              <h2
                id="features-heading"
                className="text-3xl font-bold"
                style={{ color: "var(--color-on-surface)" }}
              >
                Tại sao chọn ArcticFlow?
              </h2>
              <p
                className="mt-2 text-base"
                style={{ color: "var(--color-on-surface-variant)" }}
              >
                Chất lượng kỹ thuật vượt trội trong từng sản phẩm.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {features.map((f) => (
                <div
                  key={f.title}
                  className="bg-white rounded-xl p-6 flex flex-col gap-4 border transition-colors hover:border-[--color-primary]/50"
                  style={{
                    borderColor: "var(--color-outline-variant)",
                    boxShadow: "0 4px 20px rgba(0,102,204,0.06)",
                  }}
                >
                  <div
                    className="w-10 h-10 flex items-center justify-center rounded-full"
                    style={{
                      backgroundColor: "var(--color-secondary-container)",
                      color: "var(--color-primary)",
                    }}
                    aria-hidden="true"
                  >
                    <span className="material-symbols-filled">{f.icon}</span>
                  </div>
                  <h3
                    className="font-semibold text-base"
                    style={{ color: "var(--color-on-surface)" }}
                  >
                    {f.title}
                  </h3>
                  <p
                    className="text-sm leading-relaxed"
                    style={{ color: "var(--color-on-surface-variant)" }}
                  >
                    {f.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Category CTA ── */}
        <section
          className="max-w-[1280px] mx-auto px-6 py-16 grid md:grid-cols-2 gap-6"
          aria-labelledby="category-heading"
        >
          <h2 id="category-heading" className="sr-only">
            Danh mục sản phẩm
          </h2>

          {/* AC category card */}
          <Link
            href="/may-lanh"
            className="group relative rounded-2xl overflow-hidden h-64 flex items-end cursor-pointer"
            style={{ boxShadow: "0 4px 20px rgba(0,102,204,0.10)" }}
            aria-label="Xem tất cả máy lạnh ArcticFlow"
          >
            <Image
              src="/assets/categories/may-lanh-category.jpg"
              alt="Máy lạnh ArcticFlow"
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(to top, rgba(0,78,159,0.85) 0%, transparent 60%)",
              }}
            />
            <div className="relative z-10 p-6 text-white">
              <p className="text-xs font-semibold uppercase tracking-wider opacity-80 mb-1">
                Danh mục
              </p>
              <h3 className="text-2xl font-bold">Máy lạnh</h3>
              <p className="text-sm opacity-80 mt-1">
                Inverter | 1HP – 3HP | A+++ Energy
              </p>
            </div>
          </Link>

          {/* Washing machine category card */}
          <Link
            href="/may-giat"
            className="group relative rounded-2xl overflow-hidden h-64 flex items-end cursor-pointer"
            style={{ boxShadow: "0 4px 20px rgba(0,102,204,0.10)" }}
            aria-label="Xem tất cả máy giặt ArcticFlow"
          >
            <Image
              src="/assets/categories/may-giat-category.jpg"
              alt="Máy giặt ArcticFlow"
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(to top, rgba(0,78,159,0.85) 0%, transparent 60%)",
              }}
            />
            <div className="relative z-10 p-6 text-white">
              <p className="text-xs font-semibold uppercase tracking-wider opacity-80 mb-1">
                Danh mục
              </p>
              <h3 className="text-2xl font-bold">Máy giặt</h3>
              <p className="text-sm opacity-80 mt-1">
                Cửa ngang & Cửa trên | 7kg – 12kg
              </p>
            </div>
          </Link>
        </section>

        {/* ── Featured products ── */}
        <section
          className="max-w-[1280px] mx-auto px-6 pb-16"
          aria-labelledby="featured-heading"
        >
          <div className="flex items-center justify-between mb-8">
            <h2
              id="featured-heading"
              className="text-2xl font-bold"
              style={{ color: "var(--color-on-surface)" }}
            >
              Sản phẩm nổi bật
            </h2>
            <Link
              href="/may-lanh"
              className="text-sm font-medium flex items-center gap-1 hover:opacity-80 transition-opacity"
              style={{ color: "var(--color-primary)" }}
            >
              Xem tất cả
              <span className="material-symbols-outlined text-base">
                arrow_forward
              </span>
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        {/* ── Stats ── */}
        <section
          className="py-16"
          style={{ backgroundColor: "var(--color-primary)" }}
          aria-labelledby="stats-heading"
        >
          <h2 id="stats-heading" className="sr-only">
            Thống kê ArcticFlow
          </h2>
          <div className="max-w-[1280px] mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: "15.000+", label: "Sản phẩm đã bán" },
              { value: "4.9/5", label: "Đánh giá từ khách hàng" },
              { value: "10 năm", label: "Bảo hành máy nén" },
              { value: "48h", label: "Lắp đặt nhanh" },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-3xl font-bold text-white">{stat.value}</div>
                <div className="text-sm mt-1 text-white/75">{stat.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* ── Contact CTA ── */}
        <section
          className="max-w-[1280px] mx-auto px-6 py-16 text-center"
          aria-labelledby="cta-heading"
        >
          <h2
            id="cta-heading"
            className="text-3xl font-bold mb-4"
            style={{ color: "var(--color-on-surface)" }}
          >
            Cần tư vấn chọn sản phẩm?
          </h2>
          <p
            className="text-base mb-8 max-w-xl mx-auto"
            style={{ color: "var(--color-on-surface-variant)" }}
          >
            Đội ngũ chuyên gia của chúng tôi sẵn sàng tư vấn miễn phí, giúp
            bạn chọn đúng sản phẩm phù hợp với diện tích và ngân sách.
          </p>
          <Link
            href="/lien-he"
            className="inline-flex items-center gap-2 text-white px-8 py-3 rounded-full font-medium text-base transition-all duration-200 hover:opacity-90 active:scale-95"
            style={{ backgroundColor: "var(--color-primary)" }}
          >
            <span className="material-symbols-outlined">chat</span>
            Nhận tư vấn miễn phí
          </Link>
        </section>
      </main>
      <Footer />
    </>
  );
}
