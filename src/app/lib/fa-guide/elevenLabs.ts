/**
 * Thin ElevenLabs TTS client. Demo-only: the API key is embedded in the
 * bundle via Vite's VITE_-prefix env vars. For production, replace this
 * module with a fetch to your own server proxy that holds the key.
 */

const API_BASE = 'https://api.elevenlabs.io/v1';

export interface TTSConfig {
  apiKey: string;
  voiceId: string;
  modelId?: string;
}

export function getTTSConfig(): TTSConfig | null {
  const apiKey = import.meta.env.VITE_ELEVENLABS_API_KEY;
  const voiceId = import.meta.env.VITE_ELEVENLABS_VOICE_ID;
  if (!apiKey || !voiceId) return null;
  // eleven_flash_v2_5 is ElevenLabs' lowest-latency model (~75ms first byte).
  // FA Guide's replies are short, so the full audio typically returns in <400ms,
  // keeping the conversation in human-natural latency range.
  return { apiKey, voiceId, modelId: 'eleven_flash_v2_5' };
}

/**
 * Fetch synthesized speech for the given text. Returns a Blob the caller can
 * turn into an object URL and feed to an <audio> element.
 *
 * Uses the /stream endpoint with optimize_streaming_latency=3, which trades
 * a small quality reduction for noticeably faster first-byte response.
 *
 * Throws on network failure or non-2xx response — callers should catch and
 * fall back to silent (visual-only) playback.
 */
export async function synthesize(text: string, config: TTSConfig, signal?: AbortSignal): Promise<Blob> {
  const response = await fetch(
    `${API_BASE}/text-to-speech/${config.voiceId}/stream?optimize_streaming_latency=3`,
    {
      method: 'POST',
      headers: {
        'xi-api-key': config.apiKey,
        'Content-Type': 'application/json',
        Accept: 'audio/mpeg',
      },
      body: JSON.stringify({
        text,
        model_id: config.modelId ?? 'eleven_flash_v2_5',
        voice_settings: {
          stability: 0.4,
          similarity_boost: 0.75,
        },
      }),
      signal,
    },
  );

  if (!response.ok) {
    const detail = await response.text().catch(() => '');
    throw new Error(`ElevenLabs ${response.status}: ${detail.slice(0, 200)}`);
  }

  return await response.blob();
}
