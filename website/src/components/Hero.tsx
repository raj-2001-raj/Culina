'use client';

import { motion } from 'framer-motion';
import {
  ArrowRight,
  Sparkles,
  ShieldCheck,
  Zap,
  TrendingDown,
} from 'lucide-react';

export default function Hero() {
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
            <span className="text-sm text-dark-200">
              The World&apos;s First Autonomous Kitchen Intelligence Platform
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-extrabold tracking-tight leading-[0.95] mb-6"
          >
            Stop managing{' '}
            <br className="hidden sm:block" />
            your kitchen.{' '}
            <br />
            <span className="gradient-text">Let it manage you.</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg sm:text-xl text-dark-300 max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            Culina knows what&apos;s in your fridge, what&apos;s expiring, what you should eat, 
            and automatically orders what you need. Zero waste. Zero stress. Zero planning.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
          >
            <a href="#waitlist" className="btn-primary text-lg !py-5 !px-10">
              Join the Waitlist
              <ArrowRight className="w-5 h-5" />
            </a>
            <a href="#how-it-works" className="btn-secondary text-lg !py-5 !px-10">
              See How It Works
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto"
          >
            {[
              {
                icon: TrendingDown,
                value: '40%',
                label: 'Less Food Waste',
                color: 'text-culina-400',
              },
              {
                icon: Zap,
                value: '5hrs',
                label: 'Saved per Week',
                color: 'text-amber-400',
              },
              {
                icon: ShieldCheck,
                value: '€120',
                label: 'Monthly Savings',
                color: 'text-blue-400',
              },
            ].map((stat, i) => (
              <div
                key={i}
                className="glass rounded-2xl p-6 text-center hover:bg-white/[0.07] transition-all duration-300"
              >
                <stat.icon className={`w-6 h-6 ${stat.color} mx-auto mb-3`} />
                <div className="text-3xl font-bold mb-1">{stat.value}</div>
                <div className="text-sm text-dark-400">{stat.label}</div>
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
