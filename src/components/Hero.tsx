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
    <section className="relative bg-white text-neutral-900 font-sans pt-12 pb-20 sm:pb-28 overflow-hidden min-h-[600px] flex items-center">
      
      {/* Background Curved Yellow Shape (PixelPark inspired) */}
      <div className="absolute top-0 right-0 w-[60%] h-[120%] bg-[#FBD914] rounded-bl-[45vw] -z-10 transform -translate-y-10" />

      {/* Main Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Headlines & Search Bar */}
          <div className="space-y-8 text-center lg:text-left pt-10">
            
            {/* Top Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.6, type: "spring", bounce: 0.4 }}
              className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-white shadow-[0_4px_20px_-4px_rgba(251,217,20,0.3)] border border-amber-100/50 relative overflow-hidden group"
            >
              {/* Shimmer effect */}
              <motion.div 
                className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-amber-100/40 to-transparent skew-x-12"
                animate={{ translateX: ['-100%', '200%'] }}
                transition={{ duration: 2.5, repeat: Infinity, repeatDelay: 1, ease: "easeInOut" }}
              />
              <motion.span 
                initial={{ width: 0 }}
                animate={{ width: 30 }}
                transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
                className="h-0.5 bg-amber-500 relative z-10"
              />
              <span className="text-amber-600 font-extrabold tracking-[0.25em] uppercase text-xs relative z-10">
                Joey Zaza's Kitchen
              </span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-serif text-5xl sm:text-7xl font-black text-neutral-900 tracking-tight leading-[1.1]"
            >
              We Serve <br />
              Delicious <span className="text-amber-500">Food</span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-neutral-500 text-base sm:text-lg max-w-md font-normal leading-relaxed mx-auto lg:mx-0"
            >
              Get ready to experience the finest Italian sandwiches and slow-cooked meatballs in Perth CBD. Made fresh daily for your enjoyment.
            </motion.p>

            {/* Quick CTAs */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-4"
            >
              <button
                onClick={onOrderNow}
                id="hero-order-now-btn"
                type="button"
                className="px-8 py-4 bg-[#FBD914] hover:bg-[#ffe33d] text-neutral-950 font-black text-sm uppercase tracking-wider rounded-xl transition-all shadow-[0px_8px_20px_-6px_rgba(251,217,20,0.6)] cursor-pointer"
              >
                Get Started
              </button>
            </motion.div>

          </div>

          {/* Right Column: Hero Image Container */}
          <div className="flex justify-center relative py-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, type: "spring", bounce: 0.4 }}
              className="relative w-full max-w-[450px] aspect-square"
            >
              {/* Main Food Plate Image (Circular) */}
              <div className="absolute inset-0 rounded-full overflow-hidden shadow-2xl bg-white border-8 border-white group">
                <SafeImage
                  src="https://images.unsplash.com/photo-1553909489-cd47e0907980?auto=format&fit=crop&q=80&w=1200"
                  alt="Joey Zaza's Signature Italian Dish"
                  fallbackCategory="food"
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out"
                />
              </div>

              {/* Decorative floating elements */}
              <motion.div 
                animate={{ y: [0, -10, 0] }} 
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-10 -right-8 w-20 h-20 rounded-full overflow-hidden border-4 border-white shadow-xl bg-white"
              >
                <img src="https://images.unsplash.com/photo-1593504049359-74330189a345?auto=format&fit=crop&w=200&q=80" alt="Dip" className="w-full h-full object-cover" />
              </motion.div>

              <motion.div 
                animate={{ y: [0, 15, 0] }} 
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute bottom-10 -right-4 w-24 h-24 rounded-full overflow-hidden border-4 border-white shadow-xl bg-white"
              >
                 <img src="https://images.unsplash.com/photo-1572449043416-55f4685c9bb7?auto=format&fit=crop&w=200&q=80" alt="Salad" className="w-full h-full object-cover" />
              </motion.div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};
