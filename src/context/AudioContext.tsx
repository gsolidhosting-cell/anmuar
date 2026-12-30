"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import type { AudioTrack } from "@/types/anmuar";
import { SoundCloudBridge, type SoundCloudBridgeHandle } from "@/components/SoundCloudBridge";

interface AudioContextValue {
  currentTrack: AudioTrack | null;
  queue: AudioTrack[];
  isPlaying: boolean;
  isLoading: boolean;
  currentTime: number;
  duration: number;
  volume: number;
  muted: boolean;
  activeEngine: "direct" | "soundcloud";
  playTrack: (track: AudioTrack, nextQueue?: AudioTrack[]) => void;
  enqueueTrack: (track: AudioTrack) => void;
  removeFromQueue: (trackId: string) => void;
  clearQueue: () => void;
  togglePlay: () => void;
  pausePlayback: () => void;
  stopPlayback: () => void;
  nextTrack: () => void;
  prevTrack: () => void;
  seekTo: (seconds: number) => void;
  setVolume: (vol: number) => void;
  toggleMute: () => void;
}

const AudioContext = createContext<AudioContextValue | null>(null);

export function AudioProvider({ children }: { children: React.ReactNode }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const scBridgeRef = useRef<SoundCloudBridgeHandle | null>(null);

  const [currentTrack, setCurrentTrack] = useState<AudioTrack | null>(null);
  const [queue, setQueue] = useState<AudioTrack[]>([]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolumeState] = useState(0.82);
  const [muted, setMuted] = useState(false);
  const [activeEngine, setActiveEngine] = useState<"direct" | "soundcloud">("direct");

  const currentTrackRef = useRef<AudioTrack | null>(null);
  const queueRef = useRef<AudioTrack[]>([]);
  const activeEngineRef = useRef<"direct" | "soundcloud">("direct");

  useEffect(() => {
    currentTrackRef.current = currentTrack;
  }, [currentTrack]);

  useEffect(() => {
    queueRef.current = queue;
  }, [queue]);

  useEffect(() => {
    activeEngineRef.current = activeEngine;
  }, [activeEngine]);

  // Initialize persistent HTML5 Audio element once on mount
  useEffect(() => {
    const audio = new Audio();
    audio.preload = "metadata";
    audio.volume = 0.82;
    audioRef.current = audio;

    const onTimeUpdate = () => {
      if (activeEngineRef.current === "direct") {
        setCurrentTime(audio.currentTime);
      }
    };
    const onLoadedMetadata = () => {
      if (activeEngineRef.current === "direct" && Number.isFinite(audio.duration)) {
        setDuration(audio.duration);
        setIsLoading(false);
      }
    };
    const onPlay = () => {
      if (activeEngineRef.current === "direct") {
        setIsPlaying(true);
        setIsLoading(false);
      }
    };
    const onPause = () => {
      if (activeEngineRef.current === "direct") {
        setIsPlaying(false);
      }
    };
    const onEnded = () => {
      if (activeEngineRef.current === "direct") {
        setIsPlaying(false);
        // Advance queue automatically
        const q = queueRef.current;
        const curr = currentTrackRef.current;
        if (curr && q.length > 0) {
          const idx = q.findIndex((t) => t.id === curr.id);
          if (idx >= 0 && idx + 1 < q.length) {
            const next = q[idx + 1];
            startTrackInternal(next);
          }
        }
      }
    };
    const onError = () => {
      setIsLoading(false);
      setIsPlaying(false);
    };

    audio.addEventListener("timeupdate", onTimeUpdate);
    audio.addEventListener("loadedmetadata", onLoadedMetadata);
    audio.addEventListener("play", onPlay);
    audio.addEventListener("pause", onPause);
    audio.addEventListener("ended", onEnded);
    audio.addEventListener("error", onError);

    return () => {
      audio.pause();
      audio.removeEventListener("timeupdate", onTimeUpdate);
      audio.removeEventListener("loadedmetadata", onLoadedMetadata);
      audio.removeEventListener("play", onPlay);
      audio.removeEventListener("pause", onPause);
      audio.removeEventListener("ended", onEnded);
      audio.removeEventListener("error", onError);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const playDirectAudio = useCallback(
    (url: string, fallbackDuration: number) => {
      const audio = audioRef.current;
      if (!audio) return;
      scBridgeRef.current?.pause();
      setActiveEngine("direct");
      activeEngineRef.current = "direct";
      setCurrentTime(0);
      setDuration(fallbackDuration);
      setIsLoading(true);
      audio.src = url;
      audio.volume = muted ? 0 : volume;
      audio
        .play()
        .then(() => {
          setIsPlaying(true);
          setIsLoading(false);
        })
        .catch(() => {
          setIsLoading(false);
          setIsPlaying(false);
        });
    },
    [muted, volume]
  );

  const startTrackInternal = useCallback(
    (track: AudioTrack) => {
      setCurrentTrack(track);
      currentTrackRef.current = track;
      setCurrentTime(0);
      setDuration(track.durationSec || 0);

      // Any valid SoundCloud URL (track, set, or profile) streams through SoundCloud Widget API
      const isSoundCloudUrl =
        track.sourceType === "soundcloud" &&
        /^https?:\/\/(www\.|m\.)?soundcloud\.com\/.+/.test(track.srcUrl);

      if (isSoundCloudUrl && scBridgeRef.current) {
        audioRef.current?.pause();
        setActiveEngine("soundcloud");
        activeEngineRef.current = "soundcloud";
        setIsLoading(true);
        scBridgeRef.current.loadAndPlay(track.srcUrl, muted ? 0 : volume);
      } else {
        // Direct audio track OR SoundCloud profile item with local preview fallback
        const audioUrl =
          track.sourceType === "direct"
            ? track.srcUrl
            : track.fallbackSrcUrl || "/audio/anm-052-a1.wav";
        playDirectAudio(audioUrl, track.durationSec || 10);
      }
    },
    [muted, playDirectAudio, volume]
  );

  const playTrack = useCallback(
    (track: AudioTrack, nextQueue?: AudioTrack[]) => {
      // If clicking the currently loaded track, toggle play/pause cleanly
      if (currentTrackRef.current?.id === track.id) {
        if (activeEngineRef.current === "soundcloud") {
          if (isPlaying) {
            scBridgeRef.current?.pause();
            setIsPlaying(false);
          } else {
            scBridgeRef.current?.play();
            setIsPlaying(true);
          }
        } else if (audioRef.current) {
          if (audioRef.current.paused) {
            audioRef.current.play().catch(() => {});
          } else {
            audioRef.current.pause();
          }
        }
        return;
      }

      if (nextQueue && nextQueue.length > 0) {
        setQueue(nextQueue);
        queueRef.current = nextQueue;
      } else {
        setQueue((prev) => {
          if (prev.some((t) => t.id === track.id)) return prev;
          const updated = [...prev, track];
          queueRef.current = updated;
          return updated;
        });
      }

      startTrackInternal(track);
    },
    [isPlaying, startTrackInternal]
  );

  const enqueueTrack = useCallback((track: AudioTrack) => {
    setQueue((prev) => {
      if (prev.some((t) => t.id === track.id)) return prev;
      return [...prev, track];
    });
  }, []);

  const removeFromQueue = useCallback((trackId: string) => {
    setQueue((prev) => prev.filter((t) => t.id !== trackId));
  }, []);

  const clearQueue = useCallback(() => {
    setQueue((prev) =>
      currentTrackRef.current
        ? prev.filter((t) => t.id === currentTrackRef.current?.id)
        : []
    );
  }, []);

  const togglePlay = useCallback(() => {
    if (!currentTrackRef.current) return;
    if (activeEngineRef.current === "soundcloud") {
      if (isPlaying) {
        scBridgeRef.current?.pause();
        setIsPlaying(false);
      } else {
        scBridgeRef.current?.play();
        setIsPlaying(true);
      }
      return;
    }

    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      audio.play().catch(() => {});
    } else {
      audio.pause();
    }
  }, [isPlaying]);

  const pausePlayback = useCallback(() => {
    scBridgeRef.current?.pause();
    if (audioRef.current && !audioRef.current.paused) {
      audioRef.current.pause();
    }
    setIsPlaying(false);
  }, []);

  const stopPlayback = useCallback(() => {
    scBridgeRef.current?.pause();
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    setIsPlaying(false);
    setIsLoading(false);
    setCurrentTime(0);
    setDuration(0);
    setCurrentTrack(null);
    currentTrackRef.current = null;
  }, []);

  const nextTrack = useCallback(() => {
    const q = queueRef.current;
    const curr = currentTrackRef.current;
    if (!curr || q.length === 0) return;
    const idx = q.findIndex((t) => t.id === curr.id);
    const next = q[(idx + 1) % q.length];
    if (next) startTrackInternal(next);
  }, [startTrackInternal]);

  const prevTrack = useCallback(() => {
    const q = queueRef.current;
    const curr = currentTrackRef.current;
    if (!curr || q.length === 0) return;
    if (currentTime > 3) {
      seekTo(0);
      return;
    }
    const idx = q.findIndex((t) => t.id === curr.id);
    const prev = q[(idx - 1 + q.length) % q.length];
    if (prev) startTrackInternal(prev);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentTime, startTrackInternal]);

  const seekTo = useCallback((seconds: number) => {
    const clamped = Math.max(0, seconds);
    setCurrentTime(clamped);
    if (activeEngineRef.current === "soundcloud") {
      scBridgeRef.current?.seekTo(clamped * 1000);
    } else if (audioRef.current) {
      audioRef.current.currentTime = clamped;
    }
  }, []);

  const setVolume = useCallback((vol: number) => {
    const clamped = Math.max(0, Math.min(1, vol));
    setVolumeState(clamped);
    if (clamped > 0) setMuted(false);
    if (audioRef.current) audioRef.current.volume = clamped;
    scBridgeRef.current?.setVolume(Math.round(clamped * 100));
  }, []);

  const toggleMute = useCallback(() => {
    setMuted((prev) => {
      const nextMuted = !prev;
      const eff = nextMuted ? 0 : volume;
      if (audioRef.current) audioRef.current.volume = eff;
      scBridgeRef.current?.setVolume(Math.round(eff * 100));
      return nextMuted;
    });
  }, [volume]);

  // Global keyboard shortcut: Space to Play/Pause (when not typing in inputs)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code !== "Space") return;
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const tag = target.tagName.toLowerCase();
      if (
        tag === "input" ||
        tag === "textarea" ||
        tag === "select" ||
        tag === "button" ||
        tag === "a" ||
        target.isContentEditable
      ) {
        return;
      }
      if (!currentTrackRef.current) return;
      e.preventDefault();
      togglePlay();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [togglePlay]);

  // Callbacks from SoundCloudBridge
  const handleScProgress = useCallback((currentSec: number, durationSec: number) => {
    if (activeEngineRef.current !== "soundcloud") return;
    setCurrentTime(currentSec);
    if (durationSec > 0) setDuration(durationSec);
    setIsLoading(false);
  }, []);

  const handleScPlayState = useCallback((playing: boolean) => {
    if (activeEngineRef.current !== "soundcloud") return;
    setIsPlaying(playing);
    if (playing) setIsLoading(false);
  }, []);

  const handleScFinish = useCallback(() => {
    if (activeEngineRef.current !== "soundcloud") return;
    setIsPlaying(false);
    nextTrack();
  }, [nextTrack]);

  const handleScFallback = useCallback(() => {
    const curr = currentTrackRef.current;
    if (!curr || activeEngineRef.current !== "soundcloud") return;
    // Seamless fallback to direct audio preview if SoundCloud iframe is blocked/unavailable
    playDirectAudio(curr.fallbackSrcUrl || "/audio/anm-052-a1.wav", curr.durationSec || 10);
  }, [playDirectAudio]);

  return (
    <AudioContext.Provider
      value={{
        currentTrack,
        queue,
        isPlaying,
        isLoading,
        currentTime,
        duration,
        volume,
        muted,
        activeEngine,
        playTrack,
        enqueueTrack,
        removeFromQueue,
        clearQueue,
        togglePlay,
        pausePlayback,
        stopPlayback,
        nextTrack,
        prevTrack,
        seekTo,
        setVolume,
        toggleMute,
      }}
    >
      {children}
      <SoundCloudBridge
        ref={scBridgeRef}
        onProgress={handleScProgress}
        onPlayStateChange={handleScPlayState}
        onFinish={handleScFinish}
        onFallbackRequired={handleScFallback}
      />
    </AudioContext.Provider>
  );
}

export function useAudio(): AudioContextValue {
  const ctx = useContext(AudioContext);
  if (!ctx) {
    throw new Error("useAudio must be used within an AudioProvider");
  }
  return ctx;
}
