import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Liên hệ – Tư vấn & Báo giá miễn phí",
  description:
    "Liên hệ ArcticFlow để được tư vấn chọn máy lạnh, máy giặt phù hợp và nhận báo giá miễn phí. Hotline: 1900 1234. Phục vụ toàn quốc.",
  alternates: { canonical: "https://arcticflow.vn/lien-he" },
};

const contactInfo = [
  {
    icon: "call",
    label: "Hotline",
    value: "1900 1234",
    sub: "Thứ 2 – Thứ 7, 8:00 – 20:00",
    href: "tel:19001234",
  },
  {
    icon: "mail",
    label: "Email",
    value: "info@arcticflow.vn",
    sub: "Phản hồi trong vòng 24 giờ",
    href: "mailto:info@arcticflow.vn",
  },
  {
    icon: "location_on",
    label: "Showroom TP.HCM",
    value: "123 Nguyễn Văn Linh, Q.7",
    sub: "TP. Hồ Chí Minh",
    href: undefined,
  },
  {
    icon: "location_on",
    label: "Showroom Hà Nội",
    value: "456 Lê Văn Lương, Cầu Giấy",
    sub: "Hà Nội",
    href: undefined,
  },
];

export default function LienHePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "ArcticFlow Vietnam",
    description:
      "Chuyên cung cấp máy lạnh và máy giặt chính hãng chất lượng cao.",
    url: "https://arcticflow.vn",
    telephone: "19001234",
    email: "info@arcticflow.vn",
    address: {
      "@type": "PostalAddress",
      streetAddress: "123 Nguyễn Văn Linh",
      addressLocality: "Quận 7",
      addressRegion: "TP. Hồ Chí Minh",
      addressCountry: "VN",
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
        {/* Hero */}
        <section
          className="max-w-[1280px] mx-auto px-6 py-12 md:py-16 text-center"
          aria-labelledby="contact-heading"
        >
          <h1
            id="contact-heading"
            className="text-3xl md:text-4xl font-bold mb-4"
            style={{ color: "var(--color-on-surface)" }}
          >
            Liên hệ với chúng tôi
          </h1>
          <p
            className="text-base md:text-lg max-w-2xl mx-auto"
            style={{ color: "var(--color-on-surface-variant)" }}
          >
            Đội ngũ chuyên gia sẵn sàng tư vấn miễn phí, giúp bạn chọn đúng
            sản phẩm phù hợp với nhu cầu và ngân sách.
          </p>
        </section>

        {/* Contact cards + Form */}
        <section className="max-w-[1280px] mx-auto px-6 pb-16 grid md:grid-cols-2 gap-10">
          {/* Left: contact info */}
          <div className="flex flex-col gap-4">
            <h2
              className="text-xl font-bold mb-2"
              style={{ color: "var(--color-on-surface)" }}
            >
              Thông tin liên hệ
            </h2>

            {contactInfo.map((info) => (
              <div
                key={info.label}
                className="flex items-start gap-4 bg-white rounded-xl p-5 border"
                style={{
                  borderColor: "var(--color-outline-variant)",
                  boxShadow: "0 2px 8px rgba(0,102,204,0.05)",
                }}
              >
                <div
                  className="w-10 h-10 flex items-center justify-center rounded-full flex-shrink-0"
                  style={{
                    backgroundColor: "var(--color-secondary-container)",
                    color: "var(--color-primary)",
                  }}
                  aria-hidden="true"
                >
                  <span className="material-symbols-filled">{info.icon}</span>
                </div>
                <div>
                  <p
                    className="text-xs font-semibold uppercase tracking-wide mb-0.5"
                    style={{ color: "var(--color-on-surface-variant)" }}
                  >
                    {info.label}
                  </p>
                  {info.href ? (
                    <a
                      href={info.href}
                      className="text-base font-semibold hover:opacity-80 transition-opacity"
                      style={{ color: "var(--color-primary)" }}
                    >
                      {info.value}
                    </a>
                  ) : (
                    <p
                      className="text-base font-semibold"
                      style={{ color: "var(--color-on-surface)" }}
                    >
                      {info.value}
                    </p>
                  )}
                  <p
                    className="text-sm mt-0.5"
                    style={{ color: "var(--color-on-surface-variant)" }}
                  >
                    {info.sub}
                  </p>
                </div>
              </div>
            ))}

            {/* Working hours */}
            <div
              className="rounded-xl p-5 border"
              style={{
                backgroundColor: "var(--color-surface-container-low)",
                borderColor: "var(--color-outline-variant)",
              }}
            >
              <h3
                className="font-semibold mb-3 flex items-center gap-2"
                style={{ color: "var(--color-on-surface)" }}
              >
                <span
                  className="material-symbols-filled text-base"
                  style={{ color: "var(--color-primary)" }}
                >
                  schedule
                </span>
                Giờ làm việc
              </h3>
              <div className="flex flex-col gap-1 text-sm">
                {[
                  { day: "Thứ 2 – Thứ 6", time: "8:00 – 20:00" },
                  { day: "Thứ 7", time: "8:00 – 18:00" },
                  { day: "Chủ nhật", time: "9:00 – 17:00" },
                ].map((row) => (
                  <div key={row.day} className="flex justify-between">
                    <span style={{ color: "var(--color-on-surface-variant)" }}>
                      {row.day}
                    </span>
                    <span
                      className="font-medium"
                      style={{ color: "var(--color-on-surface)" }}
                    >
                      {row.time}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: form */}
          <div>
            <h2
              className="text-xl font-bold mb-6"
              style={{ color: "var(--color-on-surface)" }}
            >
              Gửi yêu cầu tư vấn
            </h2>
            <ContactForm />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
