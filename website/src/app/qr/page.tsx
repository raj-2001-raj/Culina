'use client';

import { useEffect, useRef } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { Download, Leaf } from 'lucide-react';

const SITE = 'https://website-gamma-vert-38.vercel.app';

const QR_CODES = [
  {
    label: 'English',
    flag: '🇬🇧',
    url: `${SITE}/?utm_source=qr_code&utm_medium=qr&utm_campaign=culina_launch&utm_content=en`,
    color: '#22c55e',
  },
  {
    label: 'Italian',
    flag: '🇮🇹',
    url: `${SITE}/?utm_source=qr_code&utm_medium=qr&utm_campaign=culina_launch&utm_content=it&lang=it`,
    color: '#3b82f6',
  },
];

function QRCard({ label, flag, url, color }: { label: string; flag: string; url: string; color: string }) {
  const ref = useRef<HTMLDivElement>(null);

  const download = () => {
    const svg = ref.current?.querySelector('svg');
    if (!svg) return;
    const clone = svg.cloneNode(true) as SVGElement;
    clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
    const blob = new Blob([new XMLSerializer().serializeToString(clone)], { type: 'image/svg+xml' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `culina-qr-${label.toLowerCase()}.svg`;
    a.click();
  };

  return (
    <div className="flex flex-col items-center gap-5 bg-white/[0.04] border border-white/10 rounded-3xl p-8">
      <p className="text-xl font-bold tracking-tight flex items-center gap-2">
        <span>{flag}</span> {label}
      </p>
      <div ref={ref} className="p-5 bg-white rounded-2xl shadow-xl">
        <QRCodeSVG
          value={url}
          size={220}
          bgColor="#ffffff"
          fgColor="#0a0a0a"
          level="H"
          imageSettings={{ src: '', x: undefined, y: undefined, height: 0, width: 0, excavate: false }}
        />
      </div>
      <p className="text-[11px] text-gray-500 text-center break-all max-w-[260px] leading-relaxed">{url}</p>
      <button
        onClick={download}
        style={{ borderColor: color + '55', color }}
        className="flex items-center gap-2 px-5 py-2.5 rounded-xl border text-sm font-medium bg-white/5 hover:bg-white/10 transition-all"
      >
        <Download className="w-4 h-4" />
        Download SVG
      </button>
    </div>
  );
}

export default function QRPage() {
  useEffect(() => {
    document.title = 'Culina QR Codes';
  }, []);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white px-4 py-12">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-3 mb-10">
          <a href="/" className="flex items-center gap-2 opacity-70 hover:opacity-100 transition-opacity">
            <div className="w-8 h-8 rounded-lg bg-emerald-500 flex items-center justify-center">
              <Leaf className="w-4 h-4 text-[#0a0a0a]" />
            </div>
            <span className="font-bold text-sm">Culina</span>
          </a>
          <span className="text-gray-700">/</span>
          <span className="text-gray-400 text-sm">QR Codes</span>
        </div>

        <h1 className="text-2xl font-bold mb-2">QR Codes</h1>
        <p className="text-gray-400 text-sm mb-10">
          Print or share these. Each scan is tracked in GA4 under{' '}
          <code className="bg-white/10 px-1.5 py-0.5 rounded text-xs">utm_source = qr_code</code>.
          This page is not linked anywhere on the site.
        </p>

        {/* QR Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
          {QR_CODES.map((qr) => (
            <QRCard key={qr.label} {...qr} />
          ))}
        </div>

        {/* Where to check stats */}
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 space-y-4">
          <h2 className="font-semibold text-sm uppercase tracking-wider text-gray-400">
            Where to check QR scan stats
          </h2>
          <ol className="space-y-3 text-sm text-gray-300">
            <li className="flex gap-3">
              <span className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 text-xs flex items-center justify-center shrink-0 mt-0.5">1</span>
              Open <strong className="text-white">Google Analytics 4</strong> → Reports → Acquisition → <strong className="text-white">Traffic Acquisition</strong>
            </li>
            <li className="flex gap-3">
              <span className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 text-xs flex items-center justify-center shrink-0 mt-0.5">2</span>
              Add a filter: <code className="bg-white/10 px-1.5 rounded text-xs">Session source</code> = <code className="bg-white/10 px-1.5 rounded text-xs">qr_code</code>
            </li>
            <li className="flex gap-3">
              <span className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 text-xs flex items-center justify-center shrink-0 mt-0.5">3</span>
              To split English vs Italian: look at <code className="bg-white/10 px-1.5 rounded text-xs">Session campaign content</code> — value is <code className="bg-white/10 px-1.5 rounded text-xs">en</code> or <code className="bg-white/10 px-1.5 rounded text-xs">it</code>
            </li>
            <li className="flex gap-3">
              <span className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 text-xs flex items-center justify-center shrink-0 mt-0.5">4</span>
              For <strong className="text-white">live scans</strong>: GA4 → Reports → <strong className="text-white">Realtime</strong> → scroll to "Traffic" and look for source = qr_code
            </li>
          </ol>
        </div>
      </div>
    </div>
  );
}
