import { Heart } from "lucide-react";

export function FloatingHeart() {
  return (
    <div className="fixed bottom-6 right-6 z-50">
      <div className="relative animate-pulse-glow">
        <Heart className="w-12 h-12 text-primary fill-primary/60" />
      </div>
    </div>
  );
}
