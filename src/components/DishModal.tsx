import React, { useState } from 'react';
import { MenuItem } from '../types';
import { X, Clock, Flame, Check, Plus, ShieldCheck, Sparkles } from 'lucide-react';

interface DishModalProps {
  dish: MenuItem | null;
  onClose: () => void;
  onAddToCart: (dish: MenuItem, quantity: number, spice: string) => void;
  darkMode: boolean;
}

export const DishModal: React.FC<DishModalProps> = ({
  dish,
  onClose,
  onAddToCart,
  darkMode,
}) => {
  if (!dish) return null;

  const [quantity, setQuantity] = useState(1);
  const [selectedSpice, setSelectedSpice] = useState(dish.spiceLevel);
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    onAddToCart(dish, quantity, selectedSpice);
    setAdded(true);
    setTimeout(() => {
      setAdded(false);
      onClose();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className={`w-full max-w-xl rounded-3xl overflow-hidden border shadow-2xl relative transition-all ${
        darkMode ? 'bg-stone-900 border-stone-800 text-stone-100' : 'bg-white border-amber-900/10 text-stone-900'
      }`}>
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-stone-900/80 text-white hover:bg-amber-500 hover:text-stone-950 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Image Header */}
        <div className="relative h-60 sm:h-72 overflow-hidden bg-stone-900">
          <img
            src={dish.image}
            alt={dish.name}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950/90 via-stone-950/20 to-transparent"></div>

          <div className="absolute bottom-4 left-6 right-6 text-white">
            <span className="text-[10px] uppercase tracking-widest font-extrabold text-amber-400 bg-emerald-950/80 px-2.5 py-1 rounded-full border border-amber-400/30">
              {dish.category}
            </span>
            <h3 className="font-serif font-bold text-2xl sm:text-3xl mt-2 text-amber-100">
              {dish.name}
            </h3>
            {dish.urduName && (
              <p className="text-sm font-serif text-amber-400">{dish.urduName}</p>
            )}
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-6">
          <p className={`text-sm sm:text-base leading-relaxed ${
            darkMode ? 'text-stone-300' : 'text-stone-600'
          }`}>
            {dish.description}
          </p>

          {/* Quick Specifications */}
          <div className="grid grid-cols-3 gap-3 p-3 rounded-2xl bg-stone-950/10 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 text-center text-xs">
            <div>
              <span className="text-stone-400 block text-[10px]">Prep Time</span>
              <span className="font-bold text-amber-500 flex items-center justify-center gap-1 mt-0.5">
                <Clock className="w-3.5 h-3.5" /> {dish.prepTime}
              </span>
            </div>
            <div>
              <span className="text-stone-400 block text-[10px]">Portion</span>
              <span className="font-bold text-emerald-600 dark:text-emerald-400 mt-0.5 block">{dish.portionSize}</span>
            </div>
            <div>
              <span className="text-stone-400 block text-[10px]">Calories</span>
              <span className="font-bold text-amber-500 mt-0.5 block">{dish.calories || 'N/A'}</span>
            </div>
          </div>

          {/* Ingredients List */}
          <div>
            <h4 className="font-serif font-bold text-xs uppercase text-amber-500 tracking-wider mb-2">
              Key Ingredients
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {dish.ingredients.map((ing, idx) => (
                <span
                  key={idx}
                  className="px-2.5 py-1 rounded-xl text-xs bg-stone-800/20 dark:bg-stone-800 text-stone-300 border border-stone-700/50"
                >
                  {ing}
                </span>
              ))}
            </div>
          </div>

          {/* Spice Level Adjuster */}
          <div>
            <h4 className="font-serif font-bold text-xs uppercase text-amber-500 tracking-wider mb-2">
              Select Spice Preference
            </h4>
            <div className="grid grid-cols-4 gap-2">
              {(['Mild', 'Medium', 'Spicy', 'Extra Hot'] as const).map((spice) => (
                <button
                  key={spice}
                  type="button"
                  onClick={() => setSelectedSpice(spice)}
                  className={`py-2 px-2 rounded-xl text-xs font-semibold border transition-all ${
                    selectedSpice === spice
                      ? 'bg-amber-500 text-stone-950 border-amber-400 font-bold'
                      : 'bg-stone-800/10 dark:bg-stone-800 border-stone-700 text-stone-300'
                  }`}
                >
                  {spice}
                </button>
              ))}
            </div>
          </div>

          {/* Footer Actions: Quantity & Price */}
          <div className="pt-4 border-t border-stone-200 dark:border-stone-800 flex items-center justify-between gap-4">
            <div>
              <span className="text-[10px] text-stone-400 block uppercase font-bold">Total Price</span>
              <span className="font-serif font-extrabold text-2xl text-emerald-600 dark:text-emerald-400">
                PKR {(dish.pricePKR * quantity).toLocaleString()}
              </span>
            </div>

            <div className="flex items-center gap-3">
              {/* Quantity Counter */}
              <div className="flex items-center gap-2 bg-stone-800 p-1.5 rounded-2xl border border-stone-700">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-7 h-7 rounded-xl bg-stone-700 text-white font-bold flex items-center justify-center hover:bg-stone-600"
                >
                  -
                </button>
                <span className="w-5 text-center font-bold text-amber-300 text-sm">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-7 h-7 rounded-xl bg-stone-700 text-white font-bold flex items-center justify-center hover:bg-stone-600"
                >
                  +
                </button>
              </div>

              <button
                onClick={handleAdd}
                className={`py-3 px-6 rounded-2xl font-extrabold text-xs sm:text-sm flex items-center gap-2 transition-all shadow-lg active:scale-95 cursor-pointer ${
                  added
                    ? 'bg-emerald-600 text-white'
                    : 'bg-gradient-to-r from-amber-400 to-amber-600 text-stone-950 hover:from-amber-300 hover:to-amber-500'
                }`}
              >
                {added ? (
                  <>
                    <Check className="w-4 h-4" /> Added to Order
                  </>
                ) : (
                  <>
                    <Plus className="w-4 h-4" /> Add to Order
                  </>
                )}
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
