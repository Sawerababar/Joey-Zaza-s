import React, { useState } from 'react';
import { Clock, User, Tag, ArrowRight, X, Share2, BookOpen } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { BlogPost } from '../types';

interface BlogSectionProps {
  posts: BlogPost[];
}

export const BlogSection: React.FC<BlogSectionProps> = ({ posts }) => {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  return (
    <section id="blog" className="py-16 sm:py-24 bg-[#FAF7F2] font-sans border-t border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-black uppercase tracking-widest text-neutral-950 bg-amber-400 px-3.5 py-1 rounded-full border border-neutral-900 shadow-xs">
            PERTH FOOD & CATERING JOURNAL
          </span>
          <h2 className="font-serif font-black text-3xl sm:text-5xl text-stone-900 mt-3 tracking-tight">
            Joey Zaza's Culture & Recipes
          </h2>
          <p className="text-stone-700 font-medium text-sm mt-2">
            Stories on Italian sandwich heritage, Perth CBD event guides, and culinary secrets.
          </p>
        </div>

        {/* Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {posts.map((post, index) => (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              key={post.id}
              onClick={() => setSelectedPost(post)}
              className="bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer group flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-[16/9] overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 bg-[#8B0000] text-white text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded shadow">
                    {post.category}
                  </span>
                </div>

                <div className="p-6 space-y-3">
                  <div className="flex items-center gap-4 text-[11px] text-stone-500 font-bold">
                    <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {post.readTime}</span>
                    <span></span>
                    <span>{post.publishedDate}</span>
                  </div>

                  <h3 className="font-serif font-black text-2xl text-stone-900 group-hover:text-[#8B0000] transition-colors">
                    {post.title}
                  </h3>

                  <p className="text-xs text-stone-600 line-clamp-3 leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>
              </div>

              <div className="p-6 pt-0 flex items-center justify-between text-xs font-black text-[#8B0000]">
                <span>Read Full Story</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Modal Post Reader */}
        <AnimatePresence>
          {selectedPost && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.95, opacity: 0, y: 10 }}
                transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                className="relative w-full max-w-3xl bg-[#FAF7F2] dark:bg-[#161412] text-stone-900 dark:text-stone-100 rounded-3xl shadow-2xl border border-stone-300 dark:border-stone-800 overflow-hidden my-8 max-h-[85vh] flex flex-col"
              >
                
                <div className="relative h-64 sm:h-80 w-full shrink-0">
                  <img
                    src={selectedPost.image}
                    alt={selectedPost.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-black/30" />
                  <button
                    onClick={() => setSelectedPost(null)}
                    className="absolute top-4 right-4 p-2 rounded-full bg-black/60 text-white hover:bg-black/80 transition-colors z-10 cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                  <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.2, duration: 0.5 }}
                    className="absolute bottom-4 left-6 right-6"
                  >
                    <span className="text-[10px] uppercase font-bold text-[#8B0000] dark:text-amber-400 bg-amber-200/80 dark:bg-neutral-900/80 px-2.5 py-0.5 rounded">
                      {selectedPost.category}
                    </span>
                    <h3 className="font-serif font-bold text-2xl sm:text-3xl text-stone-900 dark:text-amber-50 mt-1">
                      {selectedPost.title}
                    </h3>
                  </motion.div>
                </div>

                <div className="p-6 sm:p-8 overflow-y-auto space-y-6 text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
                  
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="flex items-center gap-3 pb-4 border-b border-stone-200 dark:border-stone-800 text-xs text-stone-500"
                  >
                    <img
                      src={selectedPost.authorImage}
                      alt={selectedPost.author}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                    <div>
                      <strong className="text-stone-900 block">{selectedPost.author}</strong>
                      <span>{selectedPost.authorRole}  {selectedPost.publishedDate}</span>
                    </div>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    className="whitespace-pre-line leading-relaxed space-y-4 font-sans text-stone-800 dark:text-stone-200"
                  >
                    {selectedPost.content}
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="pt-4 border-t border-stone-200 dark:border-stone-800 flex items-center justify-between text-xs"
                  >
                    <div className="flex flex-wrap gap-1.5">
                      {selectedPost.tags.map((t) => (
                        <span key={t} className="bg-stone-200 dark:bg-neutral-800 px-2.5 py-1 rounded-full text-[10px] font-bold">
                          #{t}
                        </span>
                      ))}
                    </div>

                    <button
                      onClick={() => {
                        if (navigator.share) {
                          navigator.share({
                            title: selectedPost.title,
                            url: window.location.href
                          });
                        }
                      }}
                      className="flex items-center gap-1.5 text-[#8B0000] dark:text-amber-400 font-bold"
                    >
                      <Share2 className="w-4 h-4" />
                      <span>Share Article</span>
                    </button>
                  </motion.div>

                </div>

              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
};
