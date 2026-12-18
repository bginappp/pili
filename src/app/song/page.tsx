"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { MusicPlayer } from "@/components/ui/music-player";
import { useBgAudio, PLAYLIST } from "@/components/BgAudioProvider";
import { ShimmerButton } from "@/components/ui/shimmer-button";
import { FallingHearts } from "@/components/ui/falling-hearts";

function formatTime(seconds: number): string {
  if (!seconds || isNaN(seconds)) return "0:00";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

export default function SongPage() {
  const [mounted, setMounted] = useState(false);
  const { isBgPlaying, toggleBg, currentTime, duration, seekBg, currentTrack, nextTrack, prevTrack, playTrackAtIndex } = useBgAudio();

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <main className="relative min-h-screen overflow-hidden flex flex-col">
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
              <Link href="/message" className="text-white/30 hover:text-white/60 text-xs tracking-widest uppercase transition-colors" style={{ fontFamily: "var(--font-body)" }}>
                Message
              </Link>
              <div className="w-[1px] h-4 bg-white/10" />
              <Link href="/gallery" className="text-white/30 hover:text-white/60 text-xs tracking-widest uppercase transition-colors" style={{ fontFamily: "var(--font-body)" }}>
                Gallery
              </Link>
              <div className="w-[1px] h-4 bg-white/10" />
              <span className="text-white/60 text-xs tracking-widest uppercase" style={{ fontFamily: "var(--font-body)" }}>
                Song
              </span>
            </nav>
          </div>
        </div>
      </header>

      {/* === CONTENT === */}
      <div className="relative z-20 flex-1 flex flex-col items-center justify-between px-6 pt-28 pb-8 min-h-[100vh] w-full max-w-6xl mx-auto">
        
        {/* HEADER TEXT - TOP */}
        <div className="w-full mt-4 mb-4">
          <div className="text-center animate-fade-in-up">
            <p
              className="text-white/30 text-xs tracking-[0.4em] uppercase mb-2"
              style={{ fontFamily: "var(--font-body)" }}
            >
              Our Playlist
            </p>
            <h2
              className="text-4xl md:text-5xl text-white font-semibold"
              style={{
                fontFamily: "var(--font-display)",
                textShadow: "0 4px 20px rgba(0,0,0,0.5)",
              }}
            >
              Lagu Kita
            </h2>
          </div>
        </div>

        {/* MAIN LAYOUT - STACKED & CENTERED */}
        <div className="w-full max-w-2xl mx-auto flex flex-col items-center gap-8 my-6 flex-1">
          
          {/* TOP SIDE: VINYL RECORD VISUALIZATION & CONTROLS */}
          <div className="flex flex-col items-center justify-center gap-6 w-full">
            <div className="relative">
              <button 
                onClick={toggleBg}
                className={`relative w-[210px] h-[210px] md:w-[250px] md:h-[250px] shadow-2xl rounded-full flex items-center justify-center cursor-pointer transition-transform duration-500 hover:scale-[1.02] active:scale-[0.98] ${isBgPlaying ? 'animate-spin-slow' : ''}`}
              >
                <img 
                  src="/vinyl.jpg" 
                  alt="Vinyl Record" 
                  className="w-full h-full object-cover rounded-full shadow-[0_0_50px_rgba(0,0,0,0.8)] border border-white/10"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                    e.currentTarget.parentElement!.classList.add('css-vinyl-fallback');
                  }}
                />
              </button>
            </div>

            {/* MUSIC CONTROLS */}
            <div className="w-full max-w-md px-4">
              {/* Track Info */}
              <div className="text-center mb-4">
                <h3 className="text-lg md:text-xl font-medium text-white mb-1 truncate px-2" style={{ fontFamily: "var(--font-display)" }}>
                  {currentTrack?.title || "Loading..."}
                </h3>
                <p className="text-xs text-white/50 tracking-wider truncate">{currentTrack?.artist || "Unknown"}</p>
              </div>

              {/* Icons */}
              <div className="flex items-center justify-center gap-6 mb-4">
                {/* Shuffle */}
                <button className="text-white/40 hover:text-white transition-colors cursor-pointer">
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M10.59 9.17L5.41 4 4 5.41l5.17 5.17 1.42-1.41zM14.5 4l2.04 2.04L4 18.59 5.41 20 17.96 7.46 20 9.5V4h-5.5zm.33 9.41l-1.41 1.41 3.13 3.13L14.5 20H20v-5.5l-2.04 2.04-3.13-3.13z" />
                  </svg>
                </button>
                {/* Previous */}
                <button onClick={prevTrack} className="text-white/60 hover:text-white transition-colors cursor-pointer">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M6 6h2v12H6zm3.5 6l8.5 6V6z" />
                  </svg>
                </button>
                {/* Play/Pause */}
                <button 
                  onClick={toggleBg}
                  className="w-12 h-12 bg-white rounded-full flex items-center justify-center hover:scale-105 active:scale-95 transition-transform shadow-lg cursor-pointer"
                >
                  {isBgPlaying ? (
                    <svg className="w-5 h-5 text-black" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
                    </svg>
                  ) : (
                    <svg className="w-5 h-5 text-black ml-0.5" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  )}
                </button>
                {/* Next */}
                <button onClick={nextTrack} className="text-white/60 hover:text-white transition-colors cursor-pointer">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z" />
                  </svg>
                </button>
                {/* Repeat */}
                <button className="text-white/40 hover:text-white transition-colors cursor-pointer">
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M7 7h10v3l4-4-4-4v3H5v6h2V7zm10 10H7v-3l-4 4 4 4v-3h12v-6h-2v4z" />
                  </svg>
                </button>
              </div>

              {/* Progress Bar */}
              <div className="flex items-center gap-3">
                <span className="text-[10px] text-white/50 w-7 text-right font-mono">
                  {formatTime(currentTime)}
                </span>
                <div 
                  className="flex-1 h-1 bg-white/10 rounded-full overflow-hidden cursor-pointer group hover:h-1.5 transition-all relative"
                  onClick={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    const percent = (e.clientX - rect.left) / rect.width;
                    seekBg(percent * duration);
                  }}
                >
                  <div 
                    className="h-full bg-white rounded-full relative pointer-events-none" 
                    style={{ width: `${duration > 0 ? (currentTime / duration) * 100 : 0}%` }}
                  >
                    <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2.5 h-2.5 bg-white rounded-full opacity-0 group-hover:opacity-100 shadow-lg" />
                  </div>
                </div>
                <span className="text-[10px] text-white/50 w-7 text-left font-mono">
                  {formatTime(duration)}
                </span>
              </div>
            </div>
          </div>

          {/* BOTTOM SIDE: PLAYLIST SELECTOR CONTAINER */}
          <div className="w-full flex flex-col h-[320px] bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-2xl p-4 md:p-6 shadow-2xl animate-fade-in-up delay-300">
            <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
              <span className="text-white/70 text-sm tracking-wider uppercase font-semibold" style={{ fontFamily: "var(--font-body)" }}>
                Daftar Lagu
              </span>
              <span className="text-white/40 text-xs font-mono">
                {PLAYLIST.length} Lagu
              </span>
            </div>
            
            <div className="flex-1 overflow-y-auto pr-1 flex flex-col gap-2 custom-scrollbar">
              {PLAYLIST.map((track, idx) => {
                const isActive = currentTrack?.src === track.src;
                return (
                  <button
                    key={idx}
                    onClick={() => playTrackAtIndex(idx)}
                    className={`flex items-center justify-between text-left p-3 rounded-xl border transition-all duration-300 cursor-pointer group/item ${
                      isActive 
                        ? 'bg-white/[0.08] border-pink-400/40 shadow-[0_0_15px_rgba(244,143,177,0.15)]' 
                        : 'bg-transparent border-transparent hover:bg-white/[0.04] hover:border-white/5'
                    }`}
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      {/* Track number or active playing animation */}
                      <div className="w-6 flex items-center justify-center flex-shrink-0">
                        {isActive && isBgPlaying ? (
                          /* Miniature Equalizer animation */
                          <div className="flex items-end gap-[2px] h-3.5">
                            {[0, 1, 2].map((i) => (
                              <div
                                key={i}
                                className="w-[2px] bg-pink-300 rounded-full"
                                style={{
                                  animation: `miniEqualizer ${0.4 + i * 0.15}s ease-in-out infinite alternate`,
                                }}
                              />
                            ))}
                          </div>
                        ) : (
                          <span className={`text-xs font-mono ${isActive ? 'text-pink-300 font-bold' : 'text-white/30 group-hover/item:text-white/60'}`}>
                            {(idx + 1).toString().padStart(2, '0')}
                          </span>
                        )}
                      </div>

                      {/* Song details */}
                      <div className="min-w-0">
                        <h4 className={`text-sm font-medium truncate transition-colors ${isActive ? 'text-pink-300' : 'text-white/80 group-hover/item:text-white'}`}>
                          {track.title}
                        </h4>
                        <p className={`text-xs truncate transition-colors ${isActive ? 'text-pink-300/60' : 'text-white/40 group-hover/item:text-white/50'}`}>
                          {track.artist}
                        </p>
                      </div>
                    </div>

                    {/* Right action indicator */}
                    <div className="flex-shrink-0 ml-2">
                      {isActive ? (
                        <div className="w-7 h-7 rounded-full bg-pink-500/20 flex items-center justify-center text-pink-300">
                          {isBgPlaying ? (
                            <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
                              <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
                            </svg>
                          ) : (
                            <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
                              <path d="M8 5v14l11-7z" />
                            </svg>
                          )}
                        </div>
                      ) : (
                        <div className="w-7 h-7 rounded-full bg-white/[0.04] border border-white/5 flex items-center justify-center text-white/40 opacity-0 group-hover/item:opacity-100 transition-all duration-300 hover:scale-110 active:scale-95">
                          <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M8 5v14l11-7z" />
                          </svg>
                        </div>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

        </div>

        {/* CSS for custom scrollbar, vinyl fallback, & mini equalizer */}
        <style jsx global>{`
          .css-vinyl-fallback {
            background: 
              radial-gradient(circle at center, #fff 2%, transparent 2.5%),
              radial-gradient(circle at center, #8a8a8a 30%, transparent 30.5%),
              repeating-radial-gradient(circle at center, #111 0, #111 2px, #1a1a1a 3px, #111 4px),
              #111;
            box-shadow: 0 10px 40px rgba(0,0,0,0.7), inset 0 0 20px rgba(0,0,0,1);
          }
          .css-vinyl-fallback::after {
            content: '';
            position: absolute;
            inset: 0;
            border-radius: 50%;
            background: conic-gradient(
              transparent 10%, 
              rgba(255,255,255,0.08) 15%, 
              transparent 20%, 
              transparent 60%, 
              rgba(255,255,255,0.08) 65%, 
              transparent 70%
            );
            pointer-events: none;
          }
          .custom-scrollbar::-webkit-scrollbar {
            width: 4px;
          }
          .custom-scrollbar::-webkit-scrollbar-track {
            background: transparent;
          }
          .custom-scrollbar::-webkit-scrollbar-thumb {
            background: rgba(255, 255, 255, 0.1);
            border-radius: 99px;
          }
          .custom-scrollbar::-webkit-scrollbar-thumb:hover {
            background: rgba(255, 255, 255, 0.2);
          }
          @keyframes miniEqualizer {
            0% { height: 3.5px; }
            100% { height: 12px; }
          }
        `}</style>

        {/* NAVIGATION BUTTONS - BOTTOM */}
        <div className="flex items-center justify-center gap-4 sm:gap-6 animate-fade-in-up delay-500 mb-8 w-full">
          <Link href="/">
            <ShimmerButton
              className="shadow-xl"
              shimmerColor="#888888"
              shimmerSize="0.04em"
              background="rgba(30, 30, 30, 0.8)"
            >
              <span className="text-center text-sm lg:text-base leading-none font-medium tracking-[0.15em] whitespace-pre-wrap text-white/70 uppercase" style={{ fontFamily: "var(--font-body)" }}>
                Menu Awal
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
                Ke Galeri Foto
              </span>
            </ShimmerButton>
          </Link>
        </div>

      </div>
    </main>
  );
}
