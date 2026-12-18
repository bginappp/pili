"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { Terminal } from "@/components/ui/terminal";
import { MusicPlayer } from "@/components/ui/music-player";
import { RunningText } from "@/components/ui/running-text";
import { ShimmerButton } from "@/components/ui/shimmer-button";
import type { Track } from "@/components/ui/music-player";
import { FallingHearts } from "@/components/ui/falling-hearts";

export default function MessagePage() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);



  if (!mounted) return null;

  return (
    <main className="relative min-h-screen">
      {/* === BACKGROUND === */}
      <FallingHearts />

      {/* === DARK OVERLAY === */}
      <div className="fixed inset-0 z-[1] bg-black/40" />

      {/* === HEADER === */}
      <header className="fixed top-0 left-0 right-0 z-30">
        <div className="backdrop-blur-xl bg-black/20 border-b border-white/5">
          <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3 group">
              <span className="text-white/70 text-sm tracking-wider uppercase" style={{ fontFamily: "var(--font-body)", fontWeight: 500 }}>
                Our Anniversary
              </span>
            </Link>

            <nav className="flex items-center gap-6">
              <Link href="/" className="text-white/30 hover:text-white/60 text-xs tracking-widest uppercase transition-colors" style={{ fontFamily: "var(--font-body)" }}>
                Home
              </Link>
              <div className="w-[1px] h-4 bg-white/10" />
              <span className="text-white/60 text-xs tracking-widest uppercase" style={{ fontFamily: "var(--font-body)" }}>
                Message
              </span>
              <div className="w-[1px] h-4 bg-white/10" />
              <Link href="/gallery" className="text-white/30 hover:text-white/60 text-xs tracking-widest uppercase transition-colors" style={{ fontFamily: "var(--font-body)" }}>
                Gallery
              </Link>
              <div className="w-[1px] h-4 bg-white/10" />
              <Link href="/song" className="text-white/30 hover:text-white/60 text-xs tracking-widest uppercase transition-colors" style={{ fontFamily: "var(--font-body)" }}>
                Song
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* === CONTENT === */}
      <div className="relative z-20 pt-20">
        {/* ===== RUNNING TEXT BANNER ===== */}
        <div className="pt-8 pb-4">
          <RunningText
            texts={[
              "Terima kasih buat semuanya",
              "Setiap sama kamu aku senang",
              "Kamu salah satu alasan terbesarku untuk tersenyum",
              "Aku mencintaimu hari ini, besok, dan selamanya",
              "Happy Anniversary sayang",
            ]}
            speed={50}
          />
        </div>

        {/* ===== LOVE LETTER SECTION ===== */}
        <section className="flex flex-col items-center justify-center px-6 py-16">
          <div className="max-w-2xl mx-auto w-full">
            <div className="text-center mb-10 animate-fade-in-up">
              <p
                className="text-white/30 text-xs tracking-[0.4em] uppercase mb-3"
                style={{ fontFamily: "var(--font-body)" }}
              >
                Surat
              </p>
              <h2
                className="text-4xl md:text-5xl text-white"
                style={{
                  fontFamily: "var(--font-display)",
                  fontWeight: 600,
                  textShadow: "0 4px 20px rgba(0,0,0,0.5)",
                }}
              >
                Untuk Pilliii
              </h2>
              <div className="love-divider mt-4">
                <span className="text-white/25 text-xs tracking-[0.3em] uppercase">
                  dari Begiii
                </span>
              </div>
            </div>

            <div className="glass-card p-8 md:p-12 animate-fade-in-up delay-300">
              <p
                className="text-white/40 text-sm mb-6 tracking-[0.2em] uppercase"
                style={{ fontFamily: "var(--font-body)" }}
              >
                Dear, Pilliii
              </p>

              <div
                className="space-y-5 text-white/80 leading-relaxed"
                style={{
                  fontFamily: "var(--font-body)",
                  fontWeight: 300,
                  fontSize: "1.05rem",
                  textShadow: "0 1px 8px rgba(0,0,0,0.3)",
                }}
              >
                <p>
                  Terima kasih sudah datang dalam hidup aku.
                  Setiap hari bersamamu terasa seperti hadiah yang paling
                  berharga yang pernah aku dapet.
                </p>
                <p>
                  Dari pertama kali kita eye contact dijendela waktu itu, aku tahu ada sesuatu yang
                  istimewa tentangmu. Senyummu yang, tawamu yang
                  menular, dan hatimu yang begitu baik — semua itu membuatku
                  jatuh cinta lebih dalam setiap harinya.
                </p>
                <p>
                  Di anniversary kita kali ini, aku ingin kamu tahu bahwa kamu
                  adalah alasan terbesarku untuk tersenyum. Kamu juga yang bersedia buat ngedengerin ocehan aku
                  intinya aku mau bilang makasi sama kamu uda mau bertahan sama aku.
                  Dan maafin aku ya kalo aku masih bikin kamu kecewa.
                </p>
                <p
                  className="text-pink-200"
                  style={{
                    fontFamily: "var(--font-script)",
                    fontSize: "1.3rem",
                  }}
                >
                  I Love You for Today, Tomorrow, and Forever
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-white/5 text-right">
                <p
                  className="text-white/40 text-sm"
                  style={{ fontFamily: "var(--font-script)", fontSize: "1.1rem" }}
                >
                  Dari Hati,
                </p>
                <p
                  className="text-white/70 mt-1"
                  style={{ fontFamily: "var(--font-script)", fontSize: "1.4rem" }}
                >
                  Begiii
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ===== TERMINAL SECTION ===== */}
        <section className="flex flex-col items-center justify-center px-6 py-16">
          <div className="max-w-3xl mx-auto w-full">
            <div className="text-center mb-10 animate-fade-in-up">
              <p
                className="text-white/30 text-xs tracking-[0.4em] uppercase mb-3"
                style={{ fontFamily: "var(--font-body)" }}
              >
                Love Script
              </p>
              <h2
                className="text-4xl md:text-5xl text-white"
                style={{
                  fontFamily: "var(--font-display)",
                  fontWeight: 600,
                  textShadow: "0 4px 20px rgba(0,0,0,0.5)",
                }}
              >
                Coded With Love
              </h2>
              <div className="love-divider mt-4">
                <span className="text-white/25 text-xs tracking-[0.3em] uppercase">
                  a message from the heart
                </span>
              </div>
            </div>

            <div className="animate-fade-in-up delay-300">
              <Terminal
                username="love-terminal"
                commands={[
                  "echo 'Hallooww Pilliii Sayang!'",
                  "git log --oneline --since='day-we-met'",
                  "npm install unconditional-love --save",
                  "echo 'Aku sangat sayang sama kamu'",
                ]}
                outputs={{
                  0: ["APAKAH KAMU MASI INGAT HAL INI!"],
                  1: [
                    "a1b2c3d — eye contact di jendela",
                    "d4e5f6g — lalu saling balas note's ig",
                    "h7i8j9k — lalu minta kontak kamu wkwkwk",
                    "l0m1n2o — lalu aku nembak kamu dimana",
                    "p3q4r5s — hingga kita pacaran sampai saat ini",
                    "t6u7v8w — Dan hari ini adalah Anniversary kita",
                  ],
                  2: [
                    "added 1 package: unconditional-love@infinity",
                    "Love installed permanently. No uninstall available.",
                    "Side effects: smile, happiness, butterflies",
                  ],
                  3: [
                    "Aku sayang kamu selamanya",
                    "TERUS CERITA KE AKU KESEHARIAN KAMU YAHH BEBEE",
                    "I LOVE YOU PILLIIIII",
                    "=== END OF LOVE SCRIPT ===",
                    "Thank you for being my everything.",
                  ],
                }}
                typingSpeed={45}
                delayBetweenCommands={1200}
                initialDelay={800}
                enableSound={false}
                className="max-w-3xl text-sm"
              />
            </div>
          </div>
        </section>

        {/* ===== RUNNING TEXT 2 ===== */}
        <div className="py-6">
          <RunningText
            texts={[
              "AKU SAYANG KAMU SELAMANYA",
              "AKU CINTA KAMU SELAMANYA",
              "TERUS CERITA KE AKU YAH BAGAIMANA KESEHARIAN KAMU",
              "",
            ]}
            speed={45}
          />
        </div>



        {/* ===== NAVIGATION ===== */}
        <section className="flex items-center justify-center px-6 py-16">
          <div className="flex flex-col sm:flex-row gap-5 items-center">
            <Link href="/">
              <ShimmerButton
                className="shadow-xl"
                shimmerColor="#888888"
                shimmerSize="0.04em"
                background="rgba(30, 30, 30, 0.8)"
              >
                <span className="text-center text-sm lg:text-base leading-none font-medium tracking-[0.15em] whitespace-pre-wrap text-white/70 uppercase" style={{ fontFamily: "var(--font-body)" }}>
                  Kembali
                </span>
              </ShimmerButton>
            </Link>

            <Link href="/gallery">
              <ShimmerButton
                className="shadow-2xl"
                shimmerColor="#ff9ffc"
                shimmerSize="0.05em"
                background="rgba(20, 0, 20, 0.85)"
              >
                <span className="text-center text-base lg:text-lg leading-none font-medium tracking-[0.15em] whitespace-pre-wrap text-white uppercase" style={{ fontFamily: "var(--font-body)" }}>
                  Lihat Galeri Foto
                </span>
              </ShimmerButton>
            </Link>
          </div>
        </section>

        <div className="h-8" />
      </div>
    </main>
  );
}
