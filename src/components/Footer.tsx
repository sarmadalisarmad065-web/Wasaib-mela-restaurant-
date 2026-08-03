import React from 'react';
import { CONTACT_DATA } from '../data/restaurantData';
import { UtensilsCrossed, Phone, Mail, MapPin, Facebook, Instagram, Youtube, Heart } from 'lucide-react';

interface FooterProps {
  darkMode: boolean;
  onOpenPolicy: (type: 'privacy' | 'terms') => void;
}

export const Footer: React.FC<FooterProps> = ({ darkMode, onOpenPolicy }) => {
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetElement = document.querySelector(href);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className={`pt-16 pb-8 transition-colors ${
      darkMode ? 'bg-stone-950 text-stone-400 border-t border-stone-800' : 'bg-[#064E3B] text-stone-200 border-t-4 border-[#D97706]'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-stone-800/80">
          
          {/* Col 1 - Brand Info */}
          <div className="lg:col-span-2">
            <a href="#hero" onClick={(e) => handleNavClick(e, '#hero')} className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#D97706] text-white flex items-center justify-center font-serif font-black text-xl shadow-md border border-white">
                W
              </div>
              <span className="font-serif text-2xl font-black uppercase text-amber-200 tracking-tight">
                WASAIB MELA
              </span>
            </a>

            <p className="mt-4 text-xs sm:text-sm leading-relaxed max-w-sm text-stone-200 opacity-90">
              Multan's landmark destination for authentic Pakistani Karahi, Dum Biryani, and Charcoal BBQ. Celebrating 25+ years of royal culinary heritage.
            </p>

            {/* Social Links */}
            <div className="mt-6 flex items-center gap-3">
              <a
                href={CONTACT_DATA.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-stone-900/60 hover:bg-[#D97706] hover:text-white text-amber-300 flex items-center justify-center transition-colors border border-stone-700"
                title="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href={CONTACT_DATA.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-stone-900/60 hover:bg-[#D97706] hover:text-white text-amber-300 flex items-center justify-center transition-colors border border-stone-700"
                title="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={CONTACT_DATA.socials.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-stone-900/60 hover:bg-[#D97706] hover:text-white text-amber-300 flex items-center justify-center transition-colors border border-stone-700"
                title="YouTube"
              >
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2 - Quick Links */}
          <div>
            <h4 className="font-serif font-bold text-white text-base mb-4 border-b-2 border-[#D97706] pb-2 w-fit uppercase tracking-wider">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm uppercase tracking-wider font-semibold">
              <li>
                <a href="#about" onClick={(e) => handleNavClick(e, '#about')} className="hover:text-[#D97706] transition-colors">Our Story</a>
              </li>
              <li>
                <a href="#menu" onClick={(e) => handleNavClick(e, '#menu')} className="hover:text-[#D97706] transition-colors">Featured Menu</a>
              </li>
              <li>
                <a href="#deals" onClick={(e) => handleNavClick(e, '#deals')} className="hover:text-[#D97706] transition-colors">Special Deals</a>
              </li>
              <li>
                <a href="#gallery" onClick={(e) => handleNavClick(e, '#gallery')} className="hover:text-[#D97706] transition-colors">Photo Gallery</a>
              </li>
              <li>
                <a href="#reservation" onClick={(e) => handleNavClick(e, '#reservation')} className="hover:text-[#D97706] transition-colors">Table Reservation</a>
              </li>
            </ul>
          </div>

          {/* Col 3 - Menu Highlights */}
          <div>
            <h4 className="font-serif font-bold text-white text-base mb-4 border-b-2 border-[#D97706] pb-2 w-fit uppercase tracking-wider">
              Signature Specialties
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm font-medium">
              <li>Desi Chicken Karahi</li>
              <li>Royal Mutton Karahi</li>
              <li>Shahi Dum Biryani</li>
              <li>Charcoal Whole Sajji</li>
              <li>Beef Bone Marrow Nihari</li>
            </ul>
          </div>

          {/* Col 4 - Opening Hours */}
          <div>
            <h4 className="font-serif font-bold text-white text-base mb-4 border-b-2 border-[#D97706] pb-2 w-fit uppercase tracking-wider">
              Opening Hours
            </h4>
            <p className="text-xs sm:text-sm text-stone-200">
              <strong className="text-[#D97706]">Monday - Thursday:</strong><br />
              12:00 PM – 01:00 AM
            </p>
            <p className="text-xs sm:text-sm text-stone-200 mt-3">
              <strong className="text-[#D97706]">Friday - Sunday:</strong><br />
              12:00 PM – 02:00 AM
            </p>
          </div>

        </div>

        {/* Bottom Copyright & Policy Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-300 font-medium">
          <p>© {new Date().getFullYear()} Wasaib Mela Restaurant. All Rights Reserved.</p>

          <div className="flex items-center gap-6">
            <button
              onClick={() => onOpenPolicy('privacy')}
              className="hover:text-[#D97706] transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <span>•</span>
            <button
              onClick={() => onOpenPolicy('terms')}
              className="hover:text-[#D97706] transition-colors cursor-pointer"
            >
              Terms & Conditions
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
