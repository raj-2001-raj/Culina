'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Watch, Heart, Flame, Moon, Footprints, Activity, 
  Zap, ArrowRight, Check, ChevronRight, Bluetooth,
  TrendingUp, TrendingDown, Dumbbell, Brain, Apple,
  Smartphone, RefreshCw, Shield, Target, Sparkles,
} from 'lucide-react';

const watches = [
  {
    id: 'apple',
    name: 'Apple Watch',
    icon: '⌚',
    brand: 'Apple',
    models: ['Ultra 2', 'Series 10', 'SE 2'],
    color: '#a78bfa',
    features: ['HealthKit Sync', 'Auto Sleep', 'Workout Detection', 'Heart Rate Zones'],
    connected: true,
  },
  {
    id: 'samsung',
    name: 'Galaxy Watch',
    icon: '⌚',
    brand: 'Samsung',
    models: ['Ultra', 'Watch 7', 'Watch FE'],
    color: '#60a5fa',
    features: ['Samsung Health', 'Body Composition', 'Sleep Coaching', 'HR Monitoring'],
    connected: false,
  },
  {
    id: 'garmin',
    name: 'Garmin',
    icon: '⌚',
    brand: 'Garmin',
    models: ['Venu 3', 'Forerunner 265', 'Fenix 8'],
    color: '#34d399',
    features: ['Garmin Connect', 'Body Battery', 'Training Load', 'Recovery Time'],
    connected: false,
  },
  {
    id: 'fitbit',
    name: 'Fitbit',
    icon: '⌚',
    brand: 'Fitbit',
    models: ['Sense 2', 'Versa 4', 'Charge 6'],
    color: '#fb923c',
    features: ['Fitbit Premium', 'Stress Score', 'SpO2', 'Skin Temperature'],
    connected: false,
  },
];

const healthMetrics = [
  {
    id: 'calories',
    icon: Flame,
    label: 'Calories Burned',
    value: '2,340',
    unit: 'kcal',
    target: '2,500 kcal',
    pct: 94,
    color: '#f59e0b',
    change: '+180 vs yesterday',
    changeUp: true,
    insight: 'High burn day — Culina added +200 kcal to dinner plan',
  },
  {
    id: 'heart',
    icon: Heart,
    label: 'Avg Heart Rate',
    value: '72',
    unit: 'bpm',
    target: '60-80 bpm',
    pct: 85,
    color: '#ef4444',
    change: 'Healthy range ✓',
    changeUp: true,
    insight: 'Resting HR optimal — no dietary adjustment needed',
  },
  {
    id: 'sleep',
    icon: Moon,
    label: 'Sleep Quality',
    value: '7.2',
    unit: 'hrs',
    target: '7-9 hrs',
    pct: 82,
    color: '#8b5cf6',
    change: '85% quality score',
    changeUp: true,
    insight: 'Light sleep detected — magnesium-rich dinner suggested',
  },
  {
    id: 'steps',
    icon: Footprints,
    label: 'Steps Today',
    value: '8,742',
    unit: 'steps',
    target: '10,000',
    pct: 87,
    color: '#22c55e',
    change: '1,258 to goal',
    changeUp: false,
    insight: 'On track — moderate dinner calories recommended',
  },
];

const aiAdaptations = [
  {
    trigger: '🔥 High calorie burn (2,340 kcal)',
    action: 'Increased dinner portion: 650 kcal → 820 kcal',
    detail: 'Added extra chicken breast and brown rice to tonight\'s meal plan',
    icon: Flame,
    color: '#f59e0b',
  },
  {
    trigger: '😴 Light sleep phase detected',
    action: 'Added magnesium-rich foods to dinner',
    detail: 'Suggested spinach & banana smoothie + dark chocolate for better sleep',
    icon: Moon,
    color: '#8b5cf6',
  },
  {
    trigger: '💪 Post-workout window detected',
    action: 'High-protein snack alert sent at 6:30 PM',
    detail: 'Greek yogurt + banana from your fridge — 28g protein recovery window',
    icon: Dumbbell,
    color: '#3b82f6',
  },
  {
    trigger: '❤️ Elevated resting HR this week',
    action: 'Reduced sodium in meal suggestions',
    detail: 'Swapped processed snacks for fresh fruits in your weekly plan',
    icon: Heart,
    color: '#ef4444',
  },
];

const weeklyHealthData = [
  { day: 'Mon', calories: 2100, sleep: 7.5, steps: 9200, hr: 68 },
  { day: 'Tue', calories: 2450, sleep: 6.8, steps: 11000, hr: 74 },
  { day: 'Wed', calories: 1980, sleep: 8.1, steps: 7500, hr: 65 },
  { day: 'Thu', calories: 2340, sleep: 7.2, steps: 8742, hr: 72 },
  { day: 'Fri', calories: 0, sleep: 0, steps: 0, hr: 0 },
  { day: 'Sat', calories: 0, sleep: 0, steps: 0, hr: 0 },
  { day: 'Sun', calories: 0, sleep: 0, steps: 0, hr: 0 },
];

export default function WearableIntegration() {
  const [activeWatch, setActiveWatch] = useState('apple');
  const [showAdaptations, setShowAdaptations] = useState(false);
  const maxCal = Math.max(...weeklyHealthData.map(d => d.calories));

  return (
    <section id="wearable" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-radial-center" />
      <div className="relative container-wide mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="badge mb-4">
            <Watch className="w-3.5 h-3.5" />
            Wearable Integration
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">
            Your body tells Culina <span className="gradient-text">what to cook</span>
          </h2>
          <p className="text-dark-400 text-lg max-w-2xl mx-auto">
            Connect your smartwatch. Culina reads your calories burned, heart rate, sleep quality, 
            and activity level — then adapts your meals in real-time for perfect nutrition.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="max-w-6xl mx-auto"
        >
          {/* Watch Selector */}
          <div className="flex flex-wrap justify-center gap-3 mb-8">
            {watches.map((w) => (
              <button
                key={w.id}
                onClick={() => setActiveWatch(w.id)}
                className={`flex items-center gap-3 px-5 py-3 rounded-2xl border transition-all ${
                  activeWatch === w.id
                    ? 'border-culina-500/40 bg-culina-500/5'
                    : 'border-white/5 bg-white/[0.02] hover:border-white/10'
                }`}
              >
                <span className="text-2xl">{w.icon}</span>
                <div className="text-left">
                  <div className="text-sm font-semibold">{w.name}</div>
                  <div className="text-[10px] text-dark-400">{w.models.join(' · ')}</div>
                </div>
                {w.connected && (
                  <span className="ml-2 px-2 py-0.5 rounded-full bg-culina-500/10 text-culina-400 text-[9px] font-bold">
                    CONNECTED
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* Connected Watch Features */}
          {watches.filter(w => w.id === activeWatch).map(w => (
            <div key={w.id} className="mb-8">
              <div className="flex flex-wrap justify-center gap-2 mb-2">
                {w.features.map((f) => (
                  <span key={f} className="px-3 py-1 rounded-full bg-white/[0.03] border border-white/5 text-[10px] text-dark-300">
                    {f}
                  </span>
                ))}
              </div>
              {!w.connected && (
                <div className="text-center mt-4">
                  <button className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-culina-500/10 text-culina-400 text-sm font-medium hover:bg-culina-500/20 transition-all">
                    <Bluetooth className="w-4 h-4" /> Connect {w.brand} Watch
                  </button>
                </div>
              )}
            </div>
          ))}

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {/* Left: Real-Time Health Metrics */}
            <div className="lg:col-span-2 space-y-4">
              {/* Metric Cards */}
              <div className="grid grid-cols-2 gap-3">
                {healthMetrics.map((m) => (
                  <div key={m.id} className="p-4 rounded-2xl bg-white/[0.03] border border-white/5 hover:border-white/10 transition-all">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${m.color}15` }}>
                          <m.icon className="w-4 h-4" style={{ color: m.color }} />
                        </div>
                        <span className="text-[10px] text-dark-400">{m.label}</span>
                      </div>
                      {m.changeUp ? (
                        <TrendingUp className="w-3.5 h-3.5 text-culina-400" />
                      ) : (
                        <TrendingDown className="w-3.5 h-3.5 text-amber-400" />
                      )}
                    </div>
                    <div className="flex items-baseline gap-1.5 mb-1">
                      <span className="text-2xl font-bold">{m.value}</span>
                      <span className="text-xs text-dark-500">{m.unit}</span>
                    </div>
                    <div className="text-[9px] text-dark-500 mb-2">Target: {m.target}</div>
                    <div className="h-1.5 rounded-full bg-white/5 overflow-hidden mb-2">
                      <div
                        className="h-full rounded-full transition-all duration-700"
                        style={{ width: `${m.pct}%`, backgroundColor: m.color }}
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-[9px] text-dark-400">{m.change}</span>
                      <span className="text-[9px] font-medium" style={{ color: m.color }}>{m.pct}%</span>
                    </div>
                    {/* AI Insight */}
                    <div className="mt-2 p-2 rounded-lg" style={{ backgroundColor: `${m.color}08`, border: `1px solid ${m.color}15` }}>
                      <div className="flex items-start gap-1.5">
                        <Brain className="w-3 h-3 mt-0.5 shrink-0" style={{ color: m.color }} />
                        <span className="text-[9px] text-dark-300">{m.insight}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Weekly Trend */}
              <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/5">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="font-semibold text-sm flex items-center gap-2">
                    <Activity className="w-4 h-4 text-culina-400" /> Weekly Activity vs Meal Adjustment
                  </h4>
                  <span className="text-[10px] text-dark-500">This week</span>
                </div>
                <div className="flex items-end gap-2 h-32">
                  {weeklyHealthData.map((d, i) => (
                    <div key={i} className="flex-1 flex flex-col items-center gap-1">
                      {d.calories > 0 ? (
                        <>
                          <span className="text-[8px] text-dark-400">{d.calories}</span>
                          <div className="w-full relative">
                            {/* Calories bar */}
                            <div
                              className="w-full rounded-t-md bg-amber-500/80"
                              style={{ height: `${(d.calories / 2500) * 100}px` }}
                            />
                            {/* Steps overlay bar */}
                            <div
                              className="w-full rounded-t-md bg-culina-500/40 mt-0.5"
                              style={{ height: `${(d.steps / 12000) * 40}px` }}
                            />
                          </div>
                        </>
                      ) : (
                        <div className="w-full h-16 rounded-md border border-dashed border-white/5 flex items-center justify-center">
                          <span className="text-[7px] text-dark-600">-</span>
                        </div>
                      )}
                      <span className={`text-[8px] ${i === 3 ? 'text-culina-400 font-bold' : 'text-dark-500'}`}>{d.day}</span>
                    </div>
                  ))}
                </div>
                <div className="flex items-center justify-center gap-6 mt-3">
                  <div className="flex items-center gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-sm bg-amber-500/80" />
                    <span className="text-[9px] text-dark-400">Calories Burned</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-sm bg-culina-500/40" />
                    <span className="text-[9px] text-dark-400">Steps</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: AI Adaptations */}
            <div className="space-y-4">
              {/* How It Works Mini */}
              <div className="p-4 rounded-2xl bg-gradient-to-br from-culina-500/5 to-purple-500/5 border border-culina-500/10">
                <h4 className="font-semibold text-sm mb-3 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-culina-400" /> How It Works
                </h4>
                <div className="space-y-3">
                  {[
                    { step: '1', text: 'Watch sends health data to Culina in real-time', icon: Watch },
                    { step: '2', text: 'AI analyzes calories, sleep, heart rate & activity', icon: Brain },
                    { step: '3', text: 'Meal plan auto-adjusts portions & nutrients', icon: Target },
                    { step: '4', text: 'You get perfectly optimized meals — automatically', icon: Sparkles },
                  ].map((s) => (
                    <div key={s.step} className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-culina-500/20 flex items-center justify-center shrink-0">
                        <span className="text-[10px] font-bold text-culina-400">{s.step}</span>
                      </div>
                      <span className="text-[11px] text-dark-300 leading-relaxed">{s.text}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Live AI Adaptations */}
              <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/5">
                <h4 className="font-semibold text-sm mb-3 flex items-center gap-2">
                  <Zap className="w-4 h-4 text-amber-400" /> Live AI Meal Adaptations
                </h4>
                <div className="space-y-2">
                  {aiAdaptations.map((a, i) => (
                    <div
                      key={i}
                      className="p-3 rounded-xl border"
                      style={{
                        background: `linear-gradient(to right, ${a.color}0D, transparent)`,
                        borderColor: `${a.color}1A`,
                      }}
                    >
                      <div className="flex items-center gap-2 mb-1">
                        <a.icon className="w-3.5 h-3.5" style={{ color: a.color }} />
                        <span className="text-[10px] text-dark-400">{a.trigger}</span>
                      </div>
                      <div className="text-xs font-medium mb-0.5">{a.action}</div>
                      <p className="text-[9px] text-dark-500">{a.detail}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Today's Adaptive Summary */}
              <div className="p-4 rounded-2xl border border-culina-500/10" style={{ background: 'linear-gradient(135deg, rgba(34,197,94,0.05), rgba(139,92,246,0.05))' }}>
                <h4 className="font-semibold text-sm mb-3">🎯 Today&apos;s Adaptive Summary</h4>
                <div className="space-y-2">
                  {[
                    { label: 'Target Intake', original: '2,000 kcal', adapted: '2,170 kcal', reason: 'Active day +170' },
                    { label: 'Protein Boost', original: '120g', adapted: '140g', reason: 'Post-workout recovery' },
                    { label: 'Dinner Portion', original: 'Regular', adapted: 'Large (+20%)', reason: 'High calorie deficit' },
                    { label: 'Sleep Foods', original: 'None', adapted: 'Added', reason: 'Light sleep detected' },
                  ].map((row, i) => (
                    <div key={i} className="flex items-center justify-between py-1.5">
                      <div>
                        <div className="text-[10px] text-dark-300">{row.label}</div>
                        <div className="text-[8px] text-dark-500">{row.reason}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-[9px] text-dark-500 line-through">{row.original}</div>
                        <div className="text-[10px] font-medium text-culina-400">{row.adapted}</div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-3 p-2 rounded-lg bg-culina-500/5 border border-culina-500/10 text-center">
                  <span className="text-[10px] text-culina-400">⚡ All meal adjustments applied automatically</span>
                </div>
              </div>

              {/* Privacy Note */}
              <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 flex items-start gap-2">
                <Shield className="w-4 h-4 text-dark-500 shrink-0 mt-0.5" />
                <div>
                  <div className="text-[10px] font-medium text-dark-300">Privacy First</div>
                  <p className="text-[9px] text-dark-500">Health data is encrypted end-to-end and processed on-device. Only aggregated insights are used for meal planning. You control what data to share.</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
