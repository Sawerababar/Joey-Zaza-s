import React, { useState } from 'react';
import { Gift, CreditCard, Sparkles, CheckCircle2, Heart } from 'lucide-react';

export const GiftCardsSection: React.FC = () => {
  const [amount, setAmount] = useState<number>(50);
  const [customAmount, setCustomAmount] = useState<string>('');
  const [senderName, setSenderName] = useState('');
  const [recipientName, setRecipientName] = useState('');
  const [recipientEmail, setRecipientEmail] = useState('');
  const [message, setMessage] = useState('');
  const [purchased, setPurchased] = useState(false);
  const [giftCardCode, setGiftCardCode] = useState('');

  const finalAmount = customAmount ? parseFloat(customAmount) || 25 : amount;

  const handlePurchase = (e: React.FormEvent) => {
    e.preventDefault();
    const code = 'JZ-GIFT-' + Math.floor(100000 + Math.random() * 900000);
    setGiftCardCode(code);
    setPurchased(true);
  };

  return (
    <section id="gift-cards" className="py-16 sm:py-24 bg-[#FAF7F2] font-sans border-t border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-black uppercase tracking-widest text-neutral-950 bg-amber-400 px-3.5 py-1 rounded-full border border-neutral-900 shadow-xs">
            PERTH'S FAVORITE ITALIAN GIFT
          </span>
          <h2 className="font-serif font-black text-3xl sm:text-5xl text-stone-900 mt-3 tracking-tight">
            Joey Zaza's Digital e-Gift Cards
          </h2>
          <p className="text-stone-700 font-medium text-sm mt-2">
            Give the gift of mouth-watering continental rolls, cannoli & espresso coffee. Instant digital delivery to any email.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Live Gift Card Preview */}
          <div className="space-y-4">
            <h3 className="font-serif font-black text-lg text-stone-900">
              Live Digital Gift Card Preview:
            </h3>

            <div className="relative rounded-3xl p-8 bg-gradient-to-br from-[#8B0000] via-[#5E0000] to-neutral-950 text-white shadow-2xl border-2 border-amber-400/40 overflow-hidden aspect-[1.6/1] flex flex-col justify-between">
              
              {/* Background Watermark */}
              <div className="absolute -right-10 -bottom-10 opacity-10 font-serif font-black text-9xl text-amber-200 select-none">
                JZ
              </div>

              <div className="flex items-center justify-between relative z-10">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-amber-400 text-neutral-950 flex items-center justify-center font-serif font-black text-xl shadow">
                    JZ
                  </div>
                  <div>
                    <span className="font-serif font-bold text-xl tracking-tight text-white block">
                      JOEY ZAZA'S
                    </span>
                    <span className="text-[9px] uppercase tracking-widest text-amber-300 font-bold">
                      Italian Sandwich Bar • Perth
                    </span>
                  </div>
                </div>
                <Gift className="w-7 h-7 text-amber-300" />
              </div>

              <div className="relative z-10 space-y-1">
                <span className="text-[10px] uppercase font-bold tracking-widest text-amber-300">
                  GIFT VOUCHER AMOUNT
                </span>
                <div className="font-serif font-black text-4xl sm:text-5xl text-amber-300">
                  ${finalAmount.toFixed(2)} AUD
                </div>
              </div>

              <div className="relative z-10 pt-4 border-t border-amber-400/20 flex justify-between items-end text-xs text-amber-100">
                <div>
                  <span className="text-[9px] text-amber-300/80 uppercase block">For:</span>
                  <span className="font-bold">{recipientName || 'Lucky Recipient'}</span>
                </div>
                <div className="text-right">
                  <span className="text-[9px] text-amber-300/80 uppercase block">From:</span>
                  <span className="font-bold">{senderName || 'Your Name'}</span>
                </div>
              </div>

            </div>
            <p className="text-xs text-stone-500 text-center">
              Valid for 3 years at 45 St Georges Tce or Online Pickup orders.
            </p>
          </div>

          {/* Builder Form */}
          <div className="bg-white dark:bg-[#161412] p-8 rounded-2xl border border-stone-200 dark:border-stone-800 shadow-md">
            {purchased ? (
              <div className="text-center py-8 space-y-4">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 border border-emerald-500 flex items-center justify-center mx-auto text-2xl font-bold">
                  ✓
                </div>
                <h3 className="font-serif font-bold text-2xl text-stone-900 dark:text-amber-50">
                  e-Gift Card Issued!
                </h3>
                <p className="text-xs text-stone-600 dark:text-stone-300">
                  We've emailed the <strong className="text-[#8B0000] dark:text-amber-400">${finalAmount} Gift Voucher</strong> to <strong>{recipientEmail}</strong>.
                </p>
                <div className="p-3 bg-stone-100 dark:bg-neutral-900 rounded-xl font-mono text-xs font-bold text-amber-600 dark:text-amber-400 border border-amber-300">
                  VOUCHER CODE: {giftCardCode}
                </div>
                <button
                  onClick={() => setPurchased(false)}
                  className="px-6 py-2.5 bg-[#8B0000] text-white font-bold text-xs rounded-xl"
                >
                  Buy Another Gift Card
                </button>
              </div>
            ) : (
              <form onSubmit={handlePurchase} className="space-y-4 text-xs">
                
                {/* Select Amount */}
                <div className="space-y-1.5">
                  <label className="font-bold text-stone-700 dark:text-stone-300 block">Select Gift Amount:</label>
                  <div className="grid grid-cols-4 gap-2">
                    {[25, 50, 100, 200].map((val) => (
                      <button
                        key={val}
                        type="button"
                        onClick={() => {
                          setAmount(val);
                          setCustomAmount('');
                        }}
                        className={`py-2.5 rounded-xl border font-extrabold transition-all ${
                          amount === val && !customAmount
                            ? 'bg-[#8B0000] text-white border-[#8B0000] shadow'
                            : 'bg-stone-50 dark:bg-neutral-900 border-stone-200 dark:border-stone-800 text-stone-800 dark:text-stone-200'
                        }`}
                      >
                        ${val}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="font-bold text-stone-700 dark:text-stone-300">Sender Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="Your Name"
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      className="w-full p-2.5 bg-stone-50 dark:bg-neutral-900 border border-stone-300 dark:border-stone-700 rounded-xl"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="font-bold text-stone-700 dark:text-stone-300">Recipient Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="Friend / Colleague"
                      value={recipientName}
                      onChange={(e) => setRecipientName(e.target.value)}
                      className="w-full p-2.5 bg-stone-50 dark:bg-neutral-900 border border-stone-300 dark:border-stone-700 rounded-xl"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-stone-700 dark:text-stone-300">Recipient Email Address *</label>
                  <input
                    type="email"
                    required
                    placeholder="friend@company.com.au"
                    value={recipientEmail}
                    onChange={(e) => setRecipientEmail(e.target.value)}
                    className="w-full p-2.5 bg-stone-50 dark:bg-neutral-900 border border-stone-300 dark:border-stone-700 rounded-xl"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-stone-700 dark:text-stone-300">Personal Note / Greetings</label>
                  <textarea
                    rows={2}
                    placeholder="Happy Birthday! Lunch is on me at Joey Zaza's!"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full p-2.5 bg-stone-50 dark:bg-neutral-900 border border-stone-300 dark:border-stone-700 rounded-xl"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 bg-[#8B0000] hover:bg-[#6b0000] text-amber-100 font-extrabold text-xs uppercase tracking-wider rounded-xl shadow-lg transition-colors cursor-pointer"
                >
                  Purchase ${finalAmount.toFixed(2)} AUD Gift Card
                </button>

              </form>
            )}
          </div>

        </div>
      </div>
    </section>
  );
};
