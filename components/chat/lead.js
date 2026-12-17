import { safeStorage } from './storage';

const sentTracker = new Map();

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function sendLead(reason, store, extras = {}) {
  if (safeStorage.get('grg_honeypot') === '1') return { ok: true, skipped: true };

  const messages = store?.messages || [];
  const userMessages = messages.filter((m) => m.role === 'user');
  if (userMessages.length === 0) return { ok: true, skipped: true };

  const count = userMessages.length;
  const dedupeKey = `${store.sessionId || 'sess'}:${reason}`;
  if (sentTracker.get(dedupeKey) === count) {
    return { ok: true, skipped: true };
  }
  sentTracker.set(dedupeKey, count);

  const payload = {
    sessionId: store.sessionId || '',
    reason,
    visitor: store.lead || {},
    startedAt: store.startedAt || new Date().toISOString(),
    endedAt: new Date().toISOString(),
    pageUrl: typeof window !== 'undefined' ? window.location.href : '',
    userAgent: typeof navigator !== 'undefined' ? navigator.userAgent : '',
    rating: extras.rating ?? null,
    comment: extras.comment ?? '',
    needsHuman: !!extras.needsHuman,
    messages: messages.map((m) => ({
      role: m.role,
      text: m.text,
      ts: m.ts || new Date().toISOString(),
    })),
  };

  const json = JSON.stringify(payload);

  if (reason === 'leave' && typeof navigator !== 'undefined' && navigator.sendBeacon) {
    try {
      const ok = navigator.sendBeacon(
        '/api/lead/',
        new Blob([json], { type: 'text/plain' })
      );
      if (ok) return { ok: true };
    } catch (e) {}
  }

  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const res = await fetch('/api/lead/', {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: json,
        keepalive: true,
      });
      if (res.ok) return { ok: true };
    } catch (e) {}
    if (attempt < 2) await sleep(5000);
  }
  return { ok: false };
}

export async function sendSurvey(payload) {
  if (safeStorage.get('grg_honeypot') === '1') return { ok: true, skipped: true };
  try {
    const res = await fetch('/api/survey/', {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload),
    });
    return { ok: res.ok };
  } catch (e) {
    return { ok: false };
  }
}
