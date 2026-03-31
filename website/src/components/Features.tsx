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

const features = [
  {
    icon: ScanBarcode,
    title: 'Inventory Intelligence',
    description:
      'Cameras in your fridge, freezer, and pantry track every item automatically. Culina sees what you have, counts quantities, and knows expiry dates — no manual entry needed.',
    gradient: 'from-culina-500 to-emerald-400',
    tag: 'Core',
  },
  {
    icon: Watch,
    title: 'Smartwatch Health Sync',
    description:
      'Connect your Apple Watch, Samsung Galaxy Watch, Garmin, or Fitbit. Culina reads your calories burned, heart rate, sleep, and activity — then adjusts your meals in real-time.',
    gradient: 'from-purple-500 to-violet-400',
    tag: 'New',
  },
  {
    icon: Brain,
    title: 'Personalized AI Meals',
    description:
      'An AI that knows your taste, health goals, what\'s in your kitchen, AND how active your day was. Meals that perfectly match your body\'s needs — automatically.',
    gradient: 'from-amber-500 to-orange-400',
    tag: 'AI-Powered',
  },
  {
    icon: Leaf,
    title: 'Zero Waste Engine',
    description:
      'Uses expiring items first, alerts you before food goes bad, and suggests "use-it-up" recipes. Our users waste 40% less food and save over €120/month.',
    gradient: 'from-emerald-500 to-green-400',
    tag: 'Sustainability',
  },
  {
    icon: ShoppingCart,
    title: 'Auto Grocery Ordering',
    description:
      'Culina compares prices across 5+ retailers, waits for deals on non-urgent items, checks your calendar for when you\'re home, and auto-orders. You approve with one tap.',
    gradient: 'from-blue-500 to-cyan-400',
    tag: 'Smart Order',
  },
  {
    icon: BarChart3,
    title: 'Full Analytics Dashboard',
    description:
      'Track spending, nutrition, waste, macros, and health trends in one beautiful dashboard. Weekly reports show money saved, food waste prevented, and nutrition adherence.',
    gradient: 'from-rose-500 to-pink-400',
    tag: 'Analytics',
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Features() {
  return (
    <section id="features" className="section-padding relative">
      <div className="absolute inset-0 bg-radial-center" />

      <div className="relative container-wide mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="badge mb-4">
            <Leaf className="w-3.5 h-3.5" />
            Product Features
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">
            Everything your kitchen <span className="gradient-text">should do</span>
          </h2>
          <p className="text-dark-400 text-lg max-w-2xl mx-auto">
            Cameras watch your food. Your watch tracks your body. AI does the rest. 
            Six intelligent modules that turn your kitchen into a self-running system.
          </p>
        </motion.div>

        {/* Feature Grid */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {features.map((feature, i) => (
            <motion.div key={i} variants={item} className="card-glow group">
              <div className="flex items-start justify-between mb-6">
                <div
                  className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center shadow-lg`}
                >
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <span
                  className={`text-xs font-medium px-2.5 py-1 rounded-full ${
                    feature.tag === 'Coming Soon'
                      ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                      : 'bg-white/5 text-dark-400 border border-white/10'
                  }`}
                >
                  {feature.tag}
                </span>
              </div>
              <h3 className="text-xl font-semibold mb-3 group-hover:text-culina-400 transition-colors">
                {feature.title}
              </h3>
              <p className="text-dark-400 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
