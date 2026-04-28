import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router';
import { candidatesQueue } from '../../data/mockData';
import { faGuideIds, materialize, respondLocal, starterPrompts } from './faGuideEngine';
import { respondWithClaude } from './claudeResponder';
import { useElevenLabsTTS } from './useElevenLabsTTS';
import type { FAGuideContextSnapshot, FAGuideMessage } from './types';

interface FAGuideApi {
  open: boolean;
  setOpen: (open: boolean) => void;
  toggle: () => void;
  messages: FAGuideMessage[];
  sending: boolean;
  send: (text: string) => void;
  clear: () => void;
  context: FAGuideContextSnapshot;
  /** Context-aware quick prompts. */
  suggestions: string[];
  /** Programmatic navigation — used by action buttons in messages. */
  navigateTo: (route: string) => void;
  /** Voice playback (ElevenLabs) — exposed so the panel can render controls. */
  tts: ReturnType<typeof useElevenLabsTTS>;
}

const FAGuideContext = createContext<FAGuideApi | null>(null);

/**
 * One-time cleanup: drop any conversation history from prior versions that
 * persisted to localStorage. The chat now starts fresh on every refresh by
 * design; this prevents old payloads from sitting orphaned in user storage.
 */
if (typeof window !== 'undefined') {
  try {
    window.localStorage.removeItem('fa-guide-conversation-v1');
    window.localStorage.removeItem('frank-conversation-v1');
  } catch {
    // ignore
  }
}

function describeRoute(
  pathname: string,
  params: Readonly<Record<string, string | undefined>>,
): FAGuideContextSnapshot {
  if (pathname === '/home') {
    return {
      route: pathname,
      screenLabel: "Adjudicator home — John Smith's screening",
      description: "Reviewing John Smith's background check; employment verification on hold.",
    };
  }
  if (pathname === '/') {
    return {
      route: pathname,
      screenLabel: 'Candidates queue',
      description: 'Adjudication work queue across employers.',
    };
  }
  if (pathname.startsWith('/candidate/')) {
    const id = params.candidateId;
    const candidate = id ? candidatesQueue.find((c) => c.id === id) : undefined;
    return {
      route: pathname,
      candidateId: id,
      screenLabel: candidate ? `${candidate.candidateName}'s review` : 'Candidate review',
      description: candidate
        ? `${candidate.candidateName} (${candidate.position} at ${candidate.employer})`
        : undefined,
    };
  }
  return { route: pathname, screenLabel: 'App' };
}

export function FAGuideProvider({ children }: { children: React.ReactNode }) {
  const navigate = useNavigate();
  const location = useLocation();
  const params = useParams();
  const [open, setOpenState] = useState(false);
  // Conversation is intentionally NOT persisted — every browser refresh
  // starts a fresh chat. Provider lives at RootLayout, so messages survive
  // route changes within a session.
  const [messages, setMessages] = useState<FAGuideMessage[]>([]);
  const [sending, setSending] = useState(false);
  const sendingTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const navTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const tts = useElevenLabsTTS();

  const context = useMemo(() => describeRoute(location.pathname, params), [location.pathname, params]);
  const suggestions = useMemo(() => starterPrompts(context), [context]);

  // Cmd/Ctrl+J toggles, Esc closes
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'j') {
        e.preventDefault();
        setOpenState((o) => !o);
      } else if (e.key === 'Escape' && open) {
        setOpenState(false);
      }
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  useEffect(() => {
    return () => {
      if (sendingTimerRef.current) clearTimeout(sendingTimerRef.current);
      if (navTimerRef.current) clearTimeout(navTimerRef.current);
    };
  }, []);

  /** Schedule the URL change after a reply lands. */
  const scheduleNavigate = useCallback(
    (route: string, delayMs: number) => {
      if (route === location.pathname && !route.includes('?')) return;
      navTimerRef.current = setTimeout(() => {
        navigate(route);
        navTimerRef.current = null;
      }, delayMs);
    },
    [location.pathname, navigate],
  );

  const send = useCallback(
    async (text: string) => {
      const trimmed = text.trim();
      if (!trimmed || sending) return;

      // Cancel any pending auto-navigation from a previous reply.
      if (navTimerRef.current) {
        clearTimeout(navTimerRef.current);
        navTimerRef.current = null;
      }

      const userMessage: FAGuideMessage = {
        id: faGuideIds.new(),
        role: 'user',
        kind: 'text',
        text: trimmed,
        createdAt: Date.now(),
      };
      setMessages((prev) => [...prev, userMessage]);
      setSending(true);

      // ── Local-engine fast path ──
      const local = respondLocal(trimmed, context);
      if (local) {
        const replyMessages = materialize(local, 'assistant');
        const firstAssistant = replyMessages.find((m) => m.role === 'assistant');
        if (tts.enabled && firstAssistant) {
          tts.speak(firstAssistant.id, firstAssistant.text);
        }
        sendingTimerRef.current = setTimeout(
          () => {
            setMessages((prev) => [...prev, ...replyMessages]);
            setSending(false);
            if (local.navigate) {
              scheduleNavigate(local.navigate.route, local.navigate.delayMs ?? 500);
            }
          },
          250 + Math.random() * 150,
        );
        return;
      }

      // ── Claude path (streaming) ──
      let placeholderId: string | null = null;

      const result = await respondWithClaude(trimmed, context, {
        onTextDelta: (delta) => {
          if (!placeholderId) {
            // First delta — swap the typing indicator for the streaming bubble.
            const id = faGuideIds.new();
            placeholderId = id;
            const placeholder: FAGuideMessage = {
              id,
              role: 'assistant',
              kind: 'text',
              text: delta,
              createdAt: Date.now(),
            };
            setMessages((prev) => [...prev, placeholder]);
            setSending(false);
          } else {
            const id = placeholderId;
            setMessages((prev) =>
              prev.map((m) =>
                m.id === id && m.kind === 'text' ? { ...m, text: m.text + delta } : m,
              ),
            );
          }
        },
      });

      setSending(false);

      if (!result) {
        // Claude unavailable / network failure. If we already have a partial
        // streamed message, leave it; otherwise insert a soft error so the
        // user knows something happened.
        if (!placeholderId) {
          const id = faGuideIds.new();
          setMessages((prev) => [
            ...prev,
            {
              id,
              role: 'assistant',
              kind: 'text',
              text: "I can't reach my brain right now — try again in a sec.",
              createdAt: Date.now(),
            } as FAGuideMessage,
          ]);
        }
        return;
      }

      // Tool-only reply (no text deltas) — still need to show a confirmation.
      if (!placeholderId) {
        const id = faGuideIds.new();
        const fallback = result.effects.navigate ? 'On it.' : 'Done.';
        setMessages((prev) => [
          ...prev,
          {
            id,
            role: 'assistant',
            kind: 'text',
            text: fallback,
            createdAt: Date.now(),
          } as FAGuideMessage,
        ]);
        placeholderId = id;
      }

      // Attach adaptive follow-up chips to the assistant message.
      if (result.followups && result.followups.length > 0 && placeholderId) {
        const id = placeholderId;
        const followups = result.followups;
        setMessages((prev) =>
          prev.map((m) => (m.id === id ? { ...m, followups } : m)),
        );
      }

      // Speak the full reply once the stream lands. play() is still inside
      // the user-gesture activation window for typical (sub-5s) replies.
      if (tts.enabled && result.text && placeholderId) {
        tts.speak(placeholderId, result.text);
      }

      if (result.effects.navigate) {
        scheduleNavigate(result.effects.navigate.route, result.effects.navigate.delayMs ?? 500);
      }
    },
    [context, sending, tts, scheduleNavigate],
  );

  const clear = useCallback(() => {
    setMessages([]);
  }, []);

  const setOpen = useCallback((next: boolean) => setOpenState(next), []);
  const toggle = useCallback(() => setOpenState((o) => !o), []);

  const navigateTo = useCallback(
    (route: string) => {
      navigate(route);
    },
    [navigate],
  );

  const value: FAGuideApi = {
    open,
    setOpen,
    toggle,
    messages,
    sending,
    send,
    clear,
    context,
    suggestions,
    navigateTo,
    tts,
  };

  return <FAGuideContext.Provider value={value}>{children}</FAGuideContext.Provider>;
}

export function useFAGuide(): FAGuideApi {
  const ctx = useContext(FAGuideContext);
  if (!ctx) throw new Error('useFAGuide must be used inside <FAGuideProvider>');
  return ctx;
}
