import React, { useState } from 'react';
import { MapPin, Phone, Mail, Instagram, Facebook, Clock, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';
import { Logo } from './Logo';
import { STORE_DETAILS } from '../data/joeyZazasData';

interface FooterProps {
  onNavigate: (tab: string) => void;
  onOpenBooking: () => void;
  onOpenCms: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenBooking, onOpenCms }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer className="bg-white text-neutral-600 font-sans pt-16 pb-12 border-t-4 border-[#FBD914]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-gray-100">
          
          {/* Col 1: Branding & Heritage */}
          <div className="space-y-4">
            <Logo size="md" variant="default" />
            <p className="text-xs text-neutral-500 leading-relaxed pt-2">
              Perth CBD's legendary Italian sandwich bar at 45 St Georges Tce. Handcrafted continental rolls, Nonna's authentic 8-hour braised meats, specialty WA roasted coffee, and executive corporate catering.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href={STORE_DETAILS.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-full bg-amber-400 text-neutral-950 font-bold flex items-center justify-center hover:bg-yellow-300 transition-colors shadow-xs"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={STORE_DETAILS.facebook}
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="w-9 h-9 rounded-full bg-[#FBD914] text-neutral-900 font-bold flex items-center justify-center hover:bg-[#ffe33d] transition-colors shadow-xs"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <button
                onClick={onOpenCms}
                title="Admin Staff Portal"
                className="text-xs text-neutral-400 hover:text-amber-500 underline ml-2 cursor-pointer"
              >
                Staff Portal
              </button>
            </div>
          </div>

          {/* Col 2: Location & Opening Hours */}
          <div className="space-y-4">
            <h4 className="font-serif font-black text-lg text-neutral-900 tracking-wide flex items-center gap-2">
              <Clock className="w-4 h-4 text-amber-500" />
              <span>Hours & Location</span>
            </h4>
            <div className="space-y-2 text-xs text-neutral-600">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                <a
                  href={STORE_DETAILS.googleMapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-amber-500 transition-colors"
                >
                  Ground Level, 45 St Georges Tce<br />Perth WA 6000, Australia
                </a>
              </div>
              <div className="pt-2 border-t border-gray-100 space-y-2 text-xs">
                {STORE_DETAILS.hours.map((h, i) => (
                  <div key={i} className="grid grid-cols-[140px_1fr] gap-2 items-start">
                    <span className="text-neutral-500 font-medium">{h.days}:</span>
                    <span className="font-bold text-amber-600">{h.hours}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Col 3: Quick Navigation */}
          <div className="space-y-4">
            <h4 className="font-serif font-black text-lg text-neutral-900 tracking-wide">
              Quick Links
            </h4>
            <ul className="space-y-2 text-xs text-neutral-500">
              <li>
                <button
                  onClick={() => onNavigate('menu')}
                  className="hover:text-amber-400 transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <span>&rsaquo;</span> Order Conti Roll Pickup
                </button>
              </li>

              <li>
                <button
                  onClick={() => onNavigate('catering')}
                  className="hover:text-amber-400 transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <span>&rsaquo;</span> Corporate Catering Quote
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenBooking}
                  className="hover:text-amber-400 transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <span>&rsaquo;</span> Book Outdoor Piazza Table
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('about')}
                  className="hover:text-amber-400 transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <span>&rsaquo;</span> Nonna's Heritage Story
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('gift-cards')}
                  className="hover:text-amber-400 transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <span>&rsaquo;</span> Purchase e-Gift Cards
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: VIP Newsletter & Hotline */}
          <div className="space-y-4">
            <h4 className="font-serif font-black text-lg text-neutral-900 tracking-wide">
              Joey Zaza's VIP Club
            </h4>
            <p className="text-xs text-neutral-500 leading-relaxed">
              Subscribe for secret menu drops, Perth CBD catering discounts, and special Italian wine night invitations.
            </p>
            
            {subscribed ? (
              <div className="bg-emerald-950/90 border border-emerald-500 text-emerald-300 p-3 rounded-xl text-xs flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 shrink-0 text-emerald-400" />
                <span>Grazie! You're on Joey Zaza's VIP Perth list.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2">
                <input
                  type="email"
                  required
                  placeholder="Enter your work email..."
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl text-xs text-neutral-900 placeholder-neutral-400 focus:outline-none focus:border-amber-400"
                />
                <button
                  type="submit"
                  className="w-full py-2.5 bg-[#FBD914] hover:bg-[#ffe33d] text-neutral-900 font-black text-xs uppercase tracking-wider rounded-xl transition-colors shadow"
                >
                  Join VIP Club
                </button>
              </form>
            )}

            <div className="pt-2">
              <a
                href={`tel:${STORE_DETAILS.phone.replace(/[^0-9]/g, '')}`}
                className="inline-flex items-center gap-2 text-xs font-black text-amber-600 hover:text-amber-500"
              >
                <Phone className="w-4 h-4 text-amber-500" />
                <span>Catering Hotline: {STORE_DETAILS.phone}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Rights */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-neutral-400 gap-4">
          <p>&copy; {new Date().getFullYear()} Joey Zaza's Famous Italian Kitchen. 45 St Georges Tce, Perth WA.</p>
          <div className="flex items-center gap-4">
            <button onClick={() => onNavigate('faqs')} className="hover:underline">Privacy Policy</button>
            <button onClick={() => onNavigate('faqs')} className="hover:underline">Terms of Service</button>
            <button onClick={() => onNavigate('locations')} className="hover:underline">Contact Us</button>
          </div>
        </div>
      </div>
    </footer>
  );
};
