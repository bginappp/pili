"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { ShimmerButton } from "@/components/ui/shimmer-button";
import { FallingHearts } from "@/components/ui/falling-hearts";

const photos = [
  { id: 1, caption: "Foto kenangan pertama kita", span: "md:col-span-2 md:row-span-2", srcs: ["/kenangan-pertama.jpg", "/kenangan-pertama (1).jpg", "/kenangan-pertama (2).jpg", "/kenangan-pertama (3).jpg"] },
  { id: 2, caption: "Moment spesial berdua", span: "row-span-2 md:row-span-2", srcs: ["/begi (1).jpeg", "/begi (2).jpeg", "/begi (3).jpeg", "/begi (4).jpeg"] },
  { id: 3, caption: "Ketawa bareng", span: "row-span-2 md:row-span-2", video: "/vidPilliii.mp4" },
  { id: 4, caption: "Jalan-jalan bersama", span: "row-span-2 md:row-span-2", srcs: ["/pillii (1).jpg", "/pillii (2).jpg", "/pillii (3).jpg"] },
  { id: 5, caption: "Selalu bersama", span: "md:col-span-2", video: "/VID-20250921-WA0032.mp4" },
  { id: 6, caption: "Sunset berdua", span: "row-span-2 md:row-span-2", srcs: ["/bajuHitam (1).jpg", "/bajuHitam (2).jpg", "/bajuHitam (3).jpg"] },
  { id: 7, caption: "Liburan bersama", span: "md:row-span-2", video: "/video (1).mp4" },
  { id: 8, caption: "Kenangan manis", span: "", src: "/robin.png" },
  { id: 9, caption: "Momen bahagia", span: "", src: "/starfire.png" },
  { id: 10, caption: "Dinner romantis", span: "md:col-span-2", srcs: ["/berdua (1).jpg", "/berdua (2).jpg", "/berdua (3).jpg", "/berdua (4).jpg", "/berdua (5).jpg", "/berdua (6).jpg"] },
];

const gradients = [
  "from-rose-800/50 via-pink-700/30 to-fuchsia-900/50",
  "from-purple-800/50 via-violet-700/30 to-fuchsia-900/50",
  "from-violet-800/50 via-indigo-700/30 to-purple-900/50",
  "from-fuchsia-800/50 via-rose-700/30 to-pink-900/50",
  "from-pink-800/50 via-rose-600/30 to-red-900/50",
  "from-rose-700/50 via-fuchsia-600/30 to-violet-900/50",
  "from-purple-700/50 via-pink-600/30 to-rose-900/50",
  "from-fuchsia-700/50 via-violet-600/30 to-indigo-900/50",
  "from-pink-700/50 via-purple-600/30 to-fuchsia-900/50",
  "from-violet-700/50 via-rose-600/30 to-pink-900/50",
];

export default function GalleryPage() {
  const [mounted, setMounted] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState<number | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    setMounted(true);
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => prev + 1);
    }, 3000);
    return () => clearInterval(interval);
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
                Anniversary
              </span>
            </Link>

            <nav className="flex items-center gap-6">
              <Link href="/" className="text-white/30 hover:text-white/60 text-xs tracking-widest uppercase transition-colors" style={{ fontFamily: "var(--font-body)" }}>
                Home
              </Link>
              <div className="w-[1px] h-4 bg-white/10" />
              <Link href="/message" className="text-white/30 hover:text-white/60 text-xs tracking-widest uppercase transition-colors" style={{ fontFamily: "var(--font-body)" }}>
                Message
              </Link>
              <div className="w-[1px] h-4 bg-white/10" />
              <span className="text-white/60 text-xs tracking-widest uppercase" style={{ fontFamily: "var(--font-body)" }}>
                Gallery
              </span>
              <div className="w-[1px] h-4 bg-white/10" />
              <Link href="/song" className="text-white/30 hover:text-white/60 text-xs tracking-widest uppercase transition-colors" style={{ fontFamily: "var(--font-body)" }}>
                Song
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* === CONTENT === */}
      <div className="relative z-20 min-h-screen pt-20">
        {/* Title */}
        <section className="pt-12 pb-8 px-6">
          <div className="text-center max-w-3xl mx-auto">
            <p
              className="text-white/30 text-xs tracking-[0.4em] uppercase mb-3 animate-fade-in"
              style={{ fontFamily: "var(--font-body)" }}
            >
              Our Memories
            </p>
            <h1
              className="text-4xl md:text-6xl text-white animate-fade-in-up delay-200"
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 600,
                textShadow: "0 4px 20px rgba(0,0,0,0.5)",
              }}
            >
              Foto Kita
            </h1>
            <div className="love-divider mt-5 animate-fade-in delay-400">
              <span className="text-white/25 text-xs tracking-[0.3em] uppercase">
                moments we cherish
              </span>
            </div>
          </div>
        </section>

        {/* ===== PREMIUM PHOTO GRID ===== */}
        <section className="px-4 md:px-8 pb-16">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-flow-dense grid-cols-2 md:grid-cols-4 auto-rows-[200px] md:auto-rows-[220px] gap-3 md:gap-4">
              {photos.map((photo, index) => (
                <div
                  key={photo.id}
                  className={`animate-fade-in-up ${photo.span}`}
                  style={{ animationDelay: `${index * 0.08}s` }}
                >
                  <button
                    onClick={() => setSelectedPhoto(photo.id)}
                    className="group relative w-full h-full rounded-2xl overflow-hidden cursor-pointer transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl hover:shadow-pink-500/20 hover:z-10"
                  >
                    {/* Background */}
                    {photo.video ? (
                      <video
                        src={photo.video}
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                    ) : photo.srcs ? (
                      <img
                        key={photo.srcs[currentImageIndex % photo.srcs.length]}
                        src={photo.srcs[currentImageIndex % photo.srcs.length]}
                        alt={photo.caption}
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 animate-fade-in"
                      />
                    ) : photo.src ? (
                      <img
                        src={photo.src}
                        alt={photo.caption}
                        className="absolute inset-0 w-full h-full object-cover transition-all duration-700 group-hover:scale-110"
                      />
                    ) : (
                      <div
                        className={`absolute inset-0 bg-gradient-to-br ${gradients[index]} transition-all duration-700 group-hover:scale-110`}
                      />
                    )}

                    {/* Subtle pattern overlay */}
                    <div className="absolute inset-0 opacity-10" style={{
                      backgroundImage: "radial-gradient(circle at 20% 50%, rgba(255,255,255,0.1) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(255,255,255,0.08) 0%, transparent 40%)",
                    }} />

                    {/* Glass border effect */}
                    <div className="absolute inset-0 rounded-2xl border border-white/[0.08] group-hover:border-white/20 transition-all duration-500" />



                    {/* Bottom gradient + interaction text on hover */}
                    <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500">
                      <div className="absolute bottom-0 left-0 right-0 p-4 md:p-5">
                        <div className="flex items-center gap-2 mt-1.5 translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-75">
                          <div className="w-5 h-[1px] bg-pink-300/50" />
                          <span className="text-pink-200/60 text-[10px] tracking-widest uppercase" style={{ fontFamily: "var(--font-body)" }}>
                            Klik untuk zoom
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Corner accent (Photo ID) */}
                    <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/[0.04] border border-white/[0.06] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 group-hover:scale-100 scale-50 z-20">
                      <span className="text-white/40 text-[10px] font-bold" style={{ fontFamily: "var(--font-body)" }}>
                        {photo.id}
                      </span>
                    </div>

                    {/* Decorative Cartoon/Sticker (Top Left) */}
                    <div className="absolute -top-2 -left-2 w-10 h-10 md:w-12 md:h-12 z-30 drop-shadow-xl transition-all duration-500 group-hover:scale-125 group-hover:-rotate-12 opacity-80 group-hover:opacity-100">
                      <img
                        src="/cartoon.png"
                        alt="cute sticker"
                        className="w-full h-full object-contain"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none';
                          // Tampilkan fallback emoji lucu jika gambar cartoon.png belum ada
                          e.currentTarget.parentElement!.innerHTML = '<div class="w-full h-full flex items-center justify-center text-2xl md:text-3xl bg-white/10 backdrop-blur-sm rounded-full border border-white/20 shadow-lg">🎀</div>';
                        }}
                      />
                    </div>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Navigation */}
        <section className="flex items-center justify-center px-6 pb-20">
          <div className="flex flex-col sm:flex-row gap-5 items-center">
            <Link href="/message">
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

            <Link href="/">
              <ShimmerButton
                className="shadow-2xl"
                shimmerColor="#ff9ffc"
                shimmerSize="0.05em"
                background="rgba(20, 0, 20, 0.85)"
              >
                <span className="text-center text-base lg:text-lg leading-none font-medium tracking-[0.15em] whitespace-pre-wrap text-white uppercase" style={{ fontFamily: "var(--font-body)" }}>
                  Kembali ke Awal
                </span>
              </ShimmerButton>
            </Link>
          </div>
        </section>
      </div>

      {/* ===== LIGHTBOX MODAL ===== */}
      {selectedPhoto !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/85 backdrop-blur-md cursor-pointer"
          onClick={() => setSelectedPhoto(null)}
        >
          <div
            className="relative max-w-3xl w-full animate-fade-in"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <button
              onClick={() => setSelectedPhoto(null)}
              className="absolute -top-14 right-0 w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/50 hover:text-white hover:bg-white/10 transition-all cursor-pointer"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Photo container */}
            <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-white/10 shadow-2xl shadow-black/50 bg-black">
              {photos.find((p) => p.id === selectedPhoto)?.video ? (
                <video
                  src={photos.find((p) => p.id === selectedPhoto)?.video}
                  autoPlay
                  loop
                  controls
                  playsInline
                  className="w-full h-full object-contain bg-black/90"
                />
              ) : photos.find((p) => p.id === selectedPhoto)?.srcs ? (
                <img
                  key={photos.find((p) => p.id === selectedPhoto)!.srcs![currentImageIndex % photos.find((p) => p.id === selectedPhoto)!.srcs!.length]}
                  src={photos.find((p) => p.id === selectedPhoto)!.srcs![currentImageIndex % photos.find((p) => p.id === selectedPhoto)!.srcs!.length]}
                  alt={photos.find((p) => p.id === selectedPhoto)?.caption}
                  className="w-full h-full object-contain bg-black/90 animate-fade-in"
                />
              ) : photos.find((p) => p.id === selectedPhoto)?.src ? (
                <img
                  src={photos.find((p) => p.id === selectedPhoto)?.src}
                  alt={photos.find((p) => p.id === selectedPhoto)?.caption}
                  className="w-full h-full object-contain bg-black/90"
                />
              ) : (
                <div className={`w-full h-full bg-gradient-to-br ${gradients[(selectedPhoto - 1) % gradients.length]} flex flex-col items-center justify-center`}>
                  <div className="w-20 h-20 rounded-2xl bg-white/[0.06] border border-white/10 flex items-center justify-center mb-5">
                    <svg className="w-10 h-10 text-white/20" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z" />
                    </svg>
                  </div>
                  <p className="text-white/30 text-sm tracking-wide" style={{ fontFamily: "var(--font-body)" }}>
                    Ganti dengan foto kamu
                  </p>
                </div>
              )}
            </div>

            {/* Caption bar */}
            <div className="mt-5 flex items-center justify-between">
              <div>
                <p className="text-white/30 text-xs mt-1 tracking-wider" style={{ fontFamily: "var(--font-body)" }}>
                  Foto {selectedPhoto} of {photos.length}
                </p>
              </div>

              {/* Nav arrows */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setSelectedPhoto(selectedPhoto > 1 ? selectedPhoto - 1 : photos.length)}
                  className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:bg-white/10 transition-all cursor-pointer"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <button
                  onClick={() => setSelectedPhoto(selectedPhoto < photos.length ? selectedPhoto + 1 : 1)}
                  className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:bg-white/10 transition-all cursor-pointer"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
