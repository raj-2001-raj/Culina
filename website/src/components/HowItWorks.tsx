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

const steps = [
  {
    number: '01',
    icon: ScanBarcode,
    title: 'Scan & Track Everything',
    description:
      'Point your camera at your fridge, scan barcodes, or simply tell Culina what you bought. Our AI identifies items, estimates quantities, and tracks expiry dates across your entire kitchen.',
    features: [
      'Barcode scanning for packaged items',
      'AI camera recognition for produce & bulk items',
      'Voice input ("I bought 2 kg of chicken")',
      'Multi-location: fridge, freezer, pantry, spice rack',
    ],
    gradient: 'from-culina-500 to-emerald-400',
    visual: '📷 → 🥦🥩🧀🥛',
  },
  {
    number: '02',
    icon: Brain,
    title: 'AI Plans Your Meals',
    description:
      'Our Nutrition LLM creates personalized weekly meal plans based on what you already have, your dietary goals, taste preferences, and budget — minimizing waste and maximizing nutrition.',
    features: [
      'Uses expiring items first (zero waste)',
      'Respects allergies, goals & preferences',
      'Handles multiple household members',
      'Adapts in real-time to plan changes',
    ],
    gradient: 'from-purple-500 to-indigo-400',
    visual: '🧠 → 📋 Mon-Sun Meals',
  },
  {
    number: '03',
    icon: ShoppingCart,
    title: 'Auto-Order What\'s Missing',
    description:
      'Culina identifies exactly what you need, compares prices across local retailers (Esselunga, Carrefour, Tesco), and orders for you — or presents a one-tap approval basket.',
    features: [
      'Smart price comparison across retailers',
      'Threshold-based auto-replenishment',
      'Brand substitution preferences',
      'Flexible approval: full-auto to one-tap confirm',
    ],
    gradient: 'from-blue-500 to-cyan-400',
    visual: '🛒 → 🚚 → 🏠',
  },
  {
    number: '04',
    icon: BarChart3,
    title: 'Track Your Impact',
    description:
      'See weekly reports showing money saved, food waste prevented, carbon footprint reduced, and nutritional adherence. Tangible proof your kitchen is working smarter.',
    features: [
      'Money saved vs. previous spending',
      'Kg of food waste prevented',
      'Carbon emissions avoided',
      'Nutritional goal adherence %',
    ],
    gradient: 'from-amber-500 to-orange-400',
    visual: '📊 ↗️ Savings & Health',
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="section-padding relative">
      <div className="container-wide mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <div className="badge mb-4">
            <ArrowRight className="w-3.5 h-3.5" />
            How It Works
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">
            From chaos to <span className="gradient-text">autonomous</span> in 4 steps
          </h2>
          <p className="text-dark-400 text-lg max-w-2xl mx-auto">
            Setting up Culina takes less than 15 minutes. From day one, your kitchen 
            starts working for you — not the other way around.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="space-y-24">
          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6 }}
              className={`flex flex-col ${
                i % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
              } gap-12 lg:gap-20 items-center`}
            >
              {/* Content */}
              <div className="flex-1 max-w-xl">
                <div className="flex items-center gap-4 mb-6">
                  <span className="text-6xl font-black text-white/5">
                    {step.number}
                  </span>
                  <div
                    className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${step.gradient} flex items-center justify-center`}
                  >
                    <step.icon className="w-6 h-6 text-white" />
                  </div>
                </div>
                <h3 className="text-3xl sm:text-4xl font-bold mb-4">
                  {step.title}
                </h3>
                <p className="text-dark-400 text-lg leading-relaxed mb-8">
                  {step.description}
                </p>
                <ul className="space-y-3">
                  {step.features.map((feat, j) => (
                    <li key={j} className="flex items-center gap-3 text-dark-300">
                      <Check className="w-5 h-5 text-culina-400 flex-shrink-0" />
                      {feat}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Visual */}
              <div className="flex-1 w-full max-w-lg">
                <div className="card relative overflow-hidden min-h-[320px] flex items-center justify-center">
                  <div className="absolute inset-0 bg-gradient-to-br from-white/[0.02] to-transparent" />
                  <div className="relative text-center">
                    <div className="text-6xl mb-6">{step.visual}</div>
                    <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r ${step.gradient} bg-opacity-10`}>
                      <span className="text-sm font-medium text-white/80">
                        Step {step.number}
                      </span>
                    </div>
                  </div>

                  {/* Decorative Elements */}
                  <div className="absolute top-4 right-4 w-20 h-20 border border-white/5 rounded-full" />
                  <div className="absolute bottom-4 left-4 w-12 h-12 border border-white/5 rounded-full" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
