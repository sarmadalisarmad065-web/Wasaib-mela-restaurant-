import React from 'react';
import { UtensilsCrossed, Calendar, Flame, ShieldCheck, Award, Star, ArrowDown } from 'lucide-react';
import { HERO_IMAGE } from '../data/restaurantData';

interface HeroProps {
  onOpenReservation: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenReservation }) => {
  const scrollToMenu = () => {
    const menuSection = document.querySelector('#menu');
    if (menuSection) {
      menuSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative min-h-[92vh] flex items-center justify-center overflow-hidden bg-stone-950">
      {/* Background Image with Dark Vignette Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={HERO_IMAGE}
          alt="Authentic Pakistani Feast at Wasaib Mela Restaurant"
          className="w-full h-full object-cover object-center scale-105 animate-pulse transition-transform duration-10000"
          referrerPolicy="no-referrer"
        />
        {/* Multilayer gradient vignette overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/75 to-stone-950/50"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-950/80 via-stone-950/60 to-rose-950/60"></div>
      </div>

      {/* Decorative Traditional Border Patterns */}
      <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-amber-600 via-amber-300 to-amber-600 z-10"></div>

      {/* Hero Central Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center flex flex-col items-center">
        {/* Cultural Badge Header */}
        <div className="inline-flex items-center gap-2 bg-[#064E3B] border-2 border-[#D97706] px-4 py-1.5 rounded-full text-[#D97706] text-xs sm:text-sm font-bold uppercase tracking-[0.2em] shadow-2xl mb-6">
          <Flame className="w-4 h-4 text-[#D97706] animate-bounce" />
          <span>Established 1998 • Authentic Taste of Multan</span>
        </div>

        {/* Restaurant Emblem Badge */}
        <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-[#D97706] p-1 shadow-2xl mb-6 border-2 border-white transform hover:rotate-6 transition-transform flex items-center justify-center">
          <div className="w-full h-full bg-[#064E3B] rounded-full flex flex-col items-center justify-center text-white">
            <UtensilsCrossed className="w-8 h-8 sm:w-10 sm:h-10 text-[#D97706] drop-shadow" />
            <span className="text-[9px] uppercase tracking-widest font-black text-amber-200 mt-0.5">Wasaib</span>
          </div>
        </div>

        {/* Main Heading */}
        <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white tracking-tight leading-tight max-w-4xl drop-shadow-lg">
          Experience the Authentic <br />
          <span className="text-[#D97706]">Taste of Pakistan</span>
        </h1>

        {/* Subheading */}
        <p className="mt-6 text-base sm:text-lg text-stone-200 max-w-2xl font-sans leading-relaxed opacity-90">
          Fresh ingredients, traditional recipes, and unforgettable flavors cooked over wood fires from the heart of Multan.
        </p>

        {/* CTA Buttons */}
        <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center gap-4 sm:gap-6 w-full sm:w-auto">
          <button
            onClick={scrollToMenu}
            className="w-full sm:w-auto flex items-center justify-center gap-3 bg-[#D97706] hover:bg-[#b86303] text-white font-bold uppercase tracking-wider px-8 py-4 rounded-xl text-sm shadow-xl transition-all transform hover:-translate-y-0.5 active:scale-95 cursor-pointer"
            id="hero-view-menu-btn"
          >
            <UtensilsCrossed className="w-5 h-5" />
            <span>View Full Menu</span>
          </button>

          <button
            onClick={onOpenReservation}
            className="w-full sm:w-auto flex items-center justify-center gap-3 bg-[#7F1D1D] hover:bg-[#992222] text-white font-bold uppercase tracking-wider px-8 py-4 rounded-xl text-sm border-2 border-white/20 shadow-xl transition-all transform hover:-translate-y-0.5 active:scale-95 cursor-pointer"
            id="hero-reserve-table-btn"
          >
            <Calendar className="w-5 h-5 text-[#D97706]" />
            <span>Book Table</span>
          </button>
        </div>

        {/* Quick Highlights Bento Cards Row */}
        <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 w-full max-w-4xl pt-8 border-t border-[#D97706]/30 text-xs sm:text-sm font-semibold">
          <div className="flex items-center justify-center gap-2 bg-[#064E3B]/80 p-3 rounded-2xl border border-emerald-700/50 backdrop-blur-sm text-white">
            <ShieldCheck className="w-4 h-4 text-[#D97706]" />
            <span>100% Zabiha Halal</span>
          </div>
          <div className="flex items-center justify-center gap-2 bg-[#064E3B]/80 p-3 rounded-2xl border border-emerald-700/50 backdrop-blur-sm text-white">
            <Flame className="w-4 h-4 text-[#D97706]" />
            <span>Fresh Charcoal BBQ</span>
          </div>
          <div className="flex items-center justify-center gap-2 bg-[#064E3B]/80 p-3 rounded-2xl border border-emerald-700/50 backdrop-blur-sm text-white">
            <Award className="w-4 h-4 text-[#D97706]" />
            <span>25+ Years Culinary</span>
          </div>
          <div className="flex items-center justify-center gap-2 bg-[#064E3B]/80 p-3 rounded-2xl border border-emerald-700/50 backdrop-blur-sm text-white">
            <Star className="w-4 h-4 text-[#D97706] fill-[#D97706]" />
            <span>4.9 / 5 Rated Diners</span>
          </div>
        </div>
      </div>

      {/* Down Arrow Floating Indicator */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 hidden sm:block">
        <button
          onClick={scrollToMenu}
          className="p-2 rounded-full bg-stone-900/80 text-amber-400 border border-amber-500/30 animate-bounce hover:bg-stone-800 transition-colors"
          title="Scroll Down"
        >
          <ArrowDown className="w-5 h-5" />
        </button>
      </div>
    </section>
  );
};
