import Link from "next/link";

const footerLinks = [
  {
    title: "Sản phẩm",
    links: [
      { href: "/may-lanh", label: "Máy lạnh" },
      { href: "/may-giat", label: "Máy giặt" },
    ],
  },
  {
    title: "Hỗ trợ",
    links: [
      { href: "/lien-he", label: "Liên hệ" },
      { href: "/lien-he", label: "Nhận báo giá" },
      { href: "/lien-he", label: "Dịch vụ lắp đặt" },
    ],
  },
  {
    title: "Pháp lý",
    links: [
      { href: "#", label: "Chính sách bảo mật" },
      { href: "#", label: "Điều khoản sử dụng" },
      { href: "#", label: "Chính sách bảo hành" },
    ],
  },
];

export default function Footer() {
  return (
    <footer
      className="mt-20"
      style={{ backgroundColor: "var(--color-surface-container)" }}
    >
      <div className="max-w-[1280px] mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link
              href="/"
              className="text-2xl font-bold"
              style={{ color: "var(--color-primary)" }}
            >
              ArcticFlow
            </Link>
            <p
              className="mt-3 text-sm leading-relaxed"
              style={{ color: "var(--color-on-surface-variant)" }}
            >
              Chuyên cung cấp máy lạnh và máy giặt chính hãng. Chất lượng kỹ
              thuật, tiết kiệm năng lượng, bảo hành dài hạn.
            </p>
            {/* Contact quick */}
            <div className="mt-4 flex flex-col gap-2">
              <a
                href="tel:19001234"
                className="flex items-center gap-2 text-sm font-medium hover:opacity-80 transition-opacity"
                style={{ color: "var(--color-primary)" }}
              >
                <span className="material-symbols-outlined text-base">call</span>
                1900 1234
              </a>
              <a
                href="mailto:info@arcticflow.vn"
                className="flex items-center gap-2 text-sm hover:opacity-80 transition-opacity"
                style={{ color: "var(--color-on-surface-variant)" }}
              >
                <span className="material-symbols-outlined text-base">mail</span>
                info@arcticflow.vn
              </a>
            </div>
          </div>

          {/* Links */}
          {footerLinks.map((group) => (
            <div key={group.title}>
              <h3
                className="text-sm font-semibold uppercase tracking-wider mb-4"
                style={{ color: "var(--color-on-surface)" }}
              >
                {group.title}
              </h3>
              <ul className="flex flex-col gap-3">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm transition-colors hover:opacity-80"
                      style={{ color: "var(--color-on-surface-variant)" }}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div
          className="mt-10 pt-6 border-t flex flex-col md:flex-row justify-between items-center gap-3"
          style={{ borderColor: "var(--color-outline-variant)" }}
        >
          <p
            className="text-sm"
            style={{ color: "var(--color-on-surface-variant)" }}
          >
            © 2025 ArcticFlow Vietnam. Tất cả quyền được bảo lưu.
          </p>
          <div className="flex items-center gap-1 text-sm" style={{ color: "var(--color-on-surface-variant)" }}>
            <span className="material-symbols-outlined text-base">location_on</span>
            TP. Hồ Chí Minh & Hà Nội
          </div>
        </div>
      </div>
    </footer>
  );
}
