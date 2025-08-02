import { Heart } from "lucide-react";

export function Footer() {
  return (
    <footer id="footer" className="w-full py-12 bg-secondary/50">
      <div className="container px-4 md:px-6 text-center text-charcoal">
        <div className="flex justify-center items-center gap-2 mb-4">
            <Heart className="w-6 h-6 text-primary animate-pulse-glow" />
        </div>
        <p className="text-lg md:text-xl font-headline font-bold text-primary mb-4 tracking-wide">
          "We are the best friends forever — not by chance, but by choice."
        </p>
        <p className="max-w-2xl mx-auto text-base text-muted-foreground">
          Thank you for walking into my life and choosing to stay. You didn’t just become my friends — you became a part of me.
        </p>
      </div>
    </footer>
  );
}
