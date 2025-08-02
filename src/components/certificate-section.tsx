import { Award, CheckCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const recipients = [
  { name: "Gauri (Madam ji)", traits: ["Poetry in motion", "Heart of gold", "Emotional powerhouse"] },
  { name: "Prasad bhai", traits: ["Engine of chaos", "Minister of noise", "Unwaveringly loyal"] },
];

export function CertificateSection() {
  return (
    <section id="certificate" className="w-full py-16 md:py-24 lg:py-32 bg-background">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
          <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-5xl">
            Digital Certificate of "Ride or Die" Status
          </h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            An official declaration of an unbreakable bond.
          </p>
        </div>

        <Card className="max-w-4xl mx-auto bg-gradient-to-br from-yellow-50 via-amber-50 to-orange-100 border-2 border-amber-400 shadow-2xl shadow-amber-500/20 rounded-2xl">
          <CardHeader className="text-center space-y-4">
            <div className="flex justify-center">
              <Award className="w-20 h-20 text-amber-500" strokeWidth={1.5} />
            </div>
            <CardTitle className="font-headline text-4xl text-amber-800">
              Certificate of Friendship
            </CardTitle>
            <p className="text-lg text-amber-700">This certificate is proudly awarded to</p>
          </CardHeader>
          <CardContent className="px-6 md:px-12 pb-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              {recipients.map((recipient) => (
                <div key={recipient.name} className="text-center p-4 bg-white/50 rounded-lg border border-amber-200">
                  <h3 className="text-2xl font-headline font-bold text-primary mb-2">{recipient.name}</h3>
                  <ul className="space-y-1">
                    {recipient.traits.map(trait => (
                      <li key={trait} className="flex items-center justify-center gap-2 text-foreground/80">
                        <CheckCircle className="w-4 h-4 text-emerald-green"/>
                        <span>{trait}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="border-t-2 border-dashed border-amber-400 my-8"></div>

            <div className="text-center">
              <p className="text-lg font-semibold text-charcoal mb-2">Signed and Sealed,</p>
              <p className="font-headline text-2xl text-primary tracking-wider">
                Approved by: Jathin ji, The CEO of Best Friendship
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
