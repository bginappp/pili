"use client";

import { useEffect, useState } from "react";

export function FallingHearts() {
  const [hearts, setHearts] = useState<{ id: number; left: string; delay: string; size: string; duration: string }[]>([]);

  useEffect(() => {
    const heartCount = 30;
    const newHearts = Array.from({ length: heartCount }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      delay: `-${Math.random() * 20}s`,
      size: `${Math.random() * 1.5 + 0.5}rem`,
      duration: `${Math.random() * 5 + 10}s`,
    }));
    setHearts(newHearts);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-gradient-to-b from-pink-900 to-black">
      {hearts.map((heart) => (
        <div
          key={heart.id}
          className="absolute top-[-10%] text-pink-500/30"
          style={{
            left: heart.left,
            fontSize: heart.size,
            animation: `fallingHeart ${heart.duration} linear ${heart.delay} infinite`,
          }}
        >
          ❤️
        </div>
      ))}
      <style jsx>{`
        @keyframes fallingHeart {
          0% {
            transform: translateY(-10vh) rotate(0deg);
            opacity: 0;
          }
          10% {
            opacity: 1;
          }
          90% {
            opacity: 1;
          }
          100% {
            transform: translateY(110vh) rotate(360deg);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
}
