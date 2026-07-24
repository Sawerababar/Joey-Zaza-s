import React from 'react';
import { MapPin, Phone, Mail, Clock, Navigation, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';
import { STORE_DETAILS } from '../data/joeyZazasData';
import { SafeImage } from './SafeImage';

export const LocationsSection: React.FC = () => {
  return (
    <section id="locations" className="py-16 sm:py-24 bg-white font-sans border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-black uppercase tracking-widest text-neutral-900 bg-[#FBD914] px-3.5 py-1 rounded-full shadow-xs">
            PERTH CBD FLAGSHIP SHOP
          </span>
          <h2 className="font-serif font-black text-3xl sm:text-5xl text-neutral-900 mt-3 tracking-tight">
            Find Us on St Georges Terrace
          </h2>
          <p className="text-stone-700 font-medium text-sm mt-2">
            Located at 45 St Georges Terrace, directly opposite Supreme Court Gardens.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          
          {/* Location Info Box */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white p-8 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-gray-50 space-y-6"
          >
            
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-amber-500 shrink-0 mt-1" />
                <div>
                  <h4 className="font-serif font-black text-lg text-stone-900">
                    Address
                  </h4>
                  <p className="text-xs sm:text-sm text-stone-700 font-medium mt-0.5">
                    {STORE_DETAILS.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-amber-500 shrink-0 mt-1" />
                <div>
                  <h4 className="font-serif font-black text-lg text-stone-900">
                    Phone & Catering Hotline
                  </h4>
                  <a
                    href={`tel:${STORE_DETAILS.phone.replace(/[^0-9]/g, '')}`}
                    className="text-xs sm:text-sm font-black text-amber-900 hover:underline mt-0.5 block"
                  >
                    {STORE_DETAILS.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-amber-500 shrink-0 mt-1" />
                <div>
                  <h4 className="font-serif font-black text-lg text-stone-900">
                    General & Corporate Email
                  </h4>
                  <p className="text-xs sm:text-sm text-stone-700 font-medium mt-0.5">
                    {STORE_DETAILS.email}
                  </p>
                </div>
              </div>
            </div>

            {/* Hours */}
            <div className="pt-4 border-t border-stone-200 space-y-2">
              <h4 className="font-serif font-black text-base text-stone-900 flex items-center gap-2">
                <Clock className="w-4 h-4 text-amber-500" />
                <span>Operating Hours</span>
              </h4>
              <div className="space-y-1.5 text-xs text-stone-700">
                {STORE_DETAILS.hours.map((h, i) => (
                  <div key={i} className="flex justify-between py-1 border-b border-stone-100">
                    <span>{h.days}:</span>
                    <span className="font-extrabold text-stone-900">{h.hours}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <motion.a
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                href={STORE_DETAILS.googleMapsUrl}
                target="_blank"
                rel="noreferrer"
                className="flex-1 py-3 px-4 bg-[#FBD914] hover:bg-[#ffe33d] text-neutral-900 font-black text-xs uppercase rounded-xl shadow flex items-center justify-center gap-2"
              >
                <Navigation className="w-4 h-4 text-neutral-900" />
                <span>Open Google Maps</span>
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                href={`tel:${STORE_DETAILS.phone.replace(/[^0-9]/g, '')}`}
                className="flex-1 py-3 px-4 bg-white text-neutral-900 font-bold text-xs uppercase rounded-xl flex items-center justify-center gap-2 border border-gray-200 hover:bg-gray-50"
              >
                <Phone className="w-4 h-4" />
                <span>Call Store</span>
              </motion.a>
            </div>

          </motion.div>

          {/* Map/Zone Image Representation Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="bg-white rounded-3xl overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-gray-50 relative h-[430px] flex flex-col justify-between p-6"
          >
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 0.4 }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className="absolute inset-0 w-full h-full overflow-hidden rounded-3xl"
            >
              <motion.div
                animate={{ scale: [1, 1.08, 1] }}
                transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
                className="w-full h-full"
              >
                <SafeImage
                  src="https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?auto=format&fit=crop&q=80&w=1000"
                  alt="Perth CBD Delivery Zone Joey Zaza's"
                  fallbackCategory="location"
                  className="w-full h-full object-cover grayscale mix-blend-multiply origin-center"
                />
              </motion.div>
            </motion.div>
            <div className="absolute inset-0 bg-gradient-to-b from-white/95 via-white/70 to-white/95 pointer-events-none rounded-3xl" />

            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="relative z-10"
            >
              <span className="bg-[#FBD914] text-neutral-900 text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-wider shadow">
                FREE CBD DELIVERY RADIUS
              </span>
              <h3 className="font-serif font-black text-2xl text-neutral-900 mt-2">
                Perth CBD & West Perth Express Zone
              </h3>
              <p className="text-xs text-neutral-600 mt-1 leading-relaxed max-w-sm">
                Free corporate catering delivery for orders over $250 AUD to St Georges Tce, Adelaide Tce, Mounts Bay Rd, and Kings Park Rd offices.
              </p>
            </motion.div>

            <motion.div 
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="relative z-10 bg-white/90 p-4 rounded-2xl shadow-lg border border-gray-100 backdrop-blur-md space-y-2 text-xs"
            >
              <div className="flex items-center gap-2 text-neutral-900 font-extrabold">
                <ShieldCheck className="w-4 h-4 text-[#FBD914]" />
                <span>Insulated Platter Delivery Boxes</span>
              </div>
              <p className="text-neutral-600 text-[11px]">
                Platter boxes delivered sealed with driver tracking directly to your office reception desk.
              </p>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
