import React, { useState } from 'react';
import { Star, Quote, CheckCircle2, Plus, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Review } from '../types';
import { SafeImage } from './SafeImage';

interface ReviewsSectionProps {
  reviews: Review[];
  onAddReview: (review: Review) => void;
}

export const ReviewsSection: React.FC<ReviewsSectionProps> = ({ reviews, onAddReview }) => {
  const [modalOpen, setModalOpen] = useState(false);
  const [author, setAuthor] = useState('');
  const [role, setRole] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [dish, setDish] = useState('The Famous Godfather Conti');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!author || !comment) return;

    const newRev: Review = {
      id: 'rev-' + Date.now(),
      author,
      role: role || 'Perth CBD Diner',
      rating,
      comment,
      date: 'Just now',
      verifiedOrder: true,
      dishRecommended: dish,
      avatar: `https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200`
    };

    onAddReview(newRev);
    setModalOpen(false);
    setAuthor('');
    setComment('');
  };

  return (
    <section className="py-16 sm:py-24 bg-[#FAF7F2] font-sans border-t border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <span className="text-xs font-black uppercase tracking-widest text-neutral-950 bg-amber-400 px-3.5 py-1 rounded-full border border-neutral-900 shadow-xs">
              GOOGLE 4.9 ★ VERIFIED REVIEWS
            </span>
            <h2 className="font-serif font-black text-3xl sm:text-5xl text-stone-900 mt-3 tracking-tight">
              Loved by Perth CBD
            </h2>
            <p className="text-stone-700 font-medium text-sm mt-2 max-w-xl">
              Over 1,200 5-star reviews from St Georges Terrace corporate partners, office teams, and Italian food enthusiasts.
            </p>
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setModalOpen(true)}
            type="button"
            className="px-5 py-3 bg-amber-400 hover:bg-yellow-300 text-neutral-950 font-black text-xs uppercase tracking-wider rounded-xl transition-colors shadow flex items-center gap-2 cursor-pointer border border-neutral-900 self-start md:self-auto"
          >
            <Plus className="w-4 h-4 text-neutral-950" />
            <span>Leave a Google Review</span>
          </motion.button>
        </div>

        {/* Reviews Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((rev, index) => (
            <motion.div
              key={rev.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.4 }}
              whileHover={{ y: -4 }}
              className="bg-white p-6 rounded-3xl border border-stone-200 shadow-sm flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                
                {/* Rating & Verified */}
                <div className="flex items-center justify-between">
                  <div className="flex text-amber-400">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>
                  {rev.verifiedOrder && (
                    <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-md flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" /> Verified Order
                    </span>
                  )}
                </div>

                <Quote className="w-8 h-8 text-amber-400/40" />
                
                <p className="text-xs sm:text-sm text-stone-800 leading-relaxed italic font-medium">
                  "{rev.comment}"
                </p>

                {rev.dishRecommended && (
                  <div className="text-[11px] font-bold text-stone-500 pt-2 border-t border-stone-100">
                    Recommended: <span className="text-amber-900 font-extrabold">{rev.dishRecommended}</span>
                  </div>
                )}
              </div>

              {/* Author Info */}
              <div className="flex items-center gap-3 pt-3 border-t border-stone-100">
                <SafeImage
                  src={rev.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200"}
                  alt={rev.author}
                  fallbackCategory="person"
                  className="w-10 h-10 rounded-full object-cover border-2 border-amber-400 shadow-xs"
                />
                <div>
                  <h4 className="font-extrabold text-xs text-stone-900">
                    {rev.author}
                  </h4>
                  <p className="text-[10px] text-stone-500 font-medium">
                    {rev.role} • {rev.date}
                  </p>
                </div>
              </div>

            </motion.div>
          ))}
        </div>

        {/* Write Review Modal */}
        <AnimatePresence>
          {modalOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4"
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="w-full max-w-md bg-[#FAF7F2] dark:bg-[#161412] text-stone-900 dark:text-stone-100 p-6 rounded-3xl shadow-2xl border border-amber-400/40 space-y-4 relative"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-serif font-black text-2xl text-stone-900 dark:text-amber-400">
                    Leave Joey Zaza's a Review
                  </h3>
                  <button
                    onClick={() => setModalOpen(false)}
                    className="p-1 rounded-full text-stone-500 hover:bg-stone-200 dark:hover:bg-neutral-800"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
                
                <form onSubmit={handleSubmit} className="space-y-3 text-xs">
                  <div>
                    <label className="font-bold block mb-1">Your Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="E.g. Anthony Rossi"
                      value={author}
                      onChange={(e) => setAuthor(e.target.value)}
                      className="w-full p-2.5 bg-white dark:bg-neutral-900 border border-stone-300 dark:border-stone-700 rounded-xl"
                    />
                  </div>

                  <div>
                    <label className="font-bold block mb-1">Occupation / Role</label>
                    <input
                      type="text"
                      placeholder="E.g. CBD Accountant / Local Foodie"
                      value={role}
                      onChange={(e) => setRole(e.target.value)}
                      className="w-full p-2.5 bg-white dark:bg-neutral-900 border border-stone-300 dark:border-stone-700 rounded-xl"
                    />
                  </div>

                  <div>
                    <label className="font-bold block mb-1">Star Rating</label>
                    <select
                      value={rating}
                      onChange={(e) => setRating(parseInt(e.target.value))}
                      className="w-full p-2.5 bg-white dark:bg-neutral-900 border border-stone-300 dark:border-stone-700 rounded-xl font-bold"
                    >
                      <option value={5}>5 Stars ★★★★★ (Exceptional)</option>
                      <option value={4}>4 Stars ★★★★☆ (Great)</option>
                    </select>
                  </div>

                  <div>
                    <label className="font-bold block mb-1">Favorite Dish Recommended</label>
                    <input
                      type="text"
                      value={dish}
                      onChange={(e) => setDish(e.target.value)}
                      className="w-full p-2.5 bg-white dark:bg-neutral-900 border border-stone-300 dark:border-stone-700 rounded-xl"
                    />
                  </div>

                  <div>
                    <label className="font-bold block mb-1">Your Review *</label>
                    <textarea
                      rows={3}
                      required
                      placeholder="Tell us about the continental roll, coffee, or corporate catering experience..."
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      className="w-full p-2.5 bg-white dark:bg-neutral-900 border border-stone-300 dark:border-stone-700 rounded-xl"
                    />
                  </div>

                  <div className="flex gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => setModalOpen(false)}
                      className="w-1/3 py-2.5 bg-stone-200 dark:bg-neutral-800 font-bold rounded-xl"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="w-2/3 py-2.5 bg-amber-400 hover:bg-yellow-300 text-neutral-950 font-black rounded-xl shadow border border-neutral-900"
                    >
                      Post Google Review
                    </button>
                  </div>
                </form>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
};
