import React, { useState } from 'react';
import { Search, Plus, Flame, Leaf, Filter } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { MenuItem } from '../types';
import { useCart } from '../context/CartContext';
import { SafeImage } from './SafeImage';
import { CategoryGrid } from './CategoryGrid';

interface MenuSectionProps {
  menuItems: MenuItem[];
  onSelectItem: (item: MenuItem) => void;
  externalCategory?: string;
  onSelectCategory?: (category: string) => void;
  externalSearch?: string;
}

export const MenuSection: React.FC<MenuSectionProps> = ({
  menuItems,
  onSelectItem,
  externalCategory,
  onSelectCategory,
  externalSearch = ''
}) => {
  const { addToCart } = useCart();
  const [internalCategory, setInternalCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>(externalSearch);
  const [dietaryFilter, setDietaryFilter] = useState<string>('all');

  const activeCategory = externalCategory !== undefined ? externalCategory : internalCategory;

  const handleCategoryChange = (catId: string) => {
    if (onSelectCategory) {
      onSelectCategory(catId);
    } else {
      setInternalCategory(catId);
    }
  };

  const categories = [
    { id: 'all', label: 'All Items' },
    { id: 'conti-rolls', label: 'Famous Conti Rolls' },
    { id: 'hot-paninis', label: 'Schiacciata & Subs' },
    { id: 'pasta-hot', label: 'Hot Pasta Sugo' },
    { id: 'salads', label: 'Fresh Salads' },
    { id: 'sweets-coffee', label: 'Cannoli & Espresso' },
  ];

  const dietaryFilters = [
    { id: 'all', label: 'All Diets' },
    { id: 'signature', label: '★ Signature' },
    { id: 'vegetarian', label: 'Vegetarian' },
    { id: 'vegan', label: 'Vegan' },
    { id: 'gluten-free', label: 'Gluten-Free' },
    { id: 'spicy', label: 'Spicy' },
  ];

  const filteredItems = menuItems.filter((item) => {
    // Category match
    const categoryMatch = activeCategory === 'all' || item.category === activeCategory;
    
    // Search match
    const currentSearch = (searchQuery || externalSearch).toLowerCase();
    const searchMatch =
      !currentSearch ||
      item.name.toLowerCase().includes(currentSearch) ||
      (item.italianName && item.italianName.toLowerCase().includes(currentSearch)) ||
      item.description.toLowerCase().includes(currentSearch);

    // Dietary match
    const dietaryMatch =
      dietaryFilter === 'all' || (item.dietary && item.dietary.includes(dietaryFilter as any));

    return categoryMatch && searchMatch && dietaryMatch;
  });

  return (
    <div className="font-sans">
      
      {/* Visual Circular Category Section (Modeled on "Our Categories" in the image layout) */}
      <CategoryGrid
        activeCategory={activeCategory}
        onSelectCategory={handleCategoryChange}
      />

      {/* Main Menu Grid Container */}
      <section id="menu" className="py-12 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="text-xs font-black uppercase tracking-widest text-neutral-950 bg-[#FBD914] px-3.5 py-1 rounded-full border border-neutral-950 shadow-xs">
              45 ST GEORGES TCE  PERTH CBD
            </span>
            <h2 className="font-serif font-black text-3xl sm:text-5xl text-neutral-950 mt-3 tracking-tight">
              {activeCategory === 'all' ? 'Popular Orders & Menu' : categories.find(c => c.id === activeCategory)?.label || 'Menu Selection'}
            </h2>
            <p className="text-sm sm:text-base text-stone-700 mt-2 font-medium">
              Made fresh to order with Nonna Zaza's 8-hour meatballs, artisan schiacciata, and imported Italian meats.
            </p>
          </div>

          {/* Search & Dietary Filters Bar */}
          <div className="mb-8 flex flex-col md:flex-row gap-4 items-center justify-between bg-white p-4 rounded-2xl shadow-sm border border-stone-200">
            
            {/* Search Input */}
            <div className="relative w-full md:w-80">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" />
              <input
                type="text"
                placeholder="Search prosciutto, cannoli, meatballs..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-stone-100 border border-stone-300 rounded-xl text-xs sm:text-sm text-stone-900 placeholder-stone-500 focus:outline-none focus:border-[#FBD914] font-medium"
              />
            </div>

            {/* Dietary Filter Pills */}
            <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
              <Filter className="w-4 h-4 text-stone-400 shrink-0 hidden sm:inline" />
              {dietaryFilters.map((df) => (
                <button
                  key={df.id}
                  onClick={() => setDietaryFilter(df.id)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                    dietaryFilter === df.id
                      ? 'bg-[#FBD914] text-neutral-950 shadow-xs border border-neutral-950'
                      : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                  }`}
                >
                  {df.label}
                </button>
              ))}
            </div>
          </div>

          {/* Category Filter Pills Row */}
          <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 border-b border-stone-200 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => handleCategoryChange(cat.id)}
                className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-black uppercase tracking-wider whitespace-nowrap transition-all cursor-pointer ${
                  activeCategory === cat.id
                    ? 'bg-[#FBD914] text-neutral-900 shadow-md'
                    : 'bg-white text-neutral-500 hover:text-neutral-900 hover:bg-gray-50'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Menu Cards Grid */}
          {filteredItems.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-2xl border border-stone-200 p-8 shadow-xs">
              <p className="text-stone-600 text-base font-serif">No delicious items match your search filter.</p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  handleCategoryChange('all');
                  setDietaryFilter('all');
                }}
                className="mt-4 px-5 py-2.5 bg-[#FBD914] text-neutral-950 font-black text-xs uppercase rounded-xl border border-neutral-950"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              <AnimatePresence>
                {filteredItems.map((item, index) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ delay: index * 0.04, duration: 0.3 }}
                    whileHover={{ y: -5 }}
                    className="group bg-white rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.06)] hover:shadow-[0_12px_40px_rgb(0,0,0,0.12)] transition-all duration-300 overflow-hidden flex flex-col justify-between"
                  >
                    <div>
                      {/* Image Container */}
                      <div
                        onClick={() => onSelectItem(item)}
                        className="relative aspect-[16/10] overflow-hidden cursor-pointer bg-stone-100"
                      >
                        <SafeImage
                          src={item.image}
                          alt={item.name}
                          fallbackCategory="food"
                          className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500"
                          loading="lazy"
                        />
                        
                        {/* Signature Yellow Price Tag */}
                        <div className="absolute top-3 right-3 bg-[#FBD914] text-neutral-950 font-black text-xs px-3 py-1 rounded-xl shadow-md border border-neutral-950">
                          ${item.price.toFixed(2)} AUD
                        </div>

                        {/* Dietary Overlay Badges */}
                        <div className="absolute bottom-3 left-3 flex flex-wrap gap-1">
                          {item.dietary?.includes('signature') && (
                            <span className="bg-[#8B0000] text-amber-100 text-[10px] font-black px-2 py-0.5 rounded-md shadow">
                              ★ SIGNATURE
                            </span>
                          )}
                          {item.dietary?.includes('spicy') && (
                            <span className="bg-orange-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-md shadow flex items-center gap-0.5">
                              <Flame className="w-3 h-3" /> SPICY
                            </span>
                          )}
                          {item.dietary?.includes('vegetarian') && (
                            <span className="bg-emerald-700 text-white text-[10px] font-bold px-2 py-0.5 rounded-md shadow flex items-center gap-0.5">
                              <Leaf className="w-3 h-3" /> VEG
                            </span>
                          )}
                          {item.dietary?.includes('gluten-free') && (
                            <span className="bg-blue-700 text-white text-[10px] font-bold px-2 py-0.5 rounded-md shadow">
                              GF OPTION
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Item Content */}
                      <div className="p-5">
                        <h3
                          onClick={() => onSelectItem(item)}
                          className="font-serif font-black text-xl text-neutral-900 group-hover:text-amber-500 transition-colors cursor-pointer"
                        >
                          {item.name}
                        </h3>
                        {/* 5 Stars Rating Inspired by Screenshot */}
                        <div className="flex gap-0.5 mt-2">
                          {[...Array(5)].map((_, i) => (
                            <svg key={i} className="w-4 h-4 text-[#FBD914] fill-current" viewBox="0 0 24 24">
                              <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                            </svg>
                          ))}
                        </div>
                        {item.italianName && (
                          <p className="text-xs font-serif italic text-neutral-500 mt-1">
                            {item.italianName}
                          </p>
                        )}
                        <p className="text-xs text-neutral-500 mt-3 line-clamp-3 leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>

                    {/* Card Actions */}
                    <div className="p-5 pt-0 flex items-center justify-between gap-3">
                      <button
                        onClick={() => onSelectItem(item)}
                        className="text-xs font-bold text-stone-600 hover:text-neutral-950 underline cursor-pointer"
                      >
                        Customize Roll &rarr;
                      </button>

                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => addToCart(item, 1)}
                        type="button"
                        className="py-2.5 px-4 bg-[#FBD914] hover:bg-[#ffe33d] text-neutral-900 font-black text-xs uppercase tracking-wider rounded-xl transition-all shadow-[0px_4px_10px_-2px_rgba(251,217,20,0.4)] flex items-center gap-1.5 cursor-pointer"
                      >
                        <Plus className="w-4 h-4 text-neutral-900" />
                        <span>Add</span>
                      </motion.button>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}

        </div>
      </section>
    </div>
  );
};
