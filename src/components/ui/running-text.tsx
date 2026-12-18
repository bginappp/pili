"use client";

import React from "react";

interface RunningTextProps {
  texts: string[];
  speed?: number;
  className?: string;
}

export function RunningText({
  texts,
  speed = 40,
  className = "",
}: RunningTextProps) {
  const fullText = texts.join("   ·   ");
  // Duplicate for seamless loop
  const content = `${fullText}   ·   ${fullText}   ·   `;

  return (
    <div className={`overflow-hidden relative ${className}`}>
      {/* Fade edges */}
      <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-black/80 to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-black/80 to-transparent z-10 pointer-events-none" />

      <div
        className="whitespace-nowrap inline-block"
        style={{
          animation: `marquee ${speed}s linear infinite`,
        }}
      >
        <span className="text-white/60 text-lg md:text-xl tracking-wide" style={{ fontFamily: "var(--font-script)" }}>
          {content}
        </span>
      </div>

      <style jsx>{`
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
      `}</style>
    </div>
  );
}
