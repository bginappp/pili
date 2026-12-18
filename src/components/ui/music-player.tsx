"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { cn } from "@/lib/utils";
import { useBgAudio } from "@/components/BgAudioProvider";

export interface Track {
  id: string;
  title: string;
  artist: string;
  album: string;
  artwork: string;
  duration: number;
}

interface MusicPlayerProps {
  theme?: "spotify" | "default";
  currentTrack: Track;
  queue?: Track[];
  currentIndex?: number;
  initialTime?: number;
  autoPlay?: boolean;
  showEqualizer?: boolean;
  className?: string;
}

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

function Equalizer({ isPlaying }: { isPlaying: boolean }) {
  return (
    <div className="flex items-end gap-[3px] h-4">
      {[0, 1, 2, 3, 4].map((i) => (
        <div
          key={i}
          className={cn(
            "w-[3px] rounded-full transition-all",
            isPlaying ? "bg-green-400" : "bg-white/20"
          )}
          style={{
            height: isPlaying ? undefined : "4px",
            animation: isPlaying
              ? `equalizer ${0.4 + i * 0.1}s ease-in-out infinite alternate`
              : "none",
          }}
        />
      ))}
    </div>
  );
}

export function MusicPlayer({
  currentTrack,
  initialTime = 0,
  autoPlay = false,
  showEqualizer = true,
  className,
}: MusicPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(autoPlay);
  const [currentTime, setCurrentTime] = useState(initialTime);
  const [volume, setVolume] = useState(75);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const volumeRef = useRef<HTMLDivElement>(null);
  const { requestPauseBg, requestResumeBg } = useBgAudio();

  const startPlayback = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      setCurrentTime((prev) => {
        if (prev >= currentTrack.duration) {
          setIsPlaying(false);
          requestResumeBg();
          if (intervalRef.current) clearInterval(intervalRef.current);
          return 0;
        }
        return prev + 1;
      });
    }, 1000);
  }, [currentTrack.duration, requestResumeBg]);

  useEffect(() => {
    if (isPlaying) {
      startPlayback();
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isPlaying, startPlayback]);

  const handlePlayPause = () => {
    if (isPlaying) {
      setIsPlaying(false);
      requestResumeBg();
    } else {
      setIsPlaying(true);
      requestPauseBg();
    }
  };

  const progress = (currentTime / currentTrack.duration) * 100;

  // Interactive progress bar
  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!progressRef.current) return;
    const rect = progressRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percent = Math.max(0, Math.min(1, x / rect.width));
    setCurrentTime(Math.floor(percent * currentTrack.duration));
  };

  // Interactive volume slider
  const handleVolumeClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!volumeRef.current) return;
    const rect = volumeRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percent = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setVolume(Math.round(percent));
  };

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-2xl bg-gradient-to-br from-neutral-900 via-neutral-900 to-neutral-800 border border-white/5 shadow-2xl",
        className
      )}
    >
      {/* Album Art */}
      <div className="relative aspect-square overflow-hidden">
        <div
          className="w-full h-full bg-cover bg-center"
          style={{
            backgroundImage: currentTrack.artwork
              ? `url(${currentTrack.artwork})`
              : undefined,
            backgroundColor: currentTrack.artwork ? undefined : "#1a1a2e",
          }}
        >
          {!currentTrack.artwork && (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-pink-900/30 to-purple-900/30">
              <svg
                className="w-16 h-16 text-white/15"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z" />
              </svg>
            </div>
          )}
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-900 via-transparent to-transparent" />
      </div>

      {/* Track Info + Controls */}
      <div className="p-5 -mt-10 relative z-10">
        {/* Track info */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex-1 min-w-0">
            <h3 className="text-white font-semibold text-base truncate">
              {currentTrack.title}
            </h3>
            <p className="text-white/50 text-sm truncate">
              {currentTrack.artist}
            </p>
          </div>
          {showEqualizer && <Equalizer isPlaying={isPlaying} />}
        </div>

        {/* Progress bar - INTERACTIVE */}
        <div className="mb-3">
          <div
            ref={progressRef}
            onClick={handleProgressClick}
            className="h-1.5 bg-white/10 rounded-full overflow-hidden cursor-pointer group hover:h-2 transition-all"
          >
            <div
              className="h-full bg-green-400 rounded-full transition-all duration-300 relative group-hover:bg-green-300"
              style={{ width: `${progress}%` }}
            >
              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-lg" />
            </div>
          </div>
          <div className="flex justify-between mt-1.5">
            <span className="text-[10px] text-white/30">
              {formatTime(currentTime)}
            </span>
            <span className="text-[10px] text-white/30">
              {formatTime(currentTrack.duration)}
            </span>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-5">
          {/* Shuffle */}
          <button className="text-white/30 hover:text-white/60 transition-colors cursor-pointer">
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
              <path d="M10.59 9.17L5.41 4 4 5.41l5.17 5.17 1.42-1.41zM14.5 4l2.04 2.04L4 18.59 5.41 20 17.96 7.46 20 9.5V4h-5.5zm.33 9.41l-1.41 1.41 3.13 3.13L14.5 20H20v-5.5l-2.04 2.04-3.13-3.13z" />
            </svg>
          </button>

          {/* Previous */}
          <button className="text-white/50 hover:text-white transition-colors cursor-pointer">
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M6 6h2v12H6zm3.5 6l8.5 6V6z" />
            </svg>
          </button>

          {/* Play/Pause */}
          <button
            onClick={handlePlayPause}
            className="w-11 h-11 bg-white rounded-full flex items-center justify-center hover:scale-105 active:scale-95 transition-transform shadow-lg cursor-pointer"
          >
            {isPlaying ? (
              <svg
                className="w-5 h-5 text-black"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
              </svg>
            ) : (
              <svg
                className="w-5 h-5 text-black ml-0.5"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M8 5v14l11-7z" />
              </svg>
            )}
          </button>

          {/* Next */}
          <button className="text-white/50 hover:text-white transition-colors cursor-pointer">
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z" />
            </svg>
          </button>

          {/* Repeat */}
          <button className="text-white/30 hover:text-white/60 transition-colors cursor-pointer">
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
              <path d="M7 7h10v3l4-4-4-4v3H5v6h2V7zm10 10H7v-3l-4 4 4 4v-3h12v-6h-2v4z" />
            </svg>
          </button>
        </div>

        {/* Volume - INTERACTIVE */}
        <div className="flex items-center gap-2 mt-4 justify-center">
          <button
            onClick={() => setVolume(volume > 0 ? 0 : 75)}
            className="cursor-pointer"
          >
            <svg
              className="w-3.5 h-3.5 text-white/30 hover:text-white/50 transition-colors"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              {volume === 0 ? (
                <path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z" />
              ) : (
                <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02z" />
              )}
            </svg>
          </button>
          <div
            ref={volumeRef}
            onClick={handleVolumeClick}
            className="w-24 h-1.5 bg-white/10 rounded-full overflow-hidden cursor-pointer group hover:h-2 transition-all"
          >
            <div
              className="h-full bg-white/40 rounded-full group-hover:bg-white/60 transition-colors relative"
              style={{ width: `${volume}%` }}
            >
              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2.5 h-2.5 bg-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-lg" />
            </div>
          </div>
          <button
            onClick={() => setVolume(100)}
            className="cursor-pointer"
          >
            <svg
              className="w-3.5 h-3.5 text-white/30 hover:text-white/50 transition-colors"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z" />
            </svg>
          </button>
        </div>
      </div>

      {/* Equalizer CSS animation */}
      <style jsx>{`
        @keyframes equalizer {
          0% {
            height: 4px;
          }
          100% {
            height: 16px;
          }
        }
      `}</style>
    </div>
  );
}
