'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Slider } from '@/components/ui/slider';
import { Card, CardContent } from '@/components/ui/card';
import { HeartPulse } from 'lucide-react';

const moods = [
  { name: 'Happy', emoji: '😊', message: 'Awesome! Your happiness is contagious!', hint: 'celebration party' },
  { name: 'Sad', emoji: '😢', message: 'It\'s okay to be sad. Sending you a virtual hug!', hint: 'cute kitten' },
  { name: 'Missing You', emoji: '💖', message: 'Missing you too! Let\'s catch up soon!', hint: 'friends hugging' },
  { name: 'Angry', emoji: '😠', message: 'Take a deep breath. This too shall pass.', hint: 'calm serene' },
];

export function MoodMeterSection() {
  const [moodIndex, setMoodIndex] = useState(0);

  const selectedMood = moods[moodIndex];

  return (
    <section id="mood" className="w-full py-16 md:py-24 lg:py-32 bg-secondary/20">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
            <HeartPulse className="w-16 h-16 text-primary" />
          <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-5xl">
            Emotional Mood Meter
          </h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            How are you feeling right now? Drag the slider to let us know.
          </p>
        </div>
        <div className="max-w-2xl mx-auto">
          <div className="grid gap-8">
            <div className="space-y-4">
              <div className="flex justify-between font-mono text-sm">
                {moods.map((mood) => (
                  <span key={mood.name}>{mood.emoji}</span>
                ))}
              </div>
              <Slider
                defaultValue={[0]}
                min={0}
                max={moods.length - 1}
                step={1}
                onValueChange={(value) => setMoodIndex(value[0])}
              />
               <div className="flex justify-between font-mono text-xs text-muted-foreground">
                {moods.map((mood) => (
                  <span key={mood.name}>{mood.name}</span>
                ))}
              </div>
            </div>
            <Card className="text-center shadow-lg">
              <CardContent className="p-6">
                <p className="text-2xl font-bold mb-4">{selectedMood.message}</p>
                <div className="relative w-full h-64 rounded-lg overflow-hidden">
                    <Image
                        src={`https://placehold.co/400x300.png`}
                        alt={selectedMood.name}
                        data-ai-hint={selectedMood.hint}
                        fill
                        className="object-cover"
                    />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
