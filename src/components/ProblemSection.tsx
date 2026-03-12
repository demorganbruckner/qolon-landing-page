"use client";

import Image from "next/image";
import { useScrollReveal } from "@/hooks/useScrollReveal";

export default function ProblemSection() {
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
            المشكلة
          </span>
          <div className="h-[1px] flex-1 bg-gradient-to-r from-gold/50 to-transparent" />
        </div>

        {/* Problem Image */}
        <div className="rounded-2xl overflow-hidden shadow-lg border border-emerald-deep/10">
          <Image
            src="/assets/image_2.png"
            alt="مشاكل صحية شائعة"
            width={480}
            height={600}
            className="w-full h-auto object-cover"
            sizes="480px"
          />
        </div>
      </div>
    </section>
  );
}
