'use client';
import { Confetti } from "./confetti";
import { useEffect, useState } from "react";

export function HeroSection() {
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (
          mutation.type === "attributes" &&
          mutation.attributeName === "class"
        ) {
          const isDark = (mutation.target as HTMLElement).classList.contains('dark');
          setIsDarkMode(isDark);
        }
      });
    });

    observer.observe(document.documentElement, {
      attributes: true, 
    });

    // Set initial state
    setIsDarkMode(document.documentElement.classList.contains('dark'));

    return () => observer.disconnect();
  }, []);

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
        {isDarkMode && (
          <p className="mt-6 text-lg md:text-xl text-white/80 animate-fade-down" style={{animationDelay: '0.5s', textShadow: '0 2px 10px rgba(255, 255, 255, 0.3)'}}>
            Because some friendships shine brightest after midnight…
          </p>
        )}
      </div>
    </section>
  );
}
