import { Confetti } from "./confetti";

export function HeroSection() {
  return (
    <section className="w-full h-[100vh] flex items-center justify-center galaxy-gradient relative">
       <Confetti />
      <div className="container px-4 md:px-6 text-center">
        <h1
          className="animate-fade-down font-headline text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-white via-blue-200 to-primary-foreground"
          style={{
            textShadow: "0 4px 15px rgba(0, 0, 0, 0.2), 0 0 5px hsl(var(--primary) / 0.5)",
          }}
        >
          HAPPY FRIENDSHIP DAY
        </h1>
      </div>
    </section>
  );
}
