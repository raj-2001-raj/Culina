'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ShoppingCart, Calendar, Clock, TrendingDown, Package,
  MapPin, Truck, DollarSign, Shield, Bell, Home,
  ChevronDown, Check, AlertTriangle, Zap, Star,
  ArrowRight, BarChart3, CircleDollarSign,
} from 'lucide-react';

const priorityCategories = [
  {
    id: 'super-essential',
    label: 'Super Essential',
    color: '#ef4444',
    bgClass: 'bg-red-500/10 border-red-500/20',
    textClass: 'text-red-400',
    desc: 'Must have in 1-2 days — auto-orders immediately',
    icon: AlertTriangle,
    items: [
      { name: 'Milk (2L)', need: 'Tomorrow', best: 'FreshDirect', price: '$3.49', saved: '$0.80' },
      { name: 'Bread (Whole Wheat)', need: 'Tomorrow', best: 'Instacart', price: '$2.99', saved: '$0.50' },
      { name: 'Eggs (12-pack)', need: '2 days', best: 'Walmart+', price: '$3.29', saved: '$1.20' },
    ],
  },
  {
    id: 'essential',
    label: 'Essential',
    color: '#f59e0b',
    bgClass: 'bg-amber-500/10 border-amber-500/20',
    textClass: 'text-amber-400',
    desc: 'Needed within 3-5 days — batches with other orders',
    icon: Package,
    items: [
      { name: 'Chicken Breast (1kg)', need: '4 days', best: 'Amazon Fresh', price: '$8.99', saved: '$2.10' },
      { name: 'Rice (Basmati 2kg)', need: '5 days', best: 'Walmart+', price: '$4.49', saved: '$1.50' },
      { name: 'Olive Oil (500ml)', need: '5 days', best: 'Costco', price: '$6.99', saved: '$3.00' },
    ],
  },
  {
    id: 'future',
    label: 'Future Need',
    color: '#3b82f6',
    bgClass: 'bg-blue-500/10 border-blue-500/20',
    textClass: 'text-blue-400',
    desc: 'Needed in 1-2 weeks — waits for best deals',
    icon: Clock,
    items: [
      { name: 'Pasta (Penne 500g)', need: '10 days', best: 'Amazon Fresh', price: '$1.79', saved: '$0.40' },
      { name: 'Canned Tomatoes (4x)', need: '12 days', best: 'Costco', price: '$3.99', saved: '$2.00' },
      { name: 'Laundry Detergent', need: '14 days', best: 'Amazon', price: '$11.99', saved: '$4.50' },
    ],
  },
];

const weekSchedule = [
  { day: 'Mon', home: true, slot: '10am-12pm', orders: 2 },
  { day: 'Tue', home: false, slot: '-', orders: 0 },
  { day: 'Wed', home: true, slot: '2pm-4pm', orders: 1 },
  { day: 'Thu', home: true, slot: '10am-12pm', orders: 3 },
  { day: 'Fri', home: false, slot: '-', orders: 0 },
  { day: 'Sat', home: true, slot: '9am-11am', orders: 2 },
  { day: 'Sun', home: true, slot: '11am-1pm', orders: 0 },
];

const retailers = [
  { name: 'Amazon Fresh', logo: '🛒', minOrder: '$35', delivery: 'Free', speed: '2hr' },
  { name: 'Walmart+', logo: '🏪', minOrder: '$35', delivery: 'Free', speed: 'Same day' },
  { name: 'Instacart', logo: '🚗', minOrder: '$10', delivery: '$3.99', speed: '1hr' },
  { name: 'Costco', logo: '🏬', minOrder: '$75', delivery: 'Free', speed: 'Next day' },
  { name: 'FreshDirect', logo: '🥬', minOrder: '$30', delivery: '$5.99', speed: '2hr' },
];

export default function SmartOrder() {
  const [activePriority, setActivePriority] = useState('super-essential');
  const [showCalendar, setShowCalendar] = useState(false);

  const totalSaved = priorityCategories.flatMap((c) => c.items).reduce((sum, item) => sum + parseFloat(item.saved.replace('$', '')), 0);

  return (
    <section id="smart-order" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-radial-center" />
      <div className="relative container-wide mx-auto">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-12">
          <div className="badge mb-4"><ShoppingCart className="w-3.5 h-3.5" />Smart Auto-Order</div>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">
            Groceries that <span className="gradient-text">order themselves</span>
          </h2>
          <p className="text-dark-400 text-lg max-w-2xl mx-auto">
            AI compares prices across retailers, waits for the best deals, checks your calendar, and delivers only when you are home.
          </p>
        </motion.div>

        {/* Top Stats */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.1 }} className="grid grid-cols-2 lg:grid-cols-4 gap-3 max-w-4xl mx-auto mb-10">
          {[
            { icon: CircleDollarSign, label: 'Saved This Month', value: `$${totalSaved.toFixed(2)}`, color: 'text-culina-400' },
            { icon: Truck, label: 'Delivery Cost', value: '$0.00', color: 'text-culina-400' },
            { icon: BarChart3, label: 'Price Comparisons', value: '5 stores', color: 'text-blue-400' },
            { icon: Calendar, label: 'Next Delivery', value: 'Thu 10am', color: 'text-amber-400' },
          ].map((s, i) => (
            <div key={i} className="p-4 rounded-2xl bg-white/[0.03] border border-white/5 text-center">
              <s.icon className={`w-5 h-5 mx-auto mb-2 ${s.color}`} />
              <div className="text-lg font-bold">{s.value}</div>
              <div className="text-[10px] text-dark-500">{s.label}</div>
            </div>
          ))}
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.2 }} className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {/* Left: Priority Ordering */}
            <div className="lg:col-span-2 space-y-4">
              {/* Priority Tabs */}
              <div className="flex gap-2 p-1 rounded-xl bg-white/[0.03] border border-white/5 overflow-x-auto">
                {priorityCategories.map((cat) => (
                  <button key={cat.id} onClick={() => setActivePriority(cat.id)} className={`flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-xs font-medium transition-all whitespace-nowrap ${activePriority === cat.id ? `${cat.bgClass} ${cat.textClass} border` : 'text-dark-500 hover:text-dark-300'}`}>
                    <cat.icon className="w-3.5 h-3.5" /> {cat.label}
                  </button>
                ))}
              </div>

              {/* Active Category Items */}
              {priorityCategories.filter((c) => c.id === activePriority).map((cat) => (
                <div key={cat.id} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-semibold text-sm">{cat.label} Items</h4>
                      <p className="text-[10px] text-dark-500">{cat.desc}</p>
                    </div>
                    <span className={`text-[10px] font-medium ${cat.textClass}`}>{cat.items.length} items</span>
                  </div>

                  {cat.items.map((item, i) => (
                    <div key={i} className="p-4 rounded-xl bg-white/[0.02] border border-white/5 hover:border-white/10 transition-all">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-3">
                          <div className={`w-2 h-2 rounded-full`} style={{ backgroundColor: cat.color }} />
                          <span className="font-medium text-sm">{item.name}</span>
                        </div>
                        <span className="text-xs text-dark-400">Need by: {item.need}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className="flex items-center gap-1.5">
                            <MapPin className="w-3 h-3 text-dark-500" />
                            <span className="text-[10px] text-dark-300">{item.best}</span>
                            <span className="text-[9px] px-1.5 py-0.5 rounded bg-culina-500/10 text-culina-400">Best price</span>
                          </div>
                          <span className="text-sm font-bold">{item.price}</span>
                        </div>
                        <span className="text-[10px] text-culina-400 font-medium">Save {item.saved}</span>
                      </div>
                    </div>
                  ))}

                  {/* Batch Optimization */}
                  <div className="p-3 rounded-xl bg-culina-500/5 border border-culina-500/10">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Zap className="w-4 h-4 text-culina-400" />
                        <div>
                          <span className="text-xs font-medium text-culina-400">Smart Batch</span>
                          <p className="text-[9px] text-dark-400">
                            {cat.id === 'super-essential' ? 'Ordering from 2 stores to minimize cost — combined delivery free!' : cat.id === 'essential' ? 'Waiting to batch with Thursday delivery — saves $5.99 delivery fee' : 'Watching for price drops — will alert you on deals'}
                          </p>
                        </div>
                      </div>
                      <DollarSign className="w-4 h-4 text-culina-400" />
                    </div>
                  </div>
                </div>
              ))}

              {/* Retailer Comparison */}
              <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5">
                <h4 className="font-semibold text-sm mb-3 flex items-center gap-2">
                  <TrendingDown className="w-4 h-4 text-culina-400" /> Price Comparison Across Retailers
                </h4>
                <div className="overflow-x-auto">
                  <div className="flex gap-2 min-w-max">
                    {retailers.map((r, i) => (
                      <div key={i} className={`p-3 rounded-xl border flex-1 min-w-[140px] ${i === 0 ? 'border-culina-500/20 bg-culina-500/5' : 'border-white/5 bg-white/[0.02]'}`}>
                        {i === 0 && <div className="text-[8px] font-bold text-culina-400 uppercase mb-1">Lowest Overall</div>}
                        <div className="text-lg mb-1">{r.logo}</div>
                        <div className="text-xs font-medium mb-1">{r.name}</div>
                        <div className="space-y-0.5 text-[9px] text-dark-400">
                          <div>Min: {r.minOrder}</div>
                          <div>Delivery: {r.delivery}</div>
                          <div>Speed: {r.speed}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Calendar & Delivery */}
            <div className="space-y-4">
              {/* Calendar Integration */}
              <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/5">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-semibold text-sm flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-blue-400" /> Your Week
                  </h4>
                  <button onClick={() => setShowCalendar(!showCalendar)} className="text-[10px] text-culina-400 flex items-center gap-1">
                    {showCalendar ? 'Hide' : 'Show'} details <ChevronDown className={`w-3 h-3 transition-transform ${showCalendar ? 'rotate-180' : ''}`} />
                  </button>
                </div>
                <div className="space-y-1.5">
                  {weekSchedule.map((d, i) => (
                    <div key={i} className={`flex items-center gap-3 p-2 rounded-lg ${d.home ? 'bg-white/[0.02]' : 'bg-white/[0.01] opacity-40'}`}>
                      <span className="text-xs font-medium w-8">{d.day}</span>
                      <div className={`w-5 h-5 rounded-full flex items-center justify-center ${d.home ? 'bg-culina-500/20' : 'bg-white/5'}`}>
                        <Home className={`w-3 h-3 ${d.home ? 'text-culina-400' : 'text-dark-600'}`} />
                      </div>
                      <span className="text-[10px] text-dark-400 flex-1">
                        {d.home ? d.slot : 'Away'}
                      </span>
                      {d.orders > 0 && (
                        <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-culina-500/10 text-culina-400">
                          {d.orders} items
                        </span>
                      )}
                    </div>
                  ))}
                </div>
                {showCalendar && (
                  <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="mt-3 p-3 rounded-lg bg-blue-500/5 border border-blue-500/10">
                    <div className="flex items-center gap-2 mb-2">
                      <Bell className="w-3.5 h-3.5 text-blue-400" />
                      <span className="text-xs font-medium text-blue-400">Calendar Sync Active</span>
                    </div>
                    <p className="text-[10px] text-dark-400">
                      Connected to Google Calendar. Culina checks when you are home and schedules deliveries during your available windows.
                    </p>
                    <div className="mt-2 flex gap-2">
                      <span className="text-[9px] px-2 py-1 rounded bg-white/[0.03] text-dark-300">Google Calendar</span>
                      <span className="text-[9px] px-2 py-1 rounded bg-white/[0.03] text-dark-300">Apple Calendar</span>
                      <span className="text-[9px] px-2 py-1 rounded bg-white/[0.03] text-dark-300">Outlook</span>
                    </div>
                  </motion.div>
                )}
              </div>

              {/* Smart Delivery */}
              <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/5">
                <h4 className="font-semibold text-sm mb-3 flex items-center gap-2">
                  <Truck className="w-4 h-4 text-culina-400" /> Smart Delivery
                </h4>
                <div className="space-y-3">
                  <div className="p-3 rounded-xl bg-culina-500/5 border border-culina-500/10">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-medium">Next Delivery</span>
                      <span className="text-[10px] text-culina-400">Thursday</span>
                    </div>
                    <div className="text-[10px] text-dark-400">10:00 AM - 12:00 PM · You are home</div>
                    <div className="flex items-center gap-1.5 mt-2">
                      <Check className="w-3 h-3 text-culina-400" />
                      <span className="text-[9px] text-dark-300">3 items from Amazon Fresh + 2 from Walmart</span>
                    </div>
                    <div className="flex items-center gap-1.5 mt-1">
                      <Check className="w-3 h-3 text-culina-400" />
                      <span className="text-[9px] text-dark-300">$0.00 delivery — free delivery on both</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="text-[10px] text-dark-500 font-medium uppercase tracking-wider">Optimization Rules</div>
                    {[
                      { rule: 'Deliver only when home', active: true },
                      { rule: 'Batch orders to save on delivery', active: true },
                      { rule: 'Always pick cheapest retailer', active: true },
                      { rule: 'Wait for deals on non-urgent items', active: true },
                      { rule: 'Notify before auto-ordering', active: true },
                    ].map((r, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <div className={`w-4 h-4 rounded flex items-center justify-center ${r.active ? 'bg-culina-500/20' : 'bg-white/5'}`}>
                          {r.active && <Check className="w-2.5 h-2.5 text-culina-400" />}
                        </div>
                        <span className="text-[10px] text-dark-300">{r.rule}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Savings Summary */}
              <div className="p-4 rounded-2xl border border-culina-500/10" style={{ background: 'linear-gradient(135deg, rgba(34,197,94,0.05), rgba(59,130,246,0.05))' }}>
                <h4 className="font-semibold text-sm mb-3">💰 Monthly Savings Breakdown</h4>
                {[
                  { label: 'Price optimization', amount: '$42.30', pct: 45 },
                  { label: 'Delivery batching', amount: '$23.96', pct: 25 },
                  { label: 'Deal alerts used', amount: '$18.50', pct: 20 },
                  { label: 'Waste prevention', amount: '$9.40', pct: 10 },
                ].map((s, i) => (
                  <div key={i} className="mb-2">
                    <div className="flex items-center justify-between text-[10px] mb-1">
                      <span className="text-dark-300">{s.label}</span>
                      <span className="text-culina-400 font-medium">{s.amount}</span>
                    </div>
                    <div className="h-1 rounded-full bg-white/5 overflow-hidden">
                      <div className="h-full rounded-full bg-culina-500" style={{ width: `${s.pct}%` }} />
                    </div>
                  </div>
                ))}
                <div className="mt-3 pt-3 border-t border-white/5 flex items-center justify-between">
                  <span className="text-xs font-medium">Total Saved</span>
                  <span className="text-lg font-bold text-culina-400">$94.16</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
