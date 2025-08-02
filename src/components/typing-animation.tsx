"use client";

import { useState, useEffect } from "react";

export function TypingAnimation({ text }: { text: string }) {
  const [displayedText, setDisplayedText] = useState("");
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    setDisplayedText("");
    setIsFinished(false);
    let i = 0;
    const intervalId = setInterval(() => {
      if (i < text.length) {
        setDisplayedText((prev) => prev + text.charAt(i));
        i++;
      } else {
        clearInterval(intervalId);
        setIsFinished(true);
      }
    }, 50);

    return () => clearInterval(intervalId);
  }, [text]);

  const caretClass = isFinished ? "animate-none" : "";

  return (
    <p
      className={`text-lg md:text-xl text-center font-medium font-body leading-relaxed p-4 typing-effect ${caretClass}`}
    >
      {displayedText}
    </p>
  );
}
