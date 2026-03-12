import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import CentralForm from "@/components/CentralForm";
import ProblemSection from "@/components/ProblemSection";
import VideoSection from "@/components/VideoSection";
import AuthoritySection from "@/components/AuthoritySection";
import TestimonialsSection from "@/components/TestimonialsSection";
import StickyCTA from "@/components/StickyCTA";

export default function Home() {
  return (
    <>
      <Header />
      <main className="pt-[72px] pb-28">
        <HeroSection />
        <CentralForm />
        <ProblemSection />
        <VideoSection />
        <AuthoritySection />
        <TestimonialsSection />
      </main>
      <StickyCTA />

      {/* Footer */}
      <footer className="bg-emerald-deep text-white/70 text-center py-6 pb-24 text-xs">
        <p className="font-semibold text-gold mb-1">معشبة الحاج العروسي</p>
        <p>جميع الحقوق محفوظة © {new Date().getFullYear()}</p>
      </footer>
    </>
  );
}
