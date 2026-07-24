import React, { useState } from 'react';
import { Users, Calendar, Utensils, CheckCircle, Calculator, Clock, Send, Sparkles, Building } from 'lucide-react';
import { CATERING_PACKAGES } from '../data/joeyZazasData';

export const CateringWizard: React.FC = () => {
  const [guests, setGuests] = useState<number>(15);
  const [selectedPackage, setSelectedPackage] = useState<string>(CATERING_PACKAGES[0].id);
  const [eventDate, setEventDate] = useState<string>('');
  const [eventTime, setEventTime] = useState<string>('12:00 PM');
  
  // Contact Form
  const [contactName, setContactName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [dietaryNotes, setDietaryNotes] = useState('');
  const [address, setAddress] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const activePackage = CATERING_PACKAGES.find(p => p.id === selectedPackage) || CATERING_PACKAGES[0];
  const calculatedEstimate = activePackage.pricePerPerson * Math.max(guests, activePackage.minPeople);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="catering" className="py-16 sm:py-24 bg-gray-50 text-neutral-900 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-xs font-bold uppercase tracking-widest text-neutral-900 bg-[#FBD914] px-3.5 py-1 rounded-full shadow-xs">
            EXECUTIVE & EVENT CATERING  PERTH CBD
          </span>
          <h2 className="font-serif font-extrabold text-3xl sm:text-5xl text-neutral-900 mt-3 tracking-tight">
            Corporate Catering That Impresses
          </h2>
          <p className="text-neutral-600 text-sm sm:text-base mt-3 leading-relaxed">
            From boardroom lunches at St Georges Terrace to Friday afternoon celebrations, we deliver fresh gourmet Italian platter boxes directly to your office.
          </p>
        </div>

        {/* Catering Packages Selector Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {CATERING_PACKAGES.map((pkg) => (
            <div
              key={pkg.id}
              onClick={() => setSelectedPackage(pkg.id)}
              className={`rounded-2xl p-6 transition-all duration-300 cursor-pointer relative flex flex-col justify-between ${
                selectedPackage === pkg.id
                  ? 'bg-white border-2 border-[#FBD914] shadow-[0_8px_30px_rgb(0,0,0,0.12)] scale-[1.02]'
                  : 'bg-white border border-gray-200 hover:border-[#FBD914] hover:shadow-lg'
              }`}
            >
              {selectedPackage === pkg.id && (
                <div className="absolute -top-3 right-4 bg-[#FBD914] text-neutral-900 font-black text-[10px] px-3 py-0.5 rounded-full uppercase tracking-wider shadow">
                  SELECTED PACKAGE
                </div>
              )}

              <div>
                <div className="h-44 rounded-xl overflow-hidden mb-4">
                  <img
                    src={pkg.image}
                    alt={pkg.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <span className="text-[10px] uppercase font-bold text-amber-500 tracking-wider">
                  {pkg.recommendedFor}
                </span>
                <h3 className="font-serif font-bold text-xl text-neutral-900 mt-1">
                  {pkg.title}
                </h3>
                <p className="text-xs text-neutral-500 mt-1">
                  {pkg.subtitle}
                </p>

                <div className="my-4 pt-3 border-t border-gray-100 flex items-baseline justify-between">
                  <span className="text-2xl font-serif font-extrabold text-neutral-900">
                    ${pkg.pricePerPerson.toFixed(2)} AUD
                  </span>
                  <span className="text-xs text-neutral-500">per person (min {pkg.minPeople})</span>
                </div>

                <ul className="space-y-2 text-xs text-neutral-600 mb-6">
                  {pkg.includes.map((inc, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                className={`w-full py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-colors ${
                  selectedPackage === pkg.id
                    ? 'bg-[#FBD914] text-neutral-900 shadow-md'
                    : 'bg-gray-100 text-neutral-600 hover:bg-gray-200'
                }`}
              >
                {selectedPackage === pkg.id ? 'Package Selected' : 'Choose Package'}
              </button>
            </div>
          ))}
        </div>

        {/* Interactive Quote Calculator & Booking Form */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.06)]">
          {submitted ? (
            <div className="text-center py-12 space-y-4 max-w-lg mx-auto">
              <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-200 flex items-center justify-center mx-auto text-2xl font-bold">
                ✓
              </div>
              <h3 className="font-serif font-bold text-3xl text-neutral-900">
                Catering Request Received!
              </h3>
              <p className="text-sm text-neutral-600 leading-relaxed">
                Grazie, <strong className="text-neutral-900">{contactName}</strong>! Maria Zaza from our corporate catering desk will review your quote for <strong className="text-neutral-900">{guests} guests</strong> and email an official tax invoice within 1-2 hours.
              </p>
              <p className="text-xs text-amber-600 font-mono">
                Quote Reference ID: JZ-CAT-{Math.floor(1000 + Math.random() * 9000)}
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="mt-4 px-6 py-2.5 bg-[#FBD914] text-neutral-900 font-bold text-xs uppercase tracking-wider rounded-xl shadow-sm hover:shadow-md transition-all"
              >
                Submit Another Request
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-8">
              
              {/* Step 1: Calculator Controls */}
              <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200 space-y-6">
                <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                  
                  {/* Guest Count Slider */}
                  <div className="w-full md:w-1/2 space-y-2">
                    <div className="flex justify-between items-center text-sm">
                      <label className="font-bold text-neutral-900 flex items-center gap-2">
                        <Users className="w-4 h-4 text-amber-500" />
                        <span>Number of Guests:</span>
                      </label>
                      <span className="font-serif font-bold text-xl text-neutral-900 bg-white border border-gray-200 px-3 py-1 rounded-lg">
                        {guests} People
                      </span>
                    </div>
                      <input
                      type="range"
                      min={activePackage.minPeople}
                      max={150}
                      step={1}
                      value={guests}
                      onChange={(e) => setGuests(parseInt(e.target.value))}
                      className="w-full accent-[#FBD914] cursor-pointer h-2 bg-gray-200 rounded-lg"
                    />
                    <div className="flex justify-between text-[10px] text-neutral-500">
                      <span>Min: {activePackage.minPeople} guests</span>
                      <span>150+ Large Event</span>
                    </div>
                  </div>

                  {/* Estimated Price Display */}
                  <div className="w-full md:w-1/2 bg-white p-4 rounded-xl border border-[#FBD914] text-center md:text-right shadow-sm">
                    <span className="text-xs uppercase font-bold text-neutral-500 tracking-wider block">
                      Instant Estimated Investment:
                    </span>
                    <span className="font-serif font-black text-3xl sm:text-4xl text-neutral-900">
                      ${calculatedEstimate.toFixed(2)} AUD
                    </span>
                    <span className="text-[11px] text-neutral-500 block mt-1">
                      Includes delivery to Perth CBD & eco catering boxes
                    </span>
                  </div>

                </div>
              </div>

              {/* Step 2: Contact & Delivery Details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
                
                <div className="space-y-1">
                  <label className="font-bold text-neutral-700">Contact Person Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="E.g., Sarah Jenkins"
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    className="w-full p-3 bg-white border border-gray-200 rounded-xl text-neutral-900 focus:outline-none focus:border-[#FBD914]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-neutral-700">Company Name (Optional)</label>
                  <input
                    type="text"
                    placeholder="E.g., BHP / Rio Tinto / Law Firm"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    className="w-full p-3 bg-white border border-gray-200 rounded-xl text-neutral-900 focus:outline-none focus:border-[#FBD914]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-neutral-700">Work Email Address *</label>
                  <input
                    type="email"
                    required
                    placeholder="sarah@firm.com.au"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full p-3 bg-white border border-gray-200 rounded-xl text-neutral-900 focus:outline-none focus:border-[#FBD914]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-neutral-700">Mobile / Direct Phone *</label>
                  <input
                    type="tel"
                    required
                    placeholder="0412 345 678"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full p-3 bg-white border border-gray-200 rounded-xl text-neutral-900 focus:outline-none focus:border-[#FBD914]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-neutral-700">Event Date *</label>
                  <input
                    type="date"
                    required
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    className="w-full p-3 bg-white border border-gray-200 rounded-xl text-neutral-900 focus:outline-none focus:border-[#FBD914]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-neutral-700">Delivery Time Slot *</label>
                  <select
                    value={eventTime}
                    onChange={(e) => setEventTime(e.target.value)}
                    className="w-full p-3 bg-white border border-gray-200 rounded-xl text-neutral-900 focus:outline-none focus:border-[#FBD914]"
                  >
                    <option>10:30 AM (Morning Tea)</option>
                    <option>11:30 AM (Early Lunch)</option>
                    <option>12:00 PM (Standard Boardroom Lunch)</option>
                    <option>12:30 PM</option>
                    <option>1:00 PM</option>
                    <option>4:00 PM (Friday Afternoon Drinks)</option>
                  </select>
                </div>

                <div className="sm:col-span-2 space-y-1">
                  <label className="font-bold text-neutral-700">Perth CBD Delivery Address *</label>
                  <input
                    type="text"
                    required
                    placeholder="Level 14, 108 St Georges Tce, Perth WA"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full p-3 bg-white border border-gray-200 rounded-xl text-neutral-900 focus:outline-none focus:border-[#FBD914]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-neutral-700">Dietary Requirements Note</label>
                  <input
                    type="text"
                    placeholder="E.g., 2 Gluten-Free, 3 Vegetarians"
                    value={dietaryNotes}
                    onChange={(e) => setDietaryNotes(e.target.value)}
                    className="w-full p-3 bg-white border border-gray-200 rounded-xl text-neutral-900 focus:outline-none focus:border-[#FBD914]"
                  />
                </div>

              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                className="w-full py-4 bg-[#FBD914] hover:bg-[#ffe33d] text-neutral-900 font-extrabold text-base uppercase tracking-wider rounded-2xl shadow-xl transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Send className="w-5 h-5 text-neutral-900" />
                <span>Submit Catering Quote Request</span>
              </button>

            </form>
          )}
        </div>

      </div>
    </section>
  );
};
