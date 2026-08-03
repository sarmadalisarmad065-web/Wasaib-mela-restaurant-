import React, { useState } from 'react';
import { MenuItem, FoodCategory } from '../types';
import { FEATURED_DISHES } from '../data/restaurantData';
import { Search, Flame, Clock, Plus, Eye, Sparkles, Check } from 'lucide-react';

interface FeaturedDishesProps {
  darkMode: boolean;
  onAddToCart: (dish: MenuItem) => void;
  onQuickView: (dish: MenuItem) => void;
}

export const FeaturedDishes: React.FC<FeaturedDishesProps> = ({
  darkMode,
  onAddToCart,
  onQuickView,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<FoodCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [addedItemIds, setAddedItemIds] = useState<string[]>([]);

  const categories: FoodCategory[] = [
    'All',
    'Karahi & Handi',
    'BBQ & Sajji',
    'Pizza & Pasta',
    'Burgers, Rolls & Fries',
    'Rice & Biryani',
    'Bar & Beverages',
    'Drinks & Desserts',
  ];

  const filteredDishes = FEATURED_DISHES.filter((dish) => {
    const matchesCategory = selectedCategory === 'All' || dish.category === selectedCategory;
    const matchesSearch =
      dish.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (dish.urduName && dish.urduName.includes(searchQuery)) ||
      dish.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleAddWithFeedback = (dish: MenuItem) => {
    onAddToCart(dish);
    setAddedItemIds((prev) => [...prev, dish.id]);
    setTimeout(() => {
      setAddedItemIds((prev) => prev.filter((id) => id !== dish.id));
    }, 1500);
  };

  return (
    <section id="menu" className={`py-20 relative transition-colors ${
      darkMode ? 'bg-stone-950 text-stone-100' : 'bg-[#FDFBF7] text-stone-900'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest bg-[#D97706]/10 text-[#D97706] border border-[#D97706]/30 mb-3">
            <Flame className="w-3.5 h-3.5 text-[#D97706]" />
            <span>Royal Culinary Selection</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-[#064E3B] dark:text-emerald-400">
            Our Featured <span className="text-[#D97706]">Signature Menu</span>
          </h2>
          <p className={`mt-3 text-sm sm:text-base ${
            darkMode ? 'text-stone-400' : 'text-stone-600'
          }`}>
            Every dish is handcrafted using fresh hand-slaughtered meats, pure Desi Ghee, and secret Multani family spice blends.
          </p>
        </div>

        {/* Filter Bar & Search Bar Container */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10">
          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold uppercase tracking-wider transition-all whitespace-nowrap cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#D97706] text-white shadow-md scale-105'
                    : darkMode
                    ? 'bg-stone-900 text-stone-300 hover:bg-stone-800 border border-stone-800'
                    : 'bg-white text-stone-700 hover:bg-stone-100 border border-stone-200 shadow-sm'
                }`}
                id={`filter-tab-${cat.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Bar */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" />
            <input
              type="text"
              placeholder="Search Karahi, Biryani, Sajji..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={`w-full pl-10 pr-4 py-2.5 rounded-2xl text-xs sm:text-sm transition-all focus:outline-none focus:ring-2 focus:ring-[#D97706] ${
                darkMode
                  ? 'bg-stone-900 text-stone-100 border border-stone-800 placeholder-stone-500'
                  : 'bg-white text-stone-900 border border-stone-300 placeholder-stone-400 shadow-sm'
              }`}
            />
          </div>
        </div>

        {/* Dishes Grid */}
        {filteredDishes.length === 0 ? (
          <div className="text-center py-16 bg-stone-900/10 rounded-3xl border border-dashed border-stone-700">
            <p className="text-lg font-serif text-[#D97706] font-bold">No dishes found matching "{searchQuery}"</p>
            <p className="text-xs text-stone-400 mt-1">Try searching for Karahi, Biryani, BBQ, or Sajji.</p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
              }}
              className="mt-4 px-4 py-2 rounded-xl bg-[#D97706] text-white font-bold text-xs uppercase"
            >
              Clear Search
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredDishes.map((dish) => {
              const isAdded = addedItemIds.includes(dish.id);
              return (
                <div
                  key={dish.id}
                  className={`group bento-card rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col border ${
                    darkMode
                      ? 'bg-stone-900 border-stone-800 hover:border-[#D97706]/40'
                      : 'bg-white border-[#E5E7EB] hover:border-[#D97706]'
                  }`}
                  id={`dish-card-${dish.id}`}
                >
                  {/* Image Container with Badges */}
                  <div className="relative h-48 sm:h-52 overflow-hidden bg-stone-800">
                    <img
                      src={dish.image}
                      alt={dish.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-transparent to-transparent opacity-80 group-hover:opacity-60 transition-opacity"></div>

                    {/* Tag Badges */}
                    <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                      {dish.isPopular && (
                        <span className="bg-[#D97706] text-white font-black text-[10px] uppercase px-2.5 py-1 rounded-full shadow-md flex items-center gap-1 border border-white/20">
                          <Flame className="w-3 h-3 fill-white" /> Bestseller
                        </span>
                      )}
                      {dish.isChefSpecial && (
                        <span className="bg-[#064E3B] text-amber-200 font-extrabold text-[10px] uppercase px-2.5 py-1 rounded-full shadow-md border border-[#D97706]/40 flex items-center gap-1">
                          <Sparkles className="w-3 h-3 text-[#D97706]" /> Chef Special
                        </span>
                      )}
                    </div>

                    {/* Prep Time Tag */}
                    <div className="absolute bottom-3 right-3 bg-stone-900/90 text-amber-300 text-[11px] font-bold px-2.5 py-0.5 rounded-full border border-[#D97706]/30 flex items-center gap-1">
                      <Clock className="w-3 h-3 text-[#D97706]" />
                      <span>{dish.prepTime}</span>
                    </div>

                    {/* Quick View Hover Button */}
                    <button
                      onClick={() => onQuickView(dish)}
                      className="absolute inset-0 m-auto w-10 h-10 rounded-full bg-stone-950/80 text-[#D97706] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity transform group-hover:scale-110 shadow-xl border border-[#D97706]/40 cursor-pointer"
                      title="Quick View Details"
                    >
                      <Eye className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Card Body */}
                  <div className="p-5 flex flex-col flex-grow">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-serif font-bold text-base sm:text-lg tracking-tight group-hover:text-[#D97706] transition-colors text-stone-900 dark:text-stone-100">
                          {dish.name}
                        </h3>
                        {dish.urduName && (
                          <p className="text-xs font-serif text-[#D97706] font-semibold dir-rtl">
                            {dish.urduName}
                          </p>
                        )}
                      </div>
                      <span className="font-serif font-extrabold text-base sm:text-lg text-[#D97706] whitespace-nowrap">
                        PKR {dish.pricePKR.toLocaleString()}
                      </span>
                    </div>

                    <p className={`mt-2 text-xs sm:text-sm line-clamp-2 leading-relaxed flex-grow ${
                      darkMode ? 'text-stone-400' : 'text-stone-600'
                    }`}>
                      {dish.description}
                    </p>

                    <div className="mt-4 pt-3 border-t border-stone-100 dark:border-stone-800 flex items-center justify-between text-xs text-stone-500">
                      <span className="font-medium">Portion: {dish.portionSize}</span>
                      <span className={`px-2 py-0.5 rounded font-semibold text-[10px] ${
                        dish.spiceLevel === 'Spicy' || dish.spiceLevel === 'Extra Hot'
                          ? 'bg-rose-500/10 text-rose-600'
                          : 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400'
                      }`}>
                        🌶️ {dish.spiceLevel}
                      </span>
                    </div>

                    {/* Card Actions */}
                    <div className="mt-4 flex items-center gap-2">
                      <button
                        onClick={() => onQuickView(dish)}
                        className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold uppercase transition-colors cursor-pointer border ${
                          darkMode
                            ? 'border-stone-700 text-stone-300 hover:bg-stone-800'
                            : 'border-stone-200 text-stone-700 hover:bg-stone-100'
                        }`}
                      >
                        Details
                      </button>

                      <button
                        onClick={() => handleAddWithFeedback(dish)}
                        className={`py-2 px-4 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all shadow-md active:scale-95 cursor-pointer ${
                          isAdded
                            ? 'bg-[#064E3B] text-white'
                            : 'bg-[#D97706] hover:bg-[#b86303] text-white'
                        }`}
                      >
                        {isAdded ? (
                          <>
                            <Check className="w-3.5 h-3.5" />
                            <span>Added</span>
                          </>
                        ) : (
                          <>
                            <Plus className="w-3.5 h-3.5" />
                            <span>Order</span>
                          </>
                        )}
                      </button>
                    </div>

                  </div>
                </div>
              );
            })}
          </div>
        )}

      </div>
    </section>
  );
};
