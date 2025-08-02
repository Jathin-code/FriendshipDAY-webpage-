
'use client';

import React from 'react';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from '@/components/ui/carousel';
import { Card, CardContent } from '@/components/ui/card';
import { Heart } from 'lucide-react';
import { Slider } from './ui/slider';

const memories = [
  'This friendship? Built on late-night talks, accidental insults, and forever vibes.',
  'Dosti ho toh aisi — jahan thappad se pehle chai pilayi jaati ho. ☕',
  'Y’all are not just friends, you’re limited-edition humans I’d choose again and again.',
  'Celebrating small wins and big milestones together.',
  'The inside jokes that no one else will ever understand.',
  'Being there for each other through thick and thin.',
];

interface FloatingHeart {
  id: number;
  style: React.CSSProperties;
}

export function MemoriesSection() {
  const [api, setApi] = React.useState<CarouselApi>();
  const [current, setCurrent] = React.useState(0);
  const [count, setCount] = React.useState(0);
  const [progress, setProgress] = React.useState(0);
  const [hearts, setHearts] = React.useState<FloatingHeart[]>([]);

  React.useEffect(() => {
    const newHearts = Array.from({ length: 10 }, (_, i) => ({
      id: i,
      style: {
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        animationDuration: `${Math.random() * 5 + 5}s`,
        animationDelay: `${Math.random() * 5}s`,
        width: `${Math.random() * 20 + 20}px`,
        height: `${Math.random() * 20 + 20}px`,
      },
    }));
    setHearts(newHearts);
  }, []);

  React.useEffect(() => {
    if (!api) {
      return;
    }

    setCount(api.scrollSnapList().length);
    setCurrent(api.selectedScrollSnap());

    const onSelect = () => {
      setCurrent(api.selectedScrollSnap());
    };
    
    const onScroll = () => {
      setProgress(api.scrollProgress() * 100);
    }

    api.on('select', onSelect);
    api.on('scroll', onScroll);

    return () => {
      api.off('select', onSelect);
      api.off('scroll', onScroll);
    };
  }, [api]);

  const handleSliderChange = (value: number[]) => {
    if (api) {
      const scrollPercentage = value[0] / 100;
      const slideToGo = Math.round(scrollPercentage * (count - 1));
      api.scrollTo(slideToGo);
    }
  };


  return (
    <section id="memories" className="w-full bg-secondary">
      <div className="container px-4 md:px-6 relative">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {hearts.map((heart) => (
            <Heart
              key={heart.id}
              className="absolute text-pink-300/50 animate-float"
              style={heart.style}
            />
          ))}
        </div>
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
          <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-5xl">
            Moments That Define Us
          </h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            A carousel of cherished memories.
          </p>
        </div>
        <div className="w-full max-w-4xl mx-auto">
          <Carousel
            setApi={setApi}
            opts={{
              align: 'start',
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent>
              {memories.map((memory, index) => (
                <CarouselItem
                  key={index}
                  className="md:basis-1/2 lg:basis-1/3"
                >
                  <div className="p-1">
                    <Card className="h-48">
                      <CardContent className="flex items-center justify-center p-6 text-center h-full">
                        <span className="text-lg font-medium">{memory}</span>
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
           <div className="py-4">
            <Slider
              value={[progress]}
              onValueChange={handleSliderChange}
              className="w-full"
            />
          </div>
          <div className="text-center text-sm text-muted-foreground">
            Slide {current + 1} of {count}
          </div>
        </div>
      </div>
    </section>
  );
}
