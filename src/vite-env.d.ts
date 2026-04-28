/// <reference types="vite/client" />

interface ImportMetaEnv {
  /**
   * ElevenLabs API key. Demo-only — the bundle ships this to the browser.
   * For production, route TTS through a server proxy instead of exposing the key.
   */
  readonly VITE_ELEVENLABS_API_KEY?: string;
  /** ElevenLabs voice ID FA Guide speaks with. */
  readonly VITE_ELEVENLABS_VOICE_ID?: string;
  /**
   * Anthropic API key for FA Guide's Claude integration. Demo-only — the bundle
   * ships this to the browser. For production, route messages through a
   * server proxy instead of exposing the key.
   */
  readonly VITE_ANTHROPIC_API_KEY?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
