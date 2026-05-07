import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin", "vietnamese"],
  display: "swap",
  variable: "--font-sans",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://arcticflow.vn"),
  title: {
    default: "ArcticFlow – Máy lạnh & Máy giặt chính hãng",
    template: "%s | ArcticFlow",
  },
  description:
    "ArcticFlow chuyên cung cấp máy lạnh inverter, máy giặt chính hãng tiết kiệm điện, bảo hành lên đến 10 năm. Giao hàng toàn quốc, lắp đặt miễn phí tại TP.HCM & Hà Nội.",
  keywords: [
    "máy lạnh",
    "máy giặt",
    "máy lạnh inverter",
    "máy lạnh tiết kiệm điện",
    "máy giặt cửa ngang",
    "mua máy lạnh",
    "mua máy giặt",
    "ArcticFlow",
  ],
  authors: [{ name: "ArcticFlow Vietnam" }],
  creator: "ArcticFlow Vietnam",
  publisher: "ArcticFlow Vietnam",
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  openGraph: {
    type: "website",
    locale: "vi_VN",
    url: "https://arcticflow.vn",
    siteName: "ArcticFlow",
    title: "ArcticFlow – Máy lạnh & Máy giặt chính hãng",
    description:
      "Chuyên cung cấp máy lạnh inverter, máy giặt chính hãng. Bảo hành 10 năm, lắp đặt miễn phí.",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "ArcticFlow" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "ArcticFlow – Máy lạnh & Máy giặt chính hãng",
    description: "Chuyên cung cấp máy lạnh inverter, máy giặt chính hãng. Bảo hành 10 năm.",
  },
  alternates: { canonical: "https://arcticflow.vn" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi" className={inter.variable}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=swap"
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
