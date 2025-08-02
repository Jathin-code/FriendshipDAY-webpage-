import { Heart, Star, Sparkles } from "lucide-react";

export function ContinuousAnimation() {
  const icons = [
    { Icon: Heart, color: "text-pink-400/70" },
    { Icon: Star, color: "text-yellow-400/70" },
    { Icon: Sparkles, color: "text-blue-400/70" },
  ];

  return (
    <div className="fixed top-0 left-0 w-full h-full -z-10 pointer-events-none">
      {[...Array(20)].map((_, i) => {
        const { Icon, color } = icons[i % icons.length];
        return (
          <Icon
            key={i}
            className={`absolute ${color} animate-float`}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDuration: `${Math.random() * 10 + 8}s`,
              animationDelay: `${Math.random() * 8}s`,
              width: `${Math.random() * 20 + 15}px`,
              height: `${Math.random() * 20 + 15}px`,
              opacity: Math.random() * 0.5 + 0.2,
            }}
          />
        );
      })}
    </div>
  );
}
