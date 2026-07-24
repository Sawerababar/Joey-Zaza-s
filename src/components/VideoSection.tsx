import React, { useState } from 'react';
import { Play, Eye, Clock, X, Volume2, VolumeX, Sparkles, Film, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { VideoItem } from '../types';
import { FEATURED_VIDEOS } from '../data/joeyZazasData';
import { SafeImage } from './SafeImage';

export const VideoSection: React.FC = () => {
  const [selectedVideo, setSelectedVideo] = useState<VideoItem | null>(null);
  const [isMuted, setIsMuted] = useState(false);

  return (
    <section id="videos" className="py-16 sm:py-24 bg-neutral-950 text-white font-sans relative overflow-hidden border-t border-amber-500/20">
      
      {/* Yellow Brand Glow Effect */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-yellow-400/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/30 text-amber-300 text-xs font-bold uppercase tracking-widest mb-3">
              <Film className="w-3.5 h-3.5" />
              <span>JOEY ZAZA'S TV & KITCHEN STORIES</span>
            </div>
            <h2 className="font-serif font-black text-3xl sm:text-5xl text-amber-50 tracking-tight">
              Watch How The Magic Is Made
            </h2>
            <p className="text-stone-300 text-sm mt-2 max-w-xl">
              From early morning bread baking at 45 St Georges Tce to 8-hour slow cooked meatballs and corporate catering rushes.
            </p>
          </div>

          <div className="flex items-center gap-2 self-start md:self-auto">
            <span className="text-xs font-bold text-amber-400 bg-amber-400/10 border border-amber-400/30 px-3 py-1.5 rounded-full">
              4 HD Videos Available
            </span>
          </div>
        </div>

        {/* Video Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {FEATURED_VIDEOS.map((video, index) => (
            <motion.div
              key={video.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.4 }}
              whileHover={{ y: -6 }}
              onClick={() => setSelectedVideo(video)}
              className="group cursor-pointer bg-neutral-900 rounded-2xl overflow-hidden border border-neutral-800 hover:border-amber-400/60 transition-all duration-300 flex flex-col justify-between shadow-xl"
            >
              <div>
                {/* Poster Thumbnail Container */}
                <div className="relative aspect-[16/9] overflow-hidden bg-black">
                  <SafeImage
                    src={video.posterImage}
                    alt={video.title}
                    fallbackCategory="food"
                    className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500 opacity-90 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-black/20 to-transparent" />

                  {/* Play Button Overlay */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <motion.div
                      whileHover={{ scale: 1.15 }}
                      whileTap={{ scale: 0.95 }}
                      className="w-12 h-12 rounded-full bg-amber-400 text-neutral-950 flex items-center justify-center shadow-2xl group-hover:bg-yellow-300 transition-colors"
                    >
                      <Play className="w-5 h-5 fill-neutral-950 ml-0.5" />
                    </motion.div>
                  </div>

                  {/* Duration Tag */}
                  <span className="absolute bottom-2.5 right-2.5 bg-black/80 backdrop-blur-md text-amber-300 text-[10px] font-bold px-2 py-0.5 rounded flex items-center gap-1 border border-neutral-700">
                    <Clock className="w-3 h-3" /> {video.duration}
                  </span>

                  {video.featured && (
                    <span className="absolute top-2.5 left-2.5 bg-amber-400 text-neutral-950 text-[9px] font-black uppercase px-2 py-0.5 rounded shadow tracking-wider">
                      ★ FEATURED
                    </span>
                  )}
                </div>

                {/* Video Info */}
                <div className="p-5 space-y-2">
                  <div className="flex items-center justify-between text-[10px] text-amber-400 font-bold uppercase tracking-wider">
                    <span>{video.category.replace('-', ' ')}</span>
                    {video.views && (
                      <span className="flex items-center gap-1 text-stone-400">
                        <Eye className="w-3 h-3" /> {video.views} views
                      </span>
                    )}
                  </div>

                  <h3 className="font-serif font-bold text-lg text-amber-50 group-hover:text-amber-300 transition-colors line-clamp-2 leading-snug">
                    {video.title}
                  </h3>

                  <p className="text-xs text-stone-400 line-clamp-2 leading-relaxed">
                    {video.description}
                  </p>
                </div>
              </div>

              <div className="p-5 pt-0 flex items-center gap-1 text-xs font-bold text-amber-400 group-hover:text-amber-300">
                <span>Play Kitchen Video</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Modal Player */}
        <AnimatePresence>
          {selectedVideo && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
              onClick={() => setSelectedVideo(null)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                transition={{ type: "spring", damping: 25 }}
                onClick={(e) => e.stopPropagation()}
                className="relative w-full max-w-4xl bg-neutral-900 border border-amber-400/40 rounded-3xl overflow-hidden shadow-2xl flex flex-col"
              >
                {/* Header Bar */}
                <div className="p-4 bg-neutral-950 flex items-center justify-between border-b border-neutral-800">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-amber-400 animate-pulse" />
                    <h3 className="font-serif font-bold text-base sm:text-lg text-amber-100">
                      {selectedVideo.title}
                    </h3>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setIsMuted(!isMuted)}
                      className="p-2 rounded-full bg-neutral-800 text-stone-300 hover:text-white hover:bg-neutral-700"
                    >
                      {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedVideo(null)}
                      className="p-2 rounded-full bg-amber-400 text-neutral-950 hover:bg-yellow-300 font-bold"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                {/* Video HTML5 Player */}
                <div className="relative aspect-video bg-black w-full overflow-hidden">
                  <video
                    src={selectedVideo.videoUrl}
                    poster={selectedVideo.posterImage}
                    controls
                    autoPlay
                    muted={isMuted}
                    className="w-full h-full object-cover"
                  >
                    Your browser does not support the video tag.
                  </video>
                </div>

                {/* Video Info Footer */}
                <div className="p-6 bg-neutral-900 space-y-2">
                  <div className="flex items-center gap-3 text-xs text-amber-400 font-bold">
                    <span>Duration: {selectedVideo.duration}</span>
                    <span>•</span>
                    <span>Category: {selectedVideo.category.toUpperCase()}</span>
                  </div>
                  <p className="text-stone-300 text-xs sm:text-sm leading-relaxed">
                    {selectedVideo.description}
                  </p>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
};
