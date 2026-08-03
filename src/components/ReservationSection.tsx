import React, { useState } from 'react';
import { ReservationData } from '../types';
import { Calendar, Users, Clock, Mail, Phone, User, MessageSquare, CheckCircle2, Sparkles, Download, Copy, Check } from 'lucide-react';

interface ReservationSectionProps {
  darkMode: boolean;
}

export const ReservationSection: React.FC<ReservationSectionProps> = ({ darkMode }) => {
  const [formData, setFormData] = useState<ReservationData>({
    name: '',
    phone: '',
    email: '',
    guests: 4,
    date: new Date().toISOString().split('T')[0],
    time: '20:00',
    diningArea: 'Family Dining Hall',
    specialRequests: '',
    occasion: 'None',
  });

  const [confirmedReservation, setConfirmedReservation] = useState<ReservationData | null>(null);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) return;

    const reservationPass: ReservationData = {
      ...formData,
      id: `WM-RES-${Math.floor(100000 + Math.random() * 900000)}`,
      status: 'Confirmed',
    };

    setConfirmedReservation(reservationPass);
  };

  const handleCopyPass = () => {
    if (!confirmedReservation) return;
    const details = `Wasaib Mela Table Reservation\nPass ID: ${confirmedReservation.id}\nName: ${confirmedReservation.name}\nGuests: ${confirmedReservation.guests}\nDate: ${confirmedReservation.date}\nTime: ${confirmedReservation.time}\nArea: ${confirmedReservation.diningArea}\nStatus: Confirmed`;
    navigator.clipboard.writeText(details);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="reservation" className={`py-20 relative overflow-hidden transition-colors ${
      darkMode ? 'bg-stone-900 text-stone-100' : 'bg-emerald-950 text-white'
    }`}>
      {/* Decorative Gold Radial Light */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column - Intro & Information */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-amber-400/20 text-amber-300 border border-amber-400/30 mb-4 w-fit">
              <Calendar className="w-3.5 h-3.5 text-amber-400" />
              <span>Instant Table Reservation</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
              Reserve Your <span className="text-amber-400">Royal Table</span>
            </h2>

            <p className="mt-4 text-sm sm:text-base text-stone-300 leading-relaxed">
              Ensure a seamless dining experience for family dinners, business celebrations, and grand daawats. Select your preferred dining area and time.
            </p>

            {/* Area Highlights */}
            <div className="mt-8 space-y-4">
              <div className="p-4 rounded-2xl bg-stone-900/60 border border-amber-500/20 flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-500/20 flex items-center justify-center text-amber-400 shrink-0">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-sm text-amber-300">Family AC Executive Lounges</h4>
                  <p className="text-xs text-stone-300">Private enclosed booths with full privacy for families and corporate meetings.</p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-stone-900/60 border border-amber-500/20 flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-500/20 flex items-center justify-center text-amber-400 shrink-0">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-sm text-amber-300">Courtyard & Fountain Seating</h4>
                  <p className="text-xs text-stone-300">Open-air traditional seating under stars with gentle water fountains.</p>
                </div>
              </div>
            </div>

            <div className="mt-8 text-xs text-amber-400/90 font-medium">
              📞 Direct Telephone Reservations: <strong className="text-white">{'+92 61 4589200'}</strong>
            </div>
          </div>

            {/* Right Column - Reservation Form Bento Card */}
            <div className="lg:col-span-7">
              <div className={`p-8 sm:p-10 rounded-3xl border shadow-2xl backdrop-blur-md bento-card ${
                darkMode ? 'bg-stone-950/90 border-stone-800' : 'bg-[#064E3B] border-[#D97706]/40 text-white'
              }`}>
                <h3 className="font-serif font-black text-2xl text-[#D97706] mb-6">
                  Book a Table Online
                </h3>

                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Name & Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-stone-200 mb-1">Full Name *</label>
                      <div className="relative">
                        <User className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" />
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="e.g. Chaudhry Umar"
                          className="w-full pl-10 pr-4 py-3 rounded-xl border border-stone-700 bg-stone-900 text-white text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#D97706]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-stone-200 mb-1">Phone / WhatsApp *</label>
                      <div className="relative">
                        <Phone className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" />
                        <input
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="+92 300 1234567"
                          className="w-full pl-10 pr-4 py-3 rounded-xl border border-stone-700 bg-stone-900 text-white text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#D97706]"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Email & Guests */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-stone-200 mb-1">Email Address</label>
                      <div className="relative">
                        <Mail className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" />
                        <input
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="umar@example.com"
                          className="w-full pl-10 pr-4 py-3 rounded-xl border border-stone-700 bg-stone-900 text-white text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#D97706]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-stone-200 mb-1">Number of Guests</label>
                      <div className="relative">
                        <Users className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" />
                        <select
                          value={formData.guests}
                          onChange={(e) => setFormData({ ...formData, guests: Number(e.target.value) })}
                          className="w-full pl-10 pr-4 py-3 rounded-xl border border-stone-700 bg-stone-900 text-white text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#D97706]"
                        >
                          {[1, 2, 3, 4, 5, 6, 7, 8, 10, 12, 15, 20, 25, 30].map((num) => (
                            <option key={num} value={num}>
                              {num} {num === 1 ? 'Guest' : 'Guests'}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Date & Time */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-stone-200 mb-1">Reservation Date</label>
                      <div className="relative">
                        <Calendar className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" />
                        <input
                          type="date"
                          required
                          value={formData.date}
                          onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                          className="w-full pl-10 pr-4 py-3 rounded-xl border border-stone-700 bg-stone-900 text-white text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#D97706]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-stone-200 mb-1">Preferred Time</label>
                      <div className="relative">
                        <Clock className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" />
                        <select
                          value={formData.time}
                          onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                          className="w-full pl-10 pr-4 py-3 rounded-xl border border-stone-700 bg-stone-900 text-white text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#D97706]"
                        >
                          <option value="12:30">12:30 PM (Lunch)</option>
                          <option value="13:30">01:30 PM (Lunch)</option>
                          <option value="14:30">02:30 PM (Lunch)</option>
                          <option value="19:30">07:30 PM (Dinner Slot 1)</option>
                          <option value="20:30">08:30 PM (Dinner Slot 2)</option>
                          <option value="21:30">09:30 PM (Dinner Slot 3)</option>
                          <option value="22:30">10:30 PM (Late Night)</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Dining Area Preference */}
                  <div>
                    <label className="block text-xs font-semibold text-stone-200 mb-1">Dining Area Preference</label>
                    <div className="grid grid-cols-2 gap-2">
                      {[
                        'Family Dining Hall',
                        'Courtyard & Fountain',
                        'Executive Private Lounge',
                        'Roof Garden'
                      ].map((area) => (
                        <button
                          type="button"
                          key={area}
                          onClick={() => setFormData({ ...formData, diningArea: area as any })}
                          className={`p-2.5 rounded-xl text-xs font-bold border transition-all text-left ${
                            formData.diningArea === area
                              ? 'bg-[#D97706] text-white border-[#D97706]'
                              : 'bg-stone-900 text-stone-300 border-stone-800 hover:border-stone-700'
                          }`}
                        >
                          {area}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-xs font-semibold text-stone-200 mb-1">Special Requests / Message</label>
                    <div className="relative">
                      <MessageSquare className="w-4 h-4 absolute left-3.5 top-3 text-stone-400" />
                      <textarea
                        rows={2}
                        value={formData.specialRequests}
                        onChange={(e) => setFormData({ ...formData, specialRequests: e.target.value })}
                        placeholder="e.g. Birthday cake arrangement, high chair for toddler..."
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-stone-700 bg-stone-900 text-white text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#D97706]"
                      ></textarea>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#D97706] hover:bg-[#b86303] text-white font-black py-4 rounded-xl shadow-xl transition-all text-sm sm:text-base uppercase tracking-wider cursor-pointer"
                    id="book-table-submit-btn"
                  >
                    Book Table Now
                  </button>
                </form>
              </div>
            </div>

        </div>
      </div>

      {/* Reservation Confirmation Pass Modal */}
      {confirmedReservation && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
          <div className="max-w-md w-full bg-stone-900 text-white rounded-3xl border-2 border-amber-500/40 p-6 sm:p-8 shadow-2xl relative">
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto mb-3">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-amber-400">
                Reservation Confirmed
              </span>
              <h3 className="font-serif font-bold text-2xl mt-1">Wasaib Mela Restaurant</h3>
              <p className="text-xs text-stone-400 mt-1">
                Pass Code: <strong className="text-amber-300">{confirmedReservation.id}</strong>
              </p>
            </div>

            {/* Pass Card Details */}
            <div className="mt-6 p-4 rounded-2xl bg-stone-950 border border-stone-800 space-y-2 text-xs">
              <div className="flex justify-between py-1 border-b border-stone-800">
                <span className="text-stone-400">Guest Name:</span>
                <span className="font-bold text-amber-200">{confirmedReservation.name}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-stone-800">
                <span className="text-stone-400">Phone:</span>
                <span>{confirmedReservation.phone}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-stone-800">
                <span className="text-stone-400">Date & Time:</span>
                <span className="font-bold text-emerald-400">{confirmedReservation.date} @ {confirmedReservation.time}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-stone-800">
                <span className="text-stone-400">Party Size:</span>
                <span>{confirmedReservation.guests} Guests</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-stone-400">Dining Area:</span>
                <span className="text-amber-300">{confirmedReservation.diningArea}</span>
              </div>
            </div>

            <p className="text-[11px] text-stone-400 text-center mt-4">
              Please present this pass code upon arrival. Table held for 15 mins.
            </p>

            <div className="mt-6 flex items-center gap-3">
              <button
                onClick={handleCopyPass}
                className="flex-1 bg-stone-800 hover:bg-stone-700 text-amber-300 font-semibold py-3 rounded-xl text-xs flex items-center justify-center gap-2 border border-stone-700"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                <span>{copied ? 'Copied!' : 'Copy Pass'}</span>
              </button>

              <button
                onClick={() => setConfirmedReservation(null)}
                className="flex-1 bg-gradient-to-r from-amber-500 to-amber-600 text-stone-950 font-bold py-3 rounded-xl text-xs"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
