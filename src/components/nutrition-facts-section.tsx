
import { Utensils } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';

const nutritionData = [
  {
    name: 'Gauri (Madam ji)',
    servingSize: '1 Unstoppable Personality',
    facts: [
      { label: 'Love', value: 'Priceless' },
      { label: 'Kindness', value: '99%' },
      { label: 'Emotional Support', value: 'Overflowing' },
      { label: 'Drama', value: 'Lightly Toasted' },
    ],
    disclaimer: 'May cause sudden bursts of laughter and emotional conversations.',
    borderColor: 'border-pink-300',
    bgColor: 'bg-pink-50',
  },
  {
    name: 'Prasad bhai',
    servingSize: '1 Loyal Supporter',
    facts: [
      { label: 'Supportive', value: 'UNLIMITED' },
      { label: 'Loyalty', value: '500%*', comment: '*Unbeatable Value' },
      { label: 'Chill', value: '100%' },
      { label: 'Care', value: 'Hidden but High' },
      { label: 'Heart', value: 'Hidden, but Huge 💙' },
    ],
    disclaimer: 'Warning: When triggered, anger mode activates 🚨. Handle with care. If no chill is found, retreat immediately — self-cooling system will auto-activate. 😅',
    borderColor: 'border-blue-300',
    bgColor: 'bg-blue-50',
  },
];

const NutritionCard = ({ data }: { data: (typeof nutritionData)[0] }) => (
  <Card className={`font-mono text-charcoal border-2 shadow-lg ${data.borderColor} ${data.bgColor}`}>
    <CardHeader>
      <CardTitle className="text-3xl font-extrabold tracking-tighter">Nutrition Facts</CardTitle>
      <p className="font-bold text-lg">{data.name}</p>
    </CardHeader>
    <CardContent className="space-y-1 text-sm">
      <p>Serving Size: {data.servingSize}</p>
      <Separator className="my-2 h-1 bg-charcoal/80" />
      {data.facts.map((fact, i) => (
        <div key={i} className="flex justify-between items-baseline">
          <p className="font-bold">
            {fact.label}
            <span className="font-normal text-xs pl-1">{fact.comment}</span>
          </p>
          <p>{fact.value}</p>
        </div>
      ))}
      <Separator className="my-2 h-[2px] bg-charcoal/80" />
      <p className="text-xs italic pt-2">{data.disclaimer}</p>
    </CardContent>
  </Card>
);

export function NutritionFactsSection() {
  return (
    <section id="nutrition" className="w-full py-16 md:py-24 lg:py-32 bg-background">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
          <Utensils className="w-16 h-16 text-primary" />
          <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-5xl">
            Dosti Nutrition Facts
          </h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            A certified breakdown of our one-of-a-kind friendship formula.
          </p>
        </div>
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {nutritionData.map((data, index) => (
            <NutritionCard key={index} data={data} />
          ))}
        </div>
      </div>
    </section>
  );
}
