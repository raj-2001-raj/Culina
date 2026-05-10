'use client';

import { useState, useEffect, useCallback } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { Users, Globe, BarChart3, Download, RefreshCw, Lock, Leaf } from 'lucide-react';

interface WaitlistEntry {
  id: string;
  email: string;
  answers: { q1?: string; q2?: string; q3?: string; q4?: string };
  language: string;
  source: string;
  position: number;
  timestamp: string;
}

function countBy(arr: WaitlistEntry[], key: 'language' | 'source') {
  return arr.reduce((acc: Record<string, number>, item) => {
    const val = String(item[key] ?? 'unknown');
    acc[val] = (acc[val] ?? 0) + 1;
    return acc;
  }, {});
}

function countAnswers(entries: WaitlistEntry[], qKey: 'q1' | 'q2' | 'q3' | 'q4') {
  const counts: Record<string, number> = {};
  entries.forEach((e) => {
    const val = e.answers?.[qKey];
    if (val) counts[val] = (counts[val] ?? 0) + 1;
  });
  return counts;
}

function BarChart({ data, total }: { data: Record<string, number>; total: number }) {
  const sorted = Object.entries(data).sort((a, b) => b[1] - a[1]);
  return (
    <div className="space-y-2">
      {sorted.map(([label, count]) => (
        <div key={label}>
          <div className="flex justify-between text-xs text-gray-400 mb-1">
            <span className="truncate max-w-[70%]">{label}</span>
            <span>{count} ({total > 0 ? Math.round((count / total) * 100) : 0}%)</span>
          </div>
          <div className="h-2 bg-white/5 rounded-full overflow-hidden">
            <div
              className="h-full bg-emerald-500 rounded-full transition-all"
              style={{ width: `${total > 0 ? (count / total) * 100 : 0}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

function getQRConfigs(base: string) {
  return [
    { label: 'English QR', flag: '🇬🇧', url: `${base}/?src=qr-en`, src: 'qr-en' },
    { label: 'Italian QR', flag: '🇮🇹', url: `${base}/?src=qr-it&lang=it`, src: 'qr-it' },
  ];
}

function QRCard({ label, flag, url }: { label: string; flag: string; url: string }) {
  const downloadSVG = () => {
    const svg = document.getElementById(`qr-${label}`)?.querySelector('svg');
    if (!svg) return;
    const svgData = new XMLSerializer().serializeToString(svg);
    const blob = new Blob([svgData], { type: 'image/svg+xml' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `culina-qr-${label.toLowerCase().replace(/\s+/g, '-')}.svg`;
    link.click();
  };

  return (
    <div className="bg-white/[0.04] border border-white/10 rounded-2xl p-6 flex flex-col items-center gap-4">
      <div className="text-lg font-semibold flex items-center gap-2">
        <span>{flag}</span>
        <span>{label}</span>
      </div>
      <div id={`qr-${label}`} className="p-4 bg-white rounded-2xl">
        <QRCodeSVG value={url} size={180} bgColor="#ffffff" fgColor="#0a0a0a" level="H" />
      </div>
      <p className="text-xs text-gray-500 text-center break-all max-w-xs">{url}</p>
      <button
        onClick={downloadSVG}
        className="flex items-center gap-2 px-4 py-2 bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 rounded-xl text-sm hover:bg-emerald-500/25 transition-all"
      >
        <Download className="w-4 h-4" />
        Download SVG
      </button>
    </div>
  );
}

export default function Dashboard() {
  const [entries, setEntries] = useState<WaitlistEntry[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);
  const [secretInput, setSecretInput] = useState('');
  const [secretKey, setSecretKey] = useState('');
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState<'overview' | 'entries' | 'qr'>('overview');
  const [siteOrigin, setSiteOrigin] = useState('https://your-domain.com');

  const fetchData = useCallback(async (key: string) => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch(`/api/dashboard-data?key=${encodeURIComponent(key)}`);
      if (res.status === 401) {
        setError('Invalid key');
        setAuthenticated(false);
        return;
      }
      const data = await res.json();
      setEntries(data.entries ?? []);
      setTotal(data.total ?? 0);
      setAuthenticated(true);
    } catch {
      setError('Failed to load data');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    setSiteOrigin(window.location.origin);
    const params = new URLSearchParams(window.location.search);
    const key = params.get('key') ?? '';
    if (key) {
      setSecretKey(key);
      fetchData(key);
    } else {
      fetchData('');
    }
  }, [fetchData]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setSecretKey(secretInput);
    fetchData(secretInput);
  };

  if (!authenticated && !loading) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center">
        <div className="bg-white/[0.04] border border-white/10 rounded-2xl p-8 max-w-sm w-full mx-4">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-emerald-500 flex items-center justify-center">
              <Leaf className="w-5 h-5 text-[#0a0a0a]" />
            </div>
            <span className="text-xl font-bold text-white">Culina Dashboard</span>
          </div>
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="text-sm text-gray-400 mb-2 block flex items-center gap-2">
                <Lock className="w-4 h-4" /> Dashboard Key
              </label>
              <input
                type="password"
                value={secretInput}
                onChange={(e) => setSecretInput(e.target.value)}
                placeholder="Enter dashboard key"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-emerald-500/50"
              />
            </div>
            {error && <p className="text-red-400 text-sm">{error}</p>}
            <button
              type="submit"
              className="w-full py-3 bg-emerald-500 text-[#0a0a0a] font-semibold rounded-xl hover:bg-emerald-400 transition-all"
            >
              Access Dashboard
            </button>
          </form>
          <p className="text-xs text-gray-600 mt-4 text-center">
            Set DASHBOARD_SECRET in your Vercel env vars
          </p>
        </div>
      </div>
    );
  }

  const langCounts = countBy(entries, 'language');
  const sourceCounts = countBy(entries, 'source');
  const q1 = countAnswers(entries, 'q1');
  const q2 = countAnswers(entries, 'q2');
  const q3 = countAnswers(entries, 'q3');
  const q4 = countAnswers(entries, 'q4');

  const qrStats = {
    'qr-en': sourceCounts['qr-en'] ?? 0,
    'qr-it': sourceCounts['qr-it'] ?? 0,
    web: sourceCounts['web'] ?? 0,
  };

  const tabs = [
    { id: 'overview', label: 'Overview', icon: BarChart3 },
    { id: 'entries', label: `Entries (${total})`, icon: Users },
    { id: 'qr', label: 'QR Codes', icon: Globe },
  ] as const;

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      {/* Top bar */}
      <div className="border-b border-white/5 bg-[#0a0a0a]/80 backdrop-blur sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <a href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-emerald-500 flex items-center justify-center">
                <Leaf className="w-4 h-4 text-[#0a0a0a]" />
              </div>
              <span className="font-bold text-white">Culina</span>
            </a>
            <span className="text-gray-600">/</span>
            <span className="text-gray-400 text-sm">Dashboard</span>
          </div>
          <button
            onClick={() => fetchData(secretKey)}
            className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            Refresh
          </button>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        {/* Stats Overview */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Total Signups', value: total, icon: Users, color: 'text-emerald-400' },
            { label: 'English QR Scans', value: qrStats['qr-en'], icon: Globe, color: 'text-blue-400' },
            { label: 'Italian QR Scans', value: qrStats['qr-it'], icon: Globe, color: 'text-green-400' },
            { label: 'Direct Web', value: qrStats.web, icon: BarChart3, color: 'text-purple-400' },
          ].map((stat) => (
            <div key={stat.label} className="bg-white/[0.04] border border-white/10 rounded-2xl p-5">
              <stat.icon className={`w-5 h-5 ${stat.color} mb-3`} />
              <div className="text-2xl font-bold mb-1">{stat.value}</div>
              <div className="text-xs text-gray-500">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 border-b border-white/5">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-all -mb-px ${
                activeTab === tab.id
                  ? 'border-emerald-500 text-emerald-400'
                  : 'border-transparent text-gray-500 hover:text-gray-300'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* Language breakdown */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white/[0.04] border border-white/10 rounded-2xl p-6">
                <h3 className="font-semibold mb-4 text-sm text-gray-300 uppercase tracking-wider">
                  Signups by Language
                </h3>
                {Object.keys(langCounts).length > 0 ? (
                  <BarChart data={langCounts} total={total} />
                ) : (
                  <p className="text-gray-600 text-sm">No data yet</p>
                )}
              </div>
              <div className="bg-white/[0.04] border border-white/10 rounded-2xl p-6">
                <h3 className="font-semibold mb-4 text-sm text-gray-300 uppercase tracking-wider">
                  Traffic Source
                </h3>
                {Object.keys(sourceCounts).length > 0 ? (
                  <BarChart data={sourceCounts} total={total} />
                ) : (
                  <p className="text-gray-600 text-sm">No data yet</p>
                )}
              </div>
            </div>

            {/* Question breakdown */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { title: 'Q1: How often do you stress about what to cook?', data: q1 },
                { title: "Q2: Biggest kitchen frustration?", data: q2 },
                { title: 'Q3: User persona?', data: q3 },
                { title: 'Q4: Willingness to pay?', data: q4 },
              ].map(({ title, data }) => (
                <div key={title} className="bg-white/[0.04] border border-white/10 rounded-2xl p-6">
                  <h3 className="font-semibold mb-4 text-sm text-gray-300 leading-tight">{title}</h3>
                  {Object.keys(data).length > 0 ? (
                    <BarChart data={data} total={entries.filter((e) => e.answers).length} />
                  ) : (
                    <p className="text-gray-600 text-sm">No data yet</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Entries Tab */}
        {activeTab === 'entries' && (
          <div className="bg-white/[0.04] border border-white/10 rounded-2xl overflow-hidden">
            {entries.length === 0 ? (
              <div className="p-12 text-center text-gray-600">
                No waitlist entries yet. Share your landing page to get signups!
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-white/5 bg-white/[0.02]">
                      <th className="text-left px-4 py-3 text-gray-500 font-medium">Email</th>
                      <th className="text-left px-4 py-3 text-gray-500 font-medium">Date</th>
                      <th className="text-left px-4 py-3 text-gray-500 font-medium">Lang</th>
                      <th className="text-left px-4 py-3 text-gray-500 font-medium">Source</th>
                      <th className="text-left px-4 py-3 text-gray-500 font-medium">Persona (Q3)</th>
                      <th className="text-left px-4 py-3 text-gray-500 font-medium">WTP (Q4)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {entries.map((entry) => (
                      <tr key={entry.id} className="border-b border-white/5 hover:bg-white/[0.02] transition-colors">
                        <td className="px-4 py-3 text-gray-300">{entry.email}</td>
                        <td className="px-4 py-3 text-gray-500">
                          {new Date(entry.timestamp).toLocaleDateString()}
                        </td>
                        <td className="px-4 py-3">
                          <span className="px-2 py-0.5 rounded-md bg-white/5 text-gray-400 text-xs">
                            {entry.language}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <span className={`px-2 py-0.5 rounded-md text-xs ${
                            entry.source?.startsWith('qr')
                              ? 'bg-emerald-500/15 text-emerald-400'
                              : 'bg-white/5 text-gray-400'
                          }`}>
                            {entry.source}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-gray-400 text-xs max-w-[180px] truncate">
                          {entry.answers?.q3 ?? '—'}
                        </td>
                        <td className="px-4 py-3 text-gray-400 text-xs max-w-[120px] truncate">
                          {entry.answers?.q4 ?? '—'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* QR Tab */}
        {activeTab === 'qr' && (
          <div className="space-y-6">
            <div className="bg-white/[0.04] border border-white/10 rounded-2xl p-6">
              <h3 className="font-semibold mb-2">QR Code Tracking</h3>
              <p className="text-sm text-gray-400 mb-4">
                Each QR code links directly to the correct language version. Scans are tracked via the{' '}
                <code className="bg-white/10 px-1 rounded">src</code> URL parameter and counted in your signups.
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
                {[
                  { label: 'EN QR Signups', value: qrStats['qr-en'], color: 'text-blue-400' },
                  { label: 'IT QR Signups', value: qrStats['qr-it'], color: 'text-green-400' },
                ].map((s) => (
                  <div key={s.label} className="bg-white/[0.04] border border-white/10 rounded-xl p-4">
                    <div className={`text-2xl font-bold ${s.color} mb-1`}>{s.value}</div>
                    <div className="text-xs text-gray-500">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {getQRConfigs(siteOrigin).map((qr) => (
                <QRCard key={qr.src} label={qr.label} flag={qr.flag} url={qr.url} />
              ))}
            </div>

            <div className="bg-amber-500/10 border border-amber-500/20 rounded-2xl p-4 text-sm text-amber-300">
              <strong>Note:</strong> The QR code URLs use your current domain. Make sure to generate/download them
              after deploying to production so they point to the correct URL.
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
