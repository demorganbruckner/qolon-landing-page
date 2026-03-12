"use client";

export default function StickyCTA() {
  const handleClick = () => {
    const formSection = document.getElementById("order-form");
    if (formSection) {
      formSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 p-3 pointer-events-none">
      <div className="mx-auto max-w-[480px]">
        <button
          onClick={handleClick}
          className="w-full py-5 rounded-2xl bg-gradient-to-l from-urgent-red to-red-600 text-white font-extrabold text-lg shadow-2xl animate-pulse-cta-strong pointer-events-auto active:scale-[0.96] transition-transform border-2 border-white/20"
        >
          <span className="flex items-center justify-center gap-3">
            <svg className="w-6 h-6 animate-float" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z" />
            </svg>
            أطلب الآن - الدفع عند الاستلام
          </span>
        </button>
      </div>
    </div>
  );
}
