import React, { useState, useEffect } from 'react';
import { Phone, MapPin, Menu, X, ShoppingCart, Clock } from 'lucide-react';
import { STORE_INFO } from '../data/storeData';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Categories', href: '#categories' },
    { name: 'Featured', href: '#featured' },
    { name: 'Why Us', href: '#why-us' },
    { name: 'Store Gallery', href: '#gallery' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full transition-all duration-200">
      {/* Top Quiet Utility Bar */}
      <div className="bg-[#121214] text-zinc-300 text-xs py-2 px-4 border-b border-zinc-800">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1.5 text-zinc-300">
              <MapPin className="w-3.5 h-3.5 text-red-500 shrink-0" />
              <span>Old Jakkanpur, Gardanibagh, Patna</span>
            </span>
            <span className="text-zinc-600 hidden md:inline">/</span>
            <span className="hidden md:flex items-center gap-1.5 text-zinc-300">
              <Clock className="w-3.5 h-3.5 text-red-500 shrink-0" />
              <span>{STORE_INFO.hours} (All 7 Days)</span>
            </span>
          </div>

          <div className="flex items-center gap-4 text-zinc-300">
            <span className="text-zinc-400">GST: {STORE_INFO.legalGst}</span>
            <span className="text-zinc-600">/</span>
            <a
              href={`tel:${STORE_INFO.phone}`}
              className="text-red-400 hover:text-red-300 font-medium flex items-center gap-1 transition-colors"
            >
              <Phone className="w-3 h-3" />
              <span>{STORE_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Top Bar - strict 3-zone contract */}
      <div
        className={`bg-white/95 backdrop-blur-md border-b border-zinc-200 transition-shadow ${
          isScrolled ? 'shadow-md shadow-zinc-900/5' : ''
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-8">
          {/* Zone 1: Brand Wordmark */}
          <a
            href="#"
            className="flex items-center gap-3 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 rounded-md"
          >
            <div className="w-11 h-11 bg-red-600 rounded-xl flex items-center justify-center text-white shadow-sm shadow-red-600/30">
              <ShoppingCart className="w-6 h-6" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl sm:text-2xl font-extrabold tracking-tight text-zinc-900 font-heading leading-tight whitespace-nowrap">
                LOW PRICE
              </span>
              <span className="text-[11px] font-bold tracking-widest text-red-600 uppercase -mt-0.5 whitespace-nowrap">
                SUPER STORE · PATNA
              </span>
            </div>
          </a>

          {/* Zone 2: Navigation Links (single line, no wrap) */}
          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-zinc-700">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="whitespace-nowrap shrink-0 hover:text-red-600 transition-colors py-1 border-b-2 border-transparent hover:border-red-600 font-medium"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Zone 3: Primary CTA */}
          <div className="hidden sm:flex items-center gap-3 shrink-0">
            <a
              href={`tel:${STORE_INFO.phone}`}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-red-600 hover:bg-red-700 text-white text-sm font-semibold shadow-sm shadow-red-600/20 transition-all hover:scale-[1.02] active:scale-[0.98] whitespace-nowrap"
            >
              <Phone className="w-4 h-4" />
              <span>Call Now</span>
            </a>
            <a
              href={STORE_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-zinc-300 hover:border-zinc-400 bg-white hover:bg-zinc-50 text-zinc-800 text-sm font-medium transition-colors whitespace-nowrap"
            >
              <MapPin className="w-4 h-4 text-red-600" />
              <span>Directions</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center gap-2">
            <a
              href={`tel:${STORE_INFO.phone}`}
              aria-label="Call store"
              className="p-2.5 rounded-lg bg-red-50 text-red-600 border border-red-200"
            >
              <Phone className="w-4 h-4" />
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-lg text-zinc-700 hover:bg-zinc-100 border border-zinc-200"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-zinc-200 shadow-xl px-4 py-5 space-y-3">
          <nav className="flex flex-col space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2.5 rounded-md text-base font-medium text-zinc-800 hover:bg-red-50 hover:text-red-600 transition-colors"
              >
                {link.name}
              </a>
            ))}
          </nav>
          <div className="pt-3 border-t border-zinc-100 grid grid-cols-2 gap-3">
            <a
              href={`tel:${STORE_INFO.phone}`}
              className="flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-red-600 text-white font-semibold text-sm shadow-sm"
            >
              <Phone className="w-4 h-4" />
              <span>Call Now</span>
            </a>
            <a
              href={STORE_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-1.5 py-3 px-4 rounded-lg border border-zinc-300 text-zinc-800 font-semibold text-sm bg-zinc-50"
            >
              <MapPin className="w-4 h-4 text-red-600" />
              <span>Directions</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
