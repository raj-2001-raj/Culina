import { NextRequest, NextResponse } from 'next/server';

interface WaitlistEntry {
  email: string;
  q1: string;
  q2: string;
  q3: string;
  q4: string;
  language: string;
  source: string;
  timestamp: string;
}

async function saveToSheet(entry: WaitlistEntry) {
  const webhookUrl = process.env.GOOGLE_SHEET_WEBHOOK;
  if (!webhookUrl) {
    console.log('[WAITLIST] No GOOGLE_SHEET_WEBHOOK set — logging only:', JSON.stringify(entry));
    return;
  }
  await fetch(webhookUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(entry),
  });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { email, answers, language, source } = body;

    if (!email || typeof email !== 'string') {
      return NextResponse.json({ error: 'Email required' }, { status: 400 });
    }

    const entry: WaitlistEntry = {
      email: email.toLowerCase().trim(),
      q1: answers?.q1 ?? '',
      q2: answers?.q2 ?? '',
      q3: answers?.q3 ?? '',
      q4: answers?.q4 ?? '',
      language: language ?? 'en',
      source: source ?? 'web',
      timestamp: new Date().toISOString(),
    };

    await saveToSheet(entry);

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (err) {
    console.error('[WAITLIST ERROR]', err);
    return NextResponse.json({ error: 'Internal error' }, { status: 500 });
  }
}
