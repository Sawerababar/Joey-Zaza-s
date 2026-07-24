import React, { useState } from 'react';
import { X, Calendar as CalendarIcon, Clock, Users, MapPin, CheckCircle, Ticket } from 'lucide-react';

interface TableBookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const TableBookingModal: React.FC<TableBookingModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('12:15 PM');
  const [guests, setGuests] = useState(2);
  const [seatingArea, setSeatingArea] = useState<'outdoor-piazza' | 'indoor-booth'>('outdoor-piazza');
  const [occasion, setOccasion] = useState('');
  const [confirmed, setConfirmed] = useState(false);
  const [ticketId, setTicketId] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const generatedId = 'JZ-TAB-' + Math.floor(100000 + Math.random() * 900000);
    setTicketId(generatedId);
    setConfirmed(true);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto font-sans">
      <div className="relative w-full max-w-lg bg-[#FAF7F2] text-stone-900 rounded-2xl shadow-2xl border border-stone-200 overflow-hidden my-8">
        
        {/* Header */}
        <div className="bg-[#8B0000] text-amber-100 p-6 relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 rounded-full bg-black/30 hover:bg-black/50 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-amber-300 font-bold mb-1">
            <MapPin className="w-4 h-4" />
            <span>45 St Georges Tce, Perth CBD</span>
          </div>
          <h3 className="font-serif font-bold text-2xl text-white">
            Book Table at Joey Zaza's
          </h3>
          <p className="text-xs text-amber-200/90 mt-1">
            Reserve an outdoor piazza table or indoor booth for breakfast, coffee, or lunch.
          </p>
        </div>

        {/* Form Body */}
        {confirmed ? (
          <div className="p-6 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 border border-emerald-500 flex items-center justify-center mx-auto text-2xl font-bold">
              ✓
            </div>
            <h4 className="font-serif font-bold text-2xl text-stone-900 dark:text-amber-50">
              Table Reservation Confirmed!
            </h4>
            
            {/* Digital Pass Ticket */}
            <div className="bg-amber-100/60 dark:bg-neutral-900 p-4 rounded-xl border border-amber-300 dark:border-amber-500/30 text-left space-y-2 text-xs text-stone-800 dark:text-stone-200 font-mono">
              <div className="flex justify-between items-center pb-2 border-b border-amber-300/60 dark:border-neutral-800">
                <span className="font-bold text-[#8B0000] dark:text-amber-400">RESERVATION PASS</span>
                <span className="font-bold">{ticketId}</span>
              </div>
              <div className="grid grid-cols-2 gap-2 pt-1">
                <div>Guest: <strong>{name}</strong></div>
                <div>Party: <strong>{guests} People</strong></div>
                <div>Date: <strong>{date || 'Today'}</strong></div>
                <div>Time: <strong>{time}</strong></div>
                <div className="col-span-2">Seating: <strong className="capitalize">{seatingArea.replace('-', ' ')}</strong></div>
              </div>
            </div>

            <p className="text-xs text-stone-500 dark:text-stone-400">
              A confirmation email has been sent to <strong>{email}</strong>. We hold reserved tables for 15 minutes.
            </p>

            <button
              onClick={() => {
                setConfirmed(false);
                onClose();
              }}
              className="w-full py-3 bg-[#8B0000] text-white font-bold text-xs uppercase rounded-xl"
            >
              Done & Close
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4 text-xs">
            
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="font-bold text-stone-700 dark:text-stone-300">Your Full Name *</label>
                <input
                  type="text"
                  required
                  placeholder="E.g. James Wilson"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full p-2.5 bg-white dark:bg-neutral-900 border border-stone-300 dark:border-stone-700 rounded-xl text-stone-900 dark:text-stone-100 focus:outline-none focus:border-[#8B0000]"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-stone-700 dark:text-stone-300">Email Address *</label>
                <input
                  type="email"
                  required
                  placeholder="james@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full p-2.5 bg-white dark:bg-neutral-900 border border-stone-300 dark:border-stone-700 rounded-xl text-stone-900 dark:text-stone-100 focus:outline-none focus:border-[#8B0000]"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="space-y-1">
                <label className="font-bold text-stone-700 dark:text-stone-300">Guests *</label>
                <select
                  value={guests}
                  onChange={(e) => setGuests(parseInt(e.target.value))}
                  className="w-full p-2.5 bg-white dark:bg-neutral-900 border border-stone-300 dark:border-stone-700 rounded-xl text-stone-900 dark:text-stone-100"
                >
                  {[1,2,3,4,5,6,7,8,10,12].map((g) => (
                    <option key={g} value={g}>{g} {g === 1 ? 'Guest' : 'Guests'}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-stone-700 dark:text-stone-300">Date *</label>
                <input
                  type="date"
                  required
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full p-2.5 bg-white dark:bg-neutral-900 border border-stone-300 dark:border-stone-700 rounded-xl text-stone-900 dark:text-stone-100"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-stone-700 dark:text-stone-300">Time Slot *</label>
                <select
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="w-full p-2.5 bg-white dark:bg-neutral-900 border border-stone-300 dark:border-stone-700 rounded-xl text-stone-900 dark:text-stone-100"
                >
                  <option>7:30 AM (Breakfast & Coffee)</option>
                  <option>8:30 AM</option>
                  <option>11:30 AM (Early Lunch)</option>
                  <option>12:00 PM</option>
                  <option>12:30 PM</option>
                  <option>1:00 PM</option>
                  <option>1:30 PM</option>
                </select>
              </div>
            </div>

            <div className="space-y-1">
              <label className="font-bold text-stone-700 dark:text-stone-300 block">Seating Preference:</label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setSeatingArea('outdoor-piazza')}
                  className={`p-2.5 rounded-xl border text-left font-medium transition-colors ${
                    seatingArea === 'outdoor-piazza'
                      ? 'border-[#8B0000] bg-amber-50 dark:bg-neutral-800 text-[#8B0000] dark:text-amber-400 font-bold'
                      : 'border-stone-200 dark:border-stone-800 bg-white dark:bg-neutral-900 text-stone-700 dark:text-stone-300'
                  }`}
                >
                  Outdoor St Georges Piazza
                </button>
                <button
                  type="button"
                  onClick={() => setSeatingArea('indoor-booth')}
                  className={`p-2.5 rounded-xl border text-left font-medium transition-colors ${
                    seatingArea === 'indoor-booth'
                      ? 'border-[#8B0000] bg-amber-50 dark:bg-neutral-800 text-[#8B0000] dark:text-amber-400 font-bold'
                      : 'border-stone-200 dark:border-stone-800 bg-white dark:bg-neutral-900 text-stone-700 dark:text-stone-300'
                  }`}
                >
                  Indoor Italian Leather Booth
                </button>
              </div>
            </div>

            <div className="space-y-1">
              <label className="font-bold text-stone-700 dark:text-stone-300">Special Occasion or Request</label>
              <input
                type="text"
                placeholder="E.g. Business lunch, birthday dessert candle..."
                value={occasion}
                onChange={(e) => setOccasion(e.target.value)}
                className="w-full p-2.5 bg-white dark:bg-neutral-900 border border-stone-300 dark:border-stone-700 rounded-xl text-stone-900 dark:text-stone-100"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-[#8B0000] hover:bg-[#6b0000] text-amber-100 font-bold text-sm uppercase tracking-wider rounded-xl shadow-md transition-colors mt-2"
            >
              Confirm Table Reservation
            </button>

          </form>
        )}

      </div>
    </div>
  );
};
