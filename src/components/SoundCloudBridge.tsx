"use client";

import React, {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
} from "react";

interface SCWidget {
  play: () => void;
  pause: () => void;
  seekTo: (milliseconds: number) => void;
  setVolume: (volumePercent: number) => void;
  getDuration: (cb: (durationMs: number) => void) => void;
  load: (url: string, options?: Record<string, unknown>) => void;
  bind: (event: string, listener: (payload?: { currentPosition?: number }) => void) => void;
  unbind: (event: string) => void;
}

interface SCWidgetStatic {
  (iframe: HTMLIFrameElement): SCWidget;
  Events: {
    READY: string;
    PLAY: string;
    PAUSE: string;
    PLAY_PROGRESS: string;
    FINISH: string;
    ERROR: string;
  };
}

declare global {
  interface Window {
    SC?: {
      Widget: SCWidgetStatic;
    };
  }
}

export interface SoundCloudBridgeHandle {
  loadAndPlay: (permalinkUrl: string, volume01: number) => void;
  play: () => void;
  pause: () => void;
  seekTo: (milliseconds: number) => void;
  setVolume: (volumePercent: number) => void;
}

interface SoundCloudBridgeProps {
  onProgress: (currentSec: number, durationSec: number) => void;
  onPlayStateChange: (playing: boolean) => void;
  onFinish: () => void;
  onFallbackRequired: () => void;
}

const SC_API_SCRIPT = "https://w.soundcloud.com/player/api.js";
const INITIAL_SC_URL = "https://soundcloud.com/anmuar-records";

function loadSoundCloudApiScript(): Promise<boolean> {
  return new Promise((resolve) => {
    if (typeof window === "undefined") return resolve(false);
    if (window.SC?.Widget) return resolve(true);

    const existing = document.querySelector(`script[src="${SC_API_SCRIPT}"]`);
    if (existing) {
      existing.addEventListener("load", () => resolve(Boolean(window.SC?.Widget)));
      existing.addEventListener("error", () => resolve(false));
      return;
    }

    const script = document.createElement("script");
    script.src = SC_API_SCRIPT;
    script.async = true;
    script.onload = () => resolve(Boolean(window.SC?.Widget));
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

/**
 * Hidden SoundCloud Widget API iframe bridge controlled exclusively by
 * PersistentAudioPlayer — zero default orange SoundCloud UI ever shown.
 */
export const SoundCloudBridge = forwardRef<SoundCloudBridgeHandle, SoundCloudBridgeProps>(
  function SoundCloudBridge(
    { onProgress, onPlayStateChange, onFinish, onFallbackRequired },
    ref
  ) {
    const iframeRef = useRef<HTMLIFrameElement | null>(null);
    const widgetRef = useRef<SCWidget | null>(null);
    const durationSecRef = useRef<number>(0);
    const fallbackTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    const clearFallbackTimer = () => {
      if (fallbackTimerRef.current) {
        clearTimeout(fallbackTimerRef.current);
        fallbackTimerRef.current = null;
      }
    };

    const ensureWidget = async (): Promise<SCWidget | null> => {
      if (widgetRef.current) return widgetRef.current;
      const loaded = await loadSoundCloudApiScript();
      if (!loaded || !window.SC?.Widget || !iframeRef.current) return null;

      const Widget = window.SC.Widget;
      const instance = Widget(iframeRef.current);
      widgetRef.current = instance;

      instance.bind(Widget.Events.PLAY, () => {
        clearFallbackTimer();
        onPlayStateChange(true);
        instance.getDuration((ms) => {
          if (ms > 0) durationSecRef.current = ms / 1000;
        });
      });

      instance.bind(Widget.Events.PAUSE, () => {
        onPlayStateChange(false);
      });

      instance.bind(Widget.Events.PLAY_PROGRESS, (payload) => {
        clearFallbackTimer();
        const posMs = payload?.currentPosition ?? 0;
        onProgress(posMs / 1000, durationSecRef.current);
      });

      instance.bind(Widget.Events.FINISH, () => {
        onPlayStateChange(false);
        onFinish();
      });

      instance.bind(Widget.Events.ERROR, () => {
        clearFallbackTimer();
        onFallbackRequired();
      });

      return instance;
    };

    useImperativeHandle(ref, () => ({
      loadAndPlay: async (permalinkUrl: string, volume01: number) => {
        clearFallbackTimer();
        // If widget fails to start playing within 4.5s (blocked/offline/geo), trigger fallback
        fallbackTimerRef.current = setTimeout(() => {
          onFallbackRequired();
        }, 4500);

        const widget = await ensureWidget();
        if (!widget) {
          clearFallbackTimer();
          onFallbackRequired();
          return;
        }

        widget.load(permalinkUrl, {
          auto_play: true,
          buying: false,
          liking: false,
          download: false,
          sharing: false,
          show_artwork: false,
          show_comments: false,
          show_playcount: false,
          show_user: false,
          visual: false,
          callback: () => {
            widget.setVolume(Math.round(volume01 * 100));
            widget.play();
          },
        });
      },
      play: () => {
        widgetRef.current?.play();
      },
      pause: () => {
        clearFallbackTimer();
        widgetRef.current?.pause();
      },
      seekTo: (ms: number) => {
        widgetRef.current?.seekTo(ms);
      },
      setVolume: (volPercent: number) => {
        widgetRef.current?.setVolume(volPercent);
      },
    }));

    useEffect(() => {
      return () => {
        clearFallbackTimer();
      };
    }, []);

    return (
      <iframe
        ref={iframeRef}
        title="ANMUAR SoundCloud Audio Engine"
        aria-hidden="true"
        tabIndex={-1}
        width="1"
        height="1"
        allow="autoplay"
        src={`https://w.soundcloud.com/player/?url=${encodeURIComponent(
          INITIAL_SC_URL
        )}&auto_play=false&visual=false`}
        className="pointer-events-none fixed -bottom-10 -left-10 h-px w-px opacity-0"
      />
    );
  }
);
