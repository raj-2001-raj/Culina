'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Play, Monitor, TrendingUp, TrendingDown, BarChart3, Activity,
  Calendar, Brain, Zap, Target, ArrowUpRight, ArrowDownRight,
  Flame, Droplets, Wheat, Dumbbell, PieChart,
} from 'lucide-react';

const tabs = [
  { id: 'overview', label: 'Overview', icon: Monitor },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  { id: 'nutrition', label: 'Nutrition', icon: Activity },
  { id: 'predictions', label: 'AI Predictions', icon: Brain },
];

function MiniBar({ data, color }: { data: number[]; color: string }) {
  const max = Math.max(...data);
  return (
    <div className="flex items-end gap-0.5 h-8">
      {data.map((v, i) => (
        <div key={i} className="flex-1 rounded-sm" style={{ height: `${(v / max) * 100}%`, backgroundColor: i === data.length - 1 ? color : `${color}40` }} />
      ))}
    </div>
  );
}

function Donut({ pct, color, label, value }: { pct: number; color: string; label: string; value: string }) {
  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative w-16 h-16">
        <svg viewBox="0 0 36 36" className="w-full h-full -rotate-90">
          <path d="M18 2.0845a15.9155 15.9155 0 010 31.831 15.9155 15.9155 0 010-31.831" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="3" />
          <path d="M18 2.0845a15.9155 15.9155 0 010 31.831 15.9155 15.9155 0 010-31.831" fill="none" stroke={color} strokeWidth="3" strokeDasharray={`${pct}, 100`} strokeLinecap="round" />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center"><span className="text-xs font-bold">{value}</span></div>
      </div>
      <span className="text-[10px] text-dark-500">{label}</span>
    </div>
  );
}

export default function ProductDemo() {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <section id="dashboard" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-radial-center" />
      <div className="relative container-wide mx-auto">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-12">
          <div className="badge mb-4"><Monitor className="w-3.5 h-3.5" />Live Dashboard</div>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">
            Your kitchen, <span className="gradient-text">fully intelligent</span>
          </h2>
          <p className="text-dark-400 text-lg max-w-2xl mx-auto">
            Real-time analytics, AI predictions, nutrition tracking, and cost optimization — one beautiful dashboard.
          </p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.2 }} className="max-w-6xl mx-auto">
          <div className="relative rounded-3xl overflow-hidden border border-white/10 bg-dark-900">
            {/* Chrome */}
            <div className="flex items-center gap-2 px-6 py-4 border-b border-white/5 bg-dark-900/80">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/60" />
                <div className="w-3 h-3 rounded-full bg-amber-500/60" />
                <div className="w-3 h-3 rounded-full bg-green-500/60" />
              </div>
              <div className="flex-1 mx-4">
                <div className="max-w-sm mx-auto px-4 py-1.5 rounded-lg bg-white/5 text-xs text-dark-400 text-center">
                  app.culina.com/dashboard
                </div>
              </div>
            </div>

            <div className="p-4 sm:p-6 bg-gradient-to-br from-dark-950 to-dark-900">
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-lg font-bold">Good morning, Rahul! 👋</h3>
                  <p className="text-xs text-dark-400">Kitchen intelligence · March 30, 2026</p>
                </div>
                <div className="px-3 py-1.5 rounded-lg bg-culina-500/10 text-culina-400 text-xs font-medium flex items-center gap-1.5">
                  <Zap className="w-3 h-3" /> AI Active
                </div>
              </div>

              {/* Tabs */}
              <div className="flex gap-1 p-1 rounded-xl bg-white/[0.03] border border-white/5 mb-6 overflow-x-auto">
                {tabs.map((t) => (
                  <button key={t.id} onClick={() => setActiveTab(t.id)} className={`flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-xs font-medium transition-all whitespace-nowrap ${activeTab === t.id ? 'bg-culina-500/20 text-culina-400 border border-culina-500/20' : 'text-dark-500 hover:text-dark-300'}`}>
                    <t.icon className="w-3.5 h-3.5" /> {t.label}
                  </button>
                ))}
              </div>

              {/* ====== OVERVIEW ====== */}
              {activeTab === 'overview' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                    {[
                      { label: 'Items Tracked', value: '47', change: '+3', up: true, icon: '📦', color: '#22c55e', spark: [12,18,15,22,28,35,47] },
                      { label: 'Expiring Soon', value: '3', change: '-2', up: false, icon: '⏰', color: '#f59e0b', spark: [8,6,9,5,7,5,3] },
                      { label: 'Money Saved', value: '€128', change: '+€23', up: true, icon: '💰', color: '#3b82f6', spark: [20,35,48,62,78,105,128] },
                      { label: 'Waste Prevention', value: '92%', change: '+4%', up: true, icon: '♻️', color: '#a855f7', spark: [72,78,80,85,88,88,92] },
                    ].map((s, i) => (
                      <div key={i} className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/5">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-lg">{s.icon}</span>
                          <span className={`text-[10px] font-medium flex items-center gap-0.5 ${s.up ? 'text-culina-400' : 'text-amber-400'}`}>
                            {s.up ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}{s.change}
                          </span>
                        </div>
                        <div className="text-xl font-bold">{s.value}</div>
                        <div className="text-[10px] text-dark-500 mb-2">{s.label}</div>
                        <MiniBar data={s.spark} color={s.color} />
                      </div>
                    ))}
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
                    <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/5">
                      <h4 className="font-semibold text-xs mb-3">⚠️ Use These First</h4>
                      {[
                        { item: '🥬 Spinach', exp: 'Tomorrow', pct: 95, u: 'high' },
                        { item: '🍅 Tomatoes (4)', exp: '2 days', pct: 65, u: 'medium' },
                        { item: '🥛 Oat Milk', exp: '3 days', pct: 40, u: 'low' },
                      ].map((x, i) => (
                        <div key={i} className="p-2.5 rounded-xl bg-white/[0.02] mb-2">
                          <div className="flex items-center justify-between mb-1.5">
                            <span className="text-xs font-medium">{x.item}</span>
                            <span className={`text-[10px] ${x.u === 'high' ? 'text-red-400' : x.u === 'medium' ? 'text-amber-400' : 'text-dark-400'}`}>{x.exp}</span>
                          </div>
                          <div className="h-1 rounded-full bg-white/5 overflow-hidden">
                            <div className={`h-full rounded-full ${x.u === 'high' ? 'bg-red-500' : x.u === 'medium' ? 'bg-amber-500' : 'bg-culina-500'}`} style={{ width: `${x.pct}%` }} />
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/5">
                      <h4 className="font-semibold text-xs mb-3">🍽️ Tonight&apos;s AI Pick</h4>
                      <div className="p-3 rounded-xl bg-culina-500/5 border border-culina-500/10">
                        <div className="text-sm font-semibold mb-1">Spinach &amp; Tomato Pesto Pasta</div>
                        <p className="text-[10px] text-dark-400 mb-2">Uses 2 expiring items · 25 min · 520 kcal</p>
                        <div className="flex gap-3 text-[10px] text-dark-500 mb-3">
                          <span>🥦 22g protein</span><span>🍞 65g carbs</span><span>🥑 18g fat</span>
                        </div>
                        <div className="flex gap-1.5">
                          <div className="h-1.5 flex-[22] rounded-full bg-blue-500" />
                          <div className="h-1.5 flex-[65] rounded-full bg-amber-500" />
                          <div className="h-1.5 flex-[18] rounded-full bg-rose-500" />
                        </div>
                      </div>
                      <button className="mt-2.5 w-full py-2 rounded-xl bg-culina-500/10 text-culina-400 text-xs font-medium hover:bg-culina-500/20 transition-colors flex items-center justify-center gap-1.5">
                        <Play className="w-3 h-3" /> Start Cooking Guide
                      </button>
                    </div>

                    <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/5">
                      <h4 className="font-semibold text-xs mb-3">💳 Weekly Budget</h4>
                      {[
                        { label: 'Groceries', amount: '€42', budget: '€60', pct: 70, cls: 'bg-culina-500' },
                        { label: 'Dining Out', amount: '€18', budget: '€30', pct: 62, cls: 'bg-blue-500' },
                        { label: 'Delivery', amount: '€6', budget: '€15', pct: 39, cls: 'bg-purple-500' },
                      ].map((b, i) => (
                        <div key={i} className="mb-2">
                          <div className="flex items-center justify-between text-[10px] mb-1">
                            <span className="text-dark-300">{b.label}</span>
                            <span className="text-dark-500">{b.amount}/{b.budget}</span>
                          </div>
                          <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
                            <div className={`h-full rounded-full ${b.cls}`} style={{ width: `${b.pct}%` }} />
                          </div>
                        </div>
                      ))}
                      <div className="mt-3 p-2.5 rounded-lg bg-culina-500/5 border border-culina-500/10 text-center">
                        <span className="text-[10px] text-culina-400">€23 under budget this week 🎉</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* ====== ANALYTICS ====== */}
              {activeTab === 'analytics' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
                    <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/5">
                      <div className="flex items-center justify-between mb-4">
                        <h4 className="font-semibold text-xs flex items-center gap-2"><TrendingDown className="w-3.5 h-3.5 text-culina-400" />Monthly Spending</h4>
                        <span className="text-[10px] text-culina-400 font-medium">-18% vs last month</span>
                      </div>
                      <div className="flex items-end gap-1 h-28">
                        {[{m:'Oct',v:320},{m:'Nov',v:285},{m:'Dec',v:340},{m:'Jan',v:290},{m:'Feb',v:245},{m:'Mar',v:198}].map((d, i) => (
                          <div key={i} className="flex-1 flex flex-col items-center gap-1">
                            <div className={`w-full rounded-t-md ${i === 5 ? 'bg-culina-500' : 'bg-culina-500/20'}`} style={{ height: `${(d.v / 340) * 100}%` }} />
                            <span className="text-[8px] text-dark-500">{d.m}</span>
                          </div>
                        ))}
                      </div>
                      <div className="mt-3 grid grid-cols-3 gap-2">
                        <div className="text-center p-2 rounded-lg bg-white/[0.02]"><div className="text-sm font-bold text-culina-400">€198</div><div className="text-[9px] text-dark-500">This Month</div></div>
                        <div className="text-center p-2 rounded-lg bg-white/[0.02]"><div className="text-sm font-bold">€280</div><div className="text-[9px] text-dark-500">Avg/Month</div></div>
                        <div className="text-center p-2 rounded-lg bg-white/[0.02]"><div className="text-sm font-bold text-culina-400">€82</div><div className="text-[9px] text-dark-500">Saved</div></div>
                      </div>
                    </div>

                    <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/5">
                      <div className="flex items-center justify-between mb-4">
                        <h4 className="font-semibold text-xs">♻️ Waste Prevention</h4>
                        <span className="text-[10px] text-culina-400 font-medium">92% this month</span>
                      </div>
                      <div className="flex items-center justify-center gap-6 py-4">
                        <Donut pct={92} color="#22c55e" label="Prevention" value="92%" />
                        <Donut pct={87} color="#3b82f6" label="Utilization" value="87%" />
                        <Donut pct={78} color="#a855f7" label="Efficiency" value="78%" />
                      </div>
                      <div className="grid grid-cols-2 gap-2 mt-2">
                        <div className="p-2.5 rounded-lg bg-culina-500/5 border border-culina-500/10 text-center"><div className="text-sm font-bold text-culina-400">2.3 kg</div><div className="text-[9px] text-dark-500">Waste Avoided</div></div>
                        <div className="p-2.5 rounded-lg bg-blue-500/5 border border-blue-500/10 text-center"><div className="text-sm font-bold text-blue-400">4.1 kg CO₂</div><div className="text-[9px] text-dark-500">Emissions Saved</div></div>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
                    <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/5">
                      <h4 className="font-semibold text-xs mb-3">📍 By Location</h4>
                      {[{l:'Fridge',n:18,p:38,c:'bg-blue-500'},{l:'Freezer',n:8,p:17,c:'bg-cyan-500'},{l:'Pantry',n:15,p:32,c:'bg-amber-500'},{l:'Counter',n:6,p:13,c:'bg-rose-500'}].map((x, i) => (
                        <div key={i} className="flex items-center gap-2 mb-2">
                          <div className={`w-2 h-2 rounded-full ${x.c}`} />
                          <span className="text-[10px] text-dark-300 flex-1">{x.l}</span>
                          <span className="text-[10px] text-dark-500">{x.n}</span>
                          <span className="text-[10px] font-medium w-8 text-right">{x.p}%</span>
                        </div>
                      ))}
                    </div>
                    <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/5">
                      <h4 className="font-semibold text-xs mb-3">🏷️ Categories</h4>
                      {[{c:'Dairy & Eggs',n:12,t:'+2'},{c:'Produce',n:10,t:'-1'},{c:'Proteins',n:8,t:'0'},{c:'Grains',n:7,t:'+1'},{c:'Condiments',n:6,t:'0'}].map((x, i) => (
                        <div key={i} className="flex items-center justify-between py-1.5">
                          <span className="text-[10px] text-dark-300">{x.c}</span>
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] font-medium">{x.n}</span>
                            <span className={`text-[9px] ${x.t.startsWith('+') ? 'text-culina-400' : x.t === '0' ? 'text-dark-500' : 'text-red-400'}`}>{x.t}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/5">
                      <h4 className="font-semibold text-xs mb-3">📅 Consumption Heatmap</h4>
                      <div className="grid grid-cols-7 gap-1">
                        {['M','T','W','T','F','S','S'].map((d, col) => (
                          <div key={col} className="text-center">
                            <div className="text-[8px] text-dark-500 mb-1">{d}</div>
                            {[3,6,8,4,9,7,5].map((v, row) => (
                              <div key={row} className="w-full aspect-square rounded-sm mb-0.5" style={{ backgroundColor: `rgba(34,197,94,${(v / 10) * (col === 4 ? 1 : 0.4 + (row % 3) * 0.2)})` }} />
                            ))}
                          </div>
                        ))}
                      </div>
                      <p className="text-[9px] text-dark-500 mt-2 text-center">Most cooking on Fridays 🍳</p>
                    </div>
                  </div>
                </div>
              )}

              {/* ====== NUTRITION ====== */}
              {activeTab === 'nutrition' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                    {[
                      { icon: Flame, label: 'Calories', value: '1,847', target: '2,000 kcal', pct: 92, color: '#f59e0b' },
                      { icon: Dumbbell, label: 'Protein', value: '98g', target: '120g', pct: 82, color: '#3b82f6' },
                      { icon: Wheat, label: 'Carbs', value: '215g', target: '250g', pct: 86, color: '#22c55e' },
                      { icon: Droplets, label: 'Fat', value: '62g', target: '70g', pct: 89, color: '#a855f7' },
                    ].map((m, i) => (
                      <div key={i} className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/5">
                        <div className="flex items-center gap-2 mb-3">
                          <m.icon className="w-4 h-4" style={{ color: m.color }} />
                          <span className="text-[10px] text-dark-500">{m.label}</span>
                        </div>
                        <div className="text-xl font-bold mb-0.5">{m.value}</div>
                        <div className="text-[9px] text-dark-500 mb-2">of {m.target}</div>
                        <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
                          <div className="h-full rounded-full" style={{ width: `${m.pct}%`, backgroundColor: m.color }} />
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
                    <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/5">
                      <h4 className="font-semibold text-xs mb-4 flex items-center gap-2">
                        <Activity className="w-3.5 h-3.5 text-culina-400" /> 7-Day Nutrition Score
                      </h4>
                      <div className="flex items-end gap-2 h-24">
                        {[{d:'Mon',s:85},{d:'Tue',s:78},{d:'Wed',s:92},{d:'Thu',s:88},{d:'Fri',s:74},{d:'Sat',s:68},{d:'Sun',s:91}].map((x, i) => (
                          <div key={i} className="flex-1 flex flex-col items-center gap-1">
                            <span className="text-[8px] text-dark-400">{x.s}%</span>
                            <div className={`w-full rounded-t-md ${x.s >= 85 ? 'bg-culina-500' : x.s >= 70 ? 'bg-amber-500' : 'bg-red-500'}`} style={{ height: `${x.s}%` }} />
                            <span className="text-[8px] text-dark-500">{x.d}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/5">
                      <h4 className="font-semibold text-xs mb-4 flex items-center gap-2">
                        <Target className="w-3.5 h-3.5 text-blue-400" /> Micronutrients
                      </h4>
                      {[
                        {n:'Vitamin C',p:145,c:'#f59e0b'},{n:'Iron',p:78,c:'#ef4444'},{n:'Calcium',p:92,c:'#3b82f6'},
                        {n:'Fiber',p:67,c:'#22c55e'},{n:'Vitamin D',p:45,c:'#a855f7'},{n:'Omega-3',p:58,c:'#06b6d4'},
                      ].map((x, i) => (
                        <div key={i} className="mb-2">
                          <div className="flex items-center justify-between text-[10px] mb-1">
                            <span className="text-dark-300">{x.n}</span>
                            <span className={`font-medium ${x.p >= 100 ? 'text-culina-400' : x.p >= 70 ? 'text-dark-300' : 'text-red-400'}`}>{x.p}% DV</span>
                          </div>
                          <div className="h-1 rounded-full bg-white/5 overflow-hidden">
                            <div className="h-full rounded-full" style={{ width: `${Math.min(x.p, 100)}%`, backgroundColor: x.c }} />
                          </div>
                        </div>
                      ))}
                      <div className="mt-3 p-2 rounded-lg bg-amber-500/5 border border-amber-500/10">
                        <p className="text-[9px] text-amber-200">💡 Add salmon this week for Vitamin D &amp; Omega-3</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* ====== AI PREDICTIONS ====== */}
              {activeTab === 'predictions' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
                    <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/5">
                      <h4 className="font-semibold text-xs mb-4 flex items-center gap-2">
                        <Brain className="w-3.5 h-3.5 text-purple-400" /> Consumption Forecast
                      </h4>
                      {[
                        { item: '🥛 Milk', cur: '1.2L', out: '3 days', conf: 94 },
                        { item: '🥚 Eggs', cur: '4 left', out: '5 days', conf: 87 },
                        { item: '🍞 Bread', cur: '6 slices', out: '2 days', conf: 91 },
                        { item: '🧀 Cheese', cur: '200g', out: '8 days', conf: 72 },
                        { item: '🍎 Apples', cur: '3 left', out: '4 days', conf: 68 },
                      ].map((x, i) => (
                        <div key={i} className="p-2.5 rounded-xl bg-white/[0.02] flex items-center gap-3 mb-2">
                          <span className="text-lg">{x.item.split(' ')[0]}</span>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-medium truncate">{x.item.split(' ').slice(1).join(' ')}</span>
                              <span className="text-[9px] text-dark-500">{x.cur}</span>
                            </div>
                            <div className="flex items-center justify-between mt-0.5">
                              <span className="text-[9px] text-amber-400">~{x.out}</span>
                              <span className="text-[9px] text-culina-400">{x.conf}% conf.</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/5">
                      <h4 className="font-semibold text-xs mb-4 flex items-center gap-2">
                        <Zap className="w-3.5 h-3.5 text-amber-400" /> Smart Predictions
                      </h4>
                      {[
                        { icon: Calendar, c: '#22c55e', title: 'Next Grocery Run', text: "You will need groceries by Wednesday. Estimated cost: €34-42" },
                        { icon: TrendingUp, c: '#a855f7', title: 'Monthly Savings', text: 'Projecting €156 savings — 22% more than last month' },
                        { icon: PieChart, c: '#f59e0b', title: 'Waste Risk', text: 'Cook spinach and tomatoes by tomorrow to save €4.50' },
                        { icon: Activity, c: '#3b82f6', title: 'Health Insight', text: 'Protein 15% below target. Add chicken or lentils tomorrow' },
                      ].map((p, i) => (
                        <div key={i} className="p-3 rounded-xl border mb-2" style={{ background: `linear-gradient(to right, ${p.c}0D, transparent)`, borderColor: `${p.c}1A` }}>
                          <div className="flex items-center gap-2 mb-1">
                            <p.icon className="w-3.5 h-3.5" style={{ color: p.c }} />
                            <span className="text-xs font-medium">{p.title}</span>
                          </div>
                          <p className="text-[10px] text-dark-400">{p.text}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="p-4 rounded-2xl border border-white/5" style={{ background: 'linear-gradient(to right, rgba(34,197,94,0.03), rgba(168,85,247,0.03), rgba(59,130,246,0.03))' }}>
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-semibold text-xs">🧠 AI Model Performance</h4>
                      <span className="text-[10px] text-culina-400">847 data points</span>
                    </div>
                    <div className="grid grid-cols-4 gap-3">
                      {[{m:'Item Recognition',s:'96.2%'},{m:'Expiry Prediction',s:'91.8%'},{m:'Meal Preference',s:'88.5%'},{m:'Order Timing',s:'93.1%'}].map((x, i) => (
                        <div key={i} className="text-center">
                          <div className="text-lg font-bold text-culina-400">{x.s}</div>
                          <div className="text-[9px] text-dark-500">{x.m}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
