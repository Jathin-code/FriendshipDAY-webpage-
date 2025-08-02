"use client";

import { Plane, Star } from "lucide-react";

export function FlightPathSection() {
  return (
    <section className="w-full">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-16">
          <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-5xl">
            A Story in Flight
          </h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Visualizing the journeys that connect us.
          </p>
        </div>
        <div className="relative w-full max-w-4xl mx-auto h-96 bg-secondary/30 rounded-lg overflow-hidden">
          <div className="absolute inset-0 opacity-20" style={{backgroundImage: 'url("https://placehold.co/1000x400/fdf6ec/fdf6ec.png")', backgroundSize: 'cover'}} data-ai-hint="world map"></div>
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 200">
            {/* Paths */}
            <path id="path1" d="M 50 150 C 100 100, 150 100, 200 100" stroke="hsl(var(--primary) / 0.5)" strokeWidth="1.5" fill="none" strokeDasharray="5" />
            <path id="path2" d="M 120 180 C 150 130, 180 110, 200 100" stroke="hsl(var(--primary) / 0.5)" strokeWidth="1.5" fill="none" strokeDasharray="5" />
            <path id="path3" d="M 200 100 C 250 50, 300 30, 350 50" stroke="hsl(var(--accent) / 0.7)" strokeWidth="1.5" fill="none" strokeDasharray="5" />

            {/* Planes */}
            <g className="plane-animation" style={{ animation: "fly 8s 1s linear forwards" }}>
              <Plane className="text-primary w-5 h-5" style={{ offsetPath: 'path("M 50 150 C 100 100, 150 100, 200 100")' }} />
            </g>
            <g className="plane-animation" style={{ animation: "fly 7s 1.5s linear forwards" }}>
              <Plane className="text-primary w-5 h-5" style={{ offsetPath: 'path("M 120 180 C 150 130, 180 110, 200 100")' }} />
            </g>
            <g className="plane-animation" style={{ animation: "fly-away 6s 3s linear forwards" }}>
              <Plane className="text-accent-foreground w-5 h-5" style={{ offsetPath: 'path("M 200 100 C 250 50, 300 30, 350 50")' }} />
            </g>
          </svg>
          <div className="absolute inset-0 flex items-center justify-center opacity-0 final-stars">
             <Star className="w-10 h-10 text-gold fill-gold/70 absolute" style={{top: '30%', left: '35%', animation: "pulse 2s infinite 1s"}}/>
             <Star className="w-10 h-10 text-gold fill-gold/70 absolute" style={{top: '50%', left: '50%', animation: "pulse 2s infinite 1.5s"}}/>
             <Star className="w-10 h-10 text-gold fill-gold/70 absolute" style={{top: '40%', left: '65%', animation: "pulse 2s infinite 2s"}}/>
          </div>
        </div>
      </div>
      <style jsx>{`
        @keyframes fly {
          0% { offset-distance: 0%; opacity: 1; }
          99% { opacity: 1; }
          100% { offset-distance: 100%; opacity: 0;}
        }
        @keyframes fly-away {
          0% { offset-distance: 0%; opacity: 1; }
          100% { offset-distance: 100%; opacity: 1;}
        }
        .plane-animation {
            opacity: 0;
        }
        .final-stars {
            animation: fade-in 2s 8s forwards;
        }
        @keyframes fade-in {
            to { opacity: 1; }
        }
      `}</style>
    </section>
  );
}
