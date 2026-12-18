'use client';

import { useCallback, useEffect, useReducer, useRef } from 'react';
import { Volume2, VolumeX, X } from 'lucide-react';
import { CHAT_CONFIG } from './config';
import { sendLead, sendSurvey } from './lead';
import { safeStorage } from './storage';
import Welcome from './Welcome';
import DetailsForm from './DetailsForm';
import ChatScreen from './ChatScreen';
import Survey from './Survey';

const CHAT_STATE_KEY = 'grg_chat_state';

function makeSessionId() {
  return `grg-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

const initialState = {
  isOpen: false,
  screen: 'welcome',
  lead: null,
  messages: [],
  muted: false,
  leadSent: false,
  transcriptSent: false,
  sessionId: '',
  startedAt: '',
};

function reducer(state, action) {
  switch (action.type) {
    case 'RESTORE':
      return { ...state, ...action.payload };
    case 'OPEN': {
      const keepActiveChat = state.screen === 'chat' && state.lead && state.messages.length > 0;
      const sessionId =
        state.sessionId || safeStorage.get('grg_session_id') || makeSessionId();
      safeStorage.set('grg_session_id', sessionId);
      return {
        ...state,
        isOpen: true,
        screen: keepActiveChat ? 'chat' : 'welcome',
        sessionId,
        startedAt: state.startedAt || new Date().toISOString(),
      };
    }
    case 'CLOSE':
      return { ...state, isOpen: false };
    case 'SET_SCREEN':
      return { ...state, screen: action.screen };
    case 'SET_LEAD':
      return { ...state, lead: action.lead, screen: 'chat' };
    case 'SET_MESSAGES': {
      const nextMsgs =
        typeof action.messages === 'function'
          ? action.messages(state.messages)
          : action.messages;
      return { ...state, messages: nextMsgs };
    }
    case 'TOGGLE_MUTE':
      return { ...state, muted: !state.muted };
    case 'SET_TRANSCRIPT_SENT':
      return { ...state, transcriptSent: true, leadSent: true };
    case 'RESET':
      return {
        ...initialState,
        muted: state.muted,
      };
    default:
      return state;
  }
}

export default function ChatOverlay() {
  const [state, dispatch] = useReducer(reducer, initialState);
  const stateRef = useRef(state);
  useEffect(() => {
    stateRef.current = state;
  }, [state]);

  const idleTimerRef = useRef(null);
  const overlayRef = useRef(null);

  // Restore persisted state from sessionStorage
  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(CHAT_STATE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        dispatch({
          type: 'RESTORE',
          payload: {
            screen: parsed.screen || 'welcome',
            lead: parsed.lead || null,
            messages: Array.isArray(parsed.messages) ? parsed.messages : [],
            muted: !!parsed.muted,
            sessionId: parsed.sessionId || '',
            startedAt: parsed.startedAt || '',
          },
        });
      } else {
        const savedVisitor = safeStorage.get('grg_visitor');
        if (savedVisitor) {
          try {
            dispatch({ type: 'RESTORE', payload: { lead: JSON.parse(savedVisitor) } });
          } catch (e) {}
        }
      }
    } catch (e) {}
  }, []);

  // Persist state in sessionStorage
  useEffect(() => {
    try {
      sessionStorage.setItem(
        CHAT_STATE_KEY,
        JSON.stringify({
          screen: state.screen,
          lead: state.lead,
          messages: state.messages,
          muted: state.muted,
          sessionId: state.sessionId,
          startedAt: state.startedAt,
        })
      );
    } catch (e) {}
  }, [state.screen, state.lead, state.messages, state.muted, state.sessionId, state.startedAt]);

  // Listen for chat:open
  useEffect(() => {
    const onOpen = () => {
      dispatch({ type: 'OPEN' });
    };
    window.addEventListener('chat:open', onOpen);
    return () => window.removeEventListener('chat:open', onOpen);
  }, []);

  // Scroll lock, #main aria-hidden, data-chat-open, visualViewport --vvh/--vvt & keyboard state
  useEffect(() => {
    const html = document.documentElement;
    const body = document.body;
    const mainEl = document.getElementById('main');

    if (state.isOpen) {
      const savedScrollY = window.scrollY || window.pageYOffset || 0;
      const baseInnerHeight = window.innerHeight;

      html.dataset.chatOpen = 'true';
      html.style.overflow = 'hidden';
      body.style.overflow = 'hidden';
      body.style.position = 'fixed';
      body.style.top = `-${savedScrollY}px`;
      body.style.left = '0';
      body.style.right = '0';
      body.style.width = '100%';
      if (mainEl) mainEl.setAttribute('aria-hidden', 'true');

      const updateViewport = () => {
        const vv = window.visualViewport;
        const h = vv ? vv.height : window.innerHeight;
        const top = vv ? vv.offsetTop : 0;
        html.style.setProperty('--vvh', `${Math.round(h)}px`);
        html.style.setProperty('--vvt', `${Math.max(0, Math.round(top))}px`);
        const kbOpen =
          vv && window.innerWidth <= 900
            ? baseInnerHeight - vv.height > 120 || h < 500
            : false;
        if (kbOpen) {
          html.dataset.chatKb = 'open';
        } else {
          delete html.dataset.chatKb;
        }
      };
      updateViewport();
      window.visualViewport?.addEventListener('resize', updateViewport);
      window.visualViewport?.addEventListener('scroll', updateViewport);
      window.addEventListener('resize', updateViewport);

      return () => {
        window.visualViewport?.removeEventListener('resize', updateViewport);
        window.visualViewport?.removeEventListener('scroll', updateViewport);
        window.removeEventListener('resize', updateViewport);
        delete html.dataset.chatOpen;
        delete html.dataset.chatKb;
        html.style.overflow = '';
        body.style.overflow = '';
        body.style.position = '';
        body.style.top = '';
        body.style.left = '';
        body.style.right = '';
        body.style.width = '';
        html.style.removeProperty('--vvh');
        html.style.removeProperty('--vvt');
        if (mainEl) mainEl.removeAttribute('aria-hidden');
        if (savedScrollY > 0) {
          window.scrollTo(0, savedScrollY);
        }
      };
    } else {
      delete html.dataset.chatOpen;
      delete html.dataset.chatKb;
      html.style.overflow = '';
      body.style.overflow = '';
      body.style.position = '';
      body.style.top = '';
      body.style.left = '';
      body.style.right = '';
      body.style.width = '';
      html.style.removeProperty('--vvh');
      html.style.removeProperty('--vvt');
      if (mainEl) mainEl.removeAttribute('aria-hidden');
    }
  }, [state.isOpen]);

  // Idle timer (120,000 ms) reset on every message change
  const resetIdleTimer = useCallback(() => {
    if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
    const cur = stateRef.current;
    const hasUser = cur.messages.some((m) => m.role === 'user');
    if (!hasUser) return;
    idleTimerRef.current = setTimeout(() => {
      sendLead('idle', stateRef.current);
    }, 120000);
  }, []);

  useEffect(() => {
    resetIdleTimer();
    return () => {
      if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
    };
  }, [state.messages, resetIdleTimer]);

  // Leave lead on visibilitychange hidden / pagehide
  useEffect(() => {
    const onLeave = () => {
      const cur = stateRef.current;
      if (cur.messages.some((m) => m.role === 'user')) {
        sendLead('leave', cur);
      }
    };
    const onVis = () => {
      if (document.visibilityState === 'hidden') onLeave();
    };
    document.addEventListener('visibilitychange', onVis);
    window.addEventListener('pagehide', onLeave);
    return () => {
      document.removeEventListener('visibilitychange', onVis);
      window.removeEventListener('pagehide', onLeave);
    };
  }, []);

  const finalizeClose = useCallback(() => {
    dispatch({ type: 'CLOSE' });
    window.dispatchEvent(new CustomEvent('chat:close'));
  }, []);

  const handleRequestClose = useCallback(() => {
    const cur = stateRef.current;
    const hasUser = cur.messages.some((m) => m.role === 'user');

    if (cur.screen === 'chat' && hasUser) {
      sendLead('close', cur);
      dispatch({ type: 'SET_TRANSCRIPT_SENT' });
      dispatch({ type: 'SET_SCREEN', screen: 'survey' });
      return;
    }

    if (cur.screen === 'survey') {
      if (hasUser) {
        sendLead('close', cur);
      }
      safeStorage.remove('grg_session_id');
      safeStorage.remove('grg_memory');
      try {
        sessionStorage.removeItem(CHAT_STATE_KEY);
      } catch (e) {}
      dispatch({ type: 'RESET' });
      finalizeClose();
      return;
    }

    finalizeClose();
  }, [finalizeClose]);

  useEffect(() => {
    if (!state.isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        handleRequestClose();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [state.isOpen, handleRequestClose]);

  const handleSurveyComplete = async (surveyData) => {
    const cur = stateRef.current;
    await Promise.all([
      sendLead('close', cur, {
        rating: surveyData.rating,
        comment: surveyData.comment,
      }),
      sendSurvey({
        sessionId: cur.sessionId,
        visitor: cur.lead || {},
        ...surveyData,
        messagesCount: cur.messages.length,
      }),
    ]);

    setTimeout(() => {
      safeStorage.remove('grg_session_id');
      safeStorage.remove('grg_memory');
      try {
        sessionStorage.removeItem(CHAT_STATE_KEY);
      } catch (e) {}
      dispatch({ type: 'RESET' });
      finalizeClose();
    }, 1500);
  };

  const handleCloseNavigate = (href) => {
    finalizeClose();
    setTimeout(() => {
      window.location.href = href;
    }, 60);
  };

  if (!state.isOpen) return null;

  const isWelcome = state.screen === 'welcome';

  return (
    <div
      ref={overlayRef}
      className={`grg-chat-overlay ${isWelcome ? 'is-welcome' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="GRG 28 Contractors Assistant"
    >
      <header className="grg-chat-header">
        {isWelcome ? (
          <>
            <div style={{ display: 'grid', gap: '2px' }}>
              <span style={{ fontSize: '12px', fontWeight: 700, color: '#FFFFFF' }}>
                {CHAT_CONFIG.companyName}
              </span>
              <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.6)' }}>
                {CHAT_CONFIG.location}
              </span>
            </div>
            <button
              type="button"
              className="grg-chat-welcome-close"
              aria-label="Close chat"
              onClick={handleRequestClose}
            >
              <X size={16} aria-hidden="true" />
            </button>
          </>
        ) : (
          <>
            <button
              type="button"
              className="grg-chat-icon-btn"
              aria-label={state.muted ? 'Unmute sounds' : 'Mute sounds'}
              aria-pressed={state.muted}
              onClick={() => dispatch({ type: 'TOGGLE_MUTE' })}
            >
              {state.muted ? (
                <VolumeX size={18} aria-hidden="true" />
              ) : (
                <Volume2 size={18} aria-hidden="true" />
              )}
            </button>
            <span style={{ fontSize: '14px', fontWeight: 600 }}>
              {CHAT_CONFIG.companyName}
            </span>
            <button
              type="button"
              className="grg-chat-icon-btn"
              aria-label="Close chat"
              onClick={handleRequestClose}
            >
              <X size={20} aria-hidden="true" />
            </button>
          </>
        )}
      </header>

      <div className="grg-chat-body">
        {state.screen === 'welcome' && (
          <Welcome
            muted={state.muted}
            onStart={() => dispatch({ type: 'SET_SCREEN', screen: 'form' })}
          />
        )}

        {state.screen === 'form' && (
          <DetailsForm
            muted={state.muted}
            initialLead={state.lead}
            onSuccess={(visitor) => dispatch({ type: 'SET_LEAD', lead: visitor })}
          />
        )}

        {state.screen === 'chat' && (
          <ChatScreen
            lead={state.lead}
            messages={state.messages}
            onSetMessages={(msgs) => dispatch({ type: 'SET_MESSAGES', messages: msgs })}
            onHotLead={() => sendLead('hot', stateRef.current, { needsHuman: true })}
            onCloseNavigate={handleCloseNavigate}
          />
        )}

        {state.screen === 'survey' && (
          <Survey onComplete={handleSurveyComplete} />
        )}
      </div>

      <footer className="grg-chat-footer">
        <a href="https://getgolive.io" target="_blank" rel="noopener">
          Website by GetGoLive
        </a>
      </footer>
    </div>
  );
}
