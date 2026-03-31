'use client';

import { motion } from 'framer-motion';
import {
  TrendingUp,
  Target,
  Globe2,
  Layers,
  Briefcase,
  PieChart,
  ArrowRight,
} from 'lucide-react';

export default function Investors() {
  return (
    <section id="investors" className="section-padding relative">
      <div className="absolute inset-0 bg-radial-green opacity-50" />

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
            <Briefcase className="w-3.5 h-3.5" />
            For Investors
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">
            The <span className="gradient-text">Venture Thesis</span>
          </h2>
          <p className="text-dark-400 text-lg max-w-3xl mx-auto">
            The company that becomes the default Food Decision Layer between households and grocery supply chains captures recurring SaaS revenue, high-frequency transaction economics, and data-network effects across one of the largest repeat-spend categories.
          </p>
        </motion.div>

        {/* Thesis Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {[
            {
              icon: Target,
              title: '€1.1T European Grocery',
              desc: 'We sit at the intersection of the €1.1 trillion European grocery market, the $11B meal kit market, and the $2.7B food waste management market.',
            },
            {
              icon: TrendingUp,
              title: 'Compounding Data Moat',
              desc: 'Every household builds a Proprietary Food Graph: observed inventory → consumption → orders → satisfaction → health. This compounds weekly and is incredibly hard to replicate.',
            },
            {
              icon: Layers,
              title: 'Multi-Revenue Stack',
              desc: 'B2C subscriptions, retailer commissions, CPG sponsored substitutions, and B2B analytics. Four revenue streams from one platform.',
            },
            {
              icon: Globe2,
              title: 'Italy Beachhead → Europe',
              desc: 'Starting with deep Esselunga integration in Italy, expanding to Carrefour (France), Tesco (UK), then pan-European coverage.',
            },
            {
              icon: PieChart,
              title: 'Strong Unit Economics',
              desc: 'Premium at €7.99/mo with high retention (kitchen is daily). Retailer commissions add 2-4% per basket. LTV:CAC ratio targets 5:1+.',
            },
            {
              icon: Briefcase,
              title: 'Platform Play',
              desc: 'Phase 4 opens Appliance APIs, smartwatch health integration (Apple Watch, Samsung, Garmin, Fitbit), and B2B health insurer/employer pipelines. From product to platform.',
            },
          ].map((card, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="card-glow"
            >
              <card.icon className="w-8 h-8 text-culina-400 mb-4" />
              <h3 className="text-lg font-semibold mb-2">{card.title}</h3>
              <p className="text-dark-400 text-sm leading-relaxed">{card.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Go-to-Market Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="card max-w-4xl mx-auto"
        >
          <h3 className="text-2xl font-bold mb-8 text-center">Go-to-Market Roadmap</h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                phase: 'Phase 1',
                title: 'Inventory + Waste Wedge',
                desc: 'Italy beachhead with Esselunga. "Save money by wasting less."',
                status: 'Current',
                color: 'culina',
              },
              {
                phase: 'Phase 2',
                title: 'Autonomous Planning',
                desc: 'Weekly meal orchestrator with one-tap baskets.',
                status: 'Q3 2026',
                color: 'blue',
              },
              {
                phase: 'Phase 3',
                title: 'Auto Procurement',
                desc: 'Rule-based auto-ordering. Multi-retailer expansion.',
                status: 'Q1 2027',
                color: 'amber',
              },
              {
                phase: 'Phase 4',
                title: 'Kitchen OS Platform',
                desc: 'Open APIs, wearable scanning, B2B health pipelines.',
                status: '2027+',
                color: 'purple',
              },
            ].map((phase, i) => (
              <div key={i} className="relative">
                <div
                  className={`w-full h-1 rounded-full mb-4 bg-${phase.color === 'culina' ? 'culina' : phase.color}-500/${
                    phase.color === 'culina' ? '50' : '30'
                  }`}
                  style={{
                    backgroundColor:
                      phase.color === 'culina'
                        ? 'rgba(34,197,94,0.5)'
                        : phase.color === 'blue'
                        ? 'rgba(59,130,246,0.3)'
                        : phase.color === 'amber'
                        ? 'rgba(245,158,11,0.3)'
                        : 'rgba(168,85,247,0.3)',
                  }}
                />
                <span
                  className="text-xs font-bold uppercase tracking-wider mb-1 block"
                  style={{
                    color:
                      phase.color === 'culina'
                        ? '#4ade80'
                        : phase.color === 'blue'
                        ? '#60a5fa'
                        : phase.color === 'amber'
                        ? '#fbbf24'
                        : '#c084fc',
                  }}
                >
                  {phase.phase}
                </span>
                <h4 className="font-semibold text-sm mb-1">{phase.title}</h4>
                <p className="text-xs text-dark-500">{phase.desc}</p>
                <span className="text-xs text-dark-600 mt-2 block">{phase.status}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center mt-12"
        >
          <a
            href="mailto:invest@culina.com"
            className="btn-primary text-lg"
          >
            Request Pitch Deck
            <ArrowRight className="w-5 h-5" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
