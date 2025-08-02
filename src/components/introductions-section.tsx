import { Card, CardContent } from "@/components/ui/card";

const friends = [
  {
    name: "Gauri (Madam ji) 🌹",
    hint: "anime girl",
    message: "A poetry that walks, a soft storm with a heart as red as your favorite color.",
    color: "bg-pink-100 dark:bg-pink-900/20",
  },
  {
    name: "Prasad bhai 🙏",
    hint: "anime boy",
    message: "The engine of chaos, the minister of noise, and still — one of the realest, purest souls.",
    color: "bg-blue-100 dark:bg-blue-900/20",
  },
  {
    name: "Jathin ✨",
    hint: "anime character",
    message: "The architect of this celebration! Your heart and humor bind us together.",
    color: "bg-green-100 dark:bg-green-900/20",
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
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {friends.map((friend, index) => (
            <div
              key={friend.name}
              className="animate-subtle-bob"
              style={{ animationDelay: `${index * 0.5}s` }}
            >
              <Card className={`h-64 ${friend.color} border-primary/20 shadow-lg transition-all hover:shadow-primary/20 hover:shadow-2xl hover:-translate-y-2`}>
                <CardContent className="flex flex-col items-center justify-center p-6 h-full text-center">
                   <h3 className="text-3xl font-bold font-headline mb-4">{friend.name}</h3>
                   <p className="text-lg font-medium text-foreground/80">{friend.message}</p>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
