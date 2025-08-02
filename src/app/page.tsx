import { Header } from "@/components/header";
import { HeroSection } from "@/components/hero-section";
import { IntroductionsSection } from "@/components/introductions-section";
import { LettersSection } from "@/components/letters-section";
import { MapSection } from "@/components/map-section";
import { FlightPathSection } from "@/components/flight-path-section";
import { MemoriesSection } from "@/components/memories-section";
import { FloatingHeart } from "@/components/floating-heart";

export default function Home() {
  return (
    <div className="flex flex-col min-h-[100dvh]">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <IntroductionsSection />
        <LettersSection />
        <MapSection />
        <FlightPathSection />
        <MemoriesSection />
      </main>
      <FloatingHeart />
    </div>
  );
}
