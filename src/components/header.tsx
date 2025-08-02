"use client";

import Link from "next/link";
import { Moon, MountainIcon } from "lucide-react";
import { Button } from "./ui/button";
import { useEffect, useState } from "react";

const navLinks = [
  { href: "#friends", label: "Friends" },
  { href: "#letters", label: "Letters" },
  { href: "#boarding-pass", label: "Boarding Pass" },
  { href: "#memories", label: "Memories" },
  { href: "#nutrition", label: "Facts" },
  { href: "#certificate", label: "Certificate" },
  { href: "#warranty", label: "Warranty" },
  { href: "#search", label: "Search" },
];

export function Header() {
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    const isDark = document.documentElement.classList.contains('dark');
    setIsDarkMode(isDark);
  }, []);

  const toggleTheme = () => {
    document.documentElement.classList.toggle('dark');
    setIsDarkMode(!isDarkMode);
  };

  return (
    <header className="px-4 lg:px-6 h-16 flex items-center fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md">
      <Link href="#" className="flex items-center justify-center" prefetch={false}>
        <MountainIcon className="h-6 w-6 text-primary" />
        <span className="sr-only">Friendship Galaxy</span>
      </Link>
      <nav className="ml-auto hidden md:flex gap-4 sm:gap-6 items-center">
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="text-sm font-medium hover:underline underline-offset-4 text-foreground/80 hover:text-foreground transition-colors"
            prefetch={false}
          >
            {link.label}
          </Link>
        ))}
         <Button variant="ghost" size="icon" onClick={toggleTheme} aria-label="Toggle theme">
            <Moon className="h-5 w-5" />
        </Button>
      </nav>
      <div className="ml-auto md:hidden">
          <Button variant="ghost" size="icon" onClick={toggleTheme} aria-label="Toggle theme">
            <Moon className="h-5 w-5" />
        </Button>
      </div>
    </header>
  );
}
