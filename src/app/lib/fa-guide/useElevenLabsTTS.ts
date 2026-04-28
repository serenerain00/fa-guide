import { useCallback, useEffect, useRef, useState } from 'react';
import { getTTSConfig, synthesize } from './elevenLabs';

const ENABLED_KEY = 'fa-guide-tts-enabled-v1';

interface UseElevenLabsTTSResult {
  /** True when API key + voice ID are configured. UI should hide controls otherwise. */
  supported: boolean;
  /** User preference — auto-play new FA Guide replies. Persisted in localStorage. */
  enabled: boolean;
  setEnabled: (next: boolean) => void;
  /** Currently playing message id, or null. */
  playingId: string | null;
  /** Play (or replay) a specific message. Interrupts any current playback. */
  speak: (messageId: string, text: string) => Promise<void>;
  /**
   * Begin synthesizing audio for a message but don't play yet. Lets callers
   * start the fetch in parallel with rendering (typing indicator etc.) so
   * playback begins as soon as the message is visible. Safe to call when
   * disabled — it no-ops.
   */
  prefetch: (messageId: string, text: string) => void;
  /** Stop any current playback. */
  stop: () => void;
}

function loadEnabled(): boolean {
  if (typeof window === 'undefined') return false;
  return window.localStorage.getItem(ENABLED_KEY) === '1';
}

function saveEnabled(value: boolean): void {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(ENABLED_KEY, value ? '1' : '0');
}

/**
 * TTS playback for FA Guide replies. Caches synthesized audio per message-id so
 * replays don't re-hit the API. Always interrupts when a new speak() arrives —
 * FA Guide emits responses one batch at a time so queueing isn't needed.
 */
export function useElevenLabsTTS(): UseElevenLabsTTSResult {
  const config = getTTSConfig();
  const supported = config !== null;
  const [enabled, setEnabledState] = useState<boolean>(() => (supported ? loadEnabled() : false));
  const [playingId, setPlayingId] = useState<string | null>(null);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const cacheRef = useRef<Map<string, string>>(new Map()); // messageId -> object URL
  const inflightRef = useRef<Map<string, Promise<string>>>(new Map()); // messageId -> in-flight blob URL promise
  const abortRef = useRef<AbortController | null>(null);

  // Cleanup on unmount: revoke object URLs and abort any in-flight request.
  useEffect(() => {
    return () => {
      audioRef.current?.pause();
      abortRef.current?.abort();
      cacheRef.current.forEach((url) => URL.revokeObjectURL(url));
      cacheRef.current.clear();
    };
  }, []);

  const stop = useCallback(() => {
    abortRef.current?.abort();
    abortRef.current = null;
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    setPlayingId(null);
  }, []);

  /** Fetches + caches a blob URL. Reuses any in-flight request for the same id. */
  const fetchUrl = useCallback(
    (messageId: string, text: string): Promise<string> => {
      const cached = cacheRef.current.get(messageId);
      if (cached) return Promise.resolve(cached);
      const inflight = inflightRef.current.get(messageId);
      if (inflight) return inflight;
      if (!config) return Promise.reject(new Error('TTS not configured'));

      const controller = new AbortController();
      abortRef.current = controller;
      const promise = synthesize(text, config, controller.signal)
        .then((blob) => {
          const url = URL.createObjectURL(blob);
          cacheRef.current.set(messageId, url);
          return url;
        })
        .finally(() => {
          inflightRef.current.delete(messageId);
          if (abortRef.current === controller) abortRef.current = null;
        });
      inflightRef.current.set(messageId, promise);
      return promise;
    },
    [config],
  );

  const prefetch = useCallback(
    (messageId: string, text: string) => {
      if (!config) return;
      fetchUrl(messageId, text).catch((err) => {
        if ((err as Error).name !== 'AbortError') {
          console.warn('[FA Guide TTS] prefetch failed', err);
        }
      });
    },
    [config, fetchUrl],
  );

  const speak = useCallback(
    async (messageId: string, text: string) => {
      if (!config) return;
      // Always interrupt anything currently playing.
      stop();

      let url: string;
      try {
        url = await fetchUrl(messageId, text);
      } catch (err) {
        if ((err as Error).name === 'AbortError') return;
        console.warn('[FA Guide TTS] synthesize failed', err);
        return;
      }

      const audio = new Audio(url);
      audioRef.current = audio;
      audio.onended = () => setPlayingId((id) => (id === messageId ? null : id));
      audio.onerror = () => setPlayingId((id) => (id === messageId ? null : id));
      setPlayingId(messageId);
      try {
        await audio.play();
      } catch (err) {
        // Browsers can reject play() if user hasn't interacted yet — fail quietly.
        console.warn('[FA Guide TTS] audio.play rejected', err);
        setPlayingId(null);
      }
    },
    [config, fetchUrl, stop],
  );

  const setEnabled = useCallback(
    (next: boolean) => {
      setEnabledState(next);
      saveEnabled(next);
      if (!next) stop();
    },
    [stop],
  );

  return { supported, enabled, setEnabled, playingId, speak, prefetch, stop };
}
