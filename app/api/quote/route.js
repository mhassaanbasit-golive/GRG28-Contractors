import { NextResponse } from 'next/server';
import { deliverLead } from '@/lib/deliver';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

function isValidEmail(val) {
  return typeof val === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim());
}

function digitCount(val) {
  return typeof val === 'string' ? val.replace(/\D/g, '').length : 0;
}

export async function POST(req) {
  let data;
  try {
    data = await req.json();
  } catch (e) {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  if (!data || typeof data !== 'object') {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  if (data.company_website) {
    return NextResponse.json({ ok: true });
  }

  const name = typeof data.name === 'string' ? data.name.trim() : '';
  const email = typeof data.email === 'string' ? data.email.trim() : '';
  const phone = typeof data.phone === 'string' ? data.phone.trim() : '';
  const message = typeof data.message === 'string' ? data.message.trim() : '';
  const projectType = typeof data.projectType === 'string' ? data.projectType.trim() : '';
  const location = typeof data.location === 'string' ? data.location.trim() : '';

  const validContact = isValidEmail(email) || digitCount(phone) >= 10;
  const validScope = message.length > 0 || projectType.length > 0;

  if (name.length < 2 || !validContact || !validScope) {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const delivery = await deliverLead('quote', {
    name,
    email,
    phone,
    projectType,
    location,
    message,
    source: typeof data.source === 'string' ? data.source : 'quote',
  });

  console.info('[GRG lead]', 'quote', {
    reason: typeof data.source === 'string' ? data.source : 'quote',
    messages: 1,
    delivered: delivery.delivered,
  });

  return NextResponse.json({
    ok: true,
    delivered: delivery.delivered,
    ...(delivery.delivered ? {} : { deliveryReason: delivery.reason }),
  });
}
