'use client';

import { useCartStore } from '@/store/useCart';
import { ShoppingBag, Menu, X, Search } from 'lucide-react';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const { setIsOpen, getTotalItems } = useCartStore();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Our Menu', href: '/menu' },
    { name: 'Custom Orders', href: '/custom-orders' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <nav 
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 border-b ${
        isScrolled 
          ? 'bg-white/95 backdrop-blur-lg border-gray-100 shadow-[0_4px_20px_-10px_rgba(0,0,0,0.1)] py-4' 
          : 'bg-white/80 backdrop-blur-md border-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 -ml-2 text-gray-800 hover:text-amber-600 transition-colors"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group cursor-pointer shrink-0">
            <div className="flex flex-col items-center">
              <span className="text-2xl font-serif font-semibold tracking-wide text-gray-900 group-hover:text-amber-700 transition-colors">
                L'Artisan
              </span>
              <span className="text-[9px] uppercase tracking-[0.4em] text-amber-600 font-medium">
                Patisserie
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center justify-center flex-1 px-8">
            <div className="flex space-x-10">
              {navLinks.map((link) => (
                <Link 
                  key={link.name} 
                  href={link.href}
                  className={`text-xs font-semibold uppercase tracking-[0.15em] transition-colors hover:text-amber-600 relative group py-2 ${
                    pathname === link.href ? 'text-amber-600' : 'text-gray-500'
                  }`}
                >
                  {link.name}
                  <span className={`absolute bottom-0 left-0 h-[2px] bg-amber-500 transition-all duration-300 ${pathname === link.href ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
                </Link>
              ))}
            </div>
          </div>

          {/* Actions (Search & Cart) */}
          <div className="flex items-center gap-4 shrink-0">
            <Link 
              href="/menu"
              className="hidden sm:flex p-2 text-gray-600 hover:text-amber-600 transition-colors group"
              aria-label="Search Menu"
            >
              <Search className="w-5 h-5 group-hover:scale-110 transition-transform" />
            </Link>
            
            <button 
              onClick={() => setIsOpen(true)}
              className="relative p-2 text-gray-600 hover:text-amber-600 transition-colors group"
              aria-label="Open Cart"
            >
              <ShoppingBag className="w-5 h-5 group-hover:scale-110 transition-transform" strokeWidth={1.5} />
              {getTotalItems() > 0 && (
                <span className="absolute top-0 right-0 bg-amber-600 text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full shadow-sm animate-in zoom-in">
                  {getTotalItems()}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white border-b border-gray-100 shadow-xl animate-in slide-in-from-top-2">
          <div className="px-4 pt-2 pb-6 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-3 py-4 text-sm font-semibold uppercase tracking-wider border-b border-gray-50 last:border-0 ${
                  pathname === link.href ? 'text-amber-600 bg-amber-50/50' : 'text-gray-600 hover:text-amber-600 hover:bg-gray-50'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Link
              href="/menu"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-2 px-3 py-4 text-sm font-semibold uppercase tracking-wider text-gray-600 hover:text-amber-600 hover:bg-gray-50"
            >
              <Search className="w-4 h-4" />
              Search
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
