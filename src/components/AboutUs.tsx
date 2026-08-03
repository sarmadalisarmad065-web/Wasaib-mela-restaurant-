import React from 'react';
import { Heart, Users, Sparkles, Award, ChefHat, CheckCircle2 } from 'lucide-react';
import { SIGNATURE_KARAHI_IMAGE } from '../data/restaurantData';

interface AboutUsProps {
  darkMode: boolean;
}

export const AboutUs: React.FC<AboutUsProps> = ({ darkMode }) => {
  return (
    <section id="about" className={`py-20 relative overflow-hidden ${
      darkMode ? 'bg-stone-900 text-stone-100' : 'bg-stone-50 text-stone-800'
    }`}>
      {/* Decorative Traditional Accent Gradient */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* Left Column - Image Stack & Badges */}
          <div className="relative">
            {/* Primary Main Image */}
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-amber-500/20 group">
              <img
                src={SIGNATURE_KARAHI_IMAGE}
                alt="Wasaib Mela Authentic Desi Karahi"
                className="w-full h-[400px] sm:h-[480px] object-cover group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-transparent to-transparent"></div>
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <p className="text-amber-400 font-serif font-bold text-lg">Traditional Iron Wok Cooking</p>
                <p className="text-stone-300 text-xs sm:text-sm">Prepared fresh with pure Desi Ghee & hand-pounded spices.</p>
              </div>
            </div>

            {/* Secondary Floating Accent Card */}
            <div className={`absolute -bottom-6 -right-2 sm:-right-6 p-4 sm:p-6 rounded-2xl shadow-2xl border flex items-center gap-4 max-w-xs ${
              darkMode ? 'bg-stone-800 border-amber-500/30 text-white' : 'bg-emerald-950 border-amber-400/40 text-white'
            }`}>
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-stone-950 font-bold shadow-lg shrink-0">
                <ChefHat className="w-7 h-7" />
              </div>
              <div>
                <p className="font-serif font-bold text-base text-amber-300">Master Ustad Chefs</p>
                <p className="text-xs text-stone-300">Preserving 3 Generations of Authentic Multani Culinary Recipes.</p>
              </div>
            </div>

            {/* Top Left Heritage Badge */}
            <div className="absolute -top-4 -left-2 sm:-left-4 bg-amber-500 text-stone-950 font-extrabold px-4 py-2 rounded-2xl shadow-xl flex items-center gap-2 text-xs sm:text-sm border-2 border-white">
              <Award className="w-4 h-4" />
              <span>Est. 1998 • Multan</span>
            </div>
          </div>

          {/* Right Column - Text & Narrative */}
          <div className="flex flex-col items-start">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20 mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Our Story & Cultural Heritage</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
              A Royal Celebration of <span className="text-amber-600 dark:text-amber-400">Pakistani & Multani</span> Cuisine
            </h2>

            <p className={`mt-6 text-base sm:text-lg leading-relaxed ${
              darkMode ? 'text-stone-300' : 'text-stone-600'
            }`}>
              Welcome to <strong className="text-amber-600 dark:text-amber-400">Wasaib Mela Restaurant</strong>, where culinary artistry meets the rich, hospitable soul of Multan. Named after the historic cultural region of <em>Wasaib</em>, our restaurant was founded on a simple promise: to serve uncompromised, authentic Pakistani dishes prepared exactly as they were in traditional royal kitchens.
            </p>

            <p className={`mt-4 text-sm sm:text-base leading-relaxed ${
              darkMode ? 'text-stone-300' : 'text-stone-600'
            }`}>
              From our famous wok-sizzled Desi Chicken Karahi and overnight slow-cooked Marrow Nihari, to whole bird Charcoal Sajji and clay pot Madhubani Handi, every dish uses fresh hand-slaughtered Zabiha meats, farm-fresh tomatoes, and spices crushed daily in stone mortars.
            </p>

            {/* Key Value Points */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3 w-full">
              {[
                '100% Fresh Zabiha Halal Meats',
                'Stone-Pounded Hand Spices & Pure Desi Ghee',
                'Warm Hospitality & Private Family Lounges',
                'Live Wood Charcoal BBQ & Tandoor'
              ].map((point, idx) => (
                <div key={idx} className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                  <span className="text-xs sm:text-sm font-semibold">{point}</span>
                </div>
              ))}
            </div>

            {/* Achievement Stats Bar */}
            <div className="mt-10 grid grid-cols-3 gap-4 w-full pt-8 border-t border-amber-500/20 text-center">
              <div>
                <p className="font-serif text-2xl sm:text-3xl font-extrabold text-amber-600 dark:text-amber-400">25+</p>
                <p className="text-xs font-medium text-stone-500 dark:text-stone-400 mt-1">Years Legacy</p>
              </div>
              <div>
                <p className="font-serif text-2xl sm:text-3xl font-extrabold text-amber-600 dark:text-amber-400">50K+</p>
                <p className="text-xs font-medium text-stone-500 dark:text-stone-400 mt-1">Happy Diners</p>
              </div>
              <div>
                <p className="font-serif text-2xl sm:text-3xl font-extrabold text-amber-600 dark:text-amber-400">100%</p>
                <p className="text-xs font-medium text-stone-500 dark:text-stone-400 mt-1">Fresh & Authentic</p>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
