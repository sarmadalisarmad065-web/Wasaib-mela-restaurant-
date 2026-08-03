import React, { useState, useEffect } from 'react';
import { ShoppingBag, Moon, Sun, Menu, X, Phone, Calendar, UtensilsCrossed, ChevronRight } from 'lucide-react';
import { CONTACT_DATA } from '../data/restaurantData';

interface NavbarProps {
  darkMode: boolean;
  setDarkMode: (val: boolean | ((prev: boolean) => boolean)) => void;
  cartCount: number;
  onOpenCart: () => void;
  onOpenReservation: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  darkMode,
  setDarkMode,
  cartCount,
  onOpenCart,
  onOpenReservation,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#hero' },
    { name: 'About', href: '#about' },
    { name: 'Menu', href: '#menu' },
    { name: 'Deals', href: '#deals' },
    { name: 'Why Us', href: '#why-us' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'FAQ', href: '#faq' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const targetElement = document.querySelector(href);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Top Bar - Contact & Hours */}
      <div className={`hidden md:flex justify-between items-center px-6 lg:px-12 py-2 text-xs font-semibold tracking-wider uppercase transition-colors bg-[#04382A] text-amber-100 border-b border-amber-500/20`}>
        <div className="flex items-center gap-6">
          <a href={`tel:${CONTACT_DATA.phonePrimary}`} className="flex items-center gap-1.5 hover:text-amber-400 transition-colors">
            <Phone className="w-3.5 h-3.5 text-[#D97706]" />
            <span>{CONTACT_DATA.phonePrimary}</span>
          </a>
          <span className="text-amber-400/40">•</span>
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span>Multan's Premier Authentic Pakistani & Multani Cuisine</span>
          </span>
        </div>
        <div className="flex items-center gap-4">
          <span>⏰ {CONTACT_DATA.businessHoursWeekdays}</span>
          <span className="text-amber-400/40">|</span>
          <a
            href={CONTACT_DATA.socials.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#D97706] font-extrabold hover:underline"
          >
            WhatsApp Order
          </a>
        </div>
      </div>

      {/* Main Navbar */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 bg-[#064E3B] text-white border-b-4 border-[#D97706] shadow-xl ${
          isScrolled ? 'py-3 bg-[#064E3B]/95 backdrop-blur-md' : 'py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <a
            href="#hero"
            onClick={(e) => handleNavClick(e, '#hero')}
            className="flex items-center gap-3 group"
            id="nav-logo-btn"
          >
            <div className="w-10 h-10 sm:w-11 sm:h-11 bg-[#D97706] rounded-full flex items-center justify-center font-serif font-black text-xl shadow-lg border border-white text-white group-hover:scale-105 transition-transform">
              W
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-xl sm:text-2xl font-black tracking-tighter uppercase text-white">
                WASAIB MELA
              </span>
              <span className="text-[10px] uppercase tracking-widest text-[#D97706] font-bold -mt-1">
                Restaurant Multan
              </span>
            </div>
          </a>

          {/* Desktop Links */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-8 text-xs font-semibold tracking-widest uppercase">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-stone-100 hover:text-[#D97706] transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-[#D97706] hover:after:w-full after:transition-all"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Right Action Controls */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Dark Mode Toggle */}
            <button
              onClick={() => setDarkMode((prev) => !prev)}
              className="p-2 rounded-full transition-colors border border-emerald-700 bg-emerald-900/60 text-amber-300 hover:bg-[#D97706] hover:text-stone-950"
              title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              id="dark-mode-toggle-btn"
            >
              {darkMode ? <Sun className="w-4 h-4 sm:w-5 sm:h-5" /> : <Moon className="w-4 h-4 sm:w-5 sm:h-5" />}
            </button>

            {/* Cart Button */}
            <button
              onClick={onOpenCart}
              className="relative p-2 rounded-full transition-colors border border-emerald-700 bg-emerald-900/60 text-amber-300 hover:bg-[#D97706] hover:text-stone-950"
              title="View Order Cart"
              id="open-cart-btn"
            >
              <ShoppingBag className="w-4 h-4 sm:w-5 sm:h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#D97706] text-white font-black text-[10px] w-5 h-5 rounded-full flex items-center justify-center border border-white animate-bounce shadow-md">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Reservation CTA Button */}
            <button
              onClick={onOpenReservation}
              className="hidden sm:flex items-center gap-2 bg-[#7F1D1D] hover:bg-[#D97706] text-white font-bold px-5 py-2.5 rounded-full text-xs uppercase tracking-wider transition-all shadow-md active:scale-95 cursor-pointer"
              id="nav-reserve-btn"
            >
              <Calendar className="w-4 h-4" />
              <span>Order Online</span>
            </button>

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`lg:hidden p-2 rounded-lg border ${
                isScrolled && !darkMode
                  ? 'bg-stone-100 text-stone-900 border-stone-300'
                  : 'bg-stone-800/80 text-amber-300 border-stone-700'
              }`}
              id="mobile-menu-toggle-btn"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setMobileMenuOpen(false)}
          ></div>

          {/* Drawer Content */}
          <div className={`relative ml-auto w-4/5 max-w-sm h-full shadow-2xl flex flex-col p-6 overflow-y-auto ${
            darkMode ? 'bg-stone-900 text-stone-100' : 'bg-emerald-950 text-white'
          }`}>
            <div className="flex items-center justify-between pb-6 border-b border-amber-500/20">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-amber-500 flex items-center justify-center text-stone-950 font-bold">
                  WM
                </div>
                <div>
                  <h3 className="font-serif font-bold text-lg text-amber-200">Wasaib Mela</h3>
                  <p className="text-xs text-amber-400/80">Authentic Pakistani Dining</p>
                </div>
              </div>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 rounded-full bg-stone-800 text-stone-300 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Navigation Links */}
            <div className="flex flex-col gap-2 py-6">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="flex items-center justify-between p-3 rounded-xl hover:bg-amber-500/10 text-stone-200 hover:text-amber-300 font-medium transition-colors border border-transparent hover:border-amber-500/20"
                >
                  <span>{link.name}</span>
                  <ChevronRight className="w-4 h-4 text-amber-400" />
                </a>
              ))}
            </div>

            {/* Mobile Actions */}
            <div className="mt-auto pt-6 border-t border-amber-500/20 flex flex-col gap-3">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenReservation();
                }}
                className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-amber-500 to-amber-600 text-stone-950 font-bold py-3 rounded-xl shadow-lg"
              >
                <Calendar className="w-5 h-5" />
                <span>Reserve a Table</span>
              </button>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenCart();
                }}
                className="w-full flex items-center justify-center gap-2 bg-stone-800 hover:bg-stone-700 text-amber-300 font-medium py-3 rounded-xl border border-stone-700"
              >
                <ShoppingBag className="w-5 h-5" />
                <span>View Order Cart ({cartCount})</span>
              </button>

              <div className="text-center text-xs text-stone-400 mt-2">
                📞 {CONTACT_DATA.phonePrimary}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
