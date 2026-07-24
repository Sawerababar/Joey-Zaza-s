import React, { useState, useEffect } from 'react';
import { ShoppingBag, Phone, Menu as MenuIcon, X, Calendar, Settings, Film, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Logo } from './Logo';
import { useCart } from '../context/CartContext';
import { STORE_DETAILS } from '../data/joeyZazasData';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenBooking: () => void;
  onOpenCms: () => void;
  announcements?: { text: string; active: boolean }[];
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  onOpenBooking,
  onOpenCms,
  announcements = []
}) => {
  const { cart, setIsCartOpen } = useCart();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const cartItemsCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isStoreOpen = true; // Open status indicator
  const activeAnnouncement = announcements.find(a => a.active);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'menu', label: 'Menu & Order' },
    { id: 'videos', label: 'Videos & TV' },
    { id: 'catering', label: 'Catering & Events' },
    { id: 'about', label: 'Our Story' },
    { id: 'locations', label: 'Location & Hours' },
    { id: 'gift-cards', label: 'Gift Cards' },
    { id: 'blog', label: 'Journal' },
    { id: 'faqs', label: 'FAQs' },
  ];

  const handleNavClick = (id: string) => {
    setActiveTab(id);
    setMobileMenuOpen(false);
    
    // If videos tab clicked from home or elsewhere, scroll to videos section or switch tab
    if (id === 'videos' && activeTab === 'home') {
      const el = document.getElementById('videos');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 w-full font-sans shadow-xs">
      
      {/* Top Brand Announcement Bar in Signature Joey Zaza's Yellow */}
      {activeAnnouncement && (
        <div className="bg-amber-400 text-neutral-950 text-xs py-1.5 px-4 text-center font-bold flex items-center justify-center gap-2 shadow-xs">
          <Sparkles className="w-3.5 h-3.5 text-neutral-900 animate-bounce hidden sm:inline" />
          <span>{activeAnnouncement.text}</span>
          <button 
            onClick={() => handleNavClick('menu')}
            className="underline hover:text-[#8B0000] font-black ml-1 cursor-pointer"
          >
            Order Now &rarr;
          </button>
        </div>
      )}

      {/* Main Navbar Header */}
      <div
        className={`transition-all duration-500 ${
          isScrolled
            ? 'bg-neutral-950/85 backdrop-blur-xl shadow-2xl border-b border-white/10 py-3 text-white'
            : 'bg-neutral-950 border-b border-white/5 py-5 text-white'
        }`}
      >
        <div className="max-w-[85rem] mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          
          {/* Logo Component */}
          <button
            onClick={() => handleNavClick('home')}
            className="cursor-pointer focus:outline-none text-left transform hover:scale-105 transition-transform duration-300"
            id="brand-logo-btn"
          >
            <Logo size="md" variant="dark-bg" />
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-1 xl:space-x-2">
            {navLinks.map((link) => {
              const isActive = activeTab === link.id;
              return (
                <motion.button
                  key={link.id}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleNavClick(link.id)}
                  id={`nav-link-${link.id}`}
                  className={`px-4 py-2 rounded-full text-[11px] font-black uppercase tracking-[0.15em] transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'bg-amber-400/15 text-amber-400'
                      : 'text-stone-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {link.label}
                </motion.button>
              );
            })}
          </nav>

          {/* Right Action Bar */}
          <div className="flex items-center gap-2 sm:gap-3">
            
            {/* Admin Portal CMS */}
            <motion.button
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              onClick={onOpenCms}
              type="button"
              id="cms-admin-btn"
              title="Open Admin CMS Portal"
              className="hidden sm:flex items-center justify-center p-2 rounded-full text-stone-300 hover:bg-neutral-800 hover:text-amber-300 transition-colors"
            >
              <Settings className="w-4 h-4" />
            </motion.button>

            {/* Book Table Button */}
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.95 }}
              onClick={onOpenBooking}
              type="button"
              id="header-book-table-btn"
              className="hidden sm:inline-flex justify-center items-center gap-2 px-5 py-2 min-w-[130px] text-[11px] font-black uppercase tracking-widest rounded-full bg-transparent border-[1.5px] border-amber-400/70 text-amber-400 hover:bg-amber-400/10 transition-all duration-300 cursor-pointer"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Book Table</span>
            </motion.button>

            {/* Cart Drawer Trigger Button in Joey Zaza's Yellow (#FBD914) */}
            <motion.button
              whileHover={{ scale: 1.03, y: -1, boxShadow: "0px 8px 20px -6px rgba(251,217,20,0.5)" }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsCartOpen(true)}
              type="button"
              id="header-cart-btn"
              aria-label="View Active Order Cart"
              className="relative flex justify-center items-center gap-2 bg-[#FBD914] text-neutral-950 px-6 py-2 min-w-[130px] rounded-full font-black text-[11px] hover:bg-[#ffe33d] transition-all duration-300 shadow-md cursor-pointer border border-[#FBD914]"
            >
              <ShoppingBag className="w-3.5 h-3.5 text-neutral-950" />
              <span className="hidden sm:inline uppercase tracking-widest">Order Cart</span>
              {cartItemsCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-neutral-950 text-[#FBD914] font-black text-[10px] w-5 h-5 rounded-full flex items-center justify-center border-2 border-[#FBD914] shadow-xl">
                  {cartItemsCount}
                </span>
              )}
            </motion.button>

            {/* Mobile Menu Toggle Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              type="button"
              id="mobile-menu-toggle-btn"
              aria-label="Toggle Mobile Menu"
              className="lg:hidden p-2 text-stone-100 hover:bg-neutral-800 rounded-xl cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="lg:hidden fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex justify-end"
          >
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="w-4/5 max-w-sm bg-neutral-950 text-white h-full p-6 shadow-2xl flex flex-col justify-between overflow-y-auto border-l border-amber-400"
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-neutral-800">
                  <Logo size="sm" variant="dark-bg" />
                  <button
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-2 rounded-full text-stone-400 hover:bg-neutral-800"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                {/* Mobile Open Status Box */}
                <div className="my-4 p-3 rounded-xl bg-amber-400 text-neutral-950 text-xs space-y-1 font-bold shadow">
                  <div className="flex items-center justify-between font-black">
                    <span>45 St Georges Tce, Perth</span>
                    <span className="text-white bg-neutral-900 px-2 py-0.5 rounded text-[10px]">Open Mon-Sat</span>
                  </div>
                  <p className="text-neutral-900 font-medium">Famous Conti Rolls, Hot Paninis & Coffee</p>
                </div>

                {/* Mobile Navigation Links */}
                <div className="space-y-1 my-4">
                  {navLinks.map((link) => (
                    <button
                      key={link.id}
                      onClick={() => handleNavClick(link.id)}
                      className={`w-full text-left px-4 py-3 rounded-xl font-black text-xs uppercase tracking-wider transition-colors flex items-center justify-between ${
                        activeTab === link.id
                          ? 'bg-amber-400 text-neutral-950 shadow'
                          : 'text-stone-200 hover:bg-neutral-800 hover:text-amber-300'
                      }`}
                    >
                      <span>{link.label}</span>
                      <span>&rarr;</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Mobile Drawer Footer Actions */}
              <div className="pt-6 border-t border-neutral-800 space-y-3">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenBooking();
                  }}
                  className="w-full py-3 bg-amber-400 text-neutral-950 font-black text-xs uppercase tracking-wider rounded-xl flex items-center justify-center gap-2 shadow border border-neutral-950"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Book Table at Piazza</span>
                </button>

                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenCms();
                  }}
                  className="w-full py-2.5 bg-neutral-800 text-stone-200 font-bold text-xs rounded-xl flex items-center justify-center gap-2"
                >
                  <Settings className="w-4 h-4" />
                  <span>Admin CMS Portal</span>
                </button>

                <a
                  href={`tel:${STORE_DETAILS.phone.replace(/[^0-9]/g, '')}`}
                  className="flex items-center justify-center gap-2 text-xs font-black text-amber-400 py-2"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Call Store: {STORE_DETAILS.phone}</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
