"use client";

import { useBgAudio } from "@/components/BgAudioProvider";

export function BgMusicToggle() {
  const { isBgPlaying, toggleBg } = useBgAudio();

  return (
    <button
      onClick={toggleBg}
      className="fixed bottom-6 right-6 z-50 w-12 h-12 rounded-full bg-black/40 backdrop-blur-xl border border-white/10 flex items-center justify-center hover:bg-white/10 transition-all duration-300 hover:scale-110 active:scale-95 cursor-pointer group"
      title={isBgPlaying ? "Pause Music" : "Play Music"}
    >
      {isBgPlaying ? (
        /* Animated music bars */
        <div className="flex items-end gap-[3px] h-4">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="w-[3px] bg-pink-300 rounded-full"
              style={{
                animation: `bgMusicBar ${0.4 + i * 0.15}s ease-in-out infinite alternate`,
              }}
            />
          ))}
        </div>
      ) : (
        /* Music note icon */
        <svg
          className="w-5 h-5 text-white/50 group-hover:text-white/80 transition-colors"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z" />
        </svg>
      )}

      <style jsx>{`
        @keyframes bgMusicBar {
          0% { height: 4px; }
          100% { height: 16px; }
        }
      `}</style>
    </button>
  );
}
