import React, { useState } from 'react';
import { X, Plus, Minus, ShoppingBag, Check } from 'lucide-react';
import { MenuItem } from '../types';
import { useCart } from '../context/CartContext';

interface ItemCustomizeModalProps {
  item: MenuItem | null;
  onClose: () => void;
}

export const ItemCustomizeModal: React.FC<ItemCustomizeModalProps> = ({ item, onClose }) => {
  if (!item) return null;

  const { addToCart } = useCart();

  const [quantity, setQuantity] = useState(1);
  const [selectedBread, setSelectedBread] = useState<string>(
    item.customizations?.breads?.[0] || 'Original Italian Roll'
  );
  const [selectedToppings, setSelectedToppings] = useState<{ name: string; price: number }[]>([]);
  const [selectedSauce, setSelectedSauce] = useState<string>(
    item.customizations?.sauces?.[0] || ''
  );
  const [specialInstructions, setSpecialInstructions] = useState('');

  const toggleTopping = (topping: { name: string; price: number }) => {
    if (selectedToppings.some(t => t.name === topping.name)) {
      setSelectedToppings(selectedToppings.filter(t => t.name !== topping.name));
    } else {
      setSelectedToppings([...selectedToppings, topping]);
    }
  };

  const extraPrice = selectedToppings.reduce((sum, t) => sum + t.price, 0);
  const unitPrice = item.price + extraPrice;
  const totalPrice = unitPrice * quantity;

  const handleAddToCart = () => {
    addToCart(item, quantity, {
      selectedBread,
      selectedToppings,
      selectedSauce,
      specialInstructions: specialInstructions.trim()
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="relative w-full max-w-lg bg-[#FAF7F2] text-stone-900 rounded-2xl shadow-2xl border border-stone-200 overflow-hidden my-8">
        
        {/* Header Image */}
        <div className="relative h-48 sm:h-56 w-full">
          <img
            src={item.image}
            alt={item.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#FAF7F2] via-transparent to-black/30" />
          <button
            onClick={onClose}
            className="absolute top-3 right-3 p-2 rounded-full bg-black/60 text-white hover:bg-black/80 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="absolute bottom-3 left-4 right-4">
            <span className="text-[10px] uppercase font-bold tracking-widest text-[#8B0000] dark:text-amber-400 bg-amber-200/80 dark:bg-neutral-900/80 px-2.5 py-0.5 rounded">
              {item.category.replace('-', ' ')}
            </span>
            <h3 className="font-serif font-bold text-2xl text-stone-900 dark:text-amber-50 mt-1">
              {item.name}
            </h3>
            {item.italianName && (
              <p className="text-xs font-serif italic text-amber-900/80 dark:text-amber-300">
                {item.italianName}
              </p>
            )}
          </div>
        </div>

        {/* Modal Scrollable Content */}
        <div className="p-6 space-y-6 max-h-[60vh] overflow-y-auto">
          <p className="text-sm text-stone-600 dark:text-stone-300 leading-relaxed">
            {item.description}
          </p>

          {/* Bread Choice */}
          {item.customizations?.breads && item.customizations.breads.length > 0 && (
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-stone-700 dark:text-stone-300 block">
                Choose Bread Base:
              </label>
              <div className="grid grid-cols-1 gap-2">
                {item.customizations.breads.map((b) => (
                  <button
                    key={b}
                    type="button"
                    onClick={() => setSelectedBread(b)}
                    className={`p-3 rounded-xl border text-xs font-medium flex items-center justify-between text-left transition-all cursor-pointer ${
                      selectedBread === b
                        ? 'border-[#8B0000] bg-amber-50 dark:bg-neutral-800 text-[#8B0000] dark:text-amber-400 font-bold shadow-sm'
                        : 'border-stone-200 dark:border-stone-800 bg-white dark:bg-neutral-900 text-stone-700 dark:text-stone-300 hover:border-amber-300'
                    }`}
                  >
                    <span>{b}</span>
                    {selectedBread === b && <Check className="w-4 h-4 text-[#8B0000] dark:text-amber-400" />}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Extra Toppings */}
          {item.customizations?.extraToppings && item.customizations.extraToppings.length > 0 && (
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-stone-700 dark:text-stone-300 block">
                Extra Gourmet Toppings:
              </label>
              <div className="grid grid-cols-1 gap-2">
                {item.customizations.extraToppings.map((top) => {
                  const isSelected = selectedToppings.some(t => t.name === top.name);
                  return (
                    <button
                      key={top.name}
                      type="button"
                      onClick={() => toggleTopping(top)}
                      className={`p-3 rounded-xl border text-xs font-medium flex items-center justify-between text-left transition-all cursor-pointer ${
                        isSelected
                          ? 'border-[#8B0000] bg-amber-50 dark:bg-neutral-800 text-[#8B0000] dark:text-amber-400 font-bold'
                          : 'border-stone-200 dark:border-stone-800 bg-white dark:bg-neutral-900 text-stone-700 dark:text-stone-300 hover:border-amber-300'
                      }`}
                    >
                      <span>{top.name}</span>
                      <span className="font-bold">+${top.price.toFixed(2)} AUD</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Special Instructions */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold uppercase tracking-wider text-stone-700 dark:text-stone-300 block">
              Special Kitchen Notes (e.g. Cut in half, extra paper):
            </label>
            <textarea
              rows={2}
              value={specialInstructions}
              onChange={(e) => setSpecialInstructions(e.target.value)}
              placeholder="E.g., No onions, extra hot chili oil, toasted extra crispy..."
              className="w-full p-3 bg-white dark:bg-neutral-900 border border-stone-300 dark:border-stone-700 rounded-xl text-xs text-stone-900 dark:text-stone-100 placeholder-stone-400 focus:outline-none focus:border-[#8B0000]"
            />
          </div>
        </div>

        {/* Modal Footer Controls */}
        <div className="p-4 sm:p-6 bg-stone-100 dark:bg-neutral-900 border-t border-stone-200 dark:border-stone-800 flex items-center justify-between gap-4">
          
          {/* Quantity Selector */}
          <div className="flex items-center gap-3 bg-white dark:bg-neutral-800 border border-stone-300 dark:border-stone-700 rounded-xl p-1.5 shadow-sm">
            <button
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              type="button"
              className="p-1 rounded-lg hover:bg-stone-200 dark:hover:bg-neutral-700 text-stone-700 dark:text-stone-300 cursor-pointer"
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="font-bold text-sm w-6 text-center">{quantity}</span>
            <button
              onClick={() => setQuantity(quantity + 1)}
              type="button"
              className="p-1 rounded-lg hover:bg-stone-200 dark:hover:bg-neutral-700 text-stone-700 dark:text-stone-300 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>

          {/* Add to Cart CTA */}
          <button
            onClick={handleAddToCart}
            type="button"
            className="flex-1 py-3.5 px-6 bg-[#8B0000] hover:bg-[#6b0000] text-amber-100 font-bold text-sm rounded-xl transition-all shadow-md flex items-center justify-between cursor-pointer"
          >
            <span className="flex items-center gap-2">
              <ShoppingBag className="w-4 h-4 text-amber-300" />
              <span>Add to Order</span>
            </span>
            <span>${totalPrice.toFixed(2)} AUD</span>
          </button>
        </div>

      </div>
    </div>
  );
};
