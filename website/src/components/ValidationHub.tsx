'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Target, CheckCircle2, ChevronRight, Lightbulb, Activity, ArrowRight } from 'lucide-react';

const VPC_OVERVIEW = [
  {
    title: "Customer Job",
    content: "Feeding yourself or your family every day while managing budget, health, and schedule.",
    icon: Activity,
    color: "text-blue-400",
    bg: "bg-blue-500/10"
  },
  {
    title: "Customer Pain",
    content: "The daily stress of 'What's for dinner?', repetitive routines, food going to waste, and breaking the diet.",
    icon: Target,
    color: "text-red-400",
    bg: "bg-red-500/10"
  },
  {
    title: "Culina Gain",
    content: "A kitchen that automatically knows what you have, plans your meals perfectly to your macros, and orders what you need.",
    icon: Lightbulb,
    color: "text-culina-400",
    bg: "bg-culina-500/10"
  }
];

const QUESTIONS = [
  {
    id: 1,
    text: "How often do you struggle with deciding what to cook for dinner?",
    options: ["Every day", "A few times a week", "Rarely", "Never"]
  },
  {
    id: 2,
    text: "What is your biggest frustration in the kitchen right now?",
    options: ["Food going bad/waste", "Not hitting health goals", "Grocery shopping/budgeting", "Time spent planning"]
  },
  {
    id: 3,
    text: "If Culina could completely automate one task for you, what would it be?",
    options: ["Inventory tracking", "Meal discovery/recipes", "Grocery ordering", "Nutrition logging"]
  }
];

export default function ValidationHub() {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [isComplete, setIsComplete] = useState(false);
  const [isSurveyStarted, setIsSurveyStarted] = useState(false);

  const handleAnswer = (answer: string) => {
    setAnswers(prev => ({ ...prev, [currentStep]: answer }));
    if (currentStep < QUESTIONS.length - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      setIsComplete(true);
    }
  };

  return (
    <section id="validation-hub" className="section-padding relative bg-dark-900 border-y border-white/5">
      <div className="absolute inset-0 bg-culina-500/5 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-culina-900/20 via-transparent to-transparent" />
      
      <div className="container-wide mx-auto relative z-10">
        {!isSurveyStarted ? (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center"
          >
            <div className="badge mb-4 mx-auto">
              <Target className="w-3.5 h-3.5" />
              The Culina Method
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold mb-6">
              Our Value Proposition
            </h2>
            <p className="text-dark-400 text-lg mb-12">
              We started with a simple observation: managing a kitchen is a full-time job. 
              Here is how we turn your daily friction into effortless automation.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 text-left">
              {VPC_OVERVIEW.map((item, idx) => (
                <div key={idx} className="card bg-dark-950 border border-white/5 hover:border-white/10 transition-colors">
                  <div className={`w-12 h-12 rounded-xl ${item.bg} flex items-center justify-center mb-4`}>
                    <item.icon className={`w-6 h-6 ${item.color}`} />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                  <p className="text-dark-400 text-sm leading-relaxed">{item.content}</p>
                </div>
              ))}
            </div>

            <div className="card border border-culina-500/20 bg-culina-950/30 p-8">
              <h3 className="text-2xl font-bold mb-4">Are we building the right thing?</h3>
              <p className="text-dark-300 mb-6">Take our quick 3-question survey to help us validate these assumptions and shape the future of Culina.</p>
              <button 
                onClick={() => setIsSurveyStarted(true)}
                className="btn-primary mx-auto"
              >
                Give Feedback
                <ArrowRight className="w-4 h-4 ml-2" />
              </button>
            </div>
          </motion.div>
        ) : (
          <div className="max-w-2xl mx-auto">
            <AnimatePresence mode="wait">
              {!isComplete ? (
                <motion.div
                  key="question"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="card bg-dark-950 border border-white/10"
                >
                  <div className="text-sm font-medium text-culina-400 mb-6 flex items-center gap-2">
                    <div className="px-2 py-1 rounded bg-culina-500/10">
                      Question {currentStep + 1} of {QUESTIONS.length}
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold mb-8">
                    {QUESTIONS[currentStep].text}
                  </h3>
                  <div className="space-y-3">
                    {QUESTIONS[currentStep].options.map((option, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleAnswer(option)}
                        className="w-full text-left p-4 rounded-xl border border-white/5 hover:border-culina-500/50 hover:bg-culina-500/5 transition-all group flex items-center justify-between"
                      >
                        <span className="text-dark-200 group-hover:text-white transition-colors">{option}</span>
                        <ChevronRight className="w-5 h-5 text-dark-500 group-hover:text-culina-400 transition-colors" />
                      </button>
                    ))}
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="card bg-dark-950 border border-culina-500/20 text-center py-16"
                >
                  <div className="w-20 h-20 rounded-full bg-culina-500/20 flex items-center justify-center mx-auto mb-6">
                    <CheckCircle2 className="w-10 h-10 text-culina-400" />
                  </div>
                  <h3 className="text-3xl font-bold mb-4">Thank you!</h3>
                  <p className="text-dark-400 text-lg mb-8">
                    Your feedback goes directly to our product team. 
                  </p>
                  <button 
                    onClick={() => {
                      setIsSurveyStarted(false);
                      setIsComplete(false);
                      setCurrentStep(0);
                    }}
                    className="btn-secondary mx-auto"
                  >
                    Back to Overview
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}
      </div>
    </section>
  );
}
