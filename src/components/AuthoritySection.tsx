"use client";

import Image from "next/image";
import { useScrollReveal } from "@/hooks/useScrollReveal";

function RevealImage({
  src,
  alt,
  delay = 0,
}: {
  src: string;
  alt: string;
  delay?: number;
}) {
  const { ref, isVisible } = useScrollReveal(0.1);

  return (
    <div ref={ref}>
      <div
        className={`transition-all ease-out ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
        style={{
          transitionDuration: "700ms",
          transitionDelay: `${delay}ms`,
        }}
      >
        <div className="rounded-2xl overflow-hidden shadow-lg border border-emerald-deep/10">
          <Image
            src={src}
            alt={alt}
            width={480}
            height={600}
            className="w-full h-auto object-cover"
            sizes="480px"
          />
        </div>
      </div>
    </div>
  );
}

export default function AuthoritySection() {
  return (
    <section className="py-8 px-4">
      {/* Section Label */}
      <div className="flex items-center gap-2 mb-6 justify-center">
        <div className="h-[1px] flex-1 bg-gradient-to-l from-gold/50 to-transparent" />
        <span className="text-gold font-bold text-xs tracking-wider uppercase px-2">
          لماذا نحن؟
        </span>
        <div className="h-[1px] flex-1 bg-gradient-to-r from-gold/50 to-transparent" />
      </div>

      <div className="space-y-6">
        <RevealImage
          src="/assets/image_3.png"
          alt="خبرة وتجربة طويلة في الأعشاب الطبيعية"
          delay={0}
        />
        <RevealImage
          src="/assets/image_4.png"
          alt="منتجات طبيعية 100% بدون مواد كيميائية"
          delay={100}
        />
        <RevealImage
          src="/assets/image_5.png"
          alt="شهادات ونتائج حقيقية من عملائنا"
          delay={200}
        />
      </div>
    </section>
  );
}
