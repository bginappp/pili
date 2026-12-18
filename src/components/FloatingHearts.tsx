"use client";

import { useEffect, useState } from "react";

interface Heart {
  id: number;
  left: number;
  size: number;
  duration: number;
  delay: number;
  opacity: number;
}

export default function FloatingHearts() {
  const [hearts, setHearts] = useState<Heart[]>([]);

  useEffect(() => {
    const generated: Heart[] = [];
    for (let i = 0; i < 20; i++) {
      generated.push({
        id: i,
        left: Math.random() * 100,
        size: Math.random() * 20 + 10,
        duration: Math.random() * 8 + 6,
        delay: Math.random() * 10,
        opacity: Math.random() * 0.3 + 0.1,
      });
    }
    setHearts(generated);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none select-none z-0 overflow-hidden">
      {hearts.map((heart) => (
        <div
          key={heart.id}
          className="absolute bottom-0 pointer-events-none select-none"
          style={{
            left: `${heart.left}%`,
            fontSize: `${heart.size}px`,
            opacity: heart.opacity,
            animation: `floatingHeart ${heart.duration}s ease-in-out ${heart.delay}s infinite`,
          }}
        >
          {heart.id % 3 === 0 ? "💕" : heart.id % 3 === 1 ? "💗" : "✨"}
        </div>
      ))}
    </div>
  );
}
