"use client";

import Image from "next/image";

export default function HeroSection() {
  return (
    <section className="relative">
      <div className="relative w-full">
        <Image
          src="/assets/image_1.png"
          alt="معشبة الحاج العروسي - منتجات طبيعية مغربية"
          width={480}
          height={600}
          className="w-full h-auto object-cover"
          priority
          sizes="480px"
        />
      </div>
    </section>
  );
}
