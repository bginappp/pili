"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ShimmerButton } from "@/components/ui/shimmer-button";
import { FallingHearts } from "@/components/ui/falling-hearts";

export default function OpeningPage() {
  const [mounted, setMounted] = useState(false);
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    setMounted(true);
    const timer = setTimeout(() => setShowContent(true), 500);
    return () => clearTimeout(timer);
  }, []);

  if (!mounted) return null;

  return (
    <main className="relative min-h-screen overflow-hidden">
      {/* === BACKGROUND === */}
      <FallingHearts />

      {/* === DARK OVERLAY for text contrast === */}
      <div className="fixed inset-0 z-[1] bg-black/40" />

      {/* === DECORATIVE HEADER BAR === */}
      <header className="fixed top-0 left-0 right-0 z-30">
        <div className="backdrop-blur-xl bg-black/20 border-b border-white/5">
          <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span
                className="text-white/70 text-sm tracking-wider uppercase"
                style={{ fontFamily: "var(--font-body)", fontWeight: 500 }}
              >
                Our Anniversary
              </span>
            </div>

            <div className="flex items-center gap-6">
              <span
                className="text-white/30 text-xs tracking-widest"
                style={{ fontFamily: "var(--font-body)" }}
              >
                07 JUNI 2025
              </span>
              <div className="w-[1px] h-4 bg-white/10" />
              <span
                className="text-white/30 text-xs tracking-widest"
                style={{ fontFamily: "var(--font-body)" }}
              >
                With Love
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* === CONTENT === */}
      <div className="relative z-20 min-h-screen flex flex-col items-center justify-center px-6">
        {showContent && (
          <div className="text-center max-w-4xl mx-auto">
            {/* Decorative line top */}
            <div className="animate-fade-in delay-100 mb-8">
              <div className="w-24 h-[1px] mx-auto bg-gradient-to-r from-transparent via-white/50 to-transparent" />
            </div>



            {/* Main Title with text shadow for readability */}
            <h1
              className="animate-fade-in-up delay-400"
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(3rem, 10vw, 7rem)",
                fontWeight: 700,
                lineHeight: 1.05,
                letterSpacing: "-0.03em",
                textShadow: "0 4px 30px rgba(0,0,0,0.5), 0 0 80px rgba(192,26,188,0.3)",
              }}
            >
              <span className="gradient-text text-5xl md:text-6xl leading-tight block">Selamat Datang di Laman Ini Bebeeee</span>
            </h1>



            {/* Names */}
            <div className="animate-fade-in-up delay-700">

              <p
                className="text-white/40 text-xs tracking-[0.2em] uppercase mt-6"
                style={{
                  fontFamily: "var(--font-body)",
                  textShadow: "0 2px 8px rgba(0,0,0,0.5)",
                }}
              >
                07 JUNI 2025
              </p>
            </div>

            {/* ShimmerButton CTA */}
            <div className="animate-fade-in-up delay-1000 mt-14">
              <Link href="/message">
                <ShimmerButton
                  className="shadow-2xl"
                  shimmerColor="#ff9ffc"
                  shimmerSize="0.05em"
                  background="rgba(20, 0, 20, 0.85)"
                >
                  <span
                    className="text-center text-base lg:text-lg leading-none font-medium tracking-[0.15em] whitespace-pre-wrap text-white uppercase"
                    style={{ fontFamily: "var(--font-body)" }}
                  >
                    Buka Suratnya
                  </span>
                </ShimmerButton>
              </Link>
            </div>

            {/* Decorative line bottom */}
            <div className="animate-fade-in delay-1200 mt-12">
              <div className="w-24 h-[1px] mx-auto bg-gradient-to-r from-transparent via-white/30 to-transparent" />
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
