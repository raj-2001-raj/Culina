'use client';

import { motion } from 'framer-motion';
import {
  Brain,
  Users,
  Heart,
  Target,
} from 'lucide-react';

const personas = [
  {
    icon: Users,
    title: 'Time & Budget Starved',
    subtitle: 'Busy families & professionals',
    headline: 'Stop Stressing Over Dinner. Start Saving Money.',
    description:
      'Culina automates your meal planning and grocery shopping to perfectly match your busy schedule and your strict budget.',
    painPoints: [
      'Daily "what\'s for dinner?" stress',
      'Accidental grocery overspending',
      'Chronic lack of free time',
    ],
    gains: [
      'Hours saved on meal planning weekly',
      'Budget strictly enforced automatically',
      'Frictionless meal routine on autopilot',
    ],
    gradient: 'from-blue-500 to-cyan-400',
    color: 'blue',
  },
  {
    icon: Heart,
    title: 'Macro Manager',
    subtitle: 'Fitness enthusiasts & health-goal users',
    headline: 'Stop Counting Calories. Start Hitting Your Macros.',
    description:
      'Culina automatically designs meals from your kitchen that perfectly match your daily nutrition goals, so you never have to log another ingredient.',
    painPoints: [
      'Tedious manual food weighing & logging',
      'Frustrating macro puzzle at end of day',
      'Repetitive, boring diet meals',
    ],
    gains: [
      'Effortless dietary adherence',
      'Meals auto-designed to hit targets',
      'Variety without the math',
    ],
    gradient: 'from-rose-500 to-pink-400',
    color: 'rose',
  },
  {
    icon: Target,
    title: 'Eco Warrior',
    subtitle: 'Environmentally conscious households',
    headline: 'Stop Wasting Food. Start Cooking Sustainably.',
    description:
      'Culina tracks your groceries and generates "use-first" recipes before items expire, helping you build a zero-waste kitchen effortlessly.',
    painPoints: [
      'Guilt of throwing away spoiled food',
      'No visibility into fridge/pantry contents',
      'Lack of tangible impact measurement',
    ],
    gains: [
      'Zero-waste kitchen ecosystem',
      'Weekly carbon & waste reports',
      'Peace of mind: all food eaten',
    ],
    gradient: 'from-emerald-500 to-green-400',
    color: 'emerald',
  },
];

export default function ValuePropositions() {
  return (
    <section className="section-padding relative">
      <div className="container-wide mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="badge mb-4">
            <Brain className="w-3.5 h-3.5" />
            Who It&apos;s For
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">
            Built for <span className="gradient-text">everyone</span> who eats
          </h2>
          <p className="text-dark-400 text-lg max-w-2xl mx-auto">
            Whether you&apos;re optimizing for budget, fitness, or the planet — Culina 
            adapts to your unique goals and transforms your kitchen experience.
          </p>
        </motion.div>

        {/* Persona Cards */}
        <div className="space-y-8">
          {personas.map((persona, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="card relative overflow-hidden"
            >
              <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${persona.gradient}`} />

              <div className="flex flex-col lg:flex-row gap-8">
                {/* Left: Identity */}
                <div className="lg:w-1/3">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${persona.gradient} flex items-center justify-center mb-4`}>
                    <persona.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold mb-1">{persona.title}</h3>
                  <p className="text-dark-400 text-sm mb-4">{persona.subtitle}</p>
                  <div className="p-4 rounded-xl bg-white/[0.03] border border-white/5">
                    <p className="text-lg font-semibold mb-2">{persona.headline}</p>
                    <p className="text-sm text-dark-400">{persona.description}</p>
                  </div>
                </div>

                {/* Right: Pain & Gain */}
                <div className="lg:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="p-5 rounded-2xl bg-red-500/5 border border-red-500/10">
                    <h4 className="text-sm font-bold text-red-400 uppercase tracking-wider mb-3">
                      😫 Pain Points
                    </h4>
                    <ul className="space-y-2">
                      {persona.painPoints.map((pain, j) => (
                        <li key={j} className="flex items-start gap-2 text-sm text-dark-300">
                          <span className="text-red-400 mt-0.5">✕</span>
                          {pain}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-5 rounded-2xl bg-culina-500/5 border border-culina-500/10">
                    <h4 className="text-sm font-bold text-culina-400 uppercase tracking-wider mb-3">
                      ✨ Culina Gains
                    </h4>
                    <ul className="space-y-2">
                      {persona.gains.map((gain, j) => (
                        <li key={j} className="flex items-start gap-2 text-sm text-dark-300">
                          <span className="text-culina-400 mt-0.5">✓</span>
                          {gain}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
