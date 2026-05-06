'use client';

import { useState } from 'react';
import { track } from '@vercel/analytics';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Check,
  Heart,
  Users,
  Dumbbell,
  Leaf,
} from 'lucide-react';

const personas = [
  { id: 'busy', icon: Users, label: 'Busy Family' },
  { id: 'fitness', icon: Dumbbell, label: 'Fitness Goal' },
  { id: 'eco', icon: Leaf, label: 'Eco Warrior' },
];

export default function Waitlist() {
  const [email, setEmail] = useState('');
  const [persona, setPersona] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      track('Join Waitlist', { persona: persona || 'none' });
      setSubmitted(true);
    }
  };

  return (
    <section id="waitlist" className="section-padding relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-radial-green" />
      <div className="absolute inset-0 bg-grid opacity-50" />

      <div className="relative container-tight mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mx-auto"
        >
          {!submitted ? (
            <div className="card !border-culina-500/20 text-center">
              <div className="w-16 h-16 rounded-2xl bg-culina-500 flex items-center justify-center mx-auto mb-6">
                <Heart className="w-8 h-8 text-dark-950" />
              </div>

              <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                Join the <span className="gradient-text">Culina</span> Waitlist
              </h2>
              <p className="text-dark-400 mb-8 max-w-md mx-auto">
                Be among the first to experience the autonomous kitchen. Early members get 
                3 months of Premium free + priority access.
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <input
                  type="email"
                  placeholder="Your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="input-field text-center"
                  required
                />

                <div>
                  <p className="text-sm text-dark-400 mb-3">
                    What describes you best? (optional)
                  </p>
                  <div className="flex flex-wrap justify-center gap-2">
                    {personas.map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => setPersona(p.id)}
                        className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                          persona === p.id
                            ? 'bg-culina-500/20 border border-culina-500/40 text-culina-400'
                            : 'bg-white/5 border border-white/10 text-dark-400 hover:text-white hover:border-white/20'
                        }`}
                      >
                        <p.icon className="w-4 h-4" />
                        {p.label}
                      </button>
                    ))}
                  </div>
                </div>

                <button type="submit" className="btn-primary w-full text-lg !py-5">
                  Join the Waitlist
                  <ArrowRight className="w-5 h-5" />
                </button>

                <p className="text-xs text-dark-600">
                  No spam, ever. We&apos;ll only email you about Culina launches.
                </p>
              </form>
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
              className="card !border-culina-500/20 text-center py-16"
            >
              <div className="w-20 h-20 rounded-3xl bg-culina-500 flex items-center justify-center mx-auto mb-6 shadow-[0_0_40px_rgba(34,197,94,0.3)]">
                <Check className="w-10 h-10 text-dark-950" />
              </div>
              <h2 className="text-3xl font-bold mb-4">
                You&apos;re In! 🎉
              </h2>
              <p className="text-dark-400 max-w-md mx-auto mb-6">
                Welcome to the Culina family. We&apos;ll reach out as soon as early 
                access is ready. You&apos;ll get 3 months Premium free as an early adopter.
              </p>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-culina-500/10 border border-culina-500/20 text-culina-400 text-sm">
                <Check className="w-4 h-4" />
                Position #{Math.floor(Math.random() * 500) + 100} on the waitlist
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
