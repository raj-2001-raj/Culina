'use client';

import { motion } from 'framer-motion';
import { track } from '@vercel/analytics';
import {
  Check,
  X,
  Crown,
  Users,
  Sparkles,
} from 'lucide-react';

const plans = [
  {
    name: 'Free',
    price: '€0',
    period: '/month',
    description: 'Get started with basic kitchen tracking',
    features: [
      { text: 'Manual inventory tracking', included: true },
      { text: 'Expiry date alerts', included: true },
      { text: 'Basic recipes (limited)', included: true },
      { text: 'Single location (fridge only)', included: true },
      { text: 'AI meal planning', included: false },
      { text: 'Auto-ordering', included: false },
      { text: 'Nutrition LLM', included: false },
      { text: 'Multi-user household', included: false },
    ],
    cta: 'Start Free',
    popular: false,
    gradient: '',
  },
  {
    name: 'Premium',
    price: '€7.99',
    period: '/month',
    description: 'The full autonomous kitchen experience',
    features: [
      { text: 'Everything in Free', included: true },
      { text: 'Multi-location tracking', included: true },
      { text: 'AI camera recognition', included: true },
      { text: 'Personalized Nutrition LLM', included: true },
      { text: 'Weekly meal orchestration', included: true },
      { text: 'Auto-ordering (when available)', included: true },
      { text: 'Waste & savings reports', included: true },
      { text: 'Priority support', included: true },
    ],
    cta: 'Join Waitlist',
    popular: true,
    gradient: 'from-culina-500 to-emerald-400',
  },
  {
    name: 'Family',
    price: '€12.99',
    period: '/month',
    description: 'For the whole household, caregivers included',
    features: [
      { text: 'Everything in Premium', included: true },
      { text: 'Up to 6 household members', included: true },
      { text: 'Individual dietary profiles', included: true },
      { text: 'Caregiver access mode', included: true },
      { text: 'Kids-safe meal plans', included: true },
      { text: 'Shared shopping lists', included: true },
      { text: 'Guest meal planning', included: true },
      { text: 'Dedicated family support', included: true },
    ],
    cta: 'Join Waitlist',
    popular: false,
    gradient: '',
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="section-padding relative">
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
            <Crown className="w-3.5 h-3.5" />
            Pricing
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">
            Simple, <span className="gradient-text">transparent</span> pricing
          </h2>
          <p className="text-dark-400 text-lg max-w-2xl mx-auto">
            Start free, upgrade when you&apos;re ready for the full autonomous kitchen experience.
          </p>
        </motion.div>

        {/* Plans */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {plans.map((plan, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`relative rounded-3xl p-8 transition-all duration-500 ${
                plan.popular
                  ? 'bg-white/[0.08] border-2 border-culina-500/40 shadow-[0_0_60px_rgba(34,197,94,0.1)]'
                  : 'glass'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="px-4 py-1.5 bg-culina-500 text-dark-950 text-xs font-bold rounded-full flex items-center gap-1">
                    <Sparkles className="w-3 h-3" />
                    Most Popular
                  </span>
                </div>
              )}

              <div className="mb-8">
                <div className="flex items-center gap-2 mb-3">
                  {plan.name === 'Family' ? (
                    <Users className="w-5 h-5 text-purple-400" />
                  ) : plan.popular ? (
                    <Crown className="w-5 h-5 text-culina-400" />
                  ) : null}
                  <h3 className="text-xl font-bold">{plan.name}</h3>
                </div>
                <div className="flex items-baseline gap-1 mb-2">
                  <span className="text-4xl font-extrabold">{plan.price}</span>
                  <span className="text-dark-400">{plan.period}</span>
                </div>
                <p className="text-sm text-dark-400">{plan.description}</p>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feat, j) => (
                  <li key={j} className="flex items-center gap-3">
                    {feat.included ? (
                      <Check className="w-4 h-4 text-culina-400 flex-shrink-0" />
                    ) : (
                      <X className="w-4 h-4 text-dark-600 flex-shrink-0" />
                    )}
                    <span
                      className={`text-sm ${
                        feat.included ? 'text-dark-200' : 'text-dark-600'
                      }`}
                    >
                      {feat.text}
                    </span>
                  </li>
                ))}
              </ul>

              <a
                href="#waitlist"
                onClick={() => track('Clicked Pricing CTA', { plan: plan.name })}
                className={`w-full text-center ${
                  plan.popular ? 'btn-primary' : 'btn-secondary'
                }`}
              >
                {plan.cta}
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
