import { Search } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const GoogleIcon = () => (
    <svg className="w-8 h-8 mr-4" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path d="M12.0001 10.8824V14.6588H18.0235C17.6588 16.5176 16.1294 17.9412 14.1529 17.9412C11.6941 17.9412 9.69412 15.9412 9.69412 13.4824C9.69412 11.0235 11.6941 9.02353 14.1529 9.02353C15.2471 9.02353 16.2118 9.42353 16.9647 10.1176L19.4824 7.58824C18.1059 6.32941 16.2706 5.50588 14.1529 5.50588C10.2706 5.50588 7 8.64706 7 12.5176C7 16.3882 10.2706 19.5294 14.1529 19.5294C18.2 19.5294 21.0706 16.7176 21.0706 12.7059C21.0706 12.1294 21.0118 11.5529 20.9059 10.9882H12.0001V10.8824Z" fill="#4285F4"/>
      <path d="M21.0706 12.7059C21.0706 12.1294 21.0118 11.5529 20.9059 10.9882H12V14.6588H18.0235C17.6588 16.5176 16.1294 17.9412 14.1529 17.9412C11.6941 17.9412 9.69412 15.9412 9.69412 13.4824C9.69412 11.0235 11.6941 9.02353 14.1529 9.02353C15.2471 9.02353 16.2118 9.42353 16.9647 10.1176L19.4824 7.58824C18.1059 6.32941 16.2706 5.50588 14.1529 5.50588C10.2706 5.50588 7 8.64706 7 12.5176C7 16.3882 10.2706 19.5294 14.1529 19.5294C18.2 19.5294 21.0706 16.7176 21.0706 12.7059Z" fill="url(#paint0_linear_103_2)"/>
      <defs>
        <linearGradient id="paint0_linear_103_2" x1="7" y1="12.5176" x2="21.0706" y2="12.5176" gradientUnits="userSpaceOnUse">
          <stop stopColor="#EA4335"/>
          <stop offset="0.5" stopColor="#FBBC05"/>
          <stop offset="1" stopColor="#34A853"/>
        </linearGradient>
      </defs>
    </svg>
  );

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
              <div className="flex items-start">
                  <GoogleIcon />
                  <div>
                      <p className="text-sm text-green-700">
                      https://www.google.com/search?q=real+friendship
                      </p>
                      <h2 className="text-2xl font-headline text-primary my-2">
                      Real Friendship
                      </h2>
                  </div>
              </div>

              <div className="border rounded-lg p-4 bg-background/50 mt-4">
                <p className="font-bold text-charcoal">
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
