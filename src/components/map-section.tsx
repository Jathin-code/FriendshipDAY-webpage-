import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const locations = [
  {
    name: "Gauri",
    city: "Mumbai",
    position: "top-1/4 left-1/4",
    quote: "Gauri(Madam ji), you’re red roses and rogue waves. Period. 🌹🌊",
  },
  {
    name: "Prasad",
    city: "Warangal",
    position: "bottom-1/3 right-1/4",
    quote: "Prasad bhai, tera chillana bhi dosti ka tarika hai — we get it. 😂",
  },
  {
    name: "Jathin",
    city: "Gajwel",
    position: "bottom-1/2 right-1/2",
    quote: "One fights, one cries, one yells… and I? I just vibe in the middle like a confused emoji 😅",
  },
];

export function MapSection() {
  return (
    <section id="journey" className="w-full galaxy-gradient">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-16">
          <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-5xl text-white">
            Our Friendship Constellation
          </h2>
          <p className="max-w-[900px] text-gray-300 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Connected by heartstrings, no matter the distance.
          </p>
        </div>
        <TooltipProvider>
          <div className="relative w-full max-w-4xl mx-auto h-96 rounded-lg">
            {/* Connecting Lines */}
            <svg
              className="absolute inset-0 w-full h-full"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
            >
              <line
                x1="25"
                y1="25"
                x2="50"
                y2="50"
                stroke="rgba(255, 215, 0, 0.3)"
                strokeWidth="0.5"
                strokeDasharray="2"
              />
              <line
                x1="50"
                y1="50"
                x2="75"
                y2="67"
                stroke="rgba(255, 215, 0, 0.3)"
                strokeWidth="0.5"
                strokeDasharray="2"
              />
              <line
                x1="75"
                y1="67"
                x2="25"
                y2="25"
                stroke="rgba(255, 215, 0, 0.3)"
                strokeWidth="0.5"
                strokeDasharray="2"
              />
            </svg>

            {locations.map((loc) => (
              <Tooltip key={loc.name}>
                <TooltipTrigger asChild>
                  <div
                    className={`absolute transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center cursor-pointer ${loc.position}`}
                  >
                    <div className="w-4 h-4 rounded-full bg-gold animate-[glow_3s_infinite_ease-in-out]"></div>
                    <span className="mt-2 text-sm font-semibold text-white">
                      {loc.city}
                    </span>
                  </div>
                </TooltipTrigger>
                <TooltipContent>
                  <p>{loc.quote}</p>
                </TooltipContent>
              </Tooltip>
            ))}
          </div>
        </TooltipProvider>
      </div>
    </section>
  );
}
