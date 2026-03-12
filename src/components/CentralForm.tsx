"use client";

import { useState } from "react";

declare global {
  interface Window {
    ttq?: {
      track: (event: string, data?: Record<string, unknown>) => void;
    };
  }
}

const MOROCCAN_CITIES = [
  "الدار البيضاء",
  "الرباط",
  "مراكش",
  "فاس",
  "طنجة",
  "أكادير",
  "مكناس",
  "وجدة",
  "القنيطرة",
  "تطوان",
  "سلا",
  "الجديدة",
  "بني ملال",
  "خريبكة",
  "آسفي",
  "الناظور",
  "العيون",
  "خنيفرة",
  "تازة",
  "سطات",
  "أخرى",
];

export default function CentralForm() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    city: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      await fetch(
        "https://script.google.com/macros/s/YOUR_GOOGLE_SHEETS_API_ENDPOINT/exec",
        {
          method: "POST",
          mode: "no-cors",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...formData, source: "central-form" }),
        }
      );

      // Fire TikTok CompletePayment event
      if (typeof window !== "undefined" && window.ttq) {
        window.ttq.track("CompletePayment", {
          content_name: "Maachaba Laroussi Order",
          value: 1,
          currency: "MAD",
        });
      }

      setSubmitted(true);
    } catch (error) {
      console.error("Form submission error:", error);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="order-form" className="py-16 px-4">
      <div className="bg-white rounded-3xl shadow-2xl border border-gold/25 p-8 relative overflow-hidden">
        {/* Decorative corners */}
        <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-gold/15 to-transparent rounded-bl-full" />
        <div className="absolute bottom-0 left-0 w-20 h-20 bg-gradient-to-tr from-emerald-deep/10 to-transparent rounded-tr-full" />

        {/* Header */}
        <div className="text-center mb-8 relative z-10">
          <h2 className="text-emerald-deep font-extrabold text-2xl mb-2">
            أطلب منتجك الآن
          </h2>
          <p className="text-gray-500 text-base">
            الدفع عند الاستلام • التوصيل لجميع المدن
          </p>
          <div className="w-16 h-1 bg-gradient-to-l from-gold to-gold-light mx-auto mt-4 rounded-full" />
        </div>

        {submitted ? (
          <div className="text-center py-10 relative z-10">
            <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-emerald-deep/10 flex items-center justify-center">
              <svg
                className="w-10 h-10 text-emerald-deep"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <h3 className="text-emerald-deep font-bold text-xl mb-2">
              شكراً لك! 🎉
            </h3>
            <p className="text-gray-500 text-base leading-relaxed mb-5">
              تم تسجيل طلبك بنجاح.
              <br />
              سيتم التواصل معك قريباً لتأكيد الطلب.
            </p>
            <div className="inline-flex items-center gap-2 bg-emerald-deep/5 px-5 py-3 rounded-full">
              <svg
                className="w-5 h-5 text-emerald-deep"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                />
              </svg>
              <span className="text-emerald-deep text-sm font-semibold">
                سنتصل بك خلال 24 ساعة
              </span>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
            {/* Name */}
            <div>
              <label className="block text-lg font-bold text-emerald-deep mb-3">
                الاسم الكامل
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                placeholder="أدخل اسمك الكامل"
                className="w-full px-5 h-14 rounded-2xl border-2 border-gray-200 bg-gray-50 text-lg focus:outline-none focus:border-gold focus:ring-3 focus:ring-gold/20 transition-all placeholder:text-gray-400"
              />
            </div>

            {/* Phone */}
            <div>
              <label className="block text-lg font-bold text-emerald-deep mb-3">
                رقم الهاتف
              </label>
              <input
                type="tel"
                required
                value={formData.phone}
                onChange={(e) =>
                  setFormData({ ...formData, phone: e.target.value })
                }
                placeholder="06XXXXXXXX"
                className="w-full px-5 h-14 rounded-2xl border-2 border-gray-200 bg-gray-50 text-lg focus:outline-none focus:border-gold focus:ring-3 focus:ring-gold/20 transition-all placeholder:text-gray-400"
                dir="ltr"
              />
            </div>

            {/* City */}
            <div>
              <label className="block text-lg font-bold text-emerald-deep mb-3">
                مدينة التوصيل
              </label>
              <select
                required
                value={formData.city}
                onChange={(e) =>
                  setFormData({ ...formData, city: e.target.value })
                }
                className="w-full px-5 h-14 rounded-2xl border-2 border-gray-200 bg-gray-50 text-lg focus:outline-none focus:border-gold focus:ring-3 focus:ring-gold/20 transition-all appearance-none cursor-pointer"
              >
                <option value="" disabled>
                  اختر مدينتك
                </option>
                {MOROCCAN_CITIES.map((city) => (
                  <option key={city} value={city}>
                    {city}
                  </option>
                ))}
              </select>
            </div>

            {/* Submit button */}
            <button
              type="submit"
              disabled={submitting}
              className="w-full py-6 rounded-2xl bg-gradient-to-l from-urgent-red to-red-600 text-white font-extrabold text-xl shadow-xl hover:shadow-2xl transition-all active:scale-[0.97] disabled:opacity-60 mt-3"
            >
              {submitting ? (
                <span className="flex items-center justify-center gap-3">
                  <svg
                    className="animate-spin h-6 w-6"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                      fill="none"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                    />
                  </svg>
                  جاري الإرسال...
                </span>
              ) : (
                "أطلب الآن - الدفع عند الاستلام ✓"
              )}
            </button>

            {/* Trust badge */}
            <p className="text-center text-gray-400 text-xs mt-3">
              🔒 بياناتك محمية ولن يتم مشاركتها مع أي طرف ثالث
            </p>
          </form>
        )}
      </div>
    </section>
  );
}
