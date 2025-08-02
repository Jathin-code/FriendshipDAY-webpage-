import { Header } from "@/components/header";
import { HeroSection } from "@/components/hero-section";
import { IntroductionsSection } from "@/components/introductions-section";
import { LettersSection } from "@/components/letters-section";
import { MemoriesSection } from "@/components/memories-section";
import { CertificateSection } from "@/components/certificate-section";
import { ContinuousAnimation } from "@/components/continuous-animation";
import { WarrantySection } from "@/components/warranty-section";
import { SearchSection } from "@/components/search-section";
import { BoardingPassSection } from "@/components/boarding-pass-section";
import { NutritionFactsSection } from "@/components/nutrition-facts-section";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <div className="flex flex-col min-h-[100dvh] relative overflow-hidden bg-background text-foreground">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <IntroductionsSection />
        <LettersSection />
        <BoardingPassSection />
        <MemoriesSection />
        <NutritionFactsSection />
        <CertificateSection />
        <WarrantySection />
        <SearchSection />
      </main>
      <Footer />
      <ContinuousAnimation />
    </div>
  );
}
