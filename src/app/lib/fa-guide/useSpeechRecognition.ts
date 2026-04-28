import { useCallback, useEffect, useRef, useState } from 'react';

interface SpeechRecognitionResultLike {
  isFinal: boolean;
  0: { transcript: string };
}

interface SpeechRecognitionEventLike extends Event {
  results: ArrayLike<SpeechRecognitionResultLike>;
  resultIndex: number;
}

interface SpeechRecognitionLike extends EventTarget {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  start(): void;
  stop(): void;
  onresult: ((e: SpeechRecognitionEventLike) => void) | null;
  onerror: ((e: Event) => void) | null;
  onend: (() => void) | null;
}

type SpeechRecognitionCtor = new () => SpeechRecognitionLike;

function getCtor(): SpeechRecognitionCtor | null {
  if (typeof window === 'undefined') return null;
  const w = window as unknown as {
    SpeechRecognition?: SpeechRecognitionCtor;
    webkitSpeechRecognition?: SpeechRecognitionCtor;
  };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

interface UseSpeechRecognitionResult {
  supported: boolean;
  listening: boolean;
  /** Live partial transcript while listening. */
  interimTranscript: string;
  /** Start listening; emits final transcripts via onFinal. */
  start: () => void;
  stop: () => void;
}

/**
 * Thin wrapper around the Web Speech API. Feature-detects gracefully —
 * caller should hide the mic UI when `supported` is false.
 */
export function useSpeechRecognition(onFinal: (text: string) => void): UseSpeechRecognitionResult {
  const Ctor = getCtor();
  const supported = Ctor !== null;
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const [listening, setListening] = useState(false);
  const [interimTranscript, setInterimTranscript] = useState('');
  // Capture the latest onFinal so handlers stay current without recreating the recognition object.
  const onFinalRef = useRef(onFinal);
  useEffect(() => {
    onFinalRef.current = onFinal;
  }, [onFinal]);

  useEffect(() => {
    if (!Ctor) return;
    const r = new Ctor();
    r.lang = 'en-US';
    r.continuous = false;
    r.interimResults = true;

    r.onresult = (e) => {
      let interim = '';
      let final = '';
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const result = e.results[i];
        const transcript = result[0].transcript;
        if (result.isFinal) final += transcript;
        else interim += transcript;
      }
      if (final) {
        setInterimTranscript('');
        onFinalRef.current(final.trim());
      } else {
        setInterimTranscript(interim);
      }
    };
    r.onerror = () => {
      setListening(false);
      setInterimTranscript('');
    };
    r.onend = () => {
      setListening(false);
      setInterimTranscript('');
    };

    recognitionRef.current = r;
    return () => {
      try {
        r.stop();
      } catch {
        // ignore
      }
      recognitionRef.current = null;
    };
  }, [Ctor]);

  const start = useCallback(() => {
    const r = recognitionRef.current;
    if (!r || listening) return;
    try {
      r.start();
      setListening(true);
    } catch {
      // start() throws if already started — ignore.
    }
  }, [listening]);

  const stop = useCallback(() => {
    const r = recognitionRef.current;
    if (!r) return;
    try {
      r.stop();
    } catch {
      // ignore
    }
  }, []);

  return { supported, listening, interimTranscript, start, stop };
}
