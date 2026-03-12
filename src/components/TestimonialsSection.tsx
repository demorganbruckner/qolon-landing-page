"use client";

import Image from "next/image";
import { useScrollReveal } from "@/hooks/useScrollReveal";

export default function TestimonialsSection() {
  const { ref, isVisible } = useScrollReveal(0.1);

  return (
    <section className="py-8 px-4" ref={ref}>
      <div
        className={`transition-all duration-700 ease-out ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        {/* Section Label */}
        <div className="flex items-center gap-2 mb-4 justify-center">
          <div className="h-[1px] flex-1 bg-gradient-to-l from-gold/50 to-transparent" />
          <span className="text-gold font-bold text-xs tracking-wider uppercase px-2">
            آراء عملائنا
          </span>
          <div className="h-[1px] flex-1 bg-gradient-to-r from-gold/50 to-transparent" />
        </div>

        {/* Testimonials Wall */}
        <div className="rounded-2xl overflow-hidden shadow-xl border-2 border-gold/20 relative">
          <Image
            src="/assets/image_6.png"
            alt="شهادات وتجارب عملاء معشبة الحاج العروسي"
            width={480}
            height={800}
            className="w-full h-auto object-cover"
            sizes="480px"
          />
          {/* Gold shimmer overlay at top */}
          <div className="absolute top-0 left-0 right-0 h-12 bg-gradient-to-b from-gold/10 to-transparent" />
        </div>
      </div>
    </section>
  );
}
