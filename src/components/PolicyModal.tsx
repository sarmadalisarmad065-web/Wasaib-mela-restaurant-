import React from 'react';
import { X, Shield, FileText } from 'lucide-react';

interface PolicyModalProps {
  type: 'privacy' | 'terms' | null;
  onClose: () => void;
  darkMode: boolean;
}

export const PolicyModal: React.FC<PolicyModalProps> = ({ type, onClose, darkMode }) => {
  if (!type) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className={`w-full max-w-2xl max-h-[80vh] rounded-3xl overflow-hidden border shadow-2xl relative flex flex-col ${
        darkMode ? 'bg-stone-900 border-stone-800 text-stone-100' : 'bg-white border-amber-900/10 text-stone-900'
      }`}>
        {/* Modal Header */}
        <div className="p-6 border-b border-stone-200 dark:border-stone-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {type === 'privacy' ? (
              <Shield className="w-5 h-5 text-amber-500" />
            ) : (
              <FileText className="w-5 h-5 text-amber-500" />
            )}
            <h3 className="font-serif font-bold text-xl text-amber-500">
              {type === 'privacy' ? 'Privacy Policy' : 'Terms & Conditions'}
            </h3>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-full bg-stone-800 text-stone-300 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content Scroll */}
        <div className="p-6 overflow-y-auto space-y-4 text-xs sm:text-sm leading-relaxed">
          {type === 'privacy' ? (
            <>
              <p>
                <strong>Wasaib Mela Restaurant</strong> is committed to protecting your personal information and privacy when visiting our website or dining at our premises.
              </p>
              <h4 className="font-bold text-amber-400 mt-2">1. Information We Collect</h4>
              <p>We collect details you provide voluntarily when booking table reservations or placing online takeaway orders, including your name, telephone number, email address, and dining preferences.</p>
              
              <h4 className="font-bold text-amber-400 mt-2">2. How We Use Your Data</h4>
              <p>Your details are strictly used to fulfill table reservations, verify delivery orders, send order confirmations, and notify you regarding special weekend buffer promotions or festival events.</p>

              <h4 className="font-bold text-amber-400 mt-2">3. Data Protection</h4>
              <p>We never sell, rent, or trade customer information to third-party advertisers. All online transactions and forms utilize secure encryption protocols.</p>
            </>
          ) : (
            <>
              <p>
                Welcome to <strong>Wasaib Mela Restaurant</strong>. By making reservations or ordering through our digital platform, you agree to comply with the following terms:
              </p>
              <h4 className="font-bold text-amber-400 mt-2">1. Table Reservation Policy</h4>
              <p>Reserved tables will be held for up to 15 minutes past the scheduled arrival time before releasing to waiting guests during peak weekend dining hours.</p>

              <h4 className="font-bold text-amber-400 mt-2">2. Food Delivery & Takeaway</h4>
              <p>Estimated delivery times are subject to traffic conditions in Multan. All food items are prepared fresh on order; cancellations are accepted within 5 minutes of order placement.</p>

              <h4 className="font-bold text-amber-400 mt-2">3. Quality Guarantee</h4>
              <p>All meats served at Wasaib Mela are 100% fresh Zabiha Halal. If you have specific dietary allergies, please inform our service team prior to ordering.</p>
            </>
          )}
        </div>

        <div className="p-4 border-t border-stone-200 dark:border-stone-800 text-right">
          <button
            onClick={onClose}
            className="px-6 py-2 rounded-xl bg-amber-500 text-stone-950 font-bold text-xs"
          >
            Close Window
          </button>
        </div>
      </div>
    </div>
  );
};
