import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TypingAnimation } from "./typing-animation";

const letters = [
  {
    name: "To Gauri",
    value: "gauri",
    message: "Hey Gauri, remember that time we... well, let's just say some stories are best kept for our reunion! Your courage is infectious. Keep shining!",
  },
  {
    name: "To Prasad",
    value: "prasad",
    message: "Prasad, my man! From deep philosophical talks to the silliest jokes, every moment is golden. Thanks for being the calm in our storm.",
  },
  {
    name: "From Jathin",
    value: "jathin",
    message: "To my dearest friends, distance means so little when someone means so much. You both are my anchors and my wings. Happy Friendship Day!",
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
        <Tabs defaultValue="jathin" className="w-full max-w-2xl mx-auto">
          <TabsList className="grid w-full grid-cols-3">
            {letters.map((letter) => (
              <TabsTrigger key={letter.value} value={letter.value}>
                {letter.name}
              </TabsTrigger>
            ))}
          </TabsList>
          {letters.map((letter) => (
            <TabsContent key={letter.value} value={letter.value}>
              <div className="w-full p-6 bg-background rounded-lg mt-4 min-h-[150px] flex items-center justify-center">
                <TypingAnimation text={letter.message} />
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
}
