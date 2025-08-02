"use client";

import Link from "next/link";
import { MountainIcon } from "lucide-react";

const navLinks = [
  { href: "#friends", label: "Friends" },
  { href: "#letters", label: "Letters" },
  { href: "#memories", label: "Memories" },
  { href: "#certificate", label: "Certificate" },
];

export function Header() {
  return (
    <header className="px-4 lg:px-6 h-16 flex items-center fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md">
      <Link href="#" className="flex items-center justify-center" prefetch={false}>
        <MountainIcon className="h-6 w-6 text-primary" />
        <span className="sr-only">Friendship Galaxy</span>
      </Link>
      <nav className="ml-auto flex gap-4 sm:gap-6">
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
      </nav>
    </header>
  );
}
