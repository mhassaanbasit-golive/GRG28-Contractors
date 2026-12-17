import { GoogleGenAI } from '@google/genai';
import { SYSTEM_PROMPT } from '@/lib/knowledge';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const maxDuration = 60;

const RATE_WINDOW_MS = 60_000;
const RATE_MAX = 20;
const rateBuckets = new Map();

function checkRateLimit(ip) {
  const now = Date.now();
  const list = (rateBuckets.get(ip) || []).filter((t) => now - t < RATE_WINDOW_MS);
  if (list.length >= RATE_MAX) {
    rateBuckets.set(ip, list);
    return false;
  }
  list.push(now);
  rateBuckets.set(ip, list);
  if (rateBuckets.size > 500) {
    for (const [key, times] of rateBuckets.entries()) {
      if (times.every((t) => now - t >= RATE_WINDOW_MS)) {
        rateBuckets.delete(key);
      }
    }
  }
  return true;
}

function getClientIp(req) {
  const fwd = req.headers.get('x-forwarded-for');
  if (fwd) return fwd.split(',')[0].trim();
  return req.headers.get('x-real-ip') || 'unknown';
}

function stripMarkdown(text) {
  if (!text) return '';
  return text
    .replace(/\*\*/g, '')
    .replace(/\*/g, '')
    .replace(/^#{1,6}\s*/gm, '')
    .replace(/---+/g, '');
}

function normalizeMessages(rawList) {
  if (!Array.isArray(rawList)) return [];
  const mapped = rawList
    .map((m) => ({
      role:
        m?.role === 'assistant' || m?.role === 'bot' || m?.role === 'model'
          ? 'model'
          : 'user',
      text: typeof m?.text === 'string' ? m.text.trim() : '',
    }))
    .filter((m) => m.text.length > 0);

  while (mapped.length > 0 && mapped[0].role !== 'user') {
    mapped.shift();
  }

  const merged = [];
  for (const item of mapped) {
    if (merged.length > 0 && merged[merged.length - 1].role === item.role) {
      merged[merged.length - 1].text += `\n\n${item.text}`;
    } else {
      merged.push({ ...item });
    }
  }
  return merged;
}

function detectIntent(text) {
  const lower = (text || '').toLowerCase();
  const hotLead =
    /quote|price|cost|estimate|schedule|start date|availability|bid|proposal/i.test(lower) ||
    /\d+\s?(sq|x|ft)/i.test(lower);
  const projectIntent =
    hotLead ||
    /build|erect|hangar|metal building|siding|remodel|deck|pergola|pavilion|steel|cold storage|self-storage|reroof|railing/i.test(
      lower
    );
  return { hotLead, projectIntent };
}

function buildSuggestions(lastUserText) {
  const lower = (lastUserText || '').toLowerCase();
  if (lower.includes('hangar') || lower.includes('steel') || lower.includes('metal')) {
    return [
      'Which states do you work in?',
      'Do you install insulated metal panels?',
      'How do I get a quote?',
    ];
  }
  if (lower.includes('state') || lower.includes('where')) {
    return [
      'What steel buildings do you erect?',
      'Do you do remodeling and siding?',
      'How do I get a quote?',
    ];
  }
  return [
    'What kind of work do you do?',
    'Which states do you work in?',
    'How can I pay?',
  ];
}

export async function POST(req) {
  const ip = getClientIp(req);
  if (!checkRateLimit(ip)) {
    return new Response(JSON.stringify({ error: 'Too many requests' }), {
      status: 429,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  let body = {};
  try {
    body = await req.json();
  } catch (e) {}

  const normalized = normalizeMessages(body?.messages);
  const lastUser = [...normalized].reverse().find((m) => m.role === 'user')?.text || '';
  const { hotLead, projectIntent } = detectIntent(lastUser);

  const encoder = new TextEncoder();

  const stream = new ReadableStream({
    async start(controller) {
      const send = (event, data) => {
        try {
          controller.enqueue(
            encoder.encode(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`)
          );
        } catch (e) {}
      };

      send('status', { id: 'understand', label: 'Understanding your question' });
      send('status', { id: 'knowledge', label: 'Checking GRG 28 knowledge' });

      const apiKey = process.env.GEMINI_API_KEY;
      let sentAnyToken = false;
      let markedDone = false;
      const markStatusesDone = () => {
        if (markedDone) return;
        markedDone = true;
        send('status_done', { id: 'understand' });
        send('status_done', { id: 'knowledge' });
      };

      const keepAliveTimer = setInterval(() => {
        try {
          controller.enqueue(encoder.encode(': ping\n\n'));
        } catch (e) {}
      }, 4000);

      try {
        if (apiKey && normalized.length > 0) {
          const ai = new GoogleGenAI({
            apiKey,
            httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
          });

          const models = Array.from(
            new Set(
              [
                process.env.GEMINI_MODEL,
                'gemini-3.5-flash-lite',
                'gemini-4-hydrogen',
              ].filter(Boolean)
            )
          );

          const conversationPrompt =
            normalized.length === 1
              ? normalized[0].text
              : normalized
                  .map((m) => `${m.role === 'user' ? 'Visitor' : 'Assistant'}: ${m.text}`)
                  .join('\n\n');

          for (const model of models) {
            if (sentAnyToken) break;
            let attemptTimer;
            try {
              const payload = {
                model,
                input: conversationPrompt,
                system_instruction: SYSTEM_PROMPT,
                stream: true,
                store: false,
              };
              if (model === 'gemini-4-hydrogen') {
                payload.generation_config = { thinking_level: 'low' };
              }

              const timeoutMs = model === 'gemini-3.5-flash-lite' ? 20000 : 25000;
              await Promise.race([
                (async () => {
                  const responseStream = await ai.interactions.create(payload);
                  for await (const event of responseStream) {
                    if (event.event_type === 'step.delta' && event.delta?.type === 'text') {
                      const clean = stripMarkdown(event.delta.text || '');
                      if (clean) {
                        if (!sentAnyToken) {
                          markStatusesDone();
                        }
                        sentAnyToken = true;
                        send('token', { text: clean });
                      }
                    }
                  }
                })(),
                new Promise((_, reject) => {
                  attemptTimer = setTimeout(() => reject(new Error('Model timeout')), timeoutMs);
                }),
              ]);
              if (sentAnyToken) break;
            } catch (err) {
              if (sentAnyToken) break;
            } finally {
              if (attemptTimer) clearTimeout(attemptTimer);
            }
          }
        }
      } finally {
        clearInterval(keepAliveTimer);
      }

      markStatusesDone();

      if (!sentAnyToken) {
        send('token', {
          text: 'Please call (915) 274-1731 or email grg28contractors@gmail.com and the team will help you.',
        });
      }

      send('meta', { hotLead });
      send('action', { label: 'Call (915) 274-1731', href: 'tel:+19152741731' });
      if (projectIntent) {
        send('action', { label: 'Get a Quote', href: '/contact/#quote' });
      }
      send('suggestions', { items: buildSuggestions(lastUser) });
      send('done', {});

      try {
        controller.close();
      } catch (e) {}
    },
  });

  return new Response(stream, {
    status: 200,
    headers: {
      'Content-Type': 'text/event-stream; charset=utf-8',
      'Cache-Control': 'no-cache, no-transform',
      Connection: 'keep-alive',
    },
  });
}
