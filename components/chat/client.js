import { safeStorage } from './storage';

const CHUNK_TIMEOUT_MS = 35000;

function sleep(ms, signal) {
  return new Promise((resolve, reject) => {
    const t = setTimeout(resolve, ms);
    if (signal) {
      if (signal.aborted) {
        clearTimeout(t);
        reject(new DOMException('Aborted', 'AbortError'));
        return;
      }
      signal.addEventListener(
        'abort',
        () => {
          clearTimeout(t);
          reject(new DOMException('Aborted', 'AbortError'));
        },
        { once: true }
      );
    }
  });
}

async function runFakeSimulator({ messages, signal, onEvent }) {
  const lastUser = [...messages].reverse().find((m) => m.role === 'user')?.text || '';
  onEvent('status', { id: 'understand', label: 'Understanding your question' });
  await sleep(320, signal);
  onEvent('status', { id: 'knowledge', label: 'Checking GRG 28 knowledge' });
  await sleep(360, signal);
  onEvent('status_done', { id: 'understand' });
  onEvent('status_done', { id: 'knowledge' });

  const reply =
    lastUser.toLowerCase().includes('hangar')
      ? 'We erect wide clear-span aircraft hangars with wide-flange columns, tapered rafters, Z-purlins, tensioned cable cross-bracing, and heavy header framing for wide hangar doors. Call (915) 274-1731 or send your plans on our contact page.'
      : 'GRG 28 Contractors is based in Colorado Springs, CO and handles commercial steel erection and general contracting across more than 30 states. Call (915) 274-1731 or email grg28contractors@gmail.com to talk through your project.';

  const words = reply.split(/(\s+)/);
  for (const w of words) {
    if (signal?.aborted) throw new DOMException('Aborted', 'AbortError');
    onEvent('token', { text: w });
    await sleep(50, signal);
  }

  onEvent('meta', { hotLead: /quote|price|cost|hangar|build|ft|sq/i.test(lastUser) });
  onEvent('action', { label: 'Call (915) 274-1731', href: 'tel:+19152741731' });
  onEvent('action', { label: 'Get a Quote', href: '/contact/#quote' });
  onEvent('suggestions', {
    items: [
      'Which states do you work in?',
      'What steel buildings do you erect?',
      'How do I get a quote?',
    ],
  });
  onEvent('done', {});
}

export async function streamChat({
  messages,
  pageContext,
  sessionId,
  visitor,
  signal,
  onEvent,
}) {
  if (safeStorage.get('grg_honeypot') === '1') {
    onEvent('token', {
      text: 'Please call (915) 274-1731 or email grg28contractors@gmail.com for help with your project.',
    });
    onEvent('done', {});
    return { ok: true };
  }

  if (typeof window !== 'undefined' && /[?&]grgfake=1/.test(window.location.search)) {
    try {
      await runFakeSimulator({ messages, signal, onEvent });
      return { ok: true };
    } catch (err) {
      if (err?.name === 'AbortError') return { ok: true, aborted: true };
      return { ok: false, kind: 'fail' };
    }
  }

  const trimmed = messages.slice(-12).map((m) => ({
    role: m.role === 'bot' ? 'assistant' : m.role,
    text: m.text,
  }));

  let res;
  try {
    res = await fetch('/api/chat/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        messages: trimmed,
        pageContext,
        sessionId,
        visitor,
      }),
      signal,
    });
  } catch (err) {
    if (err?.name === 'AbortError') return { ok: true, aborted: true };
    return { ok: false, kind: 'fail' };
  }

  if (res.status === 429) {
    return { ok: false, kind: 'busy' };
  }
  if (!res.ok || !res.body) {
    return { ok: false, kind: 'fail' };
  }

  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let buffer = '';

  try {
    while (true) {
      const readPromise = reader.read();
      let timeoutId;
      const timeoutPromise = new Promise((_, reject) => {
        timeoutId = setTimeout(() => {
          reader.cancel().catch(() => {});
          reject(new Error('Stream chunk timeout'));
        }, CHUNK_TIMEOUT_MS);
      });

      const { value, done } = await Promise.race([readPromise, timeoutPromise]);
      clearTimeout(timeoutId);

      if (done) break;
      buffer += decoder.decode(value, { stream: true });

      const frames = buffer.split(/\r?\n\r?\n/);
      buffer = frames.pop() || '';

      for (const frame of frames) {
        if (!frame.trim()) continue;
        let eventName = 'message';
        const dataLines = [];
        for (const line of frame.split(/\r?\n/)) {
          if (line.startsWith('event:')) {
            eventName = line.slice(6).trim();
          } else if (line.startsWith('data:')) {
            dataLines.push(line.slice(5).trim());
          }
        }
        if (!dataLines.length) continue;
        try {
          const parsed = JSON.parse(dataLines.join('\n'));
          onEvent(eventName, parsed);
        } catch (e) {}
      }
    }
    return { ok: true };
  } catch (err) {
    if (err?.name === 'AbortError') return { ok: true, aborted: true };
    return { ok: false, kind: 'fail' };
  }
}
