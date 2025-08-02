import { Search } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

export function SearchSection() {
  return (
    <section id="search" className="w-full py-16 md:py-24 lg:py-32 bg-background">
      <div className="container px-4 md:px-6">
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center w-full p-2 border-2 rounded-full shadow-md mb-8">
            <Search className="mx-3 text-muted-foreground" />
            <p className="flex-1 text-muted-foreground">
              What is the definition of real friendship?
            </p>
            <div className="h-6 w-px bg-border mx-3"></div>
            <svg
              className="w-6 h-6 text-blue-500"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12 2a10 10 0 1 0 10 10A10.011 10.011 0 0 0 12 2Zm0 18a8 8 0 1 1 8-8 8.009 8.009 0 0 1-8 8Z" />
              <path d="M12 6a1 1 0 0 0-1 1v4a1 1 0 0 0 2 0V7a1 1 0 0 0-1-1Z" />
              <path d="M12 15h.01" />
            </svg>
          </div>
          <Card className="bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 border-primary/20 shadow-xl">
            <CardContent className="p-6">
              <p className="text-sm text-green-700">
                https://www.google.com/search?q=real+friendship
              </p>
              <h2 className="text-2xl font-headline text-primary my-2">
                Real Friendship
              </h2>
              <div className="border rounded-lg p-4 bg-background/50">
                <p className="font-bold">
                  Showing results for Gauri + Prasad + Jathin
                </p>
                <p className="text-lg text-muted-foreground mt-2">
                  The rarest vibe on the Internet 🌐✨
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
