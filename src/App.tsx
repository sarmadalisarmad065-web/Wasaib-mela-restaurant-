import React, { useState, useEffect } from 'react';
import { MenuItem, CartItem, Deal } from './types';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutUs } from './components/AboutUs';
import { FeaturedDishes } from './components/FeaturedDishes';
import { SpecialOffers } from './components/SpecialOffers';
import { WhyChooseUs } from './components/WhyChooseUs';
import { Gallery } from './components/Gallery';
import { CustomerReviews } from './components/CustomerReviews';
import { ReservationSection } from './components/ReservationSection';
import { ContactSection } from './components/ContactSection';
import { FAQSection } from './components/FAQSection';
import { Newsletter } from './components/Newsletter';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { DishModal } from './components/DishModal';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { ScrollToTop } from './components/ScrollToTop';
import { PolicyModal } from './components/PolicyModal';
import { UtensilsCrossed } from 'lucide-react';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem('wasaib_theme');
    return saved ? saved === 'dark' : true;
  });

  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [quickViewDish, setQuickViewDish] = useState<MenuItem | null>(null);
  const [policyModal, setPolicyModal] = useState<'privacy' | 'terms' | null>(null);

  useEffect(() => {
    localStorage.setItem('wasaib_theme', darkMode ? 'dark' : 'light');
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 700);
    return () => clearTimeout(timer);
  }, []);

  const handleAddToCart = (dish: MenuItem, quantity: number = 1, spice?: string) => {
    setCart((prev) => {
      const existingIndex = prev.findIndex((item) => item.dish.id === dish.id);
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += quantity;
        if (spice) updated[existingIndex].selectedSpice = spice;
        return updated;
      }
      return [...prev, { dish, quantity, selectedSpice: spice || dish.spiceLevel }];
    });
  };

  const handleClaimDeal = (deal: Deal) => {
    // Create a dummy dish representation for the deal to add to cart
    const dealDish: MenuItem = {
      id: deal.id,
      name: deal.title,
      category: 'Karahi & Handi',
      pricePKR: deal.pricePKR,
      description: deal.description,
      ingredients: deal.itemsIncluded,
      spiceLevel: 'Medium',
      image: deal.image,
      prepTime: '30 mins',
      portionSize: deal.serves,
    };

    handleAddToCart(dealDish, 1);
    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (dishId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.dish.id === dishId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const handleRemoveItem = (dishId: string) => {
    setCart((prev) => prev.filter((item) => item.dish.id !== dishId));
  };

  const handleOpenReservation = () => {
    const reservationSection = document.querySelector('#reservation');
    if (reservationSection) {
      reservationSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  if (loading) {
    return (
      <div className="fixed inset-0 z-50 bg-stone-950 flex flex-col items-center justify-center text-white">
        <div className="w-16 h-16 rounded-full bg-amber-500 p-1 animate-spin mb-4 shadow-2xl flex items-center justify-center">
          <div className="w-full h-full bg-emerald-950 rounded-full flex items-center justify-center">
            <UtensilsCrossed className="w-8 h-8 text-amber-400" />
          </div>
        </div>
        <h2 className="font-serif font-bold text-2xl tracking-widest text-amber-300">WASAIB MELA</h2>
        <p className="text-xs text-amber-400/80 uppercase tracking-widest mt-1">Restaurant Multan</p>
      </div>
    );
  }

  return (
    <div className={`min-h-screen font-sans transition-colors duration-300 ${
      darkMode ? 'bg-stone-950 text-stone-100' : 'bg-stone-50 text-stone-900'
    }`}>
      {/* Sticky Header / Navbar */}
      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        cartCount={cart.reduce((sum, item) => sum + item.quantity, 0)}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenReservation={handleOpenReservation}
      />

      {/* Main Sections */}
      <main>
        <Hero onOpenReservation={handleOpenReservation} />
        <AboutUs darkMode={darkMode} />
        <FeaturedDishes
          darkMode={darkMode}
          onAddToCart={(dish) => handleAddToCart(dish, 1)}
          onQuickView={(dish) => setQuickViewDish(dish)}
        />
        <SpecialOffers darkMode={darkMode} onClaimDeal={handleClaimDeal} />
        <WhyChooseUs darkMode={darkMode} />
        <Gallery darkMode={darkMode} />
        <CustomerReviews darkMode={darkMode} />
        <ReservationSection darkMode={darkMode} />
        <ContactSection darkMode={darkMode} />
        <FAQSection darkMode={darkMode} />
        <Newsletter darkMode={darkMode} />
      </main>

      {/* Footer */}
      <Footer darkMode={darkMode} onOpenPolicy={(type) => setPolicyModal(type)} />

      {/* Interactive Drawers & Modals */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCart([])}
      />

      <DishModal
        dish={quickViewDish}
        onClose={() => setQuickViewDish(null)}
        onAddToCart={(dish, qty, spice) => handleAddToCart(dish, qty, spice)}
        darkMode={darkMode}
      />

      <PolicyModal
        type={policyModal}
        onClose={() => setPolicyModal(null)}
        darkMode={darkMode}
      />

      {/* Floating Utilities */}
      <FloatingWhatsApp />
      <ScrollToTop />
    </div>
  );
}
