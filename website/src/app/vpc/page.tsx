'use client';

import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Users,
  Briefcase,
  Target,
  Frown,
  Smile,
  Package,
  ShieldCheck,
  TrendingUp,
  Camera,
  Brain,
  ShoppingCart,
  ChefHat,
  BarChart3,
  Sparkles,
  ArrowRight,
  Clock,
  DollarSign,
  Leaf,
  Heart,
  AlertTriangle,
  CheckCircle2,
} from 'lucide-react';

const customerJobs = [
  { text: 'Eat regular meals every day despite a packed schedule', icon: Clock },
  { text: 'Stay within grocery budget', icon: DollarSign },
  { text: 'Track calories intake and burn', icon: Heart },
  { text: 'Reward eco-friendly brands', icon: Leaf },
  { text: 'Minimize time spent on shopping, planning & cooking', icon: Clock },
  { text: 'Track home food inventory', icon: Package },
  { text: 'Avoid wasting food and money', icon: AlertTriangle },
  { text: 'Plan healthy meals', icon: Heart },
];

const pains = [
  { text: 'Budget overruns', detail: 'Grocery bills that spiral out of control every month' },
  { text: 'Wasted food & money', detail: 'Throwing away expired food you forgot about' },
  { text: 'Decision fatigue', detail: 'The daily stress of "what\'s for dinner?" every single evening' },
  { text: 'Chronic lack of free time', detail: 'Hours lost to planning, shopping, and cooking each week' },
  { text: 'Missing essential ingredients', detail: 'Realizing mid-recipe that you\'re out of something critical' },
];

const gains = [
  { text: 'Better nutrition balance', detail: 'Meals optimized for your health goals automatically' },
  { text: 'More free time', detail: 'Hours returned to your week when the kitchen runs itself' },
  { text: 'Personalized diet support', detail: 'No dietitian needed — AI adapts to your body' },
  { text: 'Less food waste', detail: 'Up to 40% reduction in wasted groceries' },
  { text: 'More budget control', detail: 'Stay within limits with smart price comparison' },
  { text: 'Manageable meal routine', detail: 'A frictionless autopilot for your kitchen' },
  { text: 'Reduced eco-guilt', detail: 'Tangible proof of your environmental impact' },
];

const products = [
  { name: 'Inventory Intelligence Engine', desc: 'Cameras track every item in your fridge, freezer & pantry', icon: Camera, color: 'from-blue-500 to-cyan-400' },
  { name: 'Meal Orchestration Engine', desc: 'AI plans weekly meals around what you have and what expires first', icon: ChefHat, color: 'from-amber-500 to-orange-400' },
  { name: 'Agentic Procurement Engine', desc: 'Auto-orders groceries at the best prices across retailers', icon: ShoppingCart, color: 'from-rose-500 to-pink-400' },
  { name: 'Personalized Nutrition LLM', desc: 'Large language model trained on nutrition science for your goals', icon: Brain, color: 'from-purple-500 to-violet-400' },
  { name: 'Cooking Assistance Layer', desc: 'Step-by-step guidance with smart substitutions', icon: Sparkles, color: 'from-emerald-500 to-green-400' },
];

const painRelievers = [
  { text: 'Full plan-shop-cook cycle on autopilot', detail: 'Just ONE weekly notification — your entire kitchen, handled' },
  { text: 'Removes human from the grocery aisle', detail: 'Zero impulse purchases, zero wasted trips' },
  { text: 'Expiration-aware AI uses items about to spoil first', detail: 'Never throw away forgotten food again' },
  { text: 'Tells you exactly what to cook with what you already have', detail: 'No more "we have nothing to eat" moments' },
];

const gainCreators = [
  { text: 'Reduces planning effort to zero', detail: 'From hours of planning to a single weekly glance' },
  { text: 'Maintains balanced diet automatically', detail: 'Nutrition goals hit without manual tracking' },
  { text: 'Prevents grocery overspending', detail: 'AI compares prices and waits for deals' },
  { text: 'Saves 5+ hours per week', detail: 'Time reclaimed from planning, shopping, and deciding' },
  { text: 'Daily environmental impact reports', detail: 'See your carbon savings and waste reduction' },
  { text: 'Automates personalized meal planning', detail: 'Meals designed for your taste, health, and budget' },
  { text: 'Automated nutrition analysis', detail: 'Macros, calories, and micronutrients — all tracked' },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08 } },
};

const itemAnim = {
  hidden: { opacity: 0, x: -20 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.4 } },
};

export default function VPCPage() {
  return (
    <main className="bg-dark-950 text-white min-h-screen">
      {/* Header */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <a href="/" className="flex items-center gap-2 text-dark-300 hover:text-white transition-colors">
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm font-medium">Back to Culina</span>
          </a>
          <span className="text-sm text-dark-500">Value Proposition Canvas</span>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-16 px-4 sm:px-6 lg:px-8 relative">
        <div className="absolute inset-0 bg-radial-green" />
        <div className="absolute inset-0 bg-grid opacity-30" />
        <div className="relative max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="badge mb-6"
          >
            <Target className="w-3.5 h-3.5" />
            Strategic Analysis
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight mb-6"
          >
            Value Proposition{' '}
            <span className="gradient-text">Canvas</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-dark-300 max-w-2xl mx-auto mb-4"
          >
            How Culina creates value for time &amp; budget constrained households —
            busy dual-income families, professionals, and students.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full glass"
          >
            <Users className="w-4 h-4 text-culina-400" />
            <span className="text-sm text-dark-200 font-medium">
              Customer Segment: Time &amp; Budget Constrained
            </span>
            <span className="text-dark-500 mx-1">|</span>
            <Briefcase className="w-4 h-4 text-purple-400" />
            <span className="text-sm text-dark-300">Families, Professionals, Students</span>
          </motion.div>
        </div>
      </section>

      {/* Canvas Layout */}
      <section className="px-4 sm:px-6 lg:px-8 pb-20">
        <div className="max-w-7xl mx-auto">
          {/* Visual flow indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-4 mb-12"
          >
            <div className="flex items-center gap-3 px-5 py-3 rounded-2xl bg-white/5 border border-white/10">
              <div className="w-3 h-3 rounded-full bg-gradient-to-r from-culina-400 to-emerald-400" />
              <span className="text-sm font-medium text-dark-300">Value Map</span>
            </div>
            <ArrowRight className="w-5 h-5 text-culina-500 animate-pulse" />
            <div className="flex items-center gap-3 px-5 py-3 rounded-2xl bg-white/5 border border-white/10">
              <div className="w-3 h-3 rounded-full bg-gradient-to-r from-blue-400 to-purple-400" />
              <span className="text-sm font-medium text-dark-300">Customer Profile</span>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* LEFT: Value Map */}
            <div className="space-y-8">
              <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-culina-500/20 flex items-center justify-center">
                    <Package className="w-5 h-5 text-culina-400" />
                  </div>
                  <h2 className="text-2xl font-bold">Products &amp; Services</h2>
                </div>
                <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }} className="space-y-3">
                  {products.map((p, i) => (
                    <motion.div key={i} variants={itemAnim} className="flex items-start gap-4 p-4 rounded-2xl bg-white/[0.03] border border-white/5 hover:bg-white/[0.06] hover:border-white/10 transition-all duration-300 group">
                      <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${p.color} flex items-center justify-center flex-shrink-0`}>
                        <p.icon className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-sm group-hover:text-culina-400 transition-colors">{p.name}</h4>
                        <p className="text-xs text-dark-400 mt-0.5">{p.desc}</p>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              </motion.div>

              {/* Pain Relievers */}
              <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/20 flex items-center justify-center">
                    <ShieldCheck className="w-5 h-5 text-blue-400" />
                  </div>
                  <h2 className="text-2xl font-bold">Pain Relievers</h2>
                </div>
                <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }} className="space-y-3">
                  {painRelievers.map((pr, i) => (
                    <motion.div key={i} variants={itemAnim} className="p-4 rounded-2xl bg-blue-500/5 border border-blue-500/10 hover:bg-blue-500/10 hover:border-blue-500/20 transition-all duration-300">
                      <div className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                        <div>
                          <h4 className="font-semibold text-sm text-blue-200">{pr.text}</h4>
                          <p className="text-xs text-dark-400 mt-1">{pr.detail}</p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              </motion.div>

              {/* Gain Creators */}
              <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/20 flex items-center justify-center">
                    <TrendingUp className="w-5 h-5 text-emerald-400" />
                  </div>
                  <h2 className="text-2xl font-bold">Gain Creators</h2>
                </div>
                <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }} className="space-y-3">
                  {gainCreators.map((gc, i) => (
                    <motion.div key={i} variants={itemAnim} className="p-4 rounded-2xl bg-emerald-500/5 border border-emerald-500/10 hover:bg-emerald-500/10 hover:border-emerald-500/20 transition-all duration-300">
                      <div className="flex items-start gap-3">
                        <TrendingUp className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                        <div>
                          <h4 className="font-semibold text-sm text-emerald-200">{gc.text}</h4>
                          <p className="text-xs text-dark-400 mt-1">{gc.detail}</p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              </motion.div>
            </div>

            {/* RIGHT: Customer Profile */}
            <div className="space-y-8">
              {/* Customer Jobs */}
              <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-purple-500/20 flex items-center justify-center">
                    <Briefcase className="w-5 h-5 text-purple-400" />
                  </div>
                  <h2 className="text-2xl font-bold">Customer Jobs</h2>
                </div>
                <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }} className="space-y-3">
                  {customerJobs.map((job, i) => (
                    <motion.div key={i} variants={itemAnim} className="flex items-center gap-3 p-4 rounded-2xl bg-purple-500/5 border border-purple-500/10 hover:bg-purple-500/10 hover:border-purple-500/20 transition-all duration-300">
                      <div className="w-8 h-8 rounded-lg bg-purple-500/20 flex items-center justify-center flex-shrink-0">
                        <job.icon className="w-4 h-4 text-purple-400" />
                      </div>
                      <span className="text-sm text-dark-200">{job.text}</span>
                    </motion.div>
                  ))}
                </motion.div>
              </motion.div>

              {/* Pains */}
              <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-red-500/20 flex items-center justify-center">
                    <Frown className="w-5 h-5 text-red-400" />
                  </div>
                  <h2 className="text-2xl font-bold">Pains</h2>
                </div>
                <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }} className="space-y-3">
                  {pains.map((pain, i) => (
                    <motion.div key={i} variants={itemAnim} className="p-4 rounded-2xl bg-red-500/5 border border-red-500/10 hover:bg-red-500/10 hover:border-red-500/20 transition-all duration-300">
                      <div className="flex items-start gap-3">
                        <div className="w-6 h-6 rounded-full bg-red-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <span className="text-red-400 text-xs font-bold">{i + 1}</span>
                        </div>
                        <div>
                          <h4 className="font-semibold text-sm text-red-200">{pain.text}</h4>
                          <p className="text-xs text-dark-400 mt-1">{pain.detail}</p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              </motion.div>

              {/* Gains */}
              <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/20 flex items-center justify-center">
                    <Smile className="w-5 h-5 text-amber-400" />
                  </div>
                  <h2 className="text-2xl font-bold">Gains</h2>
                </div>
                <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }} className="space-y-3">
                  {gains.map((gain, i) => (
                    <motion.div key={i} variants={itemAnim} className="p-4 rounded-2xl bg-amber-500/5 border border-amber-500/10 hover:bg-amber-500/10 hover:border-amber-500/20 transition-all duration-300">
                      <div className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
                        <div>
                          <h4 className="font-semibold text-sm text-amber-200">{gain.text}</h4>
                          <p className="text-xs text-dark-400 mt-1">{gain.detail}</p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              </motion.div>
            </div>
          </div>

          {/* Fit Indicator */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mt-16 text-center"
          >
            <div className="inline-flex flex-col items-center gap-4 p-8 rounded-3xl glass !border-culina-500/20">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-culina-500 flex items-center justify-center shadow-[0_0_30px_rgba(34,197,94,0.3)]">
                  <CheckCircle2 className="w-6 h-6 text-dark-950" />
                </div>
                <div className="text-left">
                  <h3 className="text-xl font-bold">Problem-Solution Fit</h3>
                  <p className="text-sm text-dark-400">Every pain is addressed. Every gain is delivered.</p>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-6 mt-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-red-400">5</div>
                  <div className="text-xs text-dark-400">Pains Relieved</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-amber-400">7</div>
                  <div className="text-xs text-dark-400">Gains Created</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-culina-400">5</div>
                  <div className="text-xs text-dark-400">Core Products</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mt-12 text-center"
          >
            <a href="/#waitlist" className="btn-primary text-lg !py-5 !px-10">
              Join the Waitlist
              <ArrowRight className="w-5 h-5" />
            </a>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-8 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <span className="text-sm text-dark-500">Culina — Value Proposition Canvas</span>
          <span className="text-xs text-dark-600">Based on Strategyzer&apos;s VPC Framework</span>
        </div>
      </footer>
    </main>
  );
}
