export function HeroSection() {
  return (
    <section className="w-full h-[100vh] flex items-center justify-center galaxy-gradient">
      <div className="container px-4 md:px-6 text-center">
        <h1
          className="animate-fade-down font-headline text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter text-gradient bg-gradient-to-r from-blue-300 via-primary to-blue-300"
          style={{
            textShadow: "0 0 15px #FFD700, 0 0 25px #FFD700, 0 0 40px #FFD700",
          }}
        >
          HAPPY FRIENDSHIP DAY
        </h1>
      </div>
    </section>
  );
}
