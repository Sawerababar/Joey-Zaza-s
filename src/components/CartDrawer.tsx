import React, { useState } from 'react';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight, CheckCircle, Clock, Sparkles, CreditCard, ShieldCheck } from 'lucide-react';
import { useCart } from '../context/CartContext';

export const CartDrawer: React.FC = () => {
  const {
    cart,
    removeFromCart,
    updateQuantity,
    clearCart,
    isCartOpen,
    setIsCartOpen,
    pickupTime,
    setPickupTime,
    subtotal,
    tipAmount,
    setTipPercentage,
    tipPercentage,
    promoCode,
    applyPromoCode,
    discount,
    total,
    placeOrder,
    lastOrder
  } = useCart();

  const [inputCode, setInputCode] = useState('');
  const [codeMsg, setCodeMsg] = useState<{ success: boolean; text: string } | null>(null);
  
  // Square Checkout Modal
  const [checkoutStep, setCheckoutStep] = useState<'cart' | 'checkout' | 'receipt'>('cart');
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState<any>(null);

  if (!isCartOpen) return null;

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputCode) return;
    const ok = applyPromoCode(inputCode);
    if (ok) {
      setCodeMsg({ success: true, text: 'Promo code applied successfully!' });
    } else {
      setCodeMsg({ success: false, text: 'Invalid promo code. Try "CONTI10"' });
    }
  };

  const handleProcessCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    setTimeout(async () => {
      const res = await placeOrder({
        name: customerName || 'Valued Customer',
        email: customerEmail || 'customer@example.com',
        phone: customerPhone || '0400 000 000'
      });

      setConfirmedOrder({
        orderId: res.orderId,
        name: customerName,
        email: customerEmail,
        pickupTime,
        total
      });

      setIsProcessing(false);
      setCheckoutStep('receipt');
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex justify-end font-sans">
      <div className="w-full max-w-md bg-[#FAF7F2] h-full shadow-2xl flex flex-col justify-between border-l border-amber-900/10 overflow-hidden text-stone-900">
        
        {/* Drawer Header */}
        <div className="p-4 sm:p-6 bg-[#8B0000] text-amber-100 flex items-center justify-between shadow-md">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-amber-300" />
            <h3 className="font-serif font-bold text-xl text-white">
              {checkoutStep === 'receipt' ? 'Order Confirmed!' : 'Your Pickup Order'}
            </h3>
          </div>
          <button
            onClick={() => {
              setIsCartOpen(false);
              setCheckoutStep('cart');
            }}
            className="p-1 rounded-full bg-black/30 text-white hover:bg-black/50 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Body Scroll */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
          
          {checkoutStep === 'receipt' ? (
            /* Step: Confirmation Receipt */
            <div className="text-center py-6 space-y-4">
              <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 border border-emerald-500 flex items-center justify-center mx-auto text-2xl font-bold">
                ✓
              </div>
              <h4 className="font-serif font-bold text-2xl text-stone-900 dark:text-amber-50">
                Order Sent to Kitchen!
              </h4>
              <p className="text-xs text-stone-600 dark:text-stone-300">
                Order ID: <strong className="font-mono text-[#8B0000] dark:text-amber-400">{confirmedOrder?.orderId}</strong>
              </p>

              {/* Status Timeline */}
              <div className="bg-white dark:bg-neutral-900 p-4 rounded-xl border border-stone-200 dark:border-stone-800 text-left space-y-3 text-xs">
                <div className="flex items-center gap-3 text-emerald-600 dark:text-emerald-400 font-bold">
                  <CheckCircle className="w-4 h-4" />
                  <span>Square Payment Approved</span>
                </div>
                <div className="flex items-center gap-3 text-amber-600 dark:text-amber-400 font-bold">
                  <Clock className="w-4 h-4 animate-spin" />
                  <span>Nonna's Kitchen Preparing</span>
                </div>
                <div className="pt-2 border-t border-stone-200 dark:border-stone-800 text-[11px] text-stone-500">
                  Estimated Ready Time: <strong>{pickupTime}</strong><br />
                  Pickup Address: <strong>45 St Georges Tce, Perth</strong>
                </div>
              </div>

              <button
                onClick={() => {
                  setIsCartOpen(false);
                  setCheckoutStep('cart');
                }}
                className="w-full py-3 bg-[#8B0000] text-white font-bold text-xs uppercase rounded-xl"
              >
                Close & Return
              </button>
            </div>
          ) : checkoutStep === 'checkout' ? (
            /* Step: Customer Details & Square Simulation */
            <form onSubmit={handleProcessCheckout} className="space-y-4 text-xs">
              <div className="bg-amber-100/60 dark:bg-neutral-900 p-3 rounded-xl border border-amber-300 dark:border-stone-800 text-stone-800 dark:text-stone-200 flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" />
                <span>Square Encrypted Checkout • Fast Pickup</span>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-stone-700 dark:text-stone-300">Your Full Name *</label>
                <input
                  type="text"
                  required
                  placeholder="E.g. Michael Corleone"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full p-2.5 bg-white dark:bg-neutral-900 border border-stone-300 dark:border-stone-700 rounded-xl text-stone-900 dark:text-stone-100 focus:outline-none focus:border-[#8B0000]"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-stone-700 dark:text-stone-300">Email Address (for receipt) *</label>
                <input
                  type="email"
                  required
                  placeholder="michael@example.com"
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  className="w-full p-2.5 bg-white dark:bg-neutral-900 border border-stone-300 dark:border-stone-700 rounded-xl text-stone-900 dark:text-stone-100 focus:outline-none focus:border-[#8B0000]"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-stone-700 dark:text-stone-300">Mobile Phone (for pickup SMS) *</label>
                <input
                  type="tel"
                  required
                  placeholder="0412 345 678"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  className="w-full p-2.5 bg-white dark:bg-neutral-900 border border-stone-300 dark:border-stone-700 rounded-xl text-stone-900 dark:text-stone-100 focus:outline-none focus:border-[#8B0000]"
                />
              </div>

              {/* Payment Summary Box */}
              <div className="p-3 bg-stone-100 dark:bg-neutral-900 rounded-xl space-y-1 text-stone-600 dark:text-stone-400">
                <div className="flex justify-between"><span>Items Subtotal:</span><span>${subtotal.toFixed(2)} AUD</span></div>
                {discount > 0 && <div className="flex justify-between text-emerald-600 font-bold"><span>Promo Discount:</span><span>-${(subtotal * discount).toFixed(2)} AUD</span></div>}
                <div className="flex justify-between"><span>Staff Tip ({tipPercentage}%):</span><span>${tipAmount.toFixed(2)} AUD</span></div>
                <div className="flex justify-between font-bold text-stone-900 dark:text-amber-100 text-sm pt-1 border-t border-stone-300 dark:border-stone-800">
                  <span>Total Amount:</span>
                  <span>${total.toFixed(2)} AUD</span>
                </div>
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setCheckoutStep('cart')}
                  className="w-1/3 py-3 bg-stone-200 dark:bg-neutral-800 font-bold text-xs rounded-xl"
                >
                  Back
                </button>
                <button
                  type="submit"
                  disabled={isProcessing}
                  className="w-2/3 py-3 bg-[#8B0000] hover:bg-[#6b0000] text-white font-bold text-xs uppercase rounded-xl flex items-center justify-center gap-2 shadow"
                >
                  {isProcessing ? (
                    <span>Processing Square...</span>
                  ) : (
                    <span>Pay ${total.toFixed(2)} AUD</span>
                  )}
                </button>
              </div>
            </form>
          ) : (
            /* Step: Cart Items & Pickup Customizer */
            <>
              {/* Pickup Time Slot */}
              <div className="bg-amber-100/60 dark:bg-neutral-900 p-3 rounded-xl border border-amber-300 dark:border-stone-800 space-y-1 text-xs">
                <label className="font-bold text-stone-800 dark:text-amber-200 block">
                  Select Pickup Time at 45 St Georges Tce:
                </label>
                <select
                  value={pickupTime}
                  onChange={(e) => setPickupTime(e.target.value)}
                  className="w-full p-2 bg-white dark:bg-neutral-800 border border-stone-300 dark:border-stone-700 rounded-lg text-xs font-bold text-stone-900 dark:text-stone-100"
                >
                  <option>ASAP (Approx 10-15 Mins)</option>
                  <option>11:45 AM</option>
                  <option>12:00 PM (Lunch Rush)</option>
                  <option>12:15 PM</option>
                  <option>12:30 PM</option>
                  <option>12:45 PM</option>
                  <option>1:00 PM</option>
                  <option>1:30 PM</option>
                  <option>2:00 PM</option>
                </select>
              </div>

              {/* Items List */}
              {cart.length === 0 ? (
                <div className="text-center py-12 text-stone-500">
                  <ShoppingBag className="w-12 h-12 mx-auto text-stone-400/60 mb-2" />
                  <p className="font-serif">Your cart is currently empty.</p>
                  <p className="text-xs mt-1">Browse Joey Zaza's menu to add items.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {cart.map((item) => (
                    <div
                      key={item.id}
                      className="p-3 bg-white dark:bg-neutral-900 rounded-xl border border-stone-200 dark:border-stone-800 flex items-start gap-3 text-xs"
                    >
                      <img
                        src={item.menuItem.image}
                        alt={item.menuItem.name}
                        className="w-14 h-14 rounded-lg object-cover shrink-0"
                      />
                      <div className="flex-1">
                        <div className="flex justify-between items-start font-bold">
                          <span className="text-stone-900 dark:text-stone-100">{item.menuItem.name}</span>
                          <span className="text-[#8B0000] dark:text-amber-400">
                            ${(item.totalUnitPrice * item.quantity).toFixed(2)}
                          </span>
                        </div>
                        {item.selectedBread && (
                          <p className="text-[10px] text-stone-500">Bread: {item.selectedBread}</p>
                        )}
                        {item.selectedToppings && item.selectedToppings.length > 0 && (
                          <p className="text-[10px] text-stone-500">
                            Toppings: {item.selectedToppings.map(t => t.name).join(', ')}
                          </p>
                        )}

                        <div className="flex items-center justify-between mt-2 pt-1 border-t border-stone-100 dark:border-stone-800">
                          <div className="flex items-center gap-2 bg-stone-100 dark:bg-neutral-800 rounded-lg p-1">
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className="p-0.5 text-stone-600 dark:text-stone-300 hover:text-red-500"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="font-bold text-xs">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="p-0.5 text-stone-600 dark:text-stone-300 hover:text-emerald-500"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          <button
                            onClick={() => removeFromCart(item.id)}
                            className="text-stone-400 hover:text-red-500 transition-colors"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Promo Code & Tip Selector */}
              {cart.length > 0 && (
                <div className="space-y-3 pt-2 text-xs">
                  
                  {/* Tip Selector */}
                  <div>
                    <label className="font-bold text-stone-700 dark:text-stone-300 block mb-1">
                      Support Joey Zaza's Kitchen Staff Tip:
                    </label>
                    <div className="grid grid-cols-4 gap-1.5">
                      {[0, 10, 15, 20].map((pct) => (
                        <button
                          key={pct}
                          onClick={() => setTipPercentage(pct)}
                          className={`py-1.5 rounded-lg border font-bold transition-colors ${
                            tipPercentage === pct
                              ? 'bg-[#8B0000] text-white border-[#8B0000]'
                              : 'bg-white dark:bg-neutral-900 text-stone-700 dark:text-stone-300 border-stone-300 dark:border-stone-700'
                          }`}
                        >
                          {pct === 0 ? 'No Tip' : `${pct}%`}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Promo Form */}
                  <form onSubmit={handleApplyPromo} className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Promo Code (e.g. CONTI10)"
                      value={inputCode}
                      onChange={(e) => setInputCode(e.target.value)}
                      className="flex-1 p-2 bg-white dark:bg-neutral-900 border border-stone-300 dark:border-stone-700 rounded-lg text-xs"
                    />
                    <button
                      type="submit"
                      className="px-3 py-2 bg-stone-800 text-white font-bold text-xs rounded-lg hover:bg-stone-700"
                    >
                      Apply
                    </button>
                  </form>
                  {codeMsg && (
                    <p className={`text-[11px] font-bold ${codeMsg.success ? 'text-emerald-600' : 'text-red-500'}`}>
                      {codeMsg.text}
                    </p>
                  )}
                </div>
              )}
            </>
          )}

        </div>

        {/* Drawer Footer Total & Checkout */}
        {cart.length > 0 && checkoutStep === 'cart' && (
          <div className="p-4 sm:p-6 bg-white dark:bg-neutral-900 border-t border-stone-200 dark:border-stone-800 space-y-3">
            <div className="space-y-1 text-xs text-stone-600 dark:text-stone-400">
              <div className="flex justify-between"><span>Subtotal:</span><span>${subtotal.toFixed(2)} AUD</span></div>
              {discount > 0 && <div className="flex justify-between text-emerald-600 font-bold"><span>Promo Discount:</span><span>-${(subtotal * discount).toFixed(2)} AUD</span></div>}
              <div className="flex justify-between"><span>Staff Tip ({tipPercentage}%):</span><span>${tipAmount.toFixed(2)} AUD</span></div>
              <div className="flex justify-between font-bold text-stone-900 dark:text-amber-100 text-sm pt-2 border-t border-stone-200 dark:border-stone-800">
                <span>Total Amount:</span>
                <span className="text-[#8B0000] dark:text-amber-400 font-serif text-lg">${total.toFixed(2)} AUD</span>
              </div>
            </div>

            <button
              onClick={() => setCheckoutStep('checkout')}
              type="button"
              className="w-full py-3.5 bg-[#8B0000] hover:bg-[#6b0000] text-amber-100 font-extrabold text-sm uppercase tracking-wider rounded-xl shadow-lg transition-all flex items-center justify-between px-4 cursor-pointer"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
