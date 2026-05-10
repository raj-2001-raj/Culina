import { NextRequest, NextResponse } from 'next/server';

interface WaitlistEntry {
  id: string;
  email: string;
  answers: {
    q1?: string;
    q2?: string;
    q3?: string;
    q4?: string;
  };
  language: string;
  source: string;
  position: number;
  timestamp: string;
}

async function saveEntry(entry: WaitlistEntry) {
  // Use Vercel KV when available
  const kvUrl = process.env.KV_REST_API_URL;
  const kvToken = process.env.KV_REST_API_TOKEN;

  if (kvUrl && kvToken) {
    // Save to Vercel KV via REST API
    const entryKey = `waitlist:entry:${entry.id}`;
    const listKey = 'waitlist:entries';

    // Store the entry
    await fetch(`${kvUrl}/set/${entryKey}`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${kvToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ value: JSON.stringify(entry) }),
    });

    // Add to sorted set with timestamp score
    await fetch(`${kvUrl}/zadd/${listKey}`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${kvToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        value: [new Date(entry.timestamp).getTime(), entry.id],
      }),
    });

    return;
  }

  // Fallback: log to console (data visible in Vercel function logs)
  console.log('[WAITLIST SUBMISSION]', JSON.stringify(entry));
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { email, answers, language, source, position } = body;

    if (!email || typeof email !== 'string') {
      return NextResponse.json({ error: 'Email required' }, { status: 400 });
    }

    const entry: WaitlistEntry = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      email: email.toLowerCase().trim(),
      answers: answers ?? {},
      language: language ?? 'en',
      source: source ?? 'web',
      position: position ?? 0,
      timestamp: new Date().toISOString(),
    };

    await saveEntry(entry);

    return NextResponse.json({ success: true, id: entry.id }, { status: 200 });
  } catch (err) {
    console.error('[WAITLIST ERROR]', err);
    return NextResponse.json({ error: 'Internal error' }, { status: 500 });
  }
}
