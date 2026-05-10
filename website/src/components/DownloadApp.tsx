'use client';

import { motion } from 'framer-motion';
import { Smartphone, Apple, Bell, Check } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

export default function DownloadApp() {
  const { t } = useLanguage();
  const d = t.sections.downloadApp;

  return (
    <section id="download" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-radial-center" />
      <div className="relative container-tight mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center"
        >
          <div className="badge mb-4">
            <Smartphone className="w-3.5 h-3.5" />
            {d.badge}
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">
            {d.heading} <span className="gradient-text">{d.headingAccent}</span>
          </h2>
          <p className="text-dark-400 text-lg max-w-xl mx-auto mb-10">{d.subheading}</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-lg mx-auto mb-8">
            <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/10 relative overflow-hidden">
              <div className="absolute top-3 right-3 px-2 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/20">
                <span className="text-[10px] font-bold text-amber-400 uppercase">{d.comingSoon}</span>
              </div>
              <div className="w-12 h-12 rounded-xl bg-culina-500/10 flex items-center justify-center mx-auto mb-3">
                <Smartphone className="w-6 h-6 text-culina-400" />
              </div>
              <h3 className="font-bold text-sm mb-1">{d.androidTitle}</h3>
              <p className="text-[11px] text-dark-400 mb-4">{d.androidDesc}</p>
              <button disabled className="w-full py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs font-medium text-dark-500 cursor-not-allowed flex items-center justify-center gap-2">
                <Bell className="w-3.5 h-3.5" />
                {d.notifyMe}
              </button>
            </div>

            <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/10 relative overflow-hidden">
              <div className="absolute top-3 right-3 px-2 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/20">
                <span className="text-[10px] font-bold text-amber-400 uppercase">{d.comingSoon}</span>
              </div>
              <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center mx-auto mb-3">
                <Apple className="w-6 h-6 text-blue-400" />
              </div>
              <h3 className="font-bold text-sm mb-1">{d.iosTitle}</h3>
              <p className="text-[11px] text-dark-400 mb-4">{d.iosDesc}</p>
              <button disabled className="w-full py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs font-medium text-dark-500 cursor-not-allowed flex items-center justify-center gap-2">
                <Bell className="w-3.5 h-3.5" />
                {d.notifyMe}
              </button>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-3 mb-6">
            {d.features.map((feature) => (
              <div key={feature} className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.03] border border-white/5">
                <Check className="w-3 h-3 text-culina-400" />
                <span className="text-[11px] text-dark-300">{feature}</span>
              </div>
            ))}
          </div>

          <p className="text-xs text-dark-500">{d.apkNote}</p>
        </motion.div>
      </div>
    </section>
  );
}
