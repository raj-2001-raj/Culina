import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  const webhookUrl = process.env.GOOGLE_SHEET_WEBHOOK;
  if (!webhookUrl) return NextResponse.json({ ok: true });

  try {
    const body = await req.json();
    const country = req.headers.get('x-vercel-ip-country') ?? 'unknown';
    const ua = req.headers.get('user-agent') ?? '';
    const device = /mobile|android|iphone|ipad/i.test(ua) ? 'mobile' : 'desktop';

    await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        source: 'page_view',
        q1: country,
        q2: device,
        q3: body.referrer ?? 'direct',
        language: body.language ?? 'en',
        timestamp: new Date().toISOString(),
      }),
    });
  } catch {
    // never block the user
  }

  return NextResponse.json({ ok: true });
}
