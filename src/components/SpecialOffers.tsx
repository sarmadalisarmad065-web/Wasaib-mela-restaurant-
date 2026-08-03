import React from 'react';
import { SPECIAL_OFFERS } from '../data/restaurantData';
import { Deal } from '../types';
import { Tag, Users, CheckCircle, Sparkles, ArrowRight } from 'lucide-react';

interface SpecialOffersProps {
  darkMode: boolean;
  onClaimDeal: (deal: Deal) => void;
}

export const SpecialOffers: React.FC<SpecialOffersProps> = ({ darkMode, onClaimDeal }) => {
  return (
    <section id="deals" className={`py-20 relative overflow-hidden transition-colors ${
      darkMode ? 'bg-stone-900 text-stone-100' : 'bg-[#064E3B] text-white'
    }`}>
      {/* Background Decorative Gold Light Sparks */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-[#D97706]/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest bg-[#D97706]/20 text-amber-200 border border-[#D97706]/40 mb-3">
            <Tag className="w-3.5 h-3.5 text-[#D97706]" />
            <span>Exclusive Promotional Packages</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white">
            Special <span className="text-[#D97706]">Offers & Feasts</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-stone-200">
            Enjoy lavish dining combinations crafted for families, business lunches, weekend buffets, and grand celebration events.
          </p>
        </div>

        {/* Promotional Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {SPECIAL_OFFERS.map((offer, idx) => (
            <div
              key={offer.id}
              className={`bento-card rounded-3xl overflow-hidden border transition-all duration-300 flex flex-col sm:flex-row group ${
                darkMode
                  ? 'bg-stone-950 border-stone-800 hover:border-[#D97706]/50 shadow-2xl'
                  : 'bg-[#04382A] border-amber-400/20 hover:border-amber-400/50 shadow-2xl'
              }`}
              id={`deal-card-${offer.id}`}
            >
              {/* Image side */}
              <div className="sm:w-2/5 relative h-56 sm:h-auto overflow-hidden shrink-0">
                <img
                  src={offer.image}
                  alt={offer.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 sm:bg-gradient-to-r sm:from-transparent sm:to-stone-950/80"></div>
                
                {/* Badge Tag */}
                <div className="absolute top-3 left-3 bg-[#D97706] text-white font-black text-[10px] uppercase px-3 py-1 rounded-full shadow-lg border border-white/20">
                  {offer.badge}
                </div>

                {/* Servings */}
                <div className="absolute bottom-3 left-3 bg-stone-900/90 text-amber-300 text-xs font-bold px-2.5 py-1 rounded-xl border border-[#D97706]/30 flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5 text-[#D97706]" />
                  <span>{offer.serves}</span>
                </div>
              </div>

              {/* Text Content side */}
              <div className="p-6 sm:w-3/5 flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div>
                      <h3 className="font-serif font-black text-xl text-amber-200 group-hover:text-amber-400 transition-colors">
                        {offer.title}
                      </h3>
                      <p className="text-xs text-[#D97706] font-bold uppercase tracking-wider">{offer.subTitle}</p>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-stone-300 mt-2 leading-relaxed">
                    {offer.description}
                  </p>

                  {/* Included Items Checklist */}
                  <div className="mt-4 space-y-1.5">
                    {offer.itemsIncluded.slice(0, 4).map((item, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs text-stone-200">
                        <CheckCircle className="w-3.5 h-3.5 text-[#D97706] shrink-0" />
                        <span className="truncate">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footer Pricing & CTA */}
                <div className="mt-6 pt-4 border-t border-amber-500/20 flex items-center justify-between">
                  <div>
                    <div className="flex items-baseline gap-2">
                      <span className="font-serif font-black text-xl text-[#D97706]">
                        PKR {offer.pricePKR.toLocaleString()}
                      </span>
                      <span className="text-xs text-stone-400 line-through">
                        PKR {offer.originalPricePKR.toLocaleString()}
                      </span>
                    </div>
                    {offer.expiryNotice && (
                      <p className="text-[10px] text-amber-300/80 mt-0.5">{offer.expiryNotice}</p>
                    )}
                  </div>

                  <button
                    onClick={() => onClaimDeal(offer)}
                    className="bg-[#D97706] hover:bg-[#b86303] text-white font-extrabold px-4 py-2.5 rounded-xl text-xs uppercase tracking-wider flex items-center gap-1.5 shadow-lg transition-all transform active:scale-95 cursor-pointer"
                    id={`claim-deal-btn-${offer.id}`}
                  >
                    <span>Claim Deal</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
