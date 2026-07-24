import React from 'react';
import { Award, ShieldCheck, Utensils } from 'lucide-react';
import { motion } from 'motion/react';
import { SafeImage } from './SafeImage';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-16 sm:py-24 bg-[#FAF7F2] text-stone-900 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Images Layout */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-amber-400 aspect-[4/3] bg-black">
              <SafeImage
                src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80&w=1000"
                alt="Joey Zaza's Italian Kitchen Perth CBD"
                fallbackCategory="location"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 text-white">
                <span className="text-[10px] uppercase font-black text-amber-400 tracking-widest bg-black/60 px-2.5 py-1 rounded-md">
                  HERITAGE SINCE 1968
                </span>
                <h4 className="font-serif font-black text-xl sm:text-2xl mt-1 text-amber-50">
                  Grandmama Zaza's Original Sugo Recipe
                </h4>
              </div>
            </div>

            {/* Overlapping Floating Badge */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="hidden sm:block absolute -bottom-6 -right-6 w-64 p-4 rounded-2xl bg-amber-400 text-neutral-950 shadow-2xl border-2 border-neutral-900"
            >
              <div className="flex items-center gap-2 mb-1">
                <Award className="w-5 h-5 text-neutral-950" />
                <span className="font-serif font-black text-sm">100% WA & Italian Meats</span>
              </div>
              <p className="text-xs font-bold leading-relaxed">
                We cure, slice, and pair 24-month Prosciutto di Parma with daily baked Perth crusty rolls.
              </p>
            </motion.div>
          </motion.div>

          {/* Story Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <span className="text-xs font-black uppercase tracking-widest text-neutral-950 bg-amber-400 px-3.5 py-1 rounded-full border border-neutral-900 shadow-xs">
              NONNA'S PASSION & PERTH CBD VIBES
            </span>
            
            <h2 className="font-serif font-black text-3xl sm:text-5xl text-stone-900 tracking-tight leading-tight">
              A Legacy Born in Sicily, Perfected at 45 St Georges Tce.
            </h2>

            <p className="text-sm sm:text-base text-stone-700 leading-relaxed font-medium">
              Joey Zaza’s was built on a simple promise: never cut corners on the Conti Roll. Named in honor of our founder's Sicilian heritage, every sandwich, pasta bowl, and cannoli shell served at our St Georges Terrace shop pays homage to family recipes passed down through three generations.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-2xl bg-white border border-stone-200 shadow-sm space-y-1">
                <div className="flex items-center gap-2 text-neutral-900 font-extrabold text-sm">
                  <ShieldCheck className="w-4 h-4 text-amber-500" />
                  <span>Crusty Italian Rolls</span>
                </div>
                <p className="text-xs text-stone-600 font-medium">
                  Stone-baked every morning so the crust shatters while the inside remains soft and pillowy.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-stone-200 shadow-sm space-y-1">
                <div className="flex items-center gap-2 text-neutral-900 font-extrabold text-sm">
                  <Utensils className="w-4 h-4 text-amber-500" />
                  <span>Nonna's 8-Hour Meatballs</span>
                </div>
                <p className="text-xs text-stone-600 font-medium">
                  Slow cooked pork and beef meatballs submerged in rich San Marzano plum tomato sugo.
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-stone-200 flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-amber-400 text-neutral-950 flex items-center justify-center font-serif font-black text-xl border-2 border-neutral-900 shadow">
                JZ
              </div>
              <div>
                <h4 className="font-serif font-black text-stone-900">
                  Joey & Maria Zaza
                </h4>
                <p className="text-xs text-stone-500 font-bold">
                  Co-Founders & Head Artisans, Perth WA
                </p>
              </div>
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
};
