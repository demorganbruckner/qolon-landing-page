"use client";

import { useState, useCallback } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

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

export default function MultiStepForm() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    city: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const { ref, isVisible } = useScrollReveal(0.1);

  const handleSubmit = useCallback(async () => {
    setSubmitting(true);

    try {
      await fetch(
        "https://script.google.com/macros/s/YOUR_GOOGLE_SHEETS_API_ENDPOINT/exec",
        {
          method: "POST",
          mode: "no-cors",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...formData, source: "main-form" }),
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

      setStep(3);
    } catch (error) {
      console.error("Form submission error:", error);
    } finally {
      setSubmitting(false);
    }
  }, [formData]);

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 1) {
      setStep(2);
    } else if (step === 2) {
      handleSubmit();
    }
  };

  return (
    <section id="order-form" className="py-10 px-4" ref={ref}>
      <div
        className={`transition-all duration-700 ease-out ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        {/* Section Header */}
        <div className="text-center mb-6">
          <h2 className="text-emerald-deep font-bold text-xl mb-1">
            أطلب منتجك الآن
          </h2>
          <p className="text-gray-500 text-xs">
            الدفع عند الاستلام • التوصيل لجميع المدن
          </p>
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-2xl shadow-xl border border-gold/20 overflow-hidden">
          {/* Progress Bar */}
          <div className="flex items-center bg-cream-dark">
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex-1 relative">
                <div
                  className={`h-1.5 transition-all duration-500 ${
                    s <= step
                      ? "bg-gradient-to-l from-gold to-gold-light"
                      : "bg-gray-200"
                  }`}
                />
                <div className="flex items-center justify-center py-2">
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300 ${
                      s < step
                        ? "bg-emerald-deep text-white"
                        : s === step
                        ? "bg-gold text-emerald-deep ring-2 ring-gold/30 ring-offset-1"
                        : "bg-gray-200 text-gray-400"
                    }`}
                  >
                    {s < step ? (
                      <svg
                        className="w-3.5 h-3.5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={3}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    ) : (
                      s
                    )}
                  </div>
                </div>
                <p
                  className={`text-center text-[10px] pb-2 font-semibold ${
                    s <= step ? "text-emerald-deep" : "text-gray-400"
                  }`}
                >
                  {s === 1
                    ? "البيانات"
                    : s === 2
                    ? "التوصيل"
                    : "تأكيد"}
                </p>
              </div>
            ))}
          </div>

          <div className="p-5">
            {/* Step 1: Personal Info */}
            {step === 1 && (
              <form onSubmit={handleNext} className="space-y-4 animate-fade-in">
                <div>
                  <label className="block text-sm font-semibold text-emerald-deep mb-1.5">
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
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 transition-all placeholder:text-gray-400"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-emerald-deep mb-1.5">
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
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 transition-all placeholder:text-gray-400"
                    dir="ltr"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-gradient-to-l from-emerald-deep to-emerald-light text-white font-bold text-sm shadow-lg hover:shadow-xl transition-all active:scale-[0.98]"
                >
                  التالي ←
                </button>
              </form>
            )}

            {/* Step 2: City */}
            {step === 2 && (
              <form onSubmit={handleNext} className="space-y-4 animate-fade-in">
                <div>
                  <label className="block text-sm font-semibold text-emerald-deep mb-1.5">
                    مدينة التوصيل
                  </label>
                  <select
                    required
                    value={formData.city}
                    onChange={(e) =>
                      setFormData({ ...formData, city: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 transition-all appearance-none cursor-pointer"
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

                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="flex-1 py-3.5 rounded-xl border-2 border-gray-200 text-gray-500 font-bold text-sm hover:bg-gray-50 transition-all active:scale-[0.98]"
                  >
                    → رجوع
                  </button>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="flex-[2] py-3.5 rounded-xl bg-gradient-to-l from-urgent-red to-red-500 text-white font-bold text-sm shadow-lg hover:shadow-xl transition-all active:scale-[0.98] disabled:opacity-60"
                  >
                    {submitting ? (
                      <span className="flex items-center justify-center gap-2">
                        <svg
                          className="animate-spin h-4 w-4"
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
                      "تأكيد الطلب ✓"
                    )}
                  </button>
                </div>
              </form>
            )}

            {/* Step 3: Thank You */}
            {step === 3 && (
              <div className="text-center py-6 animate-fade-in">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-emerald-deep/10 flex items-center justify-center">
                  <svg
                    className="w-8 h-8 text-emerald-deep"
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
                <h3 className="text-emerald-deep font-bold text-lg mb-2">
                  شكراً لك! 🎉
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-4">
                  تم تسجيل طلبك بنجاح.
                  <br />
                  سيتم التواصل معك قريباً لتأكيد الطلب.
                </p>
                <div className="inline-flex items-center gap-2 bg-emerald-deep/5 px-4 py-2 rounded-full">
                  <svg
                    className="w-4 h-4 text-emerald-deep"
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
                  <span className="text-emerald-deep text-xs font-semibold">
                    سنتصل بك خلال 24 ساعة
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
