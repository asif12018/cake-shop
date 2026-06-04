'use client';

import { useCartStore } from '@/store/useCart';
import { ShoppingBag, X, Plus, Minus, Trash2 } from 'lucide-react';
import Image from 'next/image';

export default function Cart() {
  const { items, isOpen, setIsOpen, updateQuantity, removeItem, getTotalPrice, getTotalItems } = useCartStore();

  const handleCheckout = () => {
    if (items.length === 0) return;

    let text = 'New Order!%0A';
    items.forEach((item) => {
      text += `${item.quantity}x ${item.name} (${item.weight}) - ৳${item.price * item.quantity}%0A`;
    });
    text += `%0ATotal: ৳${getTotalPrice()}`;

    const phoneNumber = '8801XXXXXXXXX'; // Replace with actual number
    window.open(`https://wa.me/${phoneNumber}?text=${text}`, '_blank');
  };

  if (!isOpen) return null;

  return (
    <>
      <div 
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 transition-opacity" 
        onClick={() => setIsOpen(false)}
      />
      <div className="fixed inset-y-0 right-0 w-full md:w-[400px] bg-white shadow-2xl z-50 flex flex-col transform transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]">
        <div className="flex items-center justify-between p-6 border-b border-gray-100 bg-white">
          <div className="flex items-center gap-3">
            <ShoppingBag className="w-5 h-5 text-amber-700" />
            <h2 className="text-xl font-serif text-gray-900 tracking-wide">Your Cart</h2>
            <span className="text-sm font-medium text-gray-500">({getTotalItems()} items)</span>
          </div>
          <button 
            onClick={() => setIsOpen(false)}
            className="p-2 hover:bg-gray-50 rounded-full transition-colors text-gray-400 hover:text-gray-900"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-6">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mb-6">
                <ShoppingBag className="w-8 h-8 text-gray-300" />
              </div>
              <p className="text-xl font-serif text-gray-900 mb-2">Your cart is empty</p>
              <p className="text-gray-500 mb-8 font-light">Discover our artisanal collection and treat yourself.</p>
              <button 
                onClick={() => setIsOpen(false)}
                className="px-8 py-3 bg-gray-900 text-white text-sm font-semibold tracking-widest uppercase hover:bg-gray-800 transition-colors"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.id} className="flex gap-4 group">
                <div className="relative w-24 h-32 overflow-hidden shrink-0 bg-gray-50">
                  <Image 
                    src={item.image} 
                    alt={item.name} 
                    fill 
                    className="object-cover"
                  />
                </div>
                <div className="flex-1 flex flex-col justify-between py-1">
                  <div className="flex justify-between items-start gap-2">
                    <div>
                      <h3 className="font-serif text-gray-900 text-lg leading-tight mb-1">{item.name}</h3>
                      <p className="text-xs text-gray-500 font-medium uppercase tracking-wider">{item.weight}</p>
                    </div>
                    <button 
                      onClick={() => removeItem(item.id)}
                      className="text-gray-400 hover:text-red-500 transition-colors pt-1"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="flex items-center justify-between mt-4">
                    <div className="flex items-center border border-gray-200">
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="px-3 py-1.5 text-gray-500 hover:bg-gray-50 transition-colors focus:outline-none"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="text-sm font-medium w-8 text-center text-gray-900">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="px-3 py-1.5 text-gray-500 hover:bg-gray-50 transition-colors focus:outline-none"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <p className="font-medium text-gray-900">৳{item.price * item.quantity}</p>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-gray-100 p-6 bg-gray-50/50">
            <div className="space-y-3 mb-6">
              <div className="flex justify-between items-center text-gray-500 text-sm">
                <span>Subtotal</span>
                <span>৳{getTotalPrice()}</span>
              </div>
              <div className="flex justify-between items-center text-gray-500 text-sm">
                <span>Delivery</span>
                <span>Calculated at checkout</span>
              </div>
              <div className="flex justify-between items-center pt-4 border-t border-gray-200">
                <span className="font-serif text-lg text-gray-900">Total</span>
                <span className="text-xl font-medium text-gray-900">৳{getTotalPrice()}</span>
              </div>
            </div>
            
            <button 
              onClick={handleCheckout}
              className="w-full bg-gray-900 hover:bg-gray-800 text-white font-semibold tracking-wider uppercase text-sm py-4 px-4 transition-colors flex items-center justify-center gap-2"
            >
              Order on WhatsApp
            </button>
          </div>
        )}
      </div>
    </>
  );
}
