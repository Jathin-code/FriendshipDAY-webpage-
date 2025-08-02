import { Search } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const GoogleIcon = () => (
    <svg className="w-6 h-6 mr-2" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48">
      <path fill="#4285F4" d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8c-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4C12.955 4 4 12.955 4 24s8.955 20 20 20s20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z"/>
      <path fill="#34A853" d="M43.611 20.083H24v8h11.303c-1.649 4.657-6.08 8-11.303 8V44c5.268 0 10.046-1.953 13.591-5.639l-5.657-5.657C30.652 35.846 27.559 36 24 36c-2.333 0-4.51-.571-6.429-1.571L12 30.143V24h12v-4h18.389C43.862 17.35 44 14.659 44 12c0-3.144-.539-6.138-1.5-8.879l-5.438 5.438C38.203 12.213 39 15.935 39 20c0 .028-.001.056-.002.083H24z" transform="translate(0 0)"/>
      <path fill="#FBBC05" d="M12 24c0-3.359 1.22-6.438 3.244-8.879l-5.438-5.438C6.539 12.862 4 18.144 4 24s2.539 11.138 6.806 14.317l5.438-5.438C13.22 30.438 12 27.359 12 24z"/>
      <path fill="#EA4335" d="M24 36c-3.559 0-6.652-1.846-8.409-4.571L10 37.143C13.49 41.429 18.522 44 24 44c5.166 0 9.86-1.904 13.389-5.083l-5.657-5.657C29.842 34.846 27.059 36 24 36z"/>
    </svg>
);

export function SearchSection() {
  return (
    <section id="search" className="w-full py-16 md:py-24 lg:py-32 bg-secondary/10">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
            <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-5xl">Friendship Easter Egg</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">Some things are too special for a normal search.</p>
        </div>

        <div className="max-w-3xl mx-auto">
          <Card className="shadow-lg border-2 border-transparent hover:border-primary/20 transition-all">
            <CardContent className="p-4 sm:p-6">
                <div className="flex items-center w-full p-2 border rounded-full shadow-md mb-6 bg-background">
                    <Search className="mx-3 text-muted-foreground" />
                    <p className="flex-1 text-foreground/80">
                    What is the definition of real friendship?
                    </p>
                </div>

                <div className="flex items-start">
                    <GoogleIcon />
                    <div>
                        <p className="text-sm text-green-700 dark:text-green-400">
                        https://www.google.com/search?q=real+friendship
                        </p>
                        <h2 className="text-xl sm:text-2xl font-headline text-primary my-1">
                        Real Friendship
                        </h2>
                    </div>
                </div>

                <div className="border rounded-lg p-4 bg-background/50 mt-4 ml-8">
                    <p className="font-bold text-foreground">
                    Showing results for <span className="text-primary">Gauri + Prasad + Jathin</span>
                    </p>
                    <p className="text-lg text-muted-foreground mt-1">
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
