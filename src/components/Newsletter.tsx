import React, { useState } from 'react';
import { Mail, CheckCircle2, Sparkles } from 'lucide-react';

interface NewsletterProps {
  darkMode: boolean;
}

export const Newsletter: React.FC<NewsletterProps> = ({ darkMode }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
  };

  return (
    <section className={`py-16 relative overflow-hidden transition-colors ${
      darkMode ? 'bg-stone-950 border-t border-b border-stone-800' : 'bg-emerald-900 text-white'
    }`}>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-amber-400/20 text-amber-300 border border-amber-400/30 mb-4">
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          <span>Wasaib Foodies Club</span>
        </div>

        <h2 className="font-serif text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
          Subscribe for Exclusive <span className="text-amber-400">Deals & Weekend Buffets</span>
        </h2>
        <p className="mt-2 text-xs sm:text-sm text-stone-300 max-w-xl mx-auto">
          Get secret discounts, seasonal menu previews, and festival dining invitations delivered straight to your inbox.
        </p>

        {subscribed ? (
          <div className="mt-8 max-w-md mx-auto p-4 rounded-2xl bg-emerald-800/80 border border-emerald-500 text-white flex items-center justify-center gap-3">
            <CheckCircle2 className="w-6 h-6 text-amber-400" />
            <span className="text-sm font-bold">You are subscribed! Welcome to Wasaib Mela Club.</span>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-8 max-w-lg mx-auto flex flex-col sm:flex-row items-center gap-3">
            <div className="relative w-full">
              <Mail className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-stone-400" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address..."
                className="w-full pl-11 pr-4 py-3.5 rounded-2xl bg-stone-900/90 text-white placeholder-stone-400 text-xs sm:text-sm border border-amber-500/30 focus:outline-none focus:ring-2 focus:ring-amber-400"
              />
            </div>
            <button
              type="submit"
              className="w-full sm:w-auto px-8 py-3.5 rounded-2xl bg-gradient-to-r from-amber-400 to-amber-600 hover:from-amber-300 hover:to-amber-500 text-stone-950 font-extrabold text-xs sm:text-sm transition-all shadow-lg whitespace-nowrap cursor-pointer"
            >
              Subscribe
            </button>
          </form>
        )}
      </div>
    </section>
  );
};
