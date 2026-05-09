import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Check, X, Loader2 } from 'lucide-react';
import { db } from '../lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { handleFirestoreError } from '../lib/utils';
import { OperationType } from '../types';
import Footer from '../components/layout/Footer';

const YOUTUBE_LINK = "https://youtu.be/guCizDFyZh0?si=lPhXBa2QgqrSUwhu";

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    mobile: '',
    country: '',
    state: ''
  });

  const openModal = () => {
    setIsModalOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setIsModalOpen(false);
    document.body.style.overflow = '';
    // Reset state after animation
    setTimeout(() => {
      setIsSuccess(false);
      setFormData({ name: '', email: '', mobile: '', country: '', state: '' });
    }, 300);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.country) return;

    setIsSubmitting(true);
    try {
      await addDoc(collection(db, 'leads'), {
        ...formData,
        createdAt: serverTimestamp()
      });
      setIsSuccess(true);
      // Trigger YouTube link in new tab
      window.open(YOUTUBE_LINK, '_blank');
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, 'leads');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#faf7f2] text-[#0f0e0d] font-sans selection:bg-[#c8973a]/30">
      {/* Top Bar */}
      <div className="bg-[#0f0e0d] text-white text-center py-2.5 px-4 text-[13px] font-medium tracking-wide">
        🔥 <span className="text-[#e8c37a]">Limited Access Opening Now</span> — Real Beginners. Real Income. No Experience Needed.
      </div>

      {/* Hero */}
      <section className="bg-[#0f0e0d] relative overflow-hidden pt-16 pb-24 px-4">
        {/* Glow effect */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(200,151,58,0.18)_0%,transparent_70%)] pointer-events-none" />
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 bg-[#c8973a]/15 border border-[#c8973a]/35 text-[#e8c37a] px-4 py-1.5 rounded-full text-[11px] font-bold tracking-widest uppercase mb-8"
          >
            <Play className="w-3 h-3 fill-current" />
            Free Training Video Inside
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-bebas text-6xl md:text-8xl text-white leading-[0.9] tracking-tight mb-8"
            style={{ fontFamily: "'Bebas Neue', sans-serif" }}
          >
            From No Skills<br />& No Audience
            <em className="not-italic text-[#c8973a] block">to Full-Time POD Income</em>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl text-white/70 max-w-2xl mx-auto font-light leading-relaxed mb-12"
          >
            Watch my exact beginner journey — step by step — from zero designs, zero sales,
            to building a profitable Print on Demand business that works around your life.
          </motion.p>

          {/* VSL Thumbnail */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="max-w-2xl mx-auto group cursor-pointer"
            onClick={openModal}
          >
            <div className="aspect-video bg-[#1a1612] rounded-2xl overflow-hidden relative shadow-2xl ring-4 ring-[#c8973a]/40 group-hover:ring-[#c8973a]/70 transition-all duration-300">
              <img 
                src="https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&q=80&w=800" 
                alt="POD Training" 
                className="w-full h-full object-cover opacity-40" 
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-t from-black/80 via-black/20 to-transparent">
                <div className="w-20 h-20 bg-[#c8973a] rounded-full flex items-center justify-center shadow-[0_0_0_12px_rgba(200,151,58,0.2)] group-hover:scale-110 group-hover:bg-[#e8c37a] transition-all">
                  <Play className="w-8 h-8 text-white fill-current ml-1" />
                </div>
                <p className="mt-4 text-white font-bold tracking-widest text-sm drop-shadow-md">▶ WATCH THE FREE TRAINING</p>
                <p className="mt-1 text-white/50 text-xs">Click to unlock access • Takes 5 seconds</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Proof */}
      <div className="bg-[#f2ece0] border-y border-black/5 py-6 px-4">
        <div className="max-w-4xl mx-auto flex flex-wrap justify-center gap-8 md:gap-16">
          <div className="text-center">
            <p className="font-bebas text-2xl text-[#9a6e1f] tracking-wide" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>800+</p>
            <p className="text-[10px] text-[#3a3732] uppercase tracking-widest font-bold">Beginners Helped</p>
          </div>
          <div className="w-px h-10 bg-black/10 hidden md:block" />
          <div className="text-center">
            <p className="font-bebas text-2xl text-[#9a6e1f] tracking-wide" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>$50K</p>
            <p className="text-[10px] text-[#3a3732] uppercase tracking-widest font-bold">Top Monthly Income</p>
          </div>
          <div className="w-px h-10 bg-black/10 hidden md:block" />
          <div className="text-center">
            <p className="font-bebas text-2xl text-[#9a6e1f] tracking-wide" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>11 Yrs</p>
            <p className="text-[10px] text-[#3a3732] uppercase tracking-widest font-bold">POD Experience</p>
          </div>
          <div className="w-px h-10 bg-black/10 hidden md:block" />
          <div className="text-center">
            <p className="font-bebas text-2xl text-[#9a6e1f] tracking-wide" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>90 Days</p>
            <p className="text-[10px] text-[#3a3732] uppercase tracking-widest font-bold">To First Profit</p>
          </div>
        </div>
      </div>

      {/* Pain Points */}
      <section className="py-24 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <p className="text-[11px] font-bold text-[#9a6e1f] uppercase tracking-[0.2em] mb-4">Does This Sound Like You?</p>
          <h2 className="font-serif text-3xl md:text-5xl text-[#0f0e0d] leading-tight mb-16" style={{ fontFamily: "'Playfair Display', serif" }}>
            You Want Freedom. But Something's <em className="italic text-[#e05c20]">Holding You Back.</em>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-8 bg-[#faf7f2] border-l-4 border-[#e05c20] rounded-r-xl">
              <span className="text-3xl mb-4 block">🎨</span>
              <h4 className="font-bold mb-2">"I'm not creative enough"</h4>
              <p className="text-sm text-[#3a3732] leading-relaxed">You don't need to be an artist. The best-selling designs are often the simplest — once you know the formula.</p>
            </div>
            <div className="p-8 bg-[#faf7f2] border-l-4 border-[#e05c20] rounded-r-xl">
              <span className="text-3xl mb-4 block">😟</span>
              <h4 className="font-bold mb-2">"I've failed at side hustles before"</h4>
              <p className="text-sm text-[#3a3732] leading-relaxed">That wasn't your fault. You were given bad advice. This is a day-by-day plan with zero guesswork.</p>
            </div>
            <div className="p-8 bg-[#faf7f2] border-l-4 border-[#e05c20] rounded-r-xl">
              <span className="text-3xl mb-4 block">📉</span>
              <h4 className="font-bold mb-2">"The market is too saturated"</h4>
              <p className="text-sm text-[#3a3732] leading-relaxed">Crowded at the top — wide open at the niche level. I'll show you how to find untapped demand.</p>
            </div>
            <div className="p-8 bg-[#faf7f2] border-l-4 border-[#e05c20] rounded-r-xl">
              <span className="text-3xl mb-4 block">💸</span>
              <h4 className="font-bold mb-2">"Ads are too risky"</h4>
              <p className="text-sm text-[#3a3732] leading-relaxed">We start with proven organic methods, then scale to ads only when you already know what sells.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-[#0f0e0d] py-24 px-4 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_50%_100%,rgba(200,151,58,0.2)_0%,transparent_70%)] pointer-events-none" />
        <div className="max-w-2xl mx-auto relative z-10">
          <p className="text-[11px] font-bold text-[#c8973a] uppercase tracking-[0.2em] mb-4">Your Next Step</p>
          <h2 className="font-serif text-3xl md:text-5xl text-white mb-8" style={{ fontFamily: "'Playfair Display', serif" }}>
            Watch the Free Training.<br />Start Your POD Journey Today.
          </h2>
          <button 
            onClick={openModal}
            className="bg-gradient-to-r from-[#c8973a] to-[#e05c20] text-white font-bold py-5 px-12 rounded-full shadow-[0_8px_32px_rgba(200,151,58,0.4)] hover:scale-105 hover:shadow-[0_12px_40px_rgba(200,151,58,0.55)] transition-all"
          >
            ▶ Watch the Free Training Now
          </button>
          <p className="mt-6 text-white/30 text-xs uppercase tracking-widest">100% Free • No Credit Card • Instant Access</p>
        </div>
      </section>

      <Footer />

      {/* Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeModal}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-[#faf7f2] w-full max-w-md rounded-3xl p-8 relative shadow-2xl"
            >
              <button 
                onClick={closeModal}
                className="absolute top-6 right-6 text-black/50 hover:text-black"
              >
                <X className="w-6 h-6" />
              </button>

              {!isSuccess ? (
                <div className="space-y-6">
                  <div className="inline-block bg-gradient-to-r from-[#c8973a] to-[#e05c20] text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">
                    🎬 Free Access
                  </div>
                  <h2 className="font-serif text-2xl leading-tight" style={{ fontFamily: "'Playfair Display', serif" }}>
                    Where Should I Send Your Free Training?
                  </h2>
                  <p className="text-sm text-[#3a3732]/70 leading-relaxed">
                    Enter your details below to get instant access to the full video — my exact beginner journey from zero to full-time income.
                  </p>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-bold text-black/50 uppercase tracking-wider ml-1">First Name</label>
                        <input 
                          required
                          type="text" 
                          placeholder="Name"
                          className="w-full bg-white border-2 border-black/5 rounded-xl p-3 text-sm focus:border-[#c8973a] outline-none transition-all"
                          value={formData.name}
                          onChange={e => setFormData({ ...formData, name: e.target.value })}
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-bold text-black/50 uppercase tracking-wider ml-1">Mobile</label>
                        <input 
                          type="tel" 
                          placeholder="+91..."
                          className="w-full bg-white border-2 border-black/5 rounded-xl p-3 text-sm focus:border-[#c8973a] outline-none transition-all"
                          value={formData.mobile}
                          onChange={e => setFormData({ ...formData, mobile: e.target.value })}
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-black/50 uppercase tracking-wider ml-1">Email Address</label>
                      <input 
                        required
                        type="email" 
                        placeholder="your@email.com"
                        className="w-full bg-white border-2 border-black/5 rounded-xl p-3 text-sm focus:border-[#c8973a] outline-none transition-all"
                        value={formData.email}
                        onChange={e => setFormData({ ...formData, email: e.target.value })}
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-black/50 uppercase tracking-wider ml-1">Your Location</label>
                      <select 
                        required
                        className="w-full bg-white border-2 border-black/5 rounded-xl p-3 text-sm focus:border-[#c8973a] outline-none transition-all"
                        value={formData.country}
                        onChange={e => setFormData({ ...formData, country: e.target.value })}
                      >
                        <option value="">Select Country</option>
                        <option>India</option>
                        <option>United Kingdom</option>
                        <option>United States</option>
                        <option>Canada</option>
                        <option>Australia</option>
                        <option>South Africa</option>
                        <option>Nigeria</option>
                        <option>Philippines</option>
                        <option>Other</option>
                      </select>
                    </div>

                    <button 
                      disabled={isSubmitting}
                      className="w-full bg-gradient-to-r from-[#c8973a] to-[#e05c20] text-white font-bold p-4 rounded-xl shadow-lg hover:brightness-110 active:scale-[0.98] transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                    >
                      {isSubmitting ? <Loader2 className="w-5 h-5 animate-spin" /> : "🚀 Yes! Send Me the Free Training"}
                    </button>
                  </form>
                  <p className="text-[10px] text-center text-black/30">🔒 Your info is 100% safe. We hate spam too.</p>
                </div>
              ) : (
                <div className="text-center py-8 space-y-6">
                  <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto">
                    <Check className="w-10 h-10" />
                  </div>
                  <div>
                    <h3 className="font-serif text-2xl mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>You're In!</h3>
                    <p className="text-sm text-[#3a3732]/70 leading-relaxed">
                      Check your inbox — your training is on its way. In the meantime, join our community of practitioners.
                    </p>
                  </div>
                  <a 
                    href="https://www.skool.com/designhub/about" 
                    target="_blank"
                    className="inline-block w-full bg-gradient-to-r from-[#c8973a] to-[#e05c20] text-white font-bold p-4 rounded-xl shadow-lg hover:brightness-110 transition-all"
                  >
                    Join the Community Now →
                  </a>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
