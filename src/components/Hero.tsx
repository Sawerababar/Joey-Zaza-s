import React, { useState } from 'react';
import { ShoppingBag, Star, Clock, MapPin, Search, ArrowRight, UtensilsCrossed, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';
import { SafeImage } from './SafeImage';

interface HeroProps {
  onOrderNow: () => void;
  onExploreCatering: () => void;
  onSearchSubmit?: (query: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onOrderNow, onExploreCatering, onSearchSubmit }) => {
  const [heroSearch, setHeroSearch] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSearchSubmit) {
      onSearchSubmit(heroSearch);
    } else {
      onOrderNow();
    }
  };

  return (
    <section className="relative bg-neutral-950 text-white font-sans pt-8 pb-20 sm:pb-28 overflow-hidden">
      
      {/* Background Subtle Italian Food Pattern overlay */}
      <div className="absolute inset-0 z-0 opacity-15">
        <SafeImage
          src="https://images.unsplash.com/photo-1553909489-cd47e0907980?auto=format&fit=crop&q=80&w=2000"
          alt="Joey Zaza's Italian Sandwiches Background"
          fallbackCategory="food"
          className="w-full h-full object-cover object-center grayscale"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-neutral-950 via-neutral-950/90 to-neutral-950" />
      </div>

      {/* Signature Yellow Radial Ambient Lights */}
      <div className="absolute top-10 left-1/4 w-96 h-96 bg-[#FBD914]/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-[#FBD914]/10 rounded-full blur-3xl pointer-events-none" />

      {/* Main Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          
          {/* Left Column: Headlines & Search Bar */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Top Badge: Facebook & Google Verified Info */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FBD914] text-neutral-950 text-xs font-black tracking-wider uppercase border border-neutral-950 shadow-md"
            >
              <div className="flex items-center gap-1 bg-neutral-950 text-[#FBD914] px-2 py-0.5 rounded-full text-[10px] font-black">
                <Star className="w-3 h-3 fill-[#FBD914] text-[#FBD914]" />
                <span>4.8 ★ GOOGLE</span>
              </div>
              <span className="font-extrabold text-neutral-950">PERTH CBD • 45 ST GEORGES TCE</span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-serif text-4xl sm:text-6xl lg:text-6xl font-black text-amber-50 tracking-tight leading-[1.08]"
            >
              Order Fresh Italian <br />
              <span className="text-[#FBD914] font-black italic">
                Sandwiches & Conti Rolls
              </span>
            </motion.h1>

            {/* Subtitle / Authentic Facebook Bio */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-stone-300 text-base sm:text-lg max-w-xl font-normal leading-relaxed mx-auto lg:mx-0"
            >
              Joey Zaza’s Boss Sandwiches in Perth CBD. Nonna Zaza's 8-hour slow cooked meatballs, crusty schiacciata rolls, imported prosciutto di Parma & local single-origin coffee.
            </motion.p>

            {/* Hero Interactive Search Bar (Modeled on layout image) */}
            <motion.form
              onSubmit={handleSearch}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="max-w-xl mx-auto lg:mx-0 flex items-center bg-white p-1.5 rounded-2xl shadow-2xl border-2 border-[#FBD914]"
            >
              <div className="relative flex-1 flex items-center pl-3">
                <Search className="w-5 h-5 text-neutral-500 mr-2 shrink-0" />
                <input
                  type="text"
                  value={heroSearch}
                  onChange={(e) => setHeroSearch(e.target.value)}
                  placeholder="Search Conti Rolls, Meatballs, Cannoli..."
                  className="w-full bg-transparent py-2.5 text-neutral-950 font-bold placeholder-neutral-400 text-sm focus:outline-none"
                />
              </div>
              <button
                type="submit"
                id="hero-search-btn"
                className="bg-[#FBD914] hover:bg-[#fce14b] text-neutral-950 font-black text-xs sm:text-sm uppercase tracking-wider px-5 py-3 rounded-xl transition-all shadow-md flex items-center gap-2 shrink-0 cursor-pointer border border-neutral-950"
              >
                <span>SEARCH MENU</span>
                <ArrowRight className="w-4 h-4 text-neutral-950" />
              </button>
            </motion.form>

            {/* Quick CTAs */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2"
            >
              <button
                onClick={onOrderNow}
                id="hero-order-now-btn"
                type="button"
                className="px-6 py-3 bg-[#FBD914] hover:bg-[#fce14b] text-neutral-950 font-black text-xs uppercase tracking-wider rounded-xl transition-all shadow-lg flex items-center gap-2 cursor-pointer border border-neutral-950"
              >
                <ShoppingBag className="w-4 h-4 text-neutral-950" />
                <span>ORDER EXPRESS PICKUP</span>
              </button>

              <button
                onClick={onExploreCatering}
                id="hero-catering-btn"
                type="button"
                className="px-6 py-3 bg-neutral-900 hover:bg-neutral-800 text-[#FBD914] font-bold text-xs uppercase tracking-wider rounded-xl transition-all border border-[#FBD914]/40 flex items-center gap-2 cursor-pointer"
              >
                <UtensilsCrossed className="w-4 h-4 text-[#FBD914]" />
                <span>CORPORATE CATERING</span>
              </button>
            </motion.div>

            {/* Google Maps / Facebook Verified Specs */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-4 text-xs font-semibold text-stone-300"
            >
              <div className="flex items-center gap-1.5 bg-neutral-900/80 px-3 py-1.5 rounded-lg border border-neutral-800">
                <MapPin className="w-3.5 h-3.5 text-[#FBD914]" />
                <span>45 St Georges Tce, Perth WA</span>
              </div>
              <div className="flex items-center gap-1.5 bg-neutral-900/80 px-3 py-1.5 rounded-lg border border-neutral-800">
                <Clock className="w-3.5 h-3.5 text-emerald-400" />
                <span>Mon–Fri: 6:30am–2:30pm</span>
              </div>
              <div className="flex items-center gap-1.5 bg-neutral-900/80 px-3 py-1.5 rounded-lg border border-neutral-800">
                <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
                <span>10-15 Min Express Lunch</span>
              </div>
            </motion.div>

          </div>

          {/* Right Column: Organic Frameless Showcase Image */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end relative py-6">
            
            {/* Animated Organic Background Blob (The new abstract "frame") */}
            <motion.div 
               animate={{ 
                 borderRadius: [
                   "60% 40% 30% 70% / 60% 30% 70% 40%", 
                   "30% 60% 70% 40% / 50% 60% 30% 60%", 
                   "60% 40% 30% 70% / 60% 30% 70% 40%"
                 ] 
               }}
               transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
               className="absolute top-0 bottom-0 left-0 right-[-10%] bg-[#FBD914]/10 -z-10 blur-xl" 
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.95, rotate: -2 }}
              transition={{ duration: 0.4, type: "spring", bounce: 0.4 }}
              className="relative w-full max-w-lg cursor-pointer"
            >
              {/* Clean Image with large rounded corners and no explicit frame border */}
              <div className="relative w-full aspect-square rounded-[3rem] overflow-hidden shadow-2xl group">
                <SafeImage
                  src="https://images.unsplash.com/photo-1553909489-cd47e0907980?auto=format&fit=crop&q=80&w=1200"
                  alt="Joey Zaza's Signature Italian Conti Roll"
                  fallbackCategory="food"
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                
                {/* Minimalist Floating Badge inspired by reference (Bottom Right) */}
                <div className="absolute bottom-6 right-6 bg-neutral-950/80 backdrop-blur-md border border-neutral-800 text-white p-2.5 rounded-[1.25rem] flex items-center gap-3 shadow-xl transform group-hover:-translate-y-1 transition-transform">
                   <div className="w-10 h-10 rounded-[0.9rem] bg-neutral-900 flex items-center justify-center border border-neutral-800">
                     <UtensilsCrossed className="w-5 h-5 text-[#FBD914]" />
                   </div>
                   <div className="flex flex-col pr-3">
                     <span className="text-[10px] text-neutral-400 font-bold uppercase tracking-widest leading-none mb-1">Signature</span>
                     <span className="text-sm font-black leading-none">100% AUTHENTIC</span>
                   </div>
                </div>
              </div>

              {/* Secondary Floating Element (Top Left) */}
              <div className="absolute top-8 -left-4 bg-[#FBD914] text-neutral-950 px-5 py-3 rounded-2xl shadow-xl font-black text-sm uppercase flex items-center gap-2 transform -rotate-3 group-hover:rotate-0 transition-transform duration-300">
                <Star className="w-4 h-4 fill-neutral-950 text-neutral-950" />
                <span>$16.50 AUD</span>
              </div>
            </motion.div>
          </div>

        </div>

      </div>

      {/* Curved Bottom Wave Transition to Light Categories Section (Modeled on layout image) */}
      <div className="absolute bottom-0 left-0 right-0 overflow-hidden leading-none z-10 pointer-events-none">
        <svg
          className="relative block w-full h-10 sm:h-16 text-[#FAF7F2]"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          fill="currentColor"
        >
          <path d="M0,0 C150,90 350,-40 500,40 C650,120 900,20 1200,60 L1200,120 L0,120 Z"></path>
        </svg>
      </div>

    </section>
  );
};
