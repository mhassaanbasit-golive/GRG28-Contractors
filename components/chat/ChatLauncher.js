'use client';

import { useEffect, useRef, useState } from 'react';
import BotMessageSquareIcon from './BotMessageSquareIcon';
import ChatOverlay from './ChatOverlay';
import { playChime } from './sound';
import './chat.css';

export default function ChatLauncher() {
  const [visible, setVisible] = useState(false);
  const [showProactive, setShowProactive] = useState(false);

  const iconRef = useRef(null);
  const launcherBtnRef = useRef(null);
  const chimePendingRef = useRef(false);

  // Appear after site:ready or max 3.5s
  useEffect(() => {
    let shown = false;
    const reveal = () => {
      if (shown) return;
      shown = true;
      setVisible(true);
    };

    if (window.__grgSiteReady) {
      reveal();
    } else {
      window.addEventListener('site:ready', reveal, { once: true });
    }
    const maxTimer = setTimeout(reveal, 3500);

    return () => {
      window.removeEventListener('site:ready', reveal);
      clearTimeout(maxTimer);
    };
  }, []);

  // Animate icon twice + proactive bubble 500ms after appearing
  useEffect(() => {
    if (!visible) return;

    const anim1 = setTimeout(() => iconRef.current?.startAnimation(), 350);
    const stop1 = setTimeout(() => iconRef.current?.stopAnimation(), 1500);
    const anim2 = setTimeout(() => iconRef.current?.startAnimation(), 1550);
    const stop2 = setTimeout(() => iconRef.current?.stopAnimation(), 2700);

    const proStart = setTimeout(() => {
      setShowProactive(true);
      const played = playChime(false);
      if (!played) chimePendingRef.current = true;
    }, 500);

    const proHide = setTimeout(() => {
      setShowProactive(false);
    }, 4500);

    const onGesture = () => {
      if (chimePendingRef.current) {
        chimePendingRef.current = false;
        playChime(false);
      }
    };
    window.addEventListener('pointerdown', onGesture, { once: true });
    window.addEventListener('keydown', onGesture, { once: true });

    return () => {
      clearTimeout(anim1);
      clearTimeout(stop1);
      clearTimeout(anim2);
      clearTimeout(stop2);
      clearTimeout(proStart);
      clearTimeout(proHide);
      window.removeEventListener('pointerdown', onGesture);
      window.removeEventListener('keydown', onGesture);
    };
  }, [visible]);

  // Animate icon and return focus on chat:close
  useEffect(() => {
    const onClose = () => {
      launcherBtnRef.current?.focus();
      iconRef.current?.startAnimation();
      setTimeout(() => iconRef.current?.stopAnimation(), 1200);
    };
    window.addEventListener('chat:close', onClose);
    return () => window.removeEventListener('chat:close', onClose);
  }, []);

  const openChat = () => {
    setShowProactive(false);
    window.dispatchEvent(new CustomEvent('chat:open'));
  };

  if (!visible) return null;

  return (
    <>
      <div className="grg-chat-launcher-wrap">
        {showProactive && (
          <button
            type="button"
            className="grg-chat-proactive"
            onClick={openChat}
          >
            Hi! Do you need any help?
          </button>
        )}
        <button
          ref={launcherBtnRef}
          type="button"
          className="grg-chat-launcher"
          aria-label="Open GRG 28 Contractors assistant"
          onClick={openChat}
          onMouseEnter={() => iconRef.current?.startAnimation()}
          onMouseLeave={() => iconRef.current?.stopAnimation()}
        >
          <BotMessageSquareIcon ref={iconRef} size={20} />
        </button>
      </div>

      <ChatOverlay />
    </>
  );
}
