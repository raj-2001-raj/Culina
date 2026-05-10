'use client';

import { motion } from 'framer-motion';
import {
  ScanBarcode,
  Brain,
  ShoppingCart,
  BarChart3,
  ArrowRight,
  Check,
} from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const icons = [ScanBarcode, Brain, ShoppingCart, BarChart3];
const gradients = [
  'from-culina-500 to-emerald-400',
  'from-purple-500 to-indigo-400',
  'from-blue-500 to-cyan-400',
  'from-amber-500 to-orange-400',
];
const visuals = ['📷 → 🥦🥩🧀🥛', '🧠 → 📋 Mon-Sun', '🛒 → 🚚 → 🏠', '📊 ↗️'];
const numbers = ['01', '02', '03', '04'];

export default function HowItWorks() {
  const { t } = useLanguage();
  const h = t.sections.howItWorks;

  return (
    <section id="how-it-works" className="section-padding relative">
      <div className="container-wide mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <div className="badge mb-4">
            <ArrowRight className="w-3.5 h-3.5" />
            {h.badge}
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">
            {h.heading} <span className="gradient-text">{h.headingAccent}</span>
          </h2>
          <p className="text-dark-400 text-lg max-w-2xl mx-auto">{h.subheading}</p>
        </motion.div>

        <div className="space-y-24">
          {h.steps.map((step, i) => {
            const Icon = icons[i];
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.6 }}
                className={`flex flex-col ${i % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-12 lg:gap-20 items-center`}
              >
                <div className="flex-1 max-w-xl">
                  <div className="flex items-center gap-4 mb-6">
                    <span className="text-6xl font-black text-white/5">{numbers[i]}</span>
                    <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${gradients[i]} flex items-center justify-center`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                  </div>
                  <h3 className="text-3xl sm:text-4xl font-bold mb-4">{step.title}</h3>
                  <p className="text-dark-400 text-lg leading-relaxed mb-8">{step.description}</p>
                  <ul className="space-y-3">
                    {step.features.map((feat, j) => (
                      <li key={j} className="flex items-center gap-3 text-dark-300">
                        <Check className="w-5 h-5 text-culina-400 flex-shrink-0" />
                        {feat}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex-1 w-full max-w-lg">
                  <div className="card relative overflow-hidden min-h-[320px] flex items-center justify-center">
                    <div className="absolute inset-0 bg-gradient-to-br from-white/[0.02] to-transparent" />
                    <div className="relative text-center">
                      <div className="text-6xl mb-6">{visuals[i]}</div>
                      <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r ${gradients[i]} bg-opacity-10`}>
                        <span className="text-sm font-medium text-white/80">
                          {h.stepLabel} {numbers[i]}
                        </span>
                      </div>
                    </div>
                    <div className="absolute top-4 right-4 w-20 h-20 border border-white/5 rounded-full" />
                    <div className="absolute bottom-4 left-4 w-12 h-12 border border-white/5 rounded-full" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
