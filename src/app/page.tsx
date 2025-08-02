import { Header } from "@/components/header";
import { HeroSection } from "@/components/hero-section";
import { IntroductionsSection } from "@/components/introductions-section";
import { LettersSection } from "@/components/letters-section";
import { MemoriesSection } from "@/components/memories-section";
import { CertificateSection } from "@/components/certificate-section";
import { ContinuousAnimation } from "@/components/continuous-animation";

export default function Home() {
  return (
    <div className="flex flex-col min-h-[100dvh] relative overflow-hidden bg-background text-foreground">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <IntroductionsSection />
        <LettersSection />
        <MemoriesSection />
        <CertificateSection />
      </main>
      <ContinuousAnimation />
    </div>
  );
}
