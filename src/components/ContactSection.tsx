import React, { useState } from 'react';
import { CONTACT_DATA } from '../data/restaurantData';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, MessageCircle } from 'lucide-react';

interface ContactSectionProps {
  darkMode: boolean;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ darkMode }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('General Inquiry');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !message) return;
    setSent(true);
    setTimeout(() => {
      setSent(false);
      setName('');
      setEmail('');
      setMessage('');
    }, 3000);
  };

  return (
    <section id="contact" className={`py-20 relative transition-colors ${
      darkMode ? 'bg-stone-950 text-stone-100' : 'bg-stone-100/90 text-stone-900'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20 mb-3">
            <MapPin className="w-3.5 h-3.5" />
            <span>Visit Us in Multan</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
            Contact & <span className="text-amber-600 dark:text-amber-400">Location</span>
          </h2>
          <p className={`mt-3 text-sm sm:text-base ${
            darkMode ? 'text-stone-400' : 'text-stone-600'
          }`}>
            We are conveniently located in the heart of Multan. Drop by for a royal meal or get in touch for reservations and catering.
          </p>
        </div>

        {/* Contact Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {/* Address */}
          <div className={`p-6 rounded-3xl border ${
            darkMode ? 'bg-stone-900 border-stone-800' : 'bg-white border-stone-200 shadow-sm'
          }`}>
            <div className="w-12 h-12 rounded-2xl bg-[#D97706]/10 text-[#D97706] flex items-center justify-center mb-4">
              <MapPin className="w-6 h-6 text-[#D97706]" />
            </div>
            <h4 className="font-serif font-black text-lg mb-1 text-stone-900 dark:text-stone-100">Our Location</h4>
            <p className="text-xs text-stone-600 dark:text-stone-300 font-semibold leading-relaxed">
              {CONTACT_DATA.address}, {CONTACT_DATA.city}
            </p>
            <a
              href={CONTACT_DATA.googleMapShareUrl || "https://maps.app.goo.gl/TGrD0a2BYtGAYOqGv"}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-[#D97706] hover:underline"
            >
              <MapPin className="w-3.5 h-3.5" /> Open in Google Maps
            </a>
          </div>

          {/* Phone & WhatsApp */}
          <div className={`p-6 rounded-3xl border ${
            darkMode ? 'bg-stone-900 border-stone-800' : 'bg-white border-stone-200'
          }`}>
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-4">
              <Phone className="w-6 h-6" />
            </div>
            <h4 className="font-serif font-bold text-lg mb-1">Phone & WhatsApp</h4>
            <p className="text-xs text-stone-500 dark:text-stone-400">
              UAN: {CONTACT_DATA.phonePrimary}<br />
              Mobile: {CONTACT_DATA.phoneSecondary}
            </p>
            <a
              href={CONTACT_DATA.socials.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline"
            >
              <MessageCircle className="w-3.5 h-3.5" /> Chat on WhatsApp
            </a>
          </div>

          {/* Email */}
          <div className={`p-6 rounded-3xl border ${
            darkMode ? 'bg-stone-900 border-stone-800' : 'bg-white border-stone-200'
          }`}>
            <div className="w-12 h-12 rounded-2xl bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-4">
              <Mail className="w-6 h-6" />
            </div>
            <h4 className="font-serif font-bold text-lg mb-1">Email Address</h4>
            <p className="text-xs text-stone-500 dark:text-stone-400">
              {CONTACT_DATA.email}<br />
              catering@wasaibmela.pk
            </p>
          </div>

          {/* Opening Hours */}
          <div className={`p-6 rounded-3xl border ${
            darkMode ? 'bg-stone-900 border-stone-800' : 'bg-white border-stone-200'
          }`}>
            <div className="w-12 h-12 rounded-2xl bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center mb-4">
              <Clock className="w-6 h-6" />
            </div>
            <h4 className="font-serif font-bold text-lg mb-1">Operating Hours</h4>
            <p className="text-xs text-stone-500 dark:text-stone-400">
              Mon–Thu: 12:00 PM – 01:00 AM<br />
              Fri–Sun: 12:00 PM – 02:00 AM
            </p>
          </div>
        </div>

        {/* Maps Embed + Contact Form Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Map Frame */}
          <div className="lg:col-span-6 rounded-3xl overflow-hidden border-2 border-[#D97706]/40 shadow-xl min-h-[380px] relative bg-stone-800">
            {/* Marked Location Overlay Badge */}
            <div className="absolute top-4 left-4 z-10 bg-[#064E3B] text-white px-4 py-2.5 rounded-2xl shadow-2xl border border-[#D97706] flex items-center gap-2.5 max-w-[90%] sm:max-w-md">
              <div className="w-8 h-8 rounded-full bg-[#D97706] text-white flex items-center justify-center shrink-0 font-bold shadow-md">
                <MapPin className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[10px] uppercase font-bold text-amber-300 tracking-wider">Marked Location</p>
                <p className="text-xs font-black text-white truncate">19 Kassi, Vehari Road, Multan</p>
              </div>
            </div>

            <iframe
              title="Wasaib Mela Restaurant Multan Google Map Location"
              src={CONTACT_DATA.googleMapEmbedUrl}
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: '380px' }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>

          {/* Quick Contact Form */}
          <div className={`lg:col-span-6 p-8 rounded-3xl border shadow-xl flex flex-col justify-between ${
            darkMode ? 'bg-stone-900 border-stone-800' : 'bg-white border-stone-200'
          }`}>
            <div>
              <h3 className="font-serif font-bold text-2xl text-amber-600 dark:text-amber-400 mb-1">
                Send Us a Message
              </h3>
              <p className="text-xs text-stone-500 dark:text-stone-400 mb-6">
                Have questions about our menu, wedding catering, or private bookings?
              </p>

              {sent ? (
                <div className="text-center py-10">
                  <CheckCircle2 className="w-16 h-16 text-emerald-500 mx-auto mb-3" />
                  <h4 className="font-serif font-bold text-xl">Message Sent!</h4>
                  <p className="text-xs text-stone-500 dark:text-stone-400 mt-1">Our management team will get back to you shortly.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold mb-1">Your Name *</label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Ali Khan"
                        className={`w-full px-4 py-2.5 rounded-xl border text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 ${
                          darkMode ? 'bg-stone-950 border-stone-800 text-white' : 'bg-stone-50 border-stone-300'
                        }`}
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold mb-1">Email / Phone</label>
                      <input
                        type="text"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="ali@example.com"
                        className={`w-full px-4 py-2.5 rounded-xl border text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 ${
                          darkMode ? 'bg-stone-950 border-stone-800 text-white' : 'bg-stone-50 border-stone-300'
                        }`}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold mb-1">Topic</label>
                    <select
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className={`w-full px-4 py-2.5 rounded-xl border text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 ${
                        darkMode ? 'bg-stone-950 border-stone-800 text-white' : 'bg-stone-50 border-stone-300'
                      }`}
                    >
                      <option value="General Inquiry">General Inquiry</option>
                      <option value="Event Catering">Event & Wedding Catering</option>
                      <option value="Feedback">Dining Feedback</option>
                      <option value="Private Booking">Private Lounge Booking</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold mb-1">Your Message *</label>
                    <textarea
                      required
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Write your message here..."
                      className={`w-full px-4 py-2.5 rounded-xl border text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 ${
                        darkMode ? 'bg-stone-950 border-stone-800 text-white' : 'bg-stone-50 border-stone-300'
                      }`}
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-stone-950 font-bold py-3 rounded-xl shadow-lg transition-all text-xs sm:text-sm flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send Message</span>
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
