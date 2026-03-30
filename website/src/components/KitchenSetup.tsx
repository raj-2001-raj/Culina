'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Camera, Wifi, CheckCircle2, ChevronRight, ChevronLeft,
  Smartphone, Monitor, Box, Refrigerator, ShoppingBag,
  Eye, Zap, Shield, Star, ExternalLink, RotateCcw,
  Move3D, ArrowRight, Check,
} from 'lucide-react';

const partnerBrands = [
  { name: 'Wyze Cam v4', price: '$35', rating: 4.7, img: '📷', features: ['Night Vision', 'Wide Angle', 'Compact'], best: true },
  { name: 'Blink Mini 2', price: '$30', rating: 4.5, img: '📸', features: ['1080p HD', 'Motion Alert', 'Alexa'], best: false },
  { name: 'TP-Link Tapo C120', price: '$28', rating: 4.4, img: '🎥', features: ['2K QHD', 'AI Detection', 'MicroSD'], best: false },
  { name: 'Reolink E1 Zoom', price: '$45', rating: 4.6, img: '🔍', features: ['Pan & Tilt', '5MP', 'Auto Track'], best: false },
];

const setupLocations = [
  { id: 'fridge', label: 'Inside Fridge', icon: Refrigerator, desc: 'Track produce, dairy, leftovers', placement: 'Top shelf, angled down', tip: 'Use a magnetic mount for easy removal' },
  { id: 'pantry', label: 'Pantry / Shelf', icon: Box, desc: 'Track dry goods, cans, snacks', placement: 'Eye-level, centered', tip: 'Ensure good lighting or use IR cam' },
  { id: 'counter', label: 'Kitchen Counter', icon: Monitor, desc: 'Track fruit bowls, bread, daily items', placement: 'Above counter, wall-mounted', tip: 'Avoid direct sunlight on lens' },
  { id: 'grocery', label: 'Grocery Storage', icon: ShoppingBag, desc: 'Track bulk items, bags, reserves', placement: 'Corner mount, wide angle', tip: 'Use wide-angle cam for full coverage' },
];

const setupSteps = [
  { num: 1, title: 'Choose Your Camera', desc: 'Buy from partners or use existing' },
  { num: 2, title: 'Select Locations', desc: 'Where to place cameras in your kitchen' },
  { num: 3, title: 'Position & Mount', desc: '3D guided placement for optimal coverage' },
  { num: 4, title: 'Connect to Culina', desc: 'WiFi pairing and AI calibration' },
  { num: 5, title: 'Start Tracking', desc: 'AI begins learning your kitchen' },
];

export default function KitchenSetup() {
  const [activeStep, setActiveStep] = useState(0);
  const [cameraChoice, setCameraChoice] = useState<'buy' | 'existing' | null>(null);
  const [selectedLocations, setSelectedLocations] = useState<string[]>(['fridge']);
  const [rotateAngle, setRotateAngle] = useState(0);

  const toggleLocation = (id: string) => {
    setSelectedLocations((prev) =>
      prev.includes(id) ? prev.filter((l) => l !== id) : [...prev, id]
    );
  };

  return (
    <section id="kitchen-setup" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-radial-center" />
      <div className="relative container-wide mx-auto">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-12">
          <div className="badge mb-4"><Camera className="w-3.5 h-3.5" />Kitchen Setup</div>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">
            Set up your <span className="gradient-text">smart kitchen</span> in minutes
          </h2>
          <p className="text-dark-400 text-lg max-w-2xl mx-auto">
            Install cameras in your fridge, pantry, and wherever you store groceries. Use our partner cameras or connect your existing ones.
          </p>
        </motion.div>

        {/* Step Progress */}
        <div className="max-w-4xl mx-auto mb-10">
          <div className="flex items-center justify-between relative">
            <div className="absolute top-5 left-0 right-0 h-0.5 bg-white/5" />
            <div className="absolute top-5 left-0 h-0.5 bg-culina-500 transition-all duration-500" style={{ width: `${(activeStep / (setupSteps.length - 1)) * 100}%` }} />
            {setupSteps.map((step, i) => (
              <button key={i} onClick={() => setActiveStep(i)} className="relative z-10 flex flex-col items-center gap-2">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold transition-all ${i <= activeStep ? 'bg-culina-500 text-white' : 'bg-dark-800 text-dark-500 border border-white/10'}`}>
                  {i < activeStep ? <Check className="w-4 h-4" /> : step.num}
                </div>
                <div className="text-center hidden sm:block">
                  <div className={`text-[10px] font-medium ${i <= activeStep ? 'text-culina-400' : 'text-dark-500'}`}>{step.title}</div>
                  <div className="text-[9px] text-dark-600">{step.desc}</div>
                </div>
              </button>
            ))}
          </div>
        </div>

        <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.2 }} className="max-w-5xl mx-auto">
          <AnimatePresence mode="wait">
            {/* Step 1: Choose Camera */}
            {activeStep === 0 && (
              <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <div className="text-center mb-8">
                  <h3 className="text-xl font-bold mb-2">Do you have a camera already?</h3>
                  <p className="text-sm text-dark-400">Any WiFi camera works with Culina. Or grab one from our recommended partners.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                  <button onClick={() => setCameraChoice('existing')} className={`p-6 rounded-2xl border text-left transition-all ${cameraChoice === 'existing' ? 'border-culina-500/40 bg-culina-500/5' : 'border-white/5 bg-white/[0.02] hover:border-white/10'}`}>
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center"><Smartphone className="w-6 h-6 text-blue-400" /></div>
                      <div>
                        <div className="font-semibold">Use My Existing Camera</div>
                        <div className="text-xs text-dark-400">Connect any WiFi or IP camera</div>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2 mt-3">
                      {['Ring', 'Nest', 'Arlo', 'Wyze', 'Blink', 'Tapo', 'Eufy', 'Any IP Cam'].map((b) => (
                        <span key={b} className="px-2 py-1 rounded-md bg-white/[0.03] text-[10px] text-dark-300">{b}</span>
                      ))}
                    </div>
                    {cameraChoice === 'existing' && <div className="mt-3 flex items-center gap-1.5 text-culina-400 text-xs"><CheckCircle2 className="w-3.5 h-3.5" /> Selected</div>}
                  </button>
                  <button onClick={() => setCameraChoice('buy')} className={`p-6 rounded-2xl border text-left transition-all ${cameraChoice === 'buy' ? 'border-culina-500/40 bg-culina-500/5' : 'border-white/5 bg-white/[0.02] hover:border-white/10'}`}>
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-12 h-12 rounded-xl bg-culina-500/10 flex items-center justify-center"><ShoppingBag className="w-6 h-6 text-culina-400" /></div>
                      <div>
                        <div className="font-semibold">Buy from Partner Brands</div>
                        <div className="text-xs text-dark-400">Cameras tested and optimized for Culina</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 mt-3">
                      <Shield className="w-3.5 h-3.5 text-culina-400" />
                      <span className="text-[10px] text-dark-300">Pre-configured for instant setup</span>
                    </div>
                    {cameraChoice === 'buy' && <div className="mt-3 flex items-center gap-1.5 text-culina-400 text-xs"><CheckCircle2 className="w-3.5 h-3.5" /> Selected</div>}
                  </button>
                </div>

                {cameraChoice === 'buy' && (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                    {partnerBrands.map((cam, i) => (
                      <div key={i} className={`p-4 rounded-2xl border transition-all ${cam.best ? 'border-culina-500/30 bg-culina-500/5' : 'border-white/5 bg-white/[0.02]'}`}>
                        {cam.best && <div className="text-[9px] font-bold text-culina-400 uppercase mb-2">Best for Culina</div>}
                        <div className="text-3xl mb-2">{cam.img}</div>
                        <div className="font-semibold text-sm mb-0.5">{cam.name}</div>
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-culina-400 font-bold">{cam.price}</span>
                          <span className="flex items-center gap-0.5 text-[10px] text-amber-400"><Star className="w-3 h-3" />{cam.rating}</span>
                        </div>
                        <div className="flex flex-wrap gap-1 mb-3">
                          {cam.features.map((f) => (
                            <span key={f} className="px-1.5 py-0.5 rounded text-[9px] bg-white/[0.03] text-dark-400">{f}</span>
                          ))}
                        </div>
                        <button className="w-full py-2 rounded-lg bg-white/[0.05] text-xs font-medium hover:bg-white/[0.08] transition-colors flex items-center justify-center gap-1.5">
                          View Deal <ExternalLink className="w-3 h-3" />
                        </button>
                      </div>
                    ))}
                  </motion.div>
                )}

                {cameraChoice === 'existing' && (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="p-6 rounded-2xl bg-white/[0.02] border border-white/5">
                    <h4 className="font-semibold text-sm mb-4">Connect Your Camera</h4>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {[
                        { icon: Wifi, title: 'WiFi Discovery', desc: 'Auto-detect cameras on your network' },
                        { icon: Eye, title: 'RTSP / ONVIF', desc: 'Connect via IP stream URL' },
                        { icon: Smartphone, title: 'App Bridge', desc: 'Link through manufacturer app' },
                      ].map((m, i) => (
                        <div key={i} className="p-4 rounded-xl bg-white/[0.02] border border-white/5 text-center">
                          <m.icon className="w-8 h-8 mx-auto mb-2 text-culina-400" />
                          <div className="font-medium text-xs mb-1">{m.title}</div>
                          <div className="text-[10px] text-dark-400">{m.desc}</div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </motion.div>
            )}

            {/* Step 2: Select Locations */}
            {activeStep === 1 && (
              <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <div className="text-center mb-8">
                  <h3 className="text-xl font-bold mb-2">Where do you store food?</h3>
                  <p className="text-sm text-dark-400">Select all the places you want Culina to monitor. One camera per location.</p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {setupLocations.map((loc) => (
                    <button key={loc.id} onClick={() => toggleLocation(loc.id)} className={`p-5 rounded-2xl border text-left transition-all ${selectedLocations.includes(loc.id) ? 'border-culina-500/40 bg-culina-500/5' : 'border-white/5 bg-white/[0.02] hover:border-white/10'}`}>
                      <div className="flex items-start gap-3">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${selectedLocations.includes(loc.id) ? 'bg-culina-500/20' : 'bg-white/[0.05]'}`}>
                          <loc.icon className={`w-5 h-5 ${selectedLocations.includes(loc.id) ? 'text-culina-400' : 'text-dark-400'}`} />
                        </div>
                        <div className="flex-1">
                          <div className="font-semibold text-sm flex items-center gap-2">
                            {loc.label}
                            {selectedLocations.includes(loc.id) && <CheckCircle2 className="w-4 h-4 text-culina-400" />}
                          </div>
                          <div className="text-xs text-dark-400 mb-2">{loc.desc}</div>
                          <div className="text-[10px] text-dark-500">
                            <span className="text-dark-300">Placement:</span> {loc.placement}
                          </div>
                          <div className="text-[10px] text-culina-400/70 mt-1">
                            💡 {loc.tip}
                          </div>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
                <div className="mt-4 p-3 rounded-xl bg-culina-500/5 border border-culina-500/10 text-center">
                  <span className="text-xs text-culina-400">{selectedLocations.length} location{selectedLocations.length !== 1 ? 's' : ''} selected · {selectedLocations.length} camera{selectedLocations.length !== 1 ? 's' : ''} needed</span>
                </div>
              </motion.div>
            )}

            {/* Step 3: 3D Position Guide */}
            {activeStep === 2 && (
              <motion.div key="step3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <div className="text-center mb-8">
                  <h3 className="text-xl font-bold mb-2">3D Camera Placement Guide</h3>
                  <p className="text-sm text-dark-400">Rotate the view to see optimal camera angles for each location.</p>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 relative overflow-hidden">
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="font-semibold text-sm flex items-center gap-2"><Move3D className="w-4 h-4 text-culina-400" /> 3D View</h4>
                      <button onClick={() => setRotateAngle((a) => a + 45)} className="p-2 rounded-lg bg-white/[0.05] hover:bg-white/[0.08] transition-colors">
                        <RotateCcw className="w-4 h-4" />
                      </button>
                    </div>
                    {/* 3D-like kitchen visualization */}
                    <div className="relative h-64 rounded-xl bg-gradient-to-b from-dark-800/50 to-dark-900/50 border border-white/5 overflow-hidden" style={{ perspective: '800px' }}>
                      <div className="absolute inset-0 flex items-center justify-center transition-transform duration-700" style={{ transform: `rotateY(${rotateAngle}deg)` }}>
                        {/* Fridge */}
                        <div className="absolute left-4 top-4 w-20 h-44 rounded-lg bg-gradient-to-b from-slate-600/30 to-slate-700/30 border border-white/10 p-2">
                          <div className="text-[8px] text-dark-300 text-center mb-1">Fridge</div>
                          <div className="w-full h-0.5 bg-white/10 my-1" />
                          {selectedLocations.includes('fridge') && (
                            <div className="absolute top-2 right-2">
                              <div className="w-3 h-3 rounded-full bg-culina-500 animate-pulse" />
                              <div className="text-[7px] text-culina-400 mt-0.5">CAM</div>
                            </div>
                          )}
                          <div className="space-y-1 mt-2">
                            <div className="h-2 rounded bg-green-500/20" />
                            <div className="h-2 rounded bg-amber-500/20" />
                            <div className="h-2 rounded bg-blue-500/20" />
                          </div>
                        </div>
                        {/* Pantry */}
                        <div className="absolute right-4 top-4 w-24 h-40 rounded-lg bg-gradient-to-b from-amber-900/20 to-amber-950/20 border border-white/10 p-2">
                          <div className="text-[8px] text-dark-300 text-center mb-1">Pantry</div>
                          {selectedLocations.includes('pantry') && (
                            <div className="absolute top-2 right-2">
                              <div className="w-3 h-3 rounded-full bg-culina-500 animate-pulse" />
                              <div className="text-[7px] text-culina-400 mt-0.5">CAM</div>
                            </div>
                          )}
                          <div className="grid grid-cols-3 gap-1 mt-2">
                            {Array.from({ length: 9 }).map((_, i) => (
                              <div key={i} className="aspect-square rounded bg-white/[0.05]" />
                            ))}
                          </div>
                        </div>
                        {/* Counter */}
                        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-48 h-12 rounded-lg bg-gradient-to-r from-stone-700/20 to-stone-800/20 border border-white/10 flex items-center justify-center gap-2 px-3">
                          <div className="text-[8px] text-dark-300">Counter</div>
                          {selectedLocations.includes('counter') && (
                            <div className="absolute -top-3 right-4">
                              <div className="w-3 h-3 rounded-full bg-culina-500 animate-pulse" />
                            </div>
                          )}
                          <div className="flex gap-1">
                            <div className="w-4 h-4 rounded-full bg-red-500/20" />
                            <div className="w-4 h-4 rounded-full bg-yellow-500/20" />
                            <div className="w-4 h-4 rounded-full bg-green-500/20" />
                          </div>
                        </div>
                      </div>
                      {/* Coverage overlay */}
                      <div className="absolute inset-0 pointer-events-none">
                        {selectedLocations.map((loc, i) => (
                          <div key={loc} className="absolute w-20 h-20 rounded-full border border-culina-500/20" style={{ background: 'radial-gradient(circle, rgba(34,197,94,0.08), transparent)', top: `${20 + i * 15}%`, left: `${10 + i * 25}%` }} />
                        ))}
                      </div>
                    </div>
                    <p className="text-[10px] text-dark-500 text-center mt-3">Click rotate to view from different angles</p>
                  </div>

                  <div className="space-y-3">
                    <h4 className="font-semibold text-sm">Placement Tips for Each Location</h4>
                    {setupLocations.filter((l) => selectedLocations.includes(l.id)).map((loc) => (
                      <div key={loc.id} className="p-4 rounded-xl bg-white/[0.02] border border-white/5">
                        <div className="flex items-center gap-2 mb-2">
                          <loc.icon className="w-4 h-4 text-culina-400" />
                          <span className="font-medium text-sm">{loc.label}</span>
                        </div>
                        <div className="space-y-1.5 text-[11px] text-dark-400">
                          <div className="flex items-start gap-2"><Check className="w-3 h-3 text-culina-400 mt-0.5 shrink-0" /> Mount at {loc.placement}</div>
                          <div className="flex items-start gap-2"><Check className="w-3 h-3 text-culina-400 mt-0.5 shrink-0" /> Ensure full shelf/area visibility</div>
                          <div className="flex items-start gap-2"><Check className="w-3 h-3 text-culina-400 mt-0.5 shrink-0" /> {loc.tip}</div>
                          <div className="flex items-start gap-2"><Check className="w-3 h-3 text-culina-400 mt-0.5 shrink-0" /> AI will auto-calibrate within 24 hours</div>
                        </div>
                      </div>
                    ))}
                    {selectedLocations.length === 0 && (
                      <div className="p-6 rounded-xl bg-white/[0.02] border border-white/5 text-center">
                        <p className="text-dark-400 text-sm">Go back and select locations first</p>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            )}

            {/* Step 4: Connect */}
            {activeStep === 3 && (
              <motion.div key="step4" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <div className="text-center mb-8">
                  <h3 className="text-xl font-bold mb-2">Connect to Culina</h3>
                  <p className="text-sm text-dark-400">Pair your cameras over WiFi — AI calibration starts automatically.</p>
                </div>
                <div className="max-w-lg mx-auto space-y-4">
                  {[
                    { step: '1', label: 'Power on your camera', status: 'done' },
                    { step: '2', label: 'Connect camera to WiFi', status: 'done' },
                    { step: '3', label: 'Open Culina app and tap "Add Camera"', status: 'active' },
                    { step: '4', label: 'Scan QR code shown on camera', status: 'pending' },
                    { step: '5', label: 'AI calibration (automatic, ~2 min)', status: 'pending' },
                  ].map((s, i) => (
                    <div key={i} className={`flex items-center gap-4 p-4 rounded-xl border ${s.status === 'active' ? 'border-culina-500/30 bg-culina-500/5' : s.status === 'done' ? 'border-white/5 bg-white/[0.02]' : 'border-white/5 bg-white/[0.01] opacity-50'}`}>
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${s.status === 'done' ? 'bg-culina-500/20 text-culina-400' : s.status === 'active' ? 'bg-culina-500 text-white' : 'bg-white/5 text-dark-500'}`}>
                        {s.status === 'done' ? <Check className="w-4 h-4" /> : s.step}
                      </div>
                      <span className={`text-sm ${s.status === 'active' ? 'font-medium text-culina-400' : 'text-dark-300'}`}>{s.label}</span>
                      {s.status === 'active' && <div className="ml-auto w-2 h-2 rounded-full bg-culina-500 animate-pulse" />}
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Step 5: Complete */}
            {activeStep === 4 && (
              <motion.div key="step5" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="text-center">
                <div className="w-20 h-20 rounded-full bg-culina-500/20 flex items-center justify-center mx-auto mb-6">
                  <Zap className="w-10 h-10 text-culina-400" />
                </div>
                <h3 className="text-2xl font-bold mb-3">Your Smart Kitchen is Ready! 🎉</h3>
                <p className="text-dark-400 text-sm max-w-md mx-auto mb-8">
                  Culina AI is now learning your kitchen. Item recognition improves every day. Expect full accuracy within 48 hours.
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-xl mx-auto">
                  {[
                    { val: selectedLocations.length.toString(), label: 'Cameras Active' },
                    { val: '~2 min', label: 'Calibration' },
                    { val: '96%+', label: 'Accuracy Target' },
                    { val: '24/7', label: 'Monitoring' },
                  ].map((s, i) => (
                    <div key={i} className="p-3 rounded-xl bg-white/[0.03] border border-white/5">
                      <div className="text-lg font-bold text-culina-400">{s.val}</div>
                      <div className="text-[10px] text-dark-500">{s.label}</div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex items-center justify-between mt-8">
            <button onClick={() => setActiveStep((s) => Math.max(0, s - 1))} className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-all ${activeStep === 0 ? 'opacity-0 pointer-events-none' : 'bg-white/[0.05] hover:bg-white/[0.08]'}`}>
              <ChevronLeft className="w-4 h-4" /> Back
            </button>
            <button onClick={() => setActiveStep((s) => Math.min(setupSteps.length - 1, s + 1))} className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-all ${activeStep === setupSteps.length - 1 ? 'bg-culina-500 text-white hover:bg-culina-600' : 'bg-culina-500/10 text-culina-400 hover:bg-culina-500/20'}`}>
              {activeStep === setupSteps.length - 1 ? 'Join Waitlist' : 'Next Step'} <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
