import React, { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';

export const ScrollToTop: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 400) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  if (!isVisible) return null;

  return (
    <button
      onClick={scrollToTop}
      className="fixed bottom-6 left-6 z-40 bg-stone-900/90 hover:bg-amber-500 hover:text-stone-950 text-amber-400 p-3 rounded-full shadow-2xl transition-all duration-300 border border-amber-500/30 cursor-pointer"
      title="Scroll to Top"
      id="scroll-to-top-btn"
    >
      <ArrowUp className="w-5 h-5" />
    </button>
  );
};
