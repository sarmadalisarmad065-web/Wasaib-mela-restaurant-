import React from 'react';
import { Leaf, ShieldCheck, ChefHat, Zap, Users, DollarSign, Sparkles } from 'lucide-react';

interface WhyChooseUsProps {
  darkMode: boolean;
}

export const WhyChooseUs: React.FC<WhyChooseUsProps> = ({ darkMode }) => {
  const features = [
    {
      icon: Leaf,
      title: 'Fresh Ingredients',
      description: '100% hand-slaughtered Zabiha Halal meats, organic farm tomatoes, and stone-ground daily spices.',
      color: 'from-emerald-500 to-emerald-700'
    },
    {
      icon: ShieldCheck,
      title: 'Hygienic Kitchen',
      description: 'State-of-the-art open view kitchen adhering strictly to international food safety and hygiene protocols.',
      color: 'from-blue-500 to-blue-700'
    },
    {
      icon: ChefHat,
      title: 'Experienced Ustad Chefs',
      description: 'Culinary masters with decades of experience perfecting slow-cooked Multani karahi and charcoal sajji.',
      color: 'from-amber-500 to-amber-700'
    },
    {
      icon: Zap,
      title: 'Fast & Hot Service',
      description: 'Quick wok preparation ensuring your meals arrive piping hot at your table or doorstep.',
      color: 'from-yellow-500 to-yellow-700'
    },
    {
      icon: Users,
      title: 'Family Friendly',
      description: 'Spacious private air-conditioned family enclosures and serene outdoor courtyard dining.',
      color: 'from-purple-500 to-purple-700'
    },
    {
      icon: DollarSign,
      title: 'Affordable Prices',
      description: 'Generous royal portions and uncompromising premium quality at the best value in Multan.',
      color: 'from-rose-500 to-rose-700'
    }
  ];

  return (
    <section id="why-us" className={`py-20 relative transition-colors ${
      darkMode ? 'bg-stone-950 text-stone-100' : 'bg-[#FDFBF7] text-stone-900'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest bg-[#D97706]/10 text-[#D97706] border border-[#D97706]/30 mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#D97706]" />
            <span>The Wasaib Mela Distinction</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-[#064E3B] dark:text-emerald-400">
            Why We <span className="text-[#D97706]">Stand Out</span>
          </h2>
          <p className={`mt-3 text-sm sm:text-base ${
            darkMode ? 'text-stone-400' : 'text-stone-600'
          }`}>
            We take immense pride in crafting exceptional culinary experiences built on tradition, quality, and warm Pakistani hospitality.
          </p>
        </div>

        {/* Feature Bento Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, idx) => {
            const IconComponent = feature.icon;
            // Bento background variations for visual rhythm
            const isFeaturedBento = idx === 0 || idx === 4;

            return (
              <div
                key={idx}
                className={`bento-card p-8 rounded-3xl border transition-all duration-300 group hover:-translate-y-1.5 shadow-sm hover:shadow-xl ${
                  isFeaturedBento && !darkMode
                    ? 'bg-[#064E3B] text-white border-emerald-900'
                    : darkMode
                    ? 'bg-stone-900 border-stone-800 hover:border-[#D97706]/40'
                    : 'bg-white border-[#E5E7EB] hover:border-[#D97706]'
                }`}
              >
                {/* Icon Box */}
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 shadow-md ${
                  isFeaturedBento && !darkMode
                    ? 'bg-[#D97706] text-white'
                    : 'bg-[#D97706]/10 text-[#D97706]'
                }`}>
                  <IconComponent className="w-7 h-7" />
                </div>

                <h3 className={`font-serif font-black text-xl mb-2 ${
                  isFeaturedBento && !darkMode ? 'text-amber-200' : 'text-stone-900 dark:text-stone-100'
                }`}>
                  {feature.title}
                </h3>

                <p className={`text-xs sm:text-sm leading-relaxed ${
                  isFeaturedBento && !darkMode
                    ? 'text-stone-200'
                    : darkMode
                    ? 'text-stone-400'
                    : 'text-stone-600'
                }`}>
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
