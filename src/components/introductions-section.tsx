import { FlipCard } from "@/components/flip-card";

const friends = [
  {
    name: "Gauri (Madam ji) 🌹",
    image: "https://placehold.co/400x400/a2d2ff/2c2c2c",
    hint: "woman portrait",
    message: "A poetry that walks, a soft storm with a heart as red as your favorite color. You laugh like you’ve never been hurt, and love like you’ve never been let down.",
  },
  {
    name: "Prasad bhai 🙏",
    image: "https://placehold.co/400x400/50c878/2c2c2c",
    hint: "man smiling",
    message: "The engine of chaos, the minister of noise, and still — one of the realest, purest souls. Loyal to the core, mad funny, and always showing up.",
  },
  {
    name: "Jathin ✨",
    image: "https://placehold.co/400x400/ffc2d1/2c2c2c",
    hint: "man glasses",
    message: "The architect of this celebration! Your heart and humor bind us together across any distance.",
  },
];

export function IntroductionsSection() {
  return (
    <section id="friends" className="w-full">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
          <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-5xl">
            Royal Introductions
          </h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Three friends, one unbreakable bond.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
          {friends.map((friend) => (
            <FlipCard key={friend.name} {...friend} />
          ))}
        </div>
      </div>
    </section>
  );
}
