'use client';

import { motion } from 'framer-motion';
import {
  ArrowRight,
  Sparkles,
  Camera,
  Brain,
  ShoppingCart,
  TrendingDown,
  Zap,
  ShieldCheck,
  Watch,
  ChefHat,
} from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { track } from '@vercel/analytics';
import { gtagEvent } from '@/lib/gtag';

export default function Hero() {
  const { t } = useLanguage();

  const steps = [
    { icon: Camera, label: t.hero.step1, color: 'text-blue-400', bg: 'bg-blue-500/10' },
    { icon: Watch, label: t.hero.step2, color: 'text-purple-400', bg: 'bg-purple-500/10' },
    { icon: Brain, label: t.hero.step3, color: 'text-amber-400', bg: 'bg-amber-500/10' },
    { icon: ChefHat, label: t.hero.step4, color: 'text-culina-400', bg: 'bg-culina-500/10' },
    { icon: ShoppingCart, label: t.hero.step5, color: 'text-rose-400', bg: 'bg-rose-500/10' },
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-grid" />
      <div className="absolute inset-0 bg-radial-green" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-culina-500/5 rounded-full blur-3xl" />

      {/* Floating Orbs */}
      <div className="absolute top-20 left-20 w-2 h-2 bg-culina-400/40 rounded-full animate-float" />
      <div className="absolute top-40 right-32 w-3 h-3 bg-culina-500/30 rounded-full animate-float animate-delay-200" />
      <div className="absolute bottom-40 left-40 w-2.5 h-2.5 bg-emerald-400/30 rounded-full animate-float animate-delay-400" />

      <div className="relative z-10 container-tight mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20">
        <div className="text-center max-w-4xl mx-auto">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8"
          >
            <Sparkles className="w-4 h-4 text-culina-400" />
            <span className="text-sm text-dark-200">{t.hero.badge}</span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-extrabold tracking-tight leading-[0.95] mb-6"
          >
            {t.hero.headline1}{' '}
            <br className="hidden sm:block" />
            {t.hero.headline2}{' '}
            <br />
            <span className="gradient-text">{t.hero.headlineAccent}</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg sm:text-xl text-dark-300 max-w-2xl mx-auto mb-8 leading-relaxed"
          >
            {t.hero.subheadline}
          </motion.p>

          {/* Visual Flow */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="max-w-3xl mx-auto mb-10"
          >
            <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-0">
              {steps.map((step, i) => (
                <div key={i} className="flex items-center gap-0">
                  <div className="flex flex-col items-center gap-2">
                    <div className={`w-14 h-14 rounded-2xl ${step.bg} flex items-center justify-center`}>
                      <step.icon className={`w-6 h-6 ${step.color}`} />
                    </div>
                    <span className="text-[11px] text-dark-300 text-center whitespace-pre-line leading-tight">
                      {step.label}
                    </span>
                  </div>
                  {i < 4 && (
                    <ArrowRight className="w-4 h-4 text-dark-600 mx-2 sm:mx-3 hidden sm:block" />
                  )}
                </div>
              ))}
            </div>
          </motion.div>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
          >
            <a
              href="#waitlist"
              className="btn-primary text-lg !py-5 !px-10"
              onClick={() => {
                track('Hero CTA Clicked', { button: 'join_waitlist' });
                gtagEvent('hero_cta_click', { button: 'join_waitlist' });
              }}
            >
              {t.hero.joinWaitlist}
              <ArrowRight className="w-5 h-5" />
            </a>
            <a href="#how-it-works" className="btn-secondary text-lg !py-5 !px-10">
              {t.hero.seeHowItWorks}
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto"
          >
            {[
              { icon: TrendingDown, label: t.hero.stat1Label, color: 'text-culina-400' },
              { icon: Zap, label: t.hero.stat2Label, color: 'text-amber-400' },
              { icon: ShieldCheck, label: t.hero.stat3Label, color: 'text-blue-400' },
              { icon: Watch, label: t.hero.stat4Label, color: 'text-purple-400' },
            ].map((stat, i) => (
              <div
                key={i}
                className="glass rounded-2xl p-5 text-center hover:bg-white/[0.07] transition-all duration-300"
              >
                <stat.icon className={`w-6 h-6 ${stat.color} mx-auto mb-2`} />
                <div className="text-xs text-dark-400">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Bottom Gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-dark-950 to-transparent" />
    </section>
  );
}
