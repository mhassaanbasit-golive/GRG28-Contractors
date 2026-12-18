'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowUp, ArrowUpRight, Check, Mic, MicOff } from 'lucide-react';
import { CHAT_CONFIG } from './config';
import { streamChat } from './client';
import { getPageContext } from './pageContext';
import { safeStorage } from './storage';

const STARTER_CHIPS = [
  'Do you erect metal buildings?',
  'Can you build an aircraft hangar?',
  'Which states do you work in?',
  'Do you do siding and remodeling?',
  'How do I get a quote?',
];

const ALLOWED_EXTERNAL_URLS = new Set([
  CHAT_CONFIG.thumbtackUrl,
  CHAT_CONFIG.mbceaUrl,
]);

export function isValidActionHref(href) {
  if (!href || typeof href !== 'string') return false;
  if (href.startsWith('tel:') || href.startsWith('mailto:') || href.startsWith('/')) {
    return !href.startsWith('//');
  }
  if (href.startsWith('#')) return true;
  if (ALLOWED_EXTERNAL_URLS.has(href)) return true;
  try {
    const parsed = new URL(href, window.location.origin);
    if (parsed.origin === window.location.origin) return true;
  } catch (e) {}
  return false;
}

function sanitizeText(raw) {
  if (!raw) return '';
  return raw
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '$1')
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/^---+\s*$/gm, '')
    .replace(/\*\*/g, '')
    .replace(/\*/g, '');
}

const CONTACT_PATTERN =
  /(\(915\)\s*274-1731|\(915\)\s*317-9250|\(202\)\s*534-7811|grg28contractors@gmail\.com|Vctr777\.vg@gmail\.com)/gi;

function renderLinkedText(text) {
  const clean = sanitizeText(text);
  const parts = clean.split(CONTACT_PATTERN);
  return parts.map((part, idx) => {
    const lower = part.toLowerCase();
    if (lower.includes('915') && lower.includes('274-1731')) {
      return (
        <a key={idx} href="tel:+19152741731" className="grg-chat-inline-link">
          {part}
        </a>
      );
    }
    if (lower.includes('915') && lower.includes('317-9250')) {
      return (
        <a key={idx} href="tel:+19153179250" className="grg-chat-inline-link">
          {part}
        </a>
      );
    }
    if (lower.includes('202') && lower.includes('534-7811')) {
      return (
        <a key={idx} href="tel:+12025347811" className="grg-chat-inline-link">
          {part}
        </a>
      );
    }
    if (lower === 'grg28contractors@gmail.com') {
      return (
        <a
          key={idx}
          href="mailto:grg28contractors@gmail.com"
          className="grg-chat-inline-link"
        >
          {part}
        </a>
      );
    }
    if (lower === 'vctr777.vg@gmail.com') {
      return (
        <a
          key={idx}
          href="mailto:Vctr777.vg@gmail.com"
          className="grg-chat-inline-link"
        >
          {part}
        </a>
      );
    }
    return <span key={idx}>{part}</span>;
  });
}

function createMessageId(prefix) {
  return `${prefix}-${Date.now()}`;
}

export default function ChatScreen({
  lead,
  messages,
  onSetMessages,
  onHotLead,
  onCloseNavigate,
}) {
  const [input, setInput] = useState('');
  const [streaming, setStreaming] = useState(false);
  const [steps, setSteps] = useState([]);
  const [suggestions, setSuggestions] = useState([]);
  const [speechSupported, setSpeechSupported] = useState(false);
  const [listening, setListening] = useState(false);
  const [interimText, setInterimText] = useState('');
  const [voiceNote, setVoiceNote] = useState('');

  const logRef = useRef(null);
  const textareaRef = useRef(null);
  const abortRef = useRef(null);
  const recognitionRef = useRef(null);
  const silenceTimerRef = useRef(null);
  const messagesRef = useRef(messages);
  useEffect(() => {
    messagesRef.current = messages;
  }, [messages]);

  // Initial welcome message added once
  useEffect(() => {
    if (messages.length === 0) {
      const firstName = (lead?.name || '').trim().split(/\s+/)[0] || 'there';
      onSetMessages([
        {
          id: 'welcome-msg',
          role: 'bot',
          text: `Welcome, ${firstName}. Tell us what you want built, how big it is, and where.`,
          ts: new Date().toISOString(),
        },
      ]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      queueMicrotask(() => setSpeechSupported(!!SR));
    }
  }, []);

  useEffect(() => {
    if (logRef.current) {
      logRef.current.scrollTop = logRef.current.scrollHeight;
    }
  }, [messages, steps, streaming]);

  useEffect(() => {
    const ta = textareaRef.current;
    if (!ta) return;
    const maxH = typeof window !== 'undefined' && window.innerWidth <= 640 ? 92 : 120;
    ta.style.height = 'auto';
    ta.style.height = `${Math.min(Math.max(ta.scrollHeight, 24), maxH)}px`;
  }, [input, interimText]);

  useEffect(() => {
    return () => {
      if (abortRef.current) abortRef.current.abort();
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch (e) {}
      }
      if (silenceTimerRef.current) clearTimeout(silenceTimerRef.current);
    };
  }, []);

  const hasUserMessages = messages.some((m) => m.role === 'user');

  const sendMessage = async (textOverride) => {
    const text = (typeof textOverride === 'string' ? textOverride : input).trim();
    if (!text || streaming) return;

    if (listening && recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch (e) {}
    }

    const userMsg = {
      id: createMessageId('u'),
      role: 'user',
      text,
      ts: new Date().toISOString(),
    };
    const nextList = [...messagesRef.current, userMsg];
    onSetMessages(nextList);
    setInput('');
    setInterimText('');
    setSuggestions([]);
    setSteps([]);
    setStreaming(true);

    const botMsgId = createMessageId('b');
    let botCreated = false;
    const controller = new AbortController();
    abortRef.current = controller;

    const appendBotUpdate = (updater) => {
      if (!botCreated) {
        botCreated = true;
        setSteps([]);
        const initialBot = {
          id: botMsgId,
          role: 'bot',
          text: '',
          actions: [],
          ts: new Date().toISOString(),
        };
        onSetMessages([...nextList, updater(initialBot)]);
      } else {
        onSetMessages((prev) =>
          prev.map((m) => (m.id === botMsgId ? updater(m) : m))
        );
      }
    };

    const result = await streamChat({
      messages: nextList,
      pageContext: getPageContext(),
      sessionId: safeStorage.get('grg_session_id') || '',
      visitor: lead,
      signal: controller.signal,
      onEvent: (event, data) => {
        if (event === 'status') {
          setSteps((prev) => {
            if (prev.some((s) => s.id === data.id)) return prev;
            return [...prev, { id: data.id, label: data.label, done: false }];
          });
        } else if (event === 'status_done') {
          setSteps((prev) =>
            prev.map((s) => (s.id === data.id ? { ...s, done: true } : s))
          );
        } else if (event === 'token') {
          const chunk = data?.text || '';
          if (!chunk) return;
          appendBotUpdate((m) => ({ ...m, text: m.text + chunk }));
        } else if (event === 'action') {
          if (data?.href && isValidActionHref(data.href)) {
            appendBotUpdate((m) => {
              const existing = m.actions || [];
              if (existing.some((a) => a.href === data.href)) return m;
              return { ...m, actions: [...existing, data] };
            });
          }
        } else if (event === 'suggestions') {
          if (Array.isArray(data?.items)) {
            setSuggestions(data.items.slice(0, 3));
          }
        } else if (event === 'meta') {
          if (data?.hotLead) {
            onHotLead();
          }
        } else if (event === 'error') {
          appendBotUpdate((m) => ({
            ...m,
            text:
              m.text ||
              'Please call (915) 274-1731 or email grg28contractors@gmail.com and the team will help you.',
          }));
        }
      },
    });

    if (!result.ok && !result.aborted && !botCreated) {
      appendBotUpdate((m) => ({
        ...m,
        text:
          result.kind === 'busy'
            ? 'We are getting a lot of messages right now. Please wait a moment or call (915) 274-1731.'
            : 'Please call (915) 274-1731 or email grg28contractors@gmail.com and the team will help you.',
      }));
    }

    setSteps([]);
    setStreaming(false);
    abortRef.current = null;
  };

  const handleStop = () => {
    if (abortRef.current) {
      abortRef.current.abort();
      abortRef.current = null;
    }
    setStreaming(false);
    setSteps([]);
  };

  const toggleVoice = () => {
    if (!speechSupported) return;
    if (listening && recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch (e) {}
      setListening(false);
      return;
    }

    if (!safeStorage.get('grg_voice_noted')) {
      safeStorage.set('grg_voice_noted', '1');
      setVoiceNote(
        'Your browser converts your voice to text. GRG 28 Contractors receives only the text.'
      );
    }

    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SR();
    recognition.lang = 'en-US';
    recognition.interimResults = true;
    recognition.continuous = true;

    const resetSilence = () => {
      if (silenceTimerRef.current) clearTimeout(silenceTimerRef.current);
      silenceTimerRef.current = setTimeout(() => {
        try {
          recognition.stop();
        } catch (e) {}
      }, 12000);
    };

    recognition.onstart = () => {
      setListening(true);
      resetSilence();
    };

    recognition.onresult = (event) => {
      resetSilence();
      let finalChunk = '';
      let interimChunk = '';
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const res = event.results[i];
        if (res.isFinal) {
          finalChunk += res[0].transcript;
        } else {
          interimChunk += res[0].transcript;
        }
      }
      if (finalChunk) {
        setInput((prev) => (prev ? `${prev} ${finalChunk.trim()}` : finalChunk.trim()));
      }
      setInterimText(interimChunk);
    };

    recognition.onerror = (event) => {
      if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
        setVoiceNote('Microphone access is blocked. You can type your message instead.');
      }
      setListening(false);
      setInterimText('');
    };

    recognition.onend = () => {
      setListening(false);
      setInterimText('');
      if (silenceTimerRef.current) clearTimeout(silenceTimerRef.current);
    };

    recognitionRef.current = recognition;
    try {
      recognition.start();
    } catch (e) {
      setListening(false);
    }
  };

  const handleActionClick = (e, action) => {
    if (action.href.startsWith('/') || action.href.startsWith('#')) {
      e.preventDefault();
      onCloseNavigate(action.href);
    }
  };

  return (
    <div
      style={{
        flex: 1,
        minHeight: 0,
        minWidth: 0,
        width: '100%',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <div
        ref={logRef}
        className="grg-chat-log"
        role="log"
        aria-live="polite"
        data-lenis-prevent=""
      >
        {messages.map((msg, idx) => {
          const isLastBot = streaming && msg.role === 'bot' && idx === messages.length - 1;
          if (msg.role === 'user') {
            return (
              <div key={msg.id} className="grg-chat-bubble-user">
                {msg.text}
              </div>
            );
          }
          return (
            <div key={msg.id} className="grg-chat-bubble-bot">
              <div style={{ whiteSpace: 'pre-line' }}>
                {renderLinkedText(msg.text)}
                {isLastBot && <span className="grg-chat-stream-caret" aria-hidden="true" />}
              </div>
              {msg.actions && msg.actions.length > 0 && (
                <div className="grg-chat-actions-row">
                  {msg.actions.map((act) => {
                    const isExternal = act.href.startsWith('https://');
                    return (
                      <a
                        key={act.href}
                        href={act.href}
                        target={isExternal ? '_blank' : undefined}
                        rel={isExternal ? 'noopener' : undefined}
                        className="grg-chat-action-pill"
                        onClick={(e) => handleActionClick(e, act)}
                      >
                        <span>{act.label}</span>
                        <ArrowUpRight size={14} aria-hidden="true" />
                      </a>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}

        {steps.length > 0 && (
          <div className="grg-chat-steps" aria-live="polite">
            {steps.map((s) => (
              <div key={s.id} className="grg-chat-step-row">
                {s.done ? (
                  <Check size={14} style={{ color: '#15803D' }} aria-hidden="true" />
                ) : (
                  <span className="grg-chat-step-dot" aria-hidden="true" />
                )}
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {!hasUserMessages && (
        <div className="grg-chat-marquee-wrap" aria-label="Suggested questions">
          <div className="grg-chat-marquee-track">
            {[...STARTER_CHIPS, ...STARTER_CHIPS].map((chip, idx) => (
              <button
                key={`${chip}-${idx}`}
                type="button"
                className="grg-chat-chip"
                onClick={() => sendMessage(chip)}
              >
                {chip}
              </button>
            ))}
          </div>
        </div>
      )}

      {hasUserMessages && suggestions.length > 0 && !streaming && (
        <div className="grg-chat-chips-row">
          {suggestions.map((chip) => (
            <button
              key={chip}
              type="button"
              className="grg-chat-chip"
              onClick={() => sendMessage(chip)}
            >
              {chip}
            </button>
          ))}
        </div>
      )}

      <div className="grg-chat-composer-wrap">
        {voiceNote && (
          <p style={{ fontSize: '12px', color: 'var(--slate)', paddingLeft: '8px' }}>
            {voiceNote}
          </p>
        )}
        {interimText && (
          <p style={{ fontSize: '13px', color: 'var(--slate)', opacity: 0.6, paddingLeft: '8px' }}>
            {interimText}
          </p>
        )}

        <div className="grg-chat-composer">
          <textarea
            ref={textareaRef}
            rows={1}
            maxLength={1000}
            value={input}
            disabled={streaming}
            placeholder="Ask a question..."
            aria-label="Message"
            className="grg-chat-textarea"
            onChange={(e) => setInput(e.target.value)}
            onFocus={() => {
              const scrollBottom = () => {
                if (logRef.current) {
                  logRef.current.scrollTop = logRef.current.scrollHeight;
                }
              };
              setTimeout(scrollBottom, 120);
              setTimeout(scrollBottom, 300);
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                sendMessage();
              }
            }}
          />

          {speechSupported && (
            <button
              type="button"
              aria-label={listening ? 'Stop voice input' : 'Start voice input'}
              aria-pressed={listening}
              onClick={toggleVoice}
              className={`grg-chat-mic-btn ${listening ? 'is-listening' : ''}`}
            >
              {listening ? <MicOff size={18} aria-hidden="true" /> : <Mic size={18} aria-hidden="true" />}
            </button>
          )}

          {streaming ? (
            <button
              type="button"
              aria-label="Stop response"
              onClick={handleStop}
              className="grg-chat-send-btn is-streaming"
            >
              <span
                style={{
                  width: '12px',
                  height: '12px',
                  background: '#FFFFFF',
                  borderRadius: '2px',
                  display: 'block',
                }}
              />
            </button>
          ) : (
            <button
              type="button"
              aria-label="Send message"
              onClick={() => sendMessage()}
              disabled={!input.trim()}
              className={`grg-chat-send-btn ${input.trim() ? 'has-text' : ''}`}
            >
              <ArrowUp size={20} strokeWidth={2.2} aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
