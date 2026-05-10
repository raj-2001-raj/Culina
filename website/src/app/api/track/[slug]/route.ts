import { NextRequest, NextResponse } from 'next/server';

const CODES: Record<string, { redirect: string; lang: string }> = {
  'qr-en': { redirect: '/', lang: 'en' },
  'qr-it': { redirect: '/?lang=it', lang: 'it' },
};

export async function GET(
  req: NextRequest,
  { params }: { params: { slug: string } }
) {
  const code = CODES[params.slug];
  const dest = code?.redirect ?? '/';

  // Record scan to Google Sheet (same webhook as waitlist, filtered by source='qr_scan')
  const webhookUrl = process.env.GOOGLE_SHEET_WEBHOOK;
  if (webhookUrl && code) {
    const country = req.headers.get('x-vercel-ip-country') ?? 'unknown';
    const ua = req.headers.get('user-agent') ?? '';
    const device = /mobile|android|iphone|ipad/i.test(ua) ? 'mobile' : 'desktop';

    // Wait for the fetch so Vercel doesn't kill the function early
    try {
      await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: 'QR_SCAN',
          q1: params.slug,   // e.g. qr-en / qr-it
          q2: country,       // e.g. IT, US
          q3: device,        // mobile / desktop
          q4: '',
          language: code.lang,
          source: 'qr_scan',
          timestamp: new Date().toISOString(),
        }),
      });
    } catch (e) {
      console.error('Failed to log QR scan:', e);
    }
  }

  return NextResponse.redirect(new URL(dest, req.url), { status: 302 });
}
