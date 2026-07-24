import React from 'react';
import { motion } from 'motion/react';
import { SafeImage } from './SafeImage';

interface CategoryGridProps {
  onSelectCategory: (categoryId: string) => void;
  activeCategory: string;
}

export const CategoryGrid: React.FC<CategoryGridProps> = ({ onSelectCategory, activeCategory }) => {
  const categories = [
    {
      id: 'conti-rolls',
      title: 'Conti Rolls',
      subText: 'Perth\'s Famous #1',
      image: 'https://images.unsplash.com/photo-1553909489-cd47e0907980?auto=format&fit=crop&q=80&w=400',
    },
    {
      id: 'hot-paninis',
      title: 'Schiacciata Subs',
      subText: 'Hot Tuscan Flatbreads',
      image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&q=80&w=400',
    },
    {
      id: 'pasta-hot',
      title: 'Hot Pasta Sugo',
      subText: 'Nonna\'s Meatballs',
      image: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&q=80&w=400',
    },
    {
      id: 'salads',
      title: 'Italian Salads',
      subText: 'Fresh Caprese & Burrata',
      image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&q=80&w=400',
    },
    {
      id: 'sweets-coffee',
      title: 'Coffee & Cannoli',
      subText: 'Single-Origin Espresso',
      image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&q=80&w=400',
    },
    {
      id: 'catering',
      title: 'CBD Catering',
      subText: 'Office Platters',
      image: 'https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&q=80&w=400',
    },
  ];

  return (
    <div className="py-12 bg-[#FAF7F2] border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        
        {/* Section Header (Modeled on "TOP FOODS / Our Categories" in image) */}
        <div className="mb-8">
          <span className="text-[11px] font-black uppercase tracking-widest text-[#8B0000] bg-amber-200/80 px-3 py-1 rounded-full">
            EXPLORE THE MENU
          </span>
          <h2 className="font-serif font-black text-3xl sm:text-4xl text-neutral-950 mt-2 tracking-tight">
            Our Menu Categories
          </h2>
          <div className="w-12 h-1 bg-[#FBD914] mx-auto mt-2.5 rounded-full" />
        </div>

        {/* Circular Cards Grid (Modeled on layout picture) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 sm:gap-8 justify-items-center">
          {categories.map((cat) => {
            const isSelected = activeCategory === cat.id;
            return (
              <motion.button
                key={cat.id}
                whileHover={{ y: -6, scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => onSelectCategory(cat.id)}
                type="button"
                className="group flex flex-col items-center text-center cursor-pointer focus:outline-none w-full"
              >
                {/* Circular Thumbnail Container */}
                <div
                  className={`relative w-28 h-28 sm:w-32 sm:h-32 rounded-full p-1.5 transition-all duration-300 shadow-md ${
                    isSelected
                      ? 'bg-[#FBD914] ring-4 ring-[#FBD914] ring-offset-2 ring-offset-[#FAF7F2] scale-105'
                      : 'bg-white border-2 border-stone-200 group-hover:border-[#FBD914] group-hover:shadow-lg'
                  }`}
                >
                  <div className="w-full h-full rounded-full overflow-hidden relative">
                    <SafeImage
                      src={cat.image}
                      alt={cat.title}
                      fallbackCategory="food"
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  
                  {/* Selected Indicator Badge */}
                  {isSelected && (
                    <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 bg-neutral-950 text-[#FBD914] text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full shadow-sm border border-neutral-900">
                      ACTIVE
                    </div>
                  )}
                </div>

                {/* Category Title & Subtext */}
                <div className="mt-3">
                  <h3 className={`font-serif font-black text-base sm:text-lg tracking-tight transition-colors ${
                    isSelected ? 'text-[#8B0000]' : 'text-neutral-950 group-hover:text-[#8B0000]'
                  }`}>
                    {cat.title}
                  </h3>
                  <p className="text-xs text-stone-500 font-medium -mt-0.5">
                    {cat.subText}
                  </p>
                </div>
              </motion.button>
            );
          })}
        </div>

      </div>
    </div>
  );
};
