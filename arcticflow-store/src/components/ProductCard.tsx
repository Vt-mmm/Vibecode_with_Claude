import Link from "next/link";
import Image from "next/image";
import { formatPrice } from "@/lib/products";
import { Product } from "@/types/product";

const badgeConfig = {
  new: { label: "Mới", bg: "#004e9f", color: "#fff" },
  sale: { label: "Giảm giá", bg: "#ebc300", color: "#231b00" },
  hot: { label: "Hot", bg: "#ba1a1a", color: "#fff" },
};

const energyColors: Record<string, string> = {
  "A+++": "#2e7d32",
  "A++": "#388e3c",
  "A+": "#43a047",
  A: "#66bb6a",
};

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const discount =
    product.originalPrice
      ? Math.round(
          ((product.originalPrice - product.price) / product.originalPrice) * 100
        )
      : null;
  const badge = product.badge ? badgeConfig[product.badge] : null;
  const energyColor = energyColors[product.energyRating] ?? "#66bb6a";

  return (
    <article
      className="group relative bg-white rounded-xl border overflow-hidden transition-all duration-200 hover:shadow-lg cursor-pointer flex flex-col h-full"
      style={{
        borderColor: "var(--color-outline-variant)",
        boxShadow: "0 2px 8px rgba(0,102,204,0.05)",
      }}
    >
      <Link
        href={`/${product.category}/${product.slug}`}
        className="flex flex-col flex-1"
        aria-label={`Xem chi tiết ${product.name}`}
      >
        {/* Image */}
        <div
          className="relative h-52 overflow-hidden flex-shrink-0"
          style={{ backgroundColor: "var(--color-surface-container-low)" }}
        >
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />

          {/* Badge */}
          {badge && (
            <span
              className="absolute top-3 left-3 text-xs font-bold px-2 py-1 rounded-full"
              style={{ backgroundColor: badge.bg, color: badge.color }}
            >
              {badge.label}
            </span>
          )}

          {/* Energy rating */}
          <span
            className="absolute top-3 right-3 text-xs font-bold px-2 py-1 rounded-md text-white"
            style={{ backgroundColor: energyColor }}
            aria-label={`Tiết kiệm năng lượng: ${product.energyRating}`}
          >
            {product.energyRating}
          </span>
        </div>

        {/* Content */}
        <div className="p-4 flex flex-col flex-1">
          {/* Category label */}
          <p
            className="text-xs font-medium uppercase tracking-wide mb-1"
            style={{ color: "var(--color-on-surface-variant)" }}
          >
            {product.categoryLabel}
          </p>

          {/* Product name – fixed 2-line height */}
          <h2
            className="font-semibold text-base leading-snug line-clamp-2 mb-2 min-h-[2.75rem] group-hover:text-[--color-primary] transition-colors"
            style={{ color: "var(--color-on-surface)" }}
          >
            {product.name}
          </h2>

          {/* Short description – fixed 2-line height, grows to push price down */}
          <p
            className="text-sm leading-relaxed line-clamp-2 min-h-[2.5rem] flex-1"
            style={{ color: "var(--color-on-surface-variant)" }}
          >
            {product.shortDesc}
          </p>

          {/* Price – always at bottom of content area */}
          <div className="flex items-baseline gap-2 flex-wrap mt-3 min-h-[3.25rem]">
            <span
              className="text-xl font-bold"
              style={{ color: "var(--color-primary)" }}
            >
              {formatPrice(product.price)}
            </span>
            {product.originalPrice ? (
              <div className="flex items-center gap-1.5 flex-wrap">
                <span
                  className="text-sm line-through"
                  style={{ color: "var(--color-outline)" }}
                >
                  {formatPrice(product.originalPrice)}
                </span>
                {discount && (
                  <span
                    className="text-xs font-bold px-1.5 py-0.5 rounded"
                    style={{
                      backgroundColor: "#ffdad6",
                      color: "#ba1a1a",
                    }}
                  >
                    -{discount}%
                  </span>
                )}
              </div>
            ) : (
              /* Spacer to keep consistent height when no discount */
              <span className="text-sm invisible">placeholder</span>
            )}
          </div>
        </div>
      </Link>

      {/* CTA – always at card bottom */}
      <div className="px-4 pb-4 mt-auto">
        <Link
          href={`/${product.category}/${product.slug}`}
          className="block w-full text-center py-2.5 rounded-lg text-sm font-medium transition-all duration-200 hover:opacity-90 active:scale-95"
          style={{
            backgroundColor: "var(--color-secondary-container)",
            color: "var(--color-primary)",
          }}
        >
          Xem chi tiết
        </Link>
      </div>
    </article>
  );
}
