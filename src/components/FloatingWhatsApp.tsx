import React from 'react';
import { MessageCircle } from 'lucide-react';
import { CONTACT_DATA } from '../data/restaurantData';

export const FloatingWhatsApp: React.FC = () => {
  return (
    <a
      href={CONTACT_DATA.socials.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-40 bg-emerald-500 hover:bg-emerald-600 text-white p-3.5 sm:p-4 rounded-full shadow-2xl transition-all duration-300 transform hover:scale-110 flex items-center justify-center border-2 border-white animate-bounce"
      title="Chat with Wasaib Mela Restaurant on WhatsApp"
      id="floating-whatsapp-btn"
    >
      <MessageCircle className="w-6 h-6 sm:w-7 sm:h-7 fill-white" />
    </a>
  );
};
