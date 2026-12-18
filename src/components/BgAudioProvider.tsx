"use client";

import React, { createContext, useContext, useRef, useState, useCallback, useEffect } from "react";

export const PLAYLIST = [
  {
    title: "Magnolia",
    artist: "Laufey",
    src: "/audio/Laufey%20-%20Magnolia%20(Official%20Video).mp3"
  },
  {
    title: "XXL",
    artist: "LANY",
    src: "/audio/LANY%20-%20XXL%20(Official%20Music%20Video).mp3"
  },
  {
    title: "you!",
    artist: "LANY",
    src: "/audio/LANY%20-%20you!%20(official%20video).mp3"
  },
  {
    title: "Just The Way You Are",
    artist: "Bruno Mars",
    src: "/audio/Bruno%20Mars%20-%20Just%20The%20Way%20You%20Are%20(Official%20Music%20Video).mp3"
  },
  {
    title: "Lucky",
    artist: "Jason Mraz (feat. Colbie Caillat)",
    src: "/audio/Jason%20Mraz%20-%20Lucky%20(feat.%20Colbie%20Caillat)%20[Official%20Video]%20[HD%20Remaster].mp3"
  },
  {
    title: "My Kind Of Woman",
    artist: "Mac DeMarco",
    src: "/audio/Mac%20DeMarco%20__%20My%20Kind%20Of%20Woman.mp3"
  },
  {
    title: "Hey There Delilah",
    artist: "Plain White T's",
    src: "/audio/Plain%20White%20Ts%20-%20Hey%20There%20Delilah.mp3"
  },
  {
    title: "Don't Let Me Down",
    artist: "The Beatles",
    src: "/audio/The%20Beatles%20-%20The%20Beatles%20-%20Dont%20Let%20Me%20Down%20(Live%20Performance)%20[Mono%20_%202009%20Remaster].mp3"
  }
];

interface AudioContextType {
  isBgPlaying: boolean;
  playBg: () => void;
  pauseBg: () => void;
  toggleBg: () => void;
  bgVolume: number;
  setBgVolume: (v: number) => void;
  currentTime: number;
  duration: number;
  seekBg: (time: number) => void;
  nextTrack: () => void;
  prevTrack: () => void;
  currentTrackIndex: number;
  currentTrack: typeof PLAYLIST[0];
  requestPauseBg: () => void;
  requestResumeBg: () => void;
  playTrackAtIndex: (index: number) => void;
}

const BgAudioContext = createContext<AudioContextType>({
  isBgPlaying: false,
  playBg: () => {},
  pauseBg: () => {},
  toggleBg: () => {},
  bgVolume: 0.3,
  setBgVolume: () => {},
  currentTime: 0,
  duration: 0,
  seekBg: () => {},
  nextTrack: () => {},
  prevTrack: () => {},
  currentTrackIndex: 0,
  currentTrack: PLAYLIST[0],
  requestPauseBg: () => {},
  requestResumeBg: () => {},
  playTrackAtIndex: () => {},
});

export function useBgAudio() {
  return useContext(BgAudioContext);
}

export function BgAudioProvider({ children }: { children: React.ReactNode }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isBgPlaying, setIsBgPlaying] = useState(false);
  const [bgVolume, setBgVolumeState] = useState(0.3);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [wasPlayingBeforePause, setWasPlayingBeforePause] = useState(false);
  const [hasUserInteracted, setHasUserInteracted] = useState(false);

  const nextTrack = useCallback(() => {
    setCurrentTrackIndex((prev) => (prev + 1) % PLAYLIST.length);
  }, []);

  const prevTrack = useCallback(() => {
    setCurrentTrackIndex((prev) => (prev === 0 ? PLAYLIST.length - 1 : prev - 1));
  }, []);

  const playTrackAtIndex = useCallback((index: number) => {
    if (index >= 0 && index < PLAYLIST.length) {
      if (currentTrackIndex === index) {
        if (!isBgPlaying) {
          if (audioRef.current) {
            audioRef.current.play().then(() => {
              setIsBgPlaying(true);
            }).catch(() => {});
          }
        }
      } else {
        setIsBgPlaying(true);
        setCurrentTrackIndex(index);
      }
    }
  }, [currentTrackIndex, isBgPlaying]);

  // Initialize audio element once
  useEffect(() => {
    const audio = new Audio();
    audio.volume = 0.3;
    audioRef.current = audio;

    const updateTime = () => setCurrentTime(audio.currentTime);
    const updateDuration = () => setDuration(audio.duration);
    
    // Automatically play next track when current finishes
    const handleEnded = () => {
      nextTrack();
    };

    audio.addEventListener("timeupdate", updateTime);
    audio.addEventListener("loadedmetadata", updateDuration);
    audio.addEventListener("ended", handleEnded);

    return () => {
      audio.removeEventListener("timeupdate", updateTime);
      audio.removeEventListener("loadedmetadata", updateDuration);
      audio.removeEventListener("ended", handleEnded);
      audio.pause();
      audio.src = "";
    };
  }, [nextTrack]);

  // Handle track changes
  useEffect(() => {
    if (audioRef.current) {
      const wasPlaying = !audioRef.current.paused && audioRef.current.currentTime > 0;
      audioRef.current.src = PLAYLIST[currentTrackIndex].src;
      audioRef.current.load();
      if (wasPlaying || isBgPlaying) {
        audioRef.current.play().then(() => {
          setIsBgPlaying(true);
        }).catch(() => {
          setIsBgPlaying(false);
        });
      }
    }
  }, [currentTrackIndex]); // we intentionally do not include isBgPlaying as a dependency here to avoid reloading track.

  // Auto-play on first user interaction
  useEffect(() => {
    if (hasUserInteracted) return;

    const handleInteraction = () => {
      setHasUserInteracted(true);
      if (audioRef.current && audioRef.current.src) {
        audioRef.current.play().then(() => {
          setIsBgPlaying(true);
        }).catch(() => {
          // Autoplay blocked - user will need to click the music button
        });
      }
    };

    window.addEventListener("click", handleInteraction, { once: true });
    window.addEventListener("touchstart", handleInteraction, { once: true });

    return () => {
      window.removeEventListener("click", handleInteraction);
      window.removeEventListener("touchstart", handleInteraction);
    };
  }, [hasUserInteracted]);

  const playBg = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.play().then(() => {
        setIsBgPlaying(true);
      }).catch(() => {});
    }
  }, []);

  const pauseBg = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      setIsBgPlaying(false);
    }
  }, []);

  const toggleBg = useCallback(() => {
    if (isBgPlaying) {
      pauseBg();
    } else {
      playBg();
    }
  }, [isBgPlaying, playBg, pauseBg]);

  const setBgVolume = useCallback((v: number) => {
    setBgVolumeState(v);
    if (audioRef.current) {
      audioRef.current.volume = v;
    }
  }, []);

  const seekBg = useCallback((time: number) => {
    if (audioRef.current) {
      audioRef.current.currentTime = time;
      setCurrentTime(time);
    }
  }, []);

  // When music player starts
  const requestPauseBg = useCallback(() => {
    if (isBgPlaying) {
      setWasPlayingBeforePause(true);
      pauseBg();
    }
  }, [isBgPlaying, pauseBg]);

  // When music player stops
  const requestResumeBg = useCallback(() => {
    if (wasPlayingBeforePause) {
      setWasPlayingBeforePause(false);
      playBg();
    }
  }, [wasPlayingBeforePause, playBg]);

  return (
    <BgAudioContext.Provider
      value={{
        isBgPlaying,
        playBg,
        pauseBg,
        toggleBg,
        bgVolume,
        setBgVolume,
        currentTime,
        duration,
        seekBg,
        nextTrack,
        prevTrack,
        currentTrackIndex,
        currentTrack: PLAYLIST[currentTrackIndex],
        requestPauseBg,
        requestResumeBg,
        playTrackAtIndex,
      }}
    >
      {children}
    </BgAudioContext.Provider>
  );
}

