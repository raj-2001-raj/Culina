'use client';

import { motion } from 'framer-motion';
import {
  ScanBarcode,
  Brain,
  ShoppingCart,
  ChefHat,
  Leaf,
  BarChart3,
  Watch,
} from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const icons = [ScanBarcode, Watch, Brain, Leaf, ShoppingCart, BarChart3];
const gradients = [
  'from-culina-500 to-emerald-400',
  'from-purple-500 to-violet-400',
  'from-amber-500 to-orange-400',
  'from-emerald-500 to-green-400',
  'from-blue-500 to-cyan-400',
  'from-rose-500 to-pink-400',
];

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Features() {
  const { t } = useLanguage();
  const f = t.sections.features;

  return (
    <section id="features" className="section-padding relative">
      <div className="absolute inset-0 bg-radial-center" />

      <div className="relative container-wide mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="badge mb-4">
            <Leaf className="w-3.5 h-3.5" />
            {f.badge}
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">
            {f.heading} <span className="gradient-text">{f.headingAccent}</span>
          </h2>
          <p className="text-dark-400 text-lg max-w-2xl mx-auto">{f.subheading}</p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {f.cards.map((card, i) => {
            const Icon = icons[i];
            return (
              <motion.div key={i} variants={item} className="card-glow group">
                <div className="flex items-start justify-between mb-6">
                  <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${gradients[i]} flex items-center justify-center shadow-lg`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${
                    card.tag === 'Coming Soon'
                      ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                      : 'bg-white/5 text-dark-400 border border-white/10'
                  }`}>
                    {card.tag}
                  </span>
                </div>
                <h3 className="text-xl font-semibold mb-3 group-hover:text-culina-400 transition-colors">
                  {card.title}
                </h3>
                <p className="text-dark-400 leading-relaxed">{card.description}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
