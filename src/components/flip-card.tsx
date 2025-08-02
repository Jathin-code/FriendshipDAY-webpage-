import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";

type FlipCardProps = {
  name: string;
  image: string;
  hint: string;
  message: string;
};

export function FlipCard({ name, image, hint, message }: FlipCardProps) {
  return (
    <div className="group w-full h-80 [perspective:1000px]">
      <div className="relative h-full w-full rounded-xl shadow-xl transition-all duration-500 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
        {/* Front */}
        <div className="absolute inset-0 [backface-visibility:hidden]">
          <Card className="h-full w-full bg-secondary/30 border-primary/20 shadow-lg transition-all group-hover:shadow-primary/20 group-hover:shadow-2xl">
            <CardContent className="flex flex-col items-center justify-center p-6 h-full">
              <Image
                src={image}
                data-ai-hint={hint}
                alt={name}
                width={160}
                height={160}
                className="rounded-full border-4 border-accent object-cover w-40 h-40 mb-4"
              />
              <h3 className="text-2xl font-bold font-headline">{name}</h3>
            </CardContent>
          </Card>
        </div>
        {/* Back */}
        <div className="absolute inset-0 h-full w-full [transform:rotateY(180deg)] [backface-visibility:hidden]">
          <Card className="h-full w-full bg-accent/30 border-secondary/20 shadow-xl shadow-secondary/10">
            <CardContent className="flex flex-col items-center justify-center text-center p-6 h-full">
              <p className="text-lg font-medium text-foreground/80">{message}</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
