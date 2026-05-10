'use client';

import { useState, useEffect } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { Download, Leaf } from 'lucide-react';

function getQRConfigs(base: string) {
  return [
    {
      label: 'English QR',
      flag: '🇬🇧',
      url: `${base}/?utm_source=qr_code&utm_medium=qr&utm_campaign=culina_launch&utm_content=en`,
    },
    {
      label: 'Italian QR',
      flag: '🇮🇹',
      url: `${base}/?utm_source=qr_code&utm_medium=qr&utm_campaign=culina_launch&utm_content=it&lang=it`,
    },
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
        <QRCodeSVG value={url} size={200} bgColor="#ffffff" fgColor="#0a0a0a" level="H" />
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

export default function QRPage() {
  const [origin, setOrigin] = useState('https://your-domain.com');

  useEffect(() => {
    setOrigin(window.location.origin);
  }, []);

  const configs = getQRConfigs(origin);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      <div className="border-b border-white/5 bg-[#0a0a0a]/80 backdrop-blur sticky top-0 z-10">
        <div className="max-w-3xl mx-auto px-4 h-16 flex items-center gap-3">
          <a href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-emerald-500 flex items-center justify-center">
              <Leaf className="w-4 h-4 text-[#0a0a0a]" />
            </div>
            <span className="font-bold">Culina</span>
          </a>
          <span className="text-gray-600">/</span>
          <span className="text-gray-400 text-sm">QR Codes</span>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 py-12">
        <div className="mb-8">
          <h1 className="text-2xl font-bold mb-2">QR Codes</h1>
          <p className="text-gray-400 text-sm">
            Each code links to the correct language version. Scans are tracked in Google Analytics 4
            under <code className="bg-white/10 px-1 rounded">utm_source = qr_code</code>.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {configs.map((qr) => (
            <QRCard key={qr.label} label={qr.label} flag={qr.flag} url={qr.url} />
          ))}
        </div>

        <div className="mt-8 bg-amber-500/10 border border-amber-500/20 rounded-2xl p-4 text-sm text-amber-300">
          <strong>Note:</strong> Download the SVGs after deploying to production so the URLs point
          to your live domain. Analytics are in GA4 → Reports → Acquisition → Traffic Acquisition,
          filtered by <em>utm_source = qr_code</em>.
        </div>
      </div>
    </div>
  );
}
