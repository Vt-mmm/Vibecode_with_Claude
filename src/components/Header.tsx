"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navLinks = [
  { href: "/may-lanh", label: "Máy lạnh" },
  { href: "/may-giat", label: "Máy giặt" },
  { href: "/lien-he", label: "Liên hệ" },
];

export default function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header
      className="bg-white sticky top-0 z-50 w-full"
      style={{ boxShadow: "0 4px 20px rgba(0,102,204,0.08)" }}
    >
      <div className="flex justify-between items-center max-w-[1280px] mx-auto px-6 py-4 w-full">
        {/* Logo */}
        <Link
          href="/"
          className="text-2xl font-bold tracking-tight"
          style={{ color: "var(--color-primary)" }}
          aria-label="ArcticFlow - Trang chủ"
        >
          ArcticFlow
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex gap-8 items-center" aria-label="Menu chính">
          {navLinks.map((link) => {
            const active =
              pathname === link.href || pathname.startsWith(link.href + "/");
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`font-medium transition-colors duration-200 ${
                  active
                    ? "border-b-2 pb-0.5"
                    : "hover:opacity-80"
                }`}
                style={{
                  color: active
                    ? "var(--color-primary)"
                    : "var(--color-on-surface-variant)",
                  borderColor: active ? "var(--color-primary)" : undefined,
                }}
                aria-current={active ? "page" : undefined}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* CTA + Mobile toggle */}
        <div className="flex items-center gap-3">
          <Link
            href="/lien-he"
            className="hidden sm:inline-flex items-center justify-center text-white px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 hover:opacity-90 active:scale-95"
            style={{ backgroundColor: "var(--color-primary)" }}
          >
            Nhận báo giá
          </Link>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 rounded-lg transition-colors cursor-pointer"
            style={{ color: "var(--color-on-surface-variant)" }}
            onClick={() => setMobileOpen((o) => !o)}
            aria-label={mobileOpen ? "Đóng menu" : "Mở menu"}
            aria-expanded={mobileOpen}
          >
            <span className="material-symbols-outlined">
              {mobileOpen ? "close" : "menu"}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile nav */}
      {mobileOpen && (
        <nav
          className="md:hidden px-6 pb-4 flex flex-col gap-4 border-t"
          style={{ borderColor: "var(--color-outline-variant)" }}
          aria-label="Menu di động"
        >
          {navLinks.map((link) => {
            const active =
              pathname === link.href || pathname.startsWith(link.href + "/");
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-2 font-medium text-base transition-colors"
                style={{
                  color: active
                    ? "var(--color-primary)"
                    : "var(--color-on-surface-variant)",
                }}
                aria-current={active ? "page" : undefined}
              >
                {link.label}
              </Link>
            );
          })}
          <Link
            href="/lien-he"
            onClick={() => setMobileOpen(false)}
            className="text-center text-white py-2 rounded-full text-sm font-medium"
            style={{ backgroundColor: "var(--color-primary)" }}
          >
            Nhận báo giá
          </Link>
        </nav>
      )}
    </header>
  );
}
