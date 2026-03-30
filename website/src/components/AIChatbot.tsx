'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MessageCircle, X, Send, Bot, User, Sparkles,
  ChefHat, ShoppingCart, Lightbulb, Mic, Paperclip,
} from 'lucide-react';

interface Message {
  id: number;
  role: 'user' | 'bot';
  text: string;
  timestamp: Date;
}

const quickActions = [
  { icon: ChefHat, label: 'What should I cook?', prompt: 'What should I cook tonight with what I have in my fridge?' },
  { icon: ShoppingCart, label: 'Shopping list', prompt: 'Create a shopping list for this week based on my inventory and meal plan' },
  { icon: Lightbulb, label: 'Reduce waste', prompt: 'Which items are about to expire and how can I use them?' },
  { icon: Sparkles, label: 'Meal plan', prompt: 'Generate a healthy meal plan for the next 7 days using my current inventory' },
];

export default function AIChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 0,
      role: 'bot',
      text: "Hey Rahul! 👋 I'm **Culina AI** — your personal kitchen assistant.\n\nI can see everything in your fridge, pantry & freezer right now. I noticed **spinach expires tomorrow** and **tomatoes in 2 days** — want me to suggest a recipe?\n\nOr ask me anything about meals, shopping, nutrition, or Indian recipes! 🍛",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const sendMessage = async (text: string) => {
    if (!text.trim() || isTyping) return;

    const userMsg: Message = {
      id: Date.now(),
      role: 'user',
      text: text.trim(),
      timestamp: new Date(),
    };

    const updatedMessages = [...messages, userMsg];
    setMessages(updatedMessages);
    setInput('');
    setIsTyping(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: updatedMessages.slice(-10).map((m) => ({
            role: m.role,
            text: m.text,
          })),
        }),
      });

      const data = await res.json();

      const botMsg: Message = {
        id: Date.now() + 1,
        role: 'bot',
        text: data.response || "Sorry, I couldn't process that. Try again!",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botMsg]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          role: 'bot',
          text: "Oops! I'm having trouble connecting. Please try again in a moment. 🔄",
          timestamp: new Date(),
        },
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  const formatText = (text: string) => {
    return text
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\n/g, '<br/>');
  };

  return (
    <>
      {/* Floating Button */}
      <motion.button
        onClick={() => {
          setIsOpen(!isOpen);
          setTimeout(() => inputRef.current?.focus(), 100);
        }}
        className="fixed bottom-6 right-6 z-50 w-16 h-16 rounded-2xl bg-gradient-to-br from-culina-500 to-emerald-400 flex items-center justify-center shadow-[0_0_40px_rgba(34,197,94,0.3)] hover:shadow-[0_0_60px_rgba(34,197,94,0.4)] transition-all duration-300"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}>
              <X className="w-6 h-6 text-dark-950" />
            </motion.div>
          ) : (
            <motion.div key="open" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }}>
              <MessageCircle className="w-6 h-6 text-dark-950" />
            </motion.div>
          )}
        </AnimatePresence>
        {!isOpen && (
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full text-[10px] text-white flex items-center justify-center font-bold animate-pulse">
            1
          </span>
        )}
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-24 right-6 z-50 w-[420px] max-w-[calc(100vw-3rem)] h-[600px] max-h-[calc(100vh-8rem)] rounded-3xl overflow-hidden border border-white/10 shadow-2xl shadow-black/50 flex flex-col bg-dark-950"
          >
            {/* Header */}
            <div className="px-5 py-4 border-b border-white/5 bg-dark-900/80 backdrop-blur-xl flex items-center gap-3">
              <div className="relative">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-culina-500 to-emerald-400 flex items-center justify-center">
                  <Bot className="w-5 h-5 text-dark-950" />
                </div>
                <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-culina-400 rounded-full border-2 border-dark-900" />
              </div>
              <div className="flex-1">
                <h4 className="font-semibold text-sm">Culina AI</h4>
                <p className="text-xs text-culina-400">Online · Knows your kitchen</p>
              </div>
              <button onClick={() => setIsOpen(false)} className="p-2 rounded-xl hover:bg-white/5 transition-colors">
                <X className="w-4 h-4 text-dark-400" />
              </button>
            </div>

            {/* Messages */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-4 space-y-4 scrollbar-thin">
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex gap-2.5 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
                >
                  <div className={`w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 ${msg.role === 'bot' ? 'bg-culina-500/20 text-culina-400' : 'bg-blue-500/20 text-blue-400'}`}>
                    {msg.role === 'bot' ? <Bot className="w-3.5 h-3.5" /> : <User className="w-3.5 h-3.5" />}
                  </div>
                  <div className={`max-w-[80%] px-4 py-3 rounded-2xl text-sm leading-relaxed ${msg.role === 'bot' ? 'bg-white/[0.04] border border-white/5 text-dark-200' : 'bg-culina-500/20 border border-culina-500/20 text-white'}`}>
                    <div
                      className="whitespace-pre-wrap [&_strong]:text-white [&_strong]:font-semibold"
                      dangerouslySetInnerHTML={{ __html: formatText(msg.text) }}
                    />
                  </div>
                </motion.div>
              ))}

              {isTyping && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-2.5">
                  <div className="w-7 h-7 rounded-lg bg-culina-500/20 flex items-center justify-center">
                    <Bot className="w-3.5 h-3.5 text-culina-400" />
                  </div>
                  <div className="px-4 py-3 rounded-2xl bg-white/[0.04] border border-white/5">
                    <div className="flex gap-1.5 items-center">
                      <div className="w-2 h-2 rounded-full bg-culina-400 animate-bounce" style={{ animationDelay: '0ms' }} />
                      <div className="w-2 h-2 rounded-full bg-culina-400 animate-bounce" style={{ animationDelay: '150ms' }} />
                      <div className="w-2 h-2 rounded-full bg-culina-400 animate-bounce" style={{ animationDelay: '300ms' }} />
                      <span className="text-[10px] text-dark-500 ml-2">Thinking...</span>
                    </div>
                  </div>
                </motion.div>
              )}
            </div>

            {/* Quick Actions */}
            {messages.length <= 1 && (
              <div className="px-4 pb-2">
                <div className="grid grid-cols-2 gap-2">
                  {quickActions.map((action, i) => (
                    <button
                      key={i}
                      onClick={() => sendMessage(action.prompt)}
                      className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-white/[0.03] border border-white/5 hover:border-culina-500/30 hover:bg-culina-500/5 transition-all text-left"
                    >
                      <action.icon className="w-4 h-4 text-culina-400 flex-shrink-0" />
                      <span className="text-xs text-dark-300">{action.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Input */}
            <form onSubmit={handleSubmit} className="px-4 py-3 border-t border-white/5 bg-dark-900/50">
              <div className="flex items-center gap-2">
                <button type="button" className="p-2 rounded-xl hover:bg-white/5 transition-colors text-dark-500 hover:text-dark-300">
                  <Paperclip className="w-4 h-4" />
                </button>
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about your kitchen..."
                  className="flex-1 bg-transparent text-sm text-white placeholder-dark-500 outline-none"
                  disabled={isTyping}
                />
                <button type="button" className="p-2 rounded-xl hover:bg-white/5 transition-colors text-dark-500 hover:text-dark-300">
                  <Mic className="w-4 h-4" />
                </button>
                <button
                  type="submit"
                  disabled={!input.trim() || isTyping}
                  className="p-2 rounded-xl bg-culina-500 text-dark-950 hover:bg-culina-400 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
