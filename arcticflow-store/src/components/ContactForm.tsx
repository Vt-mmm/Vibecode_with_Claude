"use client";

export default function ContactForm() {
  return (
    <form
      className="flex flex-col gap-4"
      aria-label="Form liên hệ tư vấn"
      onSubmit={(e) => e.preventDefault()}
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="name"
            className="block text-sm font-medium mb-1.5"
            style={{ color: "var(--color-on-surface)" }}
          >
            Họ và tên{" "}
            <span aria-label="bắt buộc" className="text-red-500">
              *
            </span>
          </label>
          <input
            id="name"
            type="text"
            name="name"
            required
            autoComplete="name"
            placeholder="Nguyễn Văn A"
            className="w-full px-4 py-2.5 rounded-lg border text-sm outline-none transition-all"
            style={{
              borderColor: "var(--color-outline-variant)",
              color: "var(--color-on-surface)",
              backgroundColor: "white",
            }}
          />
        </div>
        <div>
          <label
            htmlFor="phone"
            className="block text-sm font-medium mb-1.5"
            style={{ color: "var(--color-on-surface)" }}
          >
            Số điện thoại{" "}
            <span aria-label="bắt buộc" className="text-red-500">
              *
            </span>
          </label>
          <input
            id="phone"
            type="tel"
            name="phone"
            required
            autoComplete="tel"
            placeholder="0901 234 567"
            className="w-full px-4 py-2.5 rounded-lg border text-sm outline-none transition-all"
            style={{
              borderColor: "var(--color-outline-variant)",
              color: "var(--color-on-surface)",
              backgroundColor: "white",
            }}
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="email"
          className="block text-sm font-medium mb-1.5"
          style={{ color: "var(--color-on-surface)" }}
        >
          Email
        </label>
        <input
          id="email"
          type="email"
          name="email"
          autoComplete="email"
          placeholder="example@email.com"
          className="w-full px-4 py-2.5 rounded-lg border text-sm outline-none transition-all"
          style={{
            borderColor: "var(--color-outline-variant)",
            color: "var(--color-on-surface)",
            backgroundColor: "white",
          }}
        />
      </div>

      <div>
        <fieldset>
          <legend
            className="block text-sm font-medium mb-2"
            style={{ color: "var(--color-on-surface)" }}
          >
            Sản phẩm quan tâm
          </legend>
          <div className="flex gap-3 flex-wrap">
            {["Máy lạnh", "Máy giặt", "Cả hai"].map((opt) => (
              <label
                key={opt}
                className="flex items-center gap-2 cursor-pointer text-sm"
                style={{ color: "var(--color-on-surface-variant)" }}
              >
                <input
                  type="radio"
                  name="product_type"
                  value={opt}
                  className="accent-[--color-primary]"
                />
                {opt}
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      <div>
        <label
          htmlFor="message"
          className="block text-sm font-medium mb-1.5"
          style={{ color: "var(--color-on-surface)" }}
        >
          Nhu cầu cụ thể
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          placeholder="VD: Phòng ngủ 20m², cần máy lạnh tiết kiệm điện, ngân sách khoảng 10 triệu..."
          className="w-full px-4 py-2.5 rounded-lg border text-sm outline-none transition-all resize-none"
          style={{
            borderColor: "var(--color-outline-variant)",
            color: "var(--color-on-surface)",
            backgroundColor: "white",
          }}
        />
      </div>

      <button
        type="submit"
        className="w-full text-white py-3 rounded-full font-medium text-sm transition-all hover:opacity-90 active:scale-95 cursor-pointer"
        style={{ backgroundColor: "var(--color-primary)" }}
      >
        Gửi yêu cầu tư vấn
      </button>

      <p
        className="text-xs text-center"
        style={{ color: "var(--color-on-surface-variant)" }}
      >
        Chúng tôi sẽ phản hồi trong vòng 2 giờ trong giờ làm việc.
      </p>
    </form>
  );
}
