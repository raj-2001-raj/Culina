'use client';

import { motion } from 'framer-motion';
import {
  ScanBarcode,
  Brain,
  ShoppingCart,
  ChefHat,
  Leaf,
  BarChart3,
} from 'lucide-react';

const features = [
  {
    icon: ScanBarcode,
    title: 'Inventory Intelligence',
    description:
      'Multi-location tracking across fridge, freezer, pantry & spice rack via barcode scanning, OCR, and voice input. Know exactly what you have, always.',
    gradient: 'from-culina-500 to-emerald-400',
    tag: 'Core',
  },
  {
    icon: Brain,
    title: 'Personalized Nutrition LLM',
    description:
      'An AI that remembers your taste preferences, medical constraints, dietary goals, and handles household conflict resolution. Meals everyone loves.',
    gradient: 'from-purple-500 to-indigo-400',
    tag: 'AI-Powered',
  },
  {
    icon: Leaf,
    title: 'Waste Prevention Engine',
    description:
      'Expiry timelines, spoilage probability tracking, "use-first" ingredient ranking, and waste-risk alerts tied to actionable meal suggestions.',
    gradient: 'from-amber-500 to-orange-400',
    tag: 'Sustainability',
  },
  {
    icon: ChefHat,
    title: 'Meal Orchestration',
    description:
      'Weekly meal optimizer balancing cost, nutrition, prep time, and current inventory. Adaptive replanning when plans change — late meetings, missing items.',
    gradient: 'from-rose-500 to-pink-400',
    tag: 'Planning',
  },
  {
    icon: ShoppingCart,
    title: 'Agentic Procurement',
    description:
      'Autonomous grocery ordering from local retailers. Smart substitutions, price comparison, and threshold-based auto-replenishment with full user control.',
    gradient: 'from-blue-500 to-cyan-400',
    tag: 'Coming Soon',
  },
  {
    icon: BarChart3,
    title: 'Insights & ROI Reports',
    description:
      'Weekly reports on money saved, food waste avoided, carbon footprint reduced, and nutritional adherence. See the tangible impact of smart eating.',
    gradient: 'from-teal-500 to-green-400',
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
            The Complete Kitchen <span className="gradient-text">Operating System</span>
          </h2>
          <p className="text-dark-400 text-lg max-w-2xl mx-auto">
            Six intelligent modules working together to transform your kitchen from 
            a source of stress into a self-driving system.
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
