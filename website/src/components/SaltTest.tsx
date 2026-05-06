'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  ClipboardList,
  Clock,
  DollarSign,
  Leaf,
  Heart,
  ShoppingCart,
  Brain,
  Sparkles,
  BarChart3,
} from 'lucide-react';

interface Answer {
  [questionId: string]: string | string[];
}

const questions = [
  {
    id: 'time_cooking',
    section: 'Your Kitchen Habits',
    question: 'How much time do you spend weekly on meal planning, grocery shopping, and cooking combined?',
    type: 'single' as const,
    icon: Clock,
    options: [
      'Less than 3 hours',
      '3–5 hours',
      '5–8 hours',
      '8–12 hours',
      'More than 12 hours',
    ],
  },
  {
    id: 'biggest_frustration',
    section: 'Your Kitchen Habits',
    question: 'What frustrates you most about managing meals at home?',
    type: 'multi' as const,
    icon: ClipboardList,
    options: [
      'Deciding what to cook every day',
      'Going to the grocery store frequently',
      'Food going bad before I use it',
      'Spending too much on groceries',
      'Not eating as healthy as I want',
      'Balancing dietary needs of multiple people',
      'Nothing — I enjoy the process',
    ],
    maxSelect: 3,
    instruction: 'Select up to 3',
  },
  {
    id: 'food_waste',
    section: 'Food & Money',
    question: 'How often do you throw away food because it expired or went bad?',
    type: 'single' as const,
    icon: Leaf,
    options: [
      'Almost never',
      'Once a month',
      'A few times a month',
      'Weekly',
      'Multiple times a week',
    ],
  },
  {
    id: 'grocery_budget',
    section: 'Food & Money',
    question: 'Do you typically stay within your intended grocery budget?',
    type: 'single' as const,
    icon: DollarSign,
    options: [
      'Yes, always',
      'Most of the time',
      'About half the time',
      'Rarely',
      'I don\'t set a budget',
    ],
  },
  {
    id: 'health_tracking',
    section: 'Health & Nutrition',
    question: 'How do you currently track your nutrition or dietary goals?',
    type: 'single' as const,
    icon: Heart,
    options: [
      'I use an app (MyFitnessPal, etc.)',
      'I roughly track in my head',
      'I follow a set meal plan',
      'I don\'t track at all',
      'I\'d like to, but it\'s too tedious',
    ],
  },
  {
    id: 'auto_interest',
    section: 'The Culina Concept',
    question: 'Imagine an AI that sees what\'s in your fridge via cameras, knows your health from your smartwatch, and automatically plans meals + orders groceries. How interested are you?',
    type: 'single' as const,
    icon: Brain,
    options: [
      'Extremely interested — I\'d sign up today',
      'Very interested — I\'d want to try it',
      'Somewhat interested — I\'d need to learn more',
      'Slightly interested — it sounds unusual',
      'Not interested at all',
    ],
  },
  {
    id: 'most_valuable_feature',
    section: 'The Culina Concept',
    question: 'Which Culina feature would be most valuable to you personally?',
    type: 'single' as const,
    icon: Sparkles,
    options: [
      'Camera-based inventory tracking (never forget what\'s in your fridge)',
      'AI meal planning based on what you already have',
      'Automatic grocery ordering at the best prices',
      'Nutrition optimization synced with my smartwatch',
      'Food waste reduction with expiry alerts & use-first recipes',
      'Weekly spending & health analytics dashboard',
    ],
  },
  {
    id: 'price_willing',
    section: 'Willingness to Pay',
    question: 'How much would you be willing to pay monthly for a service like Culina?',
    type: 'single' as const,
    icon: ShoppingCart,
    options: [
      'Free only — I wouldn\'t pay',
      'Up to €3/month',
      'Up to €5/month',
      'Up to €8/month',
      'Up to €13/month',
      'More than €13/month if it truly saves me time & money',
    ],
  },
  {
    id: 'concern',
    section: 'Willingness to Pay',
    question: 'What would be your biggest concern about using Culina?',
    type: 'single' as const,
    icon: BarChart3,
    options: [
      'Privacy — cameras in my kitchen feel invasive',
      'Trust — I\'d worry the AI makes poor food choices',
      'Cost — I\'m not sure the savings justify the price',
      'Complexity — setting it up sounds hard',
      'Commitment — I might not use it consistently',
      'No concerns — this sounds great',
    ],
  },
];

export default function SaltTest() {
  const [started, setStarted] = useState(false);
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<Answer>({});
  const [completed, setCompleted] = useState(false);

  const q = questions[currentQ];
  const progress = ((currentQ + 1) / questions.length) * 100;

  const handleSingle = (option: string) => {
    setAnswers({ ...answers, [q.id]: option });
  };

  const handleMulti = (option: string) => {
    const current = (answers[q.id] as string[]) || [];
    const maxSelect = q.type === 'multi' ? (q.maxSelect || 3) : 1;
    if (current.includes(option)) {
      setAnswers({ ...answers, [q.id]: current.filter((o) => o !== option) });
    } else if (current.length < maxSelect) {
      setAnswers({ ...answers, [q.id]: [...current, option] });
    }
  };

  const canProceed = () => {
    const answer = answers[q.id];
    if (!answer) return false;
    if (Array.isArray(answer)) return answer.length > 0;
    return true;
  };

  const next = () => {
    if (currentQ < questions.length - 1) {
      setCurrentQ(currentQ + 1);
    } else {
      setCompleted(true);
    }
  };

  const prev = () => {
    if (currentQ > 0) {
      setCurrentQ(currentQ - 1);
    }
  };

  if (!started) {
    return (
      <section id="salt-test" className="section-padding relative overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-30" />
        <div className="relative max-w-2xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="badge mb-6">
              <ClipboardList className="w-3.5 h-3.5" />
              Quick Survey — 2 min
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Help us build the <span className="gradient-text">perfect</span> kitchen assistant
            </h2>
            <p className="text-dark-400 mb-8 max-w-lg mx-auto">
              Answer 9 quick questions about your kitchen habits. Your responses
              help us validate and shape Culina to solve real problems.
            </p>
            <button
              onClick={() => setStarted(true)}
              className="btn-primary text-lg !py-5 !px-10"
            >
              Start the Survey
              <ArrowRight className="w-5 h-5" />
            </button>
            <p className="text-xs text-dark-600 mt-4">
              Anonymous. No account needed. Takes about 2 minutes.
            </p>
          </motion.div>
        </div>
      </section>
    );
  }

  if (completed) {
    return (
      <section id="salt-test" className="section-padding relative overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-30" />
        <div className="relative max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="card !border-culina-500/20 text-center py-12"
          >
            <div className="w-20 h-20 rounded-3xl bg-culina-500 flex items-center justify-center mx-auto mb-6 shadow-[0_0_40px_rgba(34,197,94,0.3)]">
              <CheckCircle2 className="w-10 h-10 text-dark-950" />
            </div>
            <h2 className="text-3xl font-bold mb-4">Thank you!</h2>
            <p className="text-dark-400 max-w-md mx-auto mb-8">
              Your responses are incredibly valuable. They help us validate that
              Culina solves real problems for real people.
            </p>

            {/* Show personalized insight based on answers */}
            <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/5 max-w-md mx-auto mb-8 text-left">
              <h4 className="text-sm font-bold text-culina-400 uppercase tracking-wider mb-3">
                Based on your responses
              </h4>
              {answers.auto_interest === 'Extremely interested — I\'d sign up today' || answers.auto_interest === 'Very interested — I\'d want to try it' ? (
                <p className="text-sm text-dark-300">
                  You sound like an ideal early adopter! Join our waitlist below
                  to get priority access and 3 months of Premium free.
                </p>
              ) : answers.auto_interest === 'Not interested at all' ? (
                <p className="text-sm text-dark-300">
                  Thanks for your honesty! Your feedback helps us understand
                  what matters most to different people.
                </p>
              ) : (
                <p className="text-sm text-dark-300">
                  Culina might be a great fit for your kitchen. Join the waitlist
                  to be the first to try it when we launch.
                </p>
              )}
            </div>

            <a href="#waitlist" className="btn-primary">
              Join the Waitlist
              <ArrowRight className="w-5 h-5" />
            </a>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section id="salt-test" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-30" />
      <div className="relative max-w-2xl mx-auto">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-dark-400 font-medium">
              {q.section}
            </span>
            <span className="text-xs text-dark-500">
              {currentQ + 1} of {questions.length}
            </span>
          </div>
          <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-culina-500 to-emerald-400 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </div>

        {/* Question */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentQ}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.3 }}
            className="card"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-culina-500/20 flex items-center justify-center">
                <q.icon className="w-5 h-5 text-culina-400" />
              </div>
              <span className="text-xs text-dark-500 font-medium uppercase tracking-wider">
                Question {currentQ + 1}
              </span>
            </div>

            <h3 className="text-xl sm:text-2xl font-bold mb-2 leading-snug">
              {q.question}
            </h3>

            {q.type === 'multi' && (
              <p className="text-sm text-dark-500 mb-6">{q.instruction}</p>
            )}
            {q.type === 'single' && <div className="mb-6" />}

            {/* Options */}
            <div className="space-y-3">
              {q.options.map((option, i) => {
                const isSelected = q.type === 'multi'
                  ? ((answers[q.id] as string[]) || []).includes(option)
                  : answers[q.id] === option;

                return (
                  <button
                    key={i}
                    onClick={() =>
                      q.type === 'multi' ? handleMulti(option) : handleSingle(option)
                    }
                    className={`w-full text-left p-4 rounded-2xl border transition-all duration-200 ${
                      isSelected
                        ? 'bg-culina-500/10 border-culina-500/40 text-white'
                        : 'bg-white/[0.02] border-white/10 text-dark-300 hover:bg-white/[0.05] hover:border-white/20 hover:text-white'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all ${
                          isSelected
                            ? 'border-culina-400 bg-culina-500'
                            : 'border-dark-500'
                        }`}
                      >
                        {isSelected && (
                          <div className="w-2 h-2 rounded-full bg-dark-950" />
                        )}
                      </div>
                      <span className="text-sm font-medium">{option}</span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-between mt-8 pt-6 border-t border-white/5">
              <button
                onClick={prev}
                disabled={currentQ === 0}
                className={`flex items-center gap-2 text-sm font-medium transition-colors ${
                  currentQ === 0
                    ? 'text-dark-600 cursor-not-allowed'
                    : 'text-dark-400 hover:text-white'
                }`}
              >
                <ArrowLeft className="w-4 h-4" />
                Back
              </button>

              <button
                onClick={next}
                disabled={!canProceed()}
                className={`flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold transition-all ${
                  canProceed()
                    ? 'bg-culina-500 hover:bg-culina-400 text-dark-950'
                    : 'bg-white/5 text-dark-600 cursor-not-allowed'
                }`}
              >
                {currentQ === questions.length - 1 ? 'Submit' : 'Next'}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
