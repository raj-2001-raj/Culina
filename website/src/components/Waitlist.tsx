'use client';

import { useState, useEffect } from 'react';
import { track } from '@vercel/analytics';
import { gtagEvent } from '@/lib/gtag';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Check, Heart, ChevronLeft } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const TOTAL_STEPS = 5; // 4 questions + email

export default function Waitlist() {
  const { t, language } = useLanguage();
  const [step, setStep] = useState(1);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [position, setPosition] = useState(0);
  const [source, setSource] = useState('web');

  useEffect(() => {
    setPosition(Math.floor(Math.random() * 500) + 100);
    const params = new URLSearchParams(window.location.search);
    const utmSource = params.get('utm_source');
    const utmContent = params.get('utm_content');
    if (utmSource === 'qr_code' && utmContent) {
      setSource(`qr-${utmContent}`);
    } else {
      const src = params.get('src');
      if (src) setSource(src);
    }
  }, []);

  const questions = [t.waitlist.q1, t.waitlist.q2, t.waitlist.q3, t.waitlist.q4];

  const handleOptionSelect = (option: string) => {
    const newAnswers = { ...answers, [step]: option };
    setAnswers(newAnswers);
    track('Waitlist Question Answered', { step, question: questions[step - 1].question, answer: option, language });
    gtagEvent('waitlist_question_answered', { step, answer: option, language });
    setTimeout(() => setStep(step + 1), 300);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    track('Join Waitlist Clicked', { language, source });
    gtagEvent('join_waitlist_click', { language, source });

    try {
      await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email,
          answers: {
            q1: answers[1],
            q2: answers[2],
            q3: answers[3],
            q4: answers[4],
          },
          language,
          source,
          position,
        }),
      });
    } catch {
      // silently fail — user still gets success UX
    }

    track('Waitlist Submitted', { language, source, position: String(position) });
    gtagEvent('waitlist_submitted', { language, source });
    setSubmitted(true);
    setLoading(false);
  };

  const progressPct = ((step - 1) / TOTAL_STEPS) * 100;

  if (submitted) {
    return (
      <section id="waitlist" className="section-padding relative overflow-hidden">
        <div className="absolute inset-0 bg-radial-green" />
        <div className="absolute inset-0 bg-grid opacity-50" />
        <div className="relative container-tight mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            className="max-w-2xl mx-auto card !border-culina-500/20 text-center py-16"
          >
            <div className="w-20 h-20 rounded-3xl bg-culina-500 flex items-center justify-center mx-auto mb-6 shadow-[0_0_40px_rgba(34,197,94,0.3)]">
              <Check className="w-10 h-10 text-dark-950" />
            </div>
            <h2 className="text-3xl font-bold mb-4">{t.waitlist.success.title}</h2>
            <p className="text-dark-400 max-w-md mx-auto mb-6">{t.waitlist.success.message}</p>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-culina-500/10 border border-culina-500/20 text-culina-400 text-sm">
              <Check className="w-4 h-4" />
              Position #{position} {t.waitlist.success.position}
            </div>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section id="waitlist" className="section-padding relative overflow-hidden">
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
          <div className="card !border-culina-500/20">
            {/* Header */}
            <div className="text-center mb-8">
              <div className="w-16 h-16 rounded-2xl bg-culina-500 flex items-center justify-center mx-auto mb-6">
                <Heart className="w-8 h-8 text-dark-950" />
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold mb-3">
                {t.waitlist.title}{' '}
                <span className="gradient-text">{t.waitlist.titleAccent}</span>
              </h2>
              <p className="text-dark-400 text-sm max-w-md mx-auto">{t.waitlist.subtitle}</p>
            </div>

            {/* Progress bar */}
            <div className="mb-8">
              <div className="flex justify-between text-xs text-dark-500 mb-2">
                <span>
                  {t.waitlist.step} {Math.min(step, TOTAL_STEPS)} {t.waitlist.of} {TOTAL_STEPS}
                </span>
                <span>{Math.round(progressPct)}%</span>
              </div>
              <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-culina-500 to-emerald-400 rounded-full"
                  animate={{ width: `${progressPct}%` }}
                  transition={{ duration: 0.4 }}
                />
              </div>
            </div>

            {/* Question Steps */}
            <AnimatePresence mode="wait">
              {step <= 4 && (
                <motion.div
                  key={step}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -30 }}
                  transition={{ duration: 0.3 }}
                >
                  <p className="text-lg font-semibold text-center mb-6">
                    {questions[step - 1].question}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {questions[step - 1].options.map((option) => (
                      <button
                        key={option}
                        onClick={() => handleOptionSelect(option)}
                        className={`px-5 py-4 rounded-2xl text-sm font-medium text-left transition-all duration-200 border ${
                          answers[step] === option
                            ? 'bg-culina-500/20 border-culina-500/40 text-culina-300'
                            : 'bg-white/[0.03] border-white/10 text-dark-300 hover:text-white hover:border-white/25 hover:bg-white/[0.06]'
                        }`}
                      >
                        {answers[step] === option && (
                          <Check className="w-4 h-4 inline mr-2 text-culina-400" />
                        )}
                        {option}
                      </button>
                    ))}
                  </div>

                  {step > 1 && (
                    <button
                      onClick={() => setStep(step - 1)}
                      className="mt-4 flex items-center gap-1 text-sm text-dark-500 hover:text-dark-300 transition-colors"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      Back
                    </button>
                  )}
                </motion.div>
              )}

              {/* Email Step */}
              {step === 5 && (
                <motion.div
                  key="email"
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -30 }}
                  transition={{ duration: 0.3 }}
                >
                  <p className="text-xl font-semibold text-center mb-6">
                    {t.waitlist.emailStep.title}
                  </p>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <input
                      type="email"
                      placeholder={t.waitlist.emailStep.placeholder}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="input-field text-center"
                      required
                      autoFocus
                    />
                    <button
                      type="submit"
                      disabled={loading}
                      className="btn-primary w-full text-lg !py-5"
                    >
                      {loading ? '...' : t.waitlist.emailStep.submit}
                      {!loading && <ArrowRight className="w-5 h-5" />}
                    </button>
                    <p className="text-xs text-dark-600 text-center">
                      {t.waitlist.emailStep.privacy}
                    </p>
                  </form>

                  <button
                    onClick={() => setStep(4)}
                    className="mt-4 flex items-center gap-1 text-sm text-dark-500 hover:text-dark-300 transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    Back
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Answer summary dots */}
            <div className="flex justify-center gap-2 mt-8">
              {Array.from({ length: TOTAL_STEPS }).map((_, i) => (
                <div
                  key={i}
                  className={`w-2 h-2 rounded-full transition-all ${
                    i + 1 < step
                      ? 'bg-culina-500'
                      : i + 1 === step
                      ? 'bg-culina-500/50 w-4'
                      : 'bg-white/10'
                  }`}
                />
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
