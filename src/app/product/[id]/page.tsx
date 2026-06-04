'use client';

import { useParams, useRouter } from 'next/navigation';
import { DUMMY_CAKES } from '@/data/products';
import Navbar from '@/components/Navbar';
import Cart from '@/components/Cart';
import Image from 'next/image';
import { ArrowLeft, Check, ShoppingBag } from 'lucide-react';
import { useCartStore } from '@/store/useCart';
import { useState } from 'react';

export default function ProductDetails() {
  const { id } = useParams();
  const router = useRouter();
  const { addItem, setIsOpen } = useCartStore();
  const [added, setAdded] = useState(false);
  
  const productId = Array.isArray(id) ? id[0] : id;
  const product = DUMMY_CAKES.find(p => p.id === productId);

  if (!product) {
    return (
      <div className="min-h-screen bg-[#FAFAFA] flex flex-col items-center justify-center font-sans">
        <h1 className="text-3xl font-serif mb-4">Product Not Found</h1>
        <button onClick={() => router.push('/')} className="text-amber-700 underline">
          Return Home
        </button>
      </div>
    );
  }

  const handleAddToCart = () => {
    addItem(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] font-sans text-gray-900 selection:bg-amber-100 selection:text-amber-900">
      <Navbar />
      <Cart />

      <main className="pt-32 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <button 
          onClick={() => router.push('/')}
          className="flex items-center gap-2 text-gray-500 hover:text-amber-700 transition-colors mb-12 text-sm uppercase tracking-wider font-medium group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back to Menu
        </button>

        <div className="grid md:grid-cols-2 gap-16 lg:gap-24">
          {/* Image Gallery */}
          <div className="relative aspect-[4/5] w-full bg-gray-100 overflow-hidden shadow-sm">
            <Image 
              src={product.image} 
              alt={product.name} 
              fill 
              className="object-cover"
              priority
            />
          </div>

          {/* Product Details */}
          <div className="flex flex-col justify-center">
            <div className="mb-8">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-600 mb-3">
                {product.category} Collection
              </p>
              <h1 className="text-4xl lg:text-5xl font-serif text-gray-900 mb-4 leading-tight">
                {product.name}
              </h1>
              <div className="text-3xl font-medium text-gray-900 mb-6">
                ৳{product.price}
              </div>
              <p className="text-gray-600 leading-relaxed font-light text-lg mb-8">
                {product.longDescription || product.description}
              </p>
            </div>

            <div className="border-t border-b border-gray-200 py-6 mb-8">
              <div className="flex justify-between items-center mb-4">
                <span className="font-medium text-gray-900 uppercase tracking-wider text-sm">Size / Weight</span>
                <span className="text-gray-500">{product.weight}</span>
              </div>
              
              {product.ingredients && (
                <div className="mt-6">
                  <span className="font-medium text-gray-900 uppercase tracking-wider text-sm block mb-3">Premium Ingredients</span>
                  <ul className="flex flex-wrap gap-2">
                    {product.ingredients.map(ing => (
                      <li key={ing} className="text-xs text-gray-600 bg-white border border-gray-200 px-3 py-1.5 rounded-full">
                        {ing}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <button 
              onClick={handleAddToCart}
              className={`w-full py-4 px-6 flex items-center justify-center gap-3 text-sm font-semibold uppercase tracking-widest transition-all ${
                added 
                  ? 'bg-green-600 text-white hover:bg-green-700' 
                  : 'bg-gray-900 text-white hover:bg-gray-800'
              }`}
            >
              {added ? (
                <>
                  <Check className="w-5 h-5" />
                  Added to Cart
                </>
              ) : (
                <>
                  <ShoppingBag className="w-5 h-5" />
                  Add to Cart
                </>
              )}
            </button>
            <p className="text-center text-xs text-gray-400 mt-4 font-light">
              Made fresh to order. Requires 24h notice.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
