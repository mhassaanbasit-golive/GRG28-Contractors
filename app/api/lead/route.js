import { NextResponse } from 'next/server';
import { deliverLead } from '@/lib/deliver';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const recentMap = new Map();
const DEDUPE_MS = 45_000;
const PRUNE_AGE_MS = 120_000;

async function parseBody(req) {
  try {
    const raw = await req.text();
    if (!raw) return {};
    return JSON.parse(raw);
  } catch (e) {
    return {};
  }
}

export async function POST(req) {
  const data = await parseBody(req);

  if (data?.company_website) {
    return NextResponse.json({ ok: true });
  }

  if (data?.stage === 'start') {
    return NextResponse.json({ ok: true, skipped: true });
  }

  const messages = Array.isArray(data?.messages) ? data.messages : [];
  const userMessages = messages.filter((m) => m?.role === 'user');
  if (userMessages.length === 0) {
    return NextResponse.json({ ok: true, skipped: true });
  }

  const visitor = data?.visitor || {};
  const idPart = visitor.email || visitor.phone || visitor.name || data?.sessionId || 'anon';
  const lastMsg = userMessages[userMessages.length - 1]?.text || '';
  const dedupeKey = `${idPart}|${userMessages.length}|${lastMsg.slice(0, 80)}`;
  const now = Date.now();

  if (recentMap.size > 200) {
    for (const [k, ts] of recentMap.entries()) {
      if (now - ts > PRUNE_AGE_MS) recentMap.delete(k);
    }
  }

  const prevTs = recentMap.get(dedupeKey);
  if (prevTs && now - prevTs < DEDUPE_MS) {
    return NextResponse.json({ ok: true, skipped: true });
  }
  recentMap.set(dedupeKey, now);

  const normalized = {
    sessionId: data?.sessionId || '',
    reason: data?.reason || 'close',
    visitor: {
      name: String(visitor.name || ''),
      email: String(visitor.email || ''),
      phone: String(visitor.phone || ''),
    },
    startedAt: data?.startedAt || '',
    endedAt: data?.endedAt || new Date().toISOString(),
    pageUrl: String(data?.pageUrl || ''),
    rating: data?.rating || null,
    comment: String(data?.comment || ''),
    needsHuman: !!data?.needsHuman,
    messages,
  };

  const delivery = await deliverLead('chat', normalized);
  console.info('[GRG lead]', 'chat', {
    reason: normalized.reason,
    messages: messages.length,
    delivered: delivery.delivered,
  });

  return NextResponse.json({
    ok: true,
    delivered: delivery.delivered,
    ...(delivery.delivered ? {} : { deliveryReason: delivery.reason }),
  });
}
