'use client';
import { useState } from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Lock, Eye, EyeOff } from 'lucide-react';

const letters = [
  {
    name: '💖 To Gauri (Madam ji)',
    value: 'gauri',
    message:
      'You’re not just a friend. You’re a poetry that walks, a soft storm with a heart as red as your favorite color. You laugh like you’ve never been hurt, and love like you’ve never been let down — and that’s your superpower. Even on your most dramatic days, you’re a walking sunshine with thoda sa “emotional twist.” You feel everything deeply, speak your truth fiercely, and still somehow manage to be soft like rain on a window. You’re the kind of person people search for in a crowd… and feel lucky to find. "Mere pyaale Jathin ji" — that one line from you? I\'m framing it in my heart. Thank you for making friendship feel like warm chai on a rainy day.',
  },
  {
    name: '🤝 To Prasad bhai',
    value: 'prasad',
    message:
      'Oye Prasad bhai, You’re the engine of chaos, the minister of noise, and still — one of the realest, purest souls I’ve ever met. Yes, you chillao a lot 😆 but you do it because you care. You’re the kind of friend who’ll roast you, then protect you in the same breath. Loyal to the core, mad funny, and always showing up (in your own unique volume 😜). Even your “gusse wale” words carry love that you don’t say out loud. And we feel it, bro. Thanks for being the spice in this friendship thaali. Never change. (Okay, maybe thoda kam chilla. 😅)',
  },
  {
    name: '✨ For Both',
    value: 'both',
    message:
      'You two are chaos and calm. Drama and depth. Sassy and support. But most importantly — you’re real. You’ve laughed, cried, ranted, and stayed. And in this weird, wonderful ride called life — you both make the journey ✨special✨.',
  },
];

const CORRECT_PASSWORD = 'we are the best friends';

export function LettersSection() {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleUnlock = () => {
    if (inputValue.toLowerCase().trim() === CORRECT_PASSWORD) {
      setIsUnlocked(true);
      setError('');
    } else {
      setError('Incorrect passcode. Please try again!');
    }
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <section id="letters" className="w-full bg-secondary/50">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
          <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-5xl">
            {isUnlocked ? 'Unlocked: Open Letters' : 'Secret Letter Unlock'}
          </h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            {isUnlocked
              ? 'Words that travel across miles. Click to read.'
              : 'These letters are protected by a secret passcode.'}
          </p>
        </div>
        {isUnlocked ? (
          <Accordion
            type="single"
            collapsible
            className="w-full max-w-3xl mx-auto"
          >
            {letters.map((letter) => (
              <AccordionItem key={letter.value} value={letter.value}>
                <AccordionTrigger className="text-xl font-headline bg-background/50 px-6 rounded-t-lg">
                  {letter.name}
                </AccordionTrigger>
                <AccordionContent>
                  <div className="p-6 bg-background rounded-b-lg mt-0 text-lg md:text-xl text-center font-medium font-body leading-relaxed">
                    {letter.message}
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        ) : (
          <div className="w-full max-w-md mx-auto space-y-4 text-center">
            <div className="p-4 bg-background/50 rounded-lg">
              <p className="font-semibold">Hint:</p>
              <p className="text-muted-foreground">
                Gauri + Prasad + Jathin = "what are we"
              </p>
            </div>
            <div className="flex items-center space-x-2">
              <div className="relative flex-1">
                <Input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter passcode..."
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleUnlock()}
                  className="pr-10"
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="absolute inset-y-0 right-0 h-full px-3"
                  onClick={togglePasswordVisibility}
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </Button>
              </div>
              <Button onClick={handleUnlock} size="icon">
                <Lock className="h-4 w-4" />
              </Button>
            </div>
            {error && <p className="text-destructive text-sm">{error}</p>}
          </div>
        )}
      </div>
    </section>
  );
}
