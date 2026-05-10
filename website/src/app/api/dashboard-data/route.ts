import { NextRequest, NextResponse } from 'next/server';

export async function GET(req: NextRequest) {
  const secret = req.nextUrl.searchParams.get('key');
  const dashboardKey = process.env.DASHBOARD_SECRET;

  if (dashboardKey && secret !== dashboardKey) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const kvUrl = process.env.KV_REST_API_URL;
  const kvToken = process.env.KV_REST_API_TOKEN;

  if (!kvUrl || !kvToken) {
    return NextResponse.json({ entries: [], message: 'KV not configured — check Vercel function logs for submissions' });
  }

  try {
    // Get all entry IDs sorted by time (newest first)
    const listRes = await fetch(`${kvUrl}/zrange/waitlist:entries/0/-1/rev`, {
      headers: { Authorization: `Bearer ${kvToken}` },
    });
    const listData = await listRes.json();
    const ids: string[] = listData.result ?? [];

    if (ids.length === 0) {
      return NextResponse.json({ entries: [], total: 0 });
    }

    // Fetch all entries in parallel
    const entries = await Promise.all(
      ids.map(async (id) => {
        const res = await fetch(`${kvUrl}/get/waitlist:entry:${id}`, {
          headers: { Authorization: `Bearer ${kvToken}` },
        });
        const data = await res.json();
        try {
          return JSON.parse(data.result);
        } catch {
          return null;
        }
      })
    );

    const validEntries = entries.filter(Boolean);

    return NextResponse.json({ entries: validEntries, total: validEntries.length });
  } catch (err) {
    console.error('[DASHBOARD DATA ERROR]', err);
    return NextResponse.json({ error: 'Failed to fetch data' }, { status: 500 });
  }
}
