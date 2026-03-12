"use client";

import { useRef, useState } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

export default function VideoSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const { ref: sectionRef, isVisible } = useScrollReveal(0.1);

  const handlePlay = () => {
    if (videoRef.current) {
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

  const handleVideoClick = () => {
    if (videoRef.current) {
      if (videoRef.current.paused) {
        videoRef.current.play();
        setIsPlaying(true);
      } else {
        videoRef.current.pause();
        setIsPlaying(false);
      }
    }
  };

  return (
    <section className="py-8 px-4" ref={sectionRef}>
      <div
        className={`transition-all duration-700 ease-out ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        {/* Section Label */}
        <div className="flex items-center gap-2 mb-4 justify-center">
          <div className="h-[1px] flex-1 bg-gradient-to-l from-gold/50 to-transparent" />
          <span className="text-gold font-bold text-xs tracking-wider uppercase px-2">
            شاهد الفيديو
          </span>
          <div className="h-[1px] flex-1 bg-gradient-to-r from-gold/50 to-transparent" />
        </div>

        {/* Video Container */}
        <div className="relative rounded-2xl overflow-hidden shadow-xl border-2 border-emerald-deep/20 bg-black">
          <video
            ref={videoRef}
            className="w-full h-auto cursor-pointer"
            onClick={handleVideoClick}
            onEnded={() => setIsPlaying(false)}
            playsInline
            preload="metadata"
          >
            <source src="/assets/prostate_video_1.mp4" type="video/mp4" />
            المتصفح لا يدعم تشغيل الفيديو
          </video>

          {/* Custom Play Overlay */}
          {!isPlaying && (
            <div
              className="absolute inset-0 flex items-center justify-center bg-black/40 cursor-pointer transition-opacity duration-300"
              onClick={handlePlay}
            >
              {/* Animated rings */}
              <div className="absolute w-20 h-20 rounded-full border-2 border-gold/30 animate-ping" />
              <div className="absolute w-24 h-24 rounded-full border border-gold/15 animate-pulse" />

              {/* Play button */}
              <div className="relative w-16 h-16 rounded-full bg-gradient-to-br from-gold to-gold-light shadow-2xl flex items-center justify-center hover:scale-110 transition-transform">
                <svg className="w-7 h-7 text-emerald-deep mr-[-2px]" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>

              {/* Text below */}
              <p className="absolute bottom-4 text-white/80 text-xs font-semibold">
                اضغط للمشاهدة
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
