'use client';

import React, { useEffect, useState } from 'react';

const ConfettiPiece = ({ id }: { id: number }) => {
  const [style, setStyle] = useState({});

  useEffect(() => {
    const randomX = Math.random() * 100;
    const randomDelay = Math.random() * 5;
    const randomDuration = Math.random() * 5 + 5;
    const colors = ['#A2D2FF', '#FFC2D1', '#50C878', '#FFD700'];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];

    setStyle({
      left: `${randomX}vw`,
      animationDelay: `${randomDelay}s`,
      animationDuration: `${randomDuration}s`,
      backgroundColor: randomColor,
    });
  }, []);

  return <div className="confetti" style={style} />;
};

export const Confetti = () => {
  const [pieces, setPieces] = useState<number[]>([]);

  useEffect(() => {
    // Generate confetti pieces only on the client
    const newPieces = Array.from({ length: 75 }, (_, i) => i);
    setPieces(newPieces);
  }, []);

  if (pieces.length === 0) {
    return null;
  }

  return (
    <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-50">
      {pieces.map((i) => (
        <ConfettiPiece key={i} id={i} />
      ))}
    </div>
  );
};
