import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TypingAnimation } from "./typing-animation";

const letters = [
  {
    name: "💖 To Gauri (Madam ji)",
    value: "gauri",
    message: "You’re not just a friend. You’re a poetry that walks, a soft storm with a heart as red as your favorite color. You laugh like you’ve never been hurt, and love like you’ve never been let down — and that’s your superpower. Even on your most dramatic days, you’re a walking sunshine with thoda sa “emotional twist.” You feel everything deeply, speak your truth fiercely, and still somehow manage to be soft like rain on a window. You’re the kind of person people search for in a crowd… and feel lucky to find. \"Mere pyaale Jathin ji\" — that one line from you? I'm framing it in my heart. Thank you for making friendship feel like warm chai on a rainy day.",
  },
  {
    name: "🤝 To Prasad bhai",
    value: "prasad",
    message: "Oye Prasad bhai, You’re the engine of chaos, the minister of noise, and still — one of the realest, purest souls I’ve ever met. Yes, you chillao a lot 😆 but you do it because you care. You’re the kind of friend who’ll roast you, then protect you in the same breath. Loyal to the core, mad funny, and always showing up (in your own unique volume 😜). Even your “gusse wale” words carry love that you don’t say out loud. And we feel it, bro. Thanks for being the spice in this friendship thaali. Never change. (Okay, maybe thoda kam chilla. 😅)",
  },
  {
    name: "✨ For Both",
    value: "both",
    message: "You two are chaos and calm. Drama and depth. Sassy and support. But most importantly — you’re real. You’ve laughed, cried, ranted, and stayed. And in this weird, wonderful ride called life — you both make the journey ✨special✨.",
  },
];

export function LettersSection() {
  return (
    <section id="letters" className="w-full bg-secondary">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
          <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-5xl">
            Open Letters
          </h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Words that travel across miles.
          </p>
        </div>
        <Tabs defaultValue="gauri" className="w-full max-w-3xl mx-auto">
          <TabsList className="grid w-full grid-cols-3">
            {letters.map((letter) => (
              <TabsTrigger key={letter.value} value={letter.value}>
                {letter.name}
              </TabsTrigger>
            ))}
          </TabsList>
          {letters.map((letter) => (
            <TabsContent key={letter.value} value={letter.value}>
              <div className="w-full p-6 bg-background rounded-lg mt-4 min-h-[200px] flex items-center justify-center">
                <TypingAnimation text={letter.message} />
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
}
