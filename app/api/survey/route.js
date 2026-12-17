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

  const visitor = data?.visitor || {};
  const idPart = visitor.email || visitor.phone || visitor.name || data?.sessionId || 'anon';
  const count = Number(data?.messagesCount || 0);
  const dedupeKey = `${idPart}|${count}|${data?.comment || ''}`;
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

  const delivery = await deliverLead('survey', {
    sessionId: data?.sessionId || '',
    visitor,
    firstTime: data?.firstTime || '',
    answered: data?.answered || '',
    rating: data?.rating || null,
    comment: String(data?.comment || ''),
    messagesCount: count,
  });

  console.info('[GRG lead]', 'survey', {
    reason: 'survey',
    messages: count,
    delivered: delivery.delivered,
  });

  return NextResponse.json({
    ok: true,
    delivered: delivery.delivered,
    ...(delivery.delivered ? {} : { deliveryReason: delivery.reason }),
  });
}
