import React, { useState } from 'react';
import { FAQS } from '../data/restaurantData';
import { HelpCircle, ChevronDown, Sparkles } from 'lucide-react';

interface FAQSectionProps {
  darkMode: boolean;
}

export const FAQSection: React.FC<FAQSectionProps> = ({ darkMode }) => {
  const [openId, setOpenId] = useState<string>(FAQS[0].id);

  const toggleFAQ = (id: string) => {
    setOpenId((prev) => (prev === id ? '' : id));
  };

  return (
    <section id="faq" className={`py-20 relative transition-colors ${
      darkMode ? 'bg-stone-900 text-stone-100' : 'bg-stone-50 text-stone-900'
    }`}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20 mb-3">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Got Questions?</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
            Frequently Asked <span className="text-amber-600 dark:text-amber-400">Questions</span>
          </h2>
          <p className={`mt-3 text-sm sm:text-base ${
            darkMode ? 'text-stone-400' : 'text-stone-600'
          }`}>
            Find answers regarding our Halal certification, family seating, home delivery, and event bookings.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {FAQS.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                  darkMode
                    ? 'bg-stone-950 border-stone-800'
                    : 'bg-white border-stone-200 shadow-sm'
                }`}
              >
                <button
                  onClick={() => toggleFAQ(faq.id)}
                  className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 font-serif font-bold text-base sm:text-lg focus:outline-none cursor-pointer"
                  id={`faq-btn-${faq.id}`}
                >
                  <span className={isOpen ? 'text-amber-600 dark:text-amber-400' : ''}>
                    {faq.question}
                  </span>
                  <div className={`p-1.5 rounded-full transition-transform duration-300 ${
                    isOpen ? 'bg-amber-500 text-stone-950 rotate-180' : 'bg-stone-800/10 dark:bg-stone-800 text-stone-400'
                  }`}>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className={`px-5 pb-6 text-xs sm:text-sm leading-relaxed border-t pt-3 ${
                    darkMode ? 'text-stone-300 border-stone-800' : 'text-stone-600 border-stone-100'
                  }`}>
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
