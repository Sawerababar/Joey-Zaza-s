import React, { createContext, useContext, useState, useEffect } from 'react';
import { CartItem, MenuItem } from '../types';

interface CartContextType {
  cart: CartItem[];
  addToCart: (
    menuItem: MenuItem,
    quantity?: number,
    options?: {
      selectedBread?: string;
      selectedToppings?: { name: string; price: number }[];
      selectedSauce?: string;
      specialInstructions?: string;
    }
  ) => void;
  removeFromCart: (cartItemId: string) => void;
  updateQuantity: (cartItemId: string, quantity: number) => void;
  clearCart: () => void;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  pickupTime: string;
  setPickupTime: (time: string) => void;
  subtotal: number;
  tipAmount: number;
  setTipPercentage: (pct: number) => void;
  tipPercentage: number;
  promoCode: string;
  applyPromoCode: (code: string) => boolean;
  discount: number;
  total: number;
  placeOrder: (customerDetails: { name: string; email: string; phone: string }) => Promise<{ orderId: string }>;
  lastOrder: any | null;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('joeyzaza_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [pickupTime, setPickupTime] = useState<string>("ASAP (Approx 15-20 mins)");
  const [tipPercentage, setTipPercentage] = useState<number>(10);
  const [promoCode, setPromoCode] = useState<string>("");
  const [discount, setDiscount] = useState<number>(0);
  const [lastOrder, setLastOrder] = useState<any | null>(null);

  useEffect(() => {
    localStorage.setItem('joeyzaza_cart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (
    menuItem: MenuItem,
    quantity: number = 1,
    options?: {
      selectedBread?: string;
      selectedToppings?: { name: string; price: number }[];
      selectedSauce?: string;
      specialInstructions?: string;
    }
  ) => {
    const extraPrice = (options?.selectedToppings || []).reduce((acc, curr) => acc + curr.price, 0);
    const unitPrice = menuItem.price + extraPrice;
    
    // Create unique ID based on options
    const optionsHash = JSON.stringify({
      id: menuItem.id,
      bread: options?.selectedBread || '',
      toppings: options?.selectedToppings?.map(t => t.name).sort() || [],
      sauce: options?.selectedSauce || '',
      notes: options?.specialInstructions || ''
    });

    const existingIndex = cart.findIndex(item => item.id === optionsHash);

    if (existingIndex > -1) {
      const updated = [...cart];
      updated[existingIndex].quantity += quantity;
      setCart(updated);
    } else {
      const newItem: CartItem = {
        id: optionsHash,
        menuItem,
        quantity,
        selectedBread: options?.selectedBread,
        selectedToppings: options?.selectedToppings,
        selectedSauce: options?.selectedSauce,
        specialInstructions: options?.specialInstructions,
        totalUnitPrice: unitPrice
      };
      setCart(prev => [...prev, newItem]);
    }
    setIsCartOpen(true);
  };

  const removeFromCart = (cartItemId: string) => {
    setCart(prev => prev.filter(item => item.id !== cartItemId));
  };

  const updateQuantity = (cartItemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(cartItemId);
      return;
    }
    setCart(prev =>
      prev.map(item => (item.id === cartItemId ? { ...item, quantity } : item))
    );
  };

  const clearCart = () => {
    setCart([]);
    setDiscount(0);
    setPromoCode("");
  };

  const applyPromoCode = (code: string): boolean => {
    const cleanCode = code.trim().toUpperCase();
    if (cleanCode === 'CONTI10') {
      setPromoCode(cleanCode);
      setDiscount(0.10); // 10% off
      return true;
    } else if (cleanCode === 'PERTHVIP' || cleanCode === 'JOEYZAZA') {
      setPromoCode(cleanCode);
      setDiscount(0.15); // 15% off
      return true;
    }
    return false;
  };

  const subtotal = cart.reduce((sum, item) => sum + item.totalUnitPrice * item.quantity, 0);
  const discountAmount = subtotal * discount;
  const tipAmount = (subtotal - discountAmount) * (tipPercentage / 100);
  const total = Math.max(0, subtotal - discountAmount + tipAmount);

  const placeOrder = async (customerDetails: { name: string; email: string; phone: string }) => {
    const orderId = 'JZ-' + Math.floor(100000 + Math.random() * 900000);
    const orderData = {
      orderId,
      items: [...cart],
      pickupTime,
      subtotal,
      discountAmount,
      tipAmount,
      total,
      customerDetails,
      orderDate: new Date().toISOString(),
      status: 'Preparing in Kitchen'
    };

    setLastOrder(orderData);
    clearCart();
    return { orderId };
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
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
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
