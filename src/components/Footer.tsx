import React from 'react';
import { ShoppingCart, Phone, MapPin, Clock, ArrowUp, Navigation } from 'lucide-react';
import { STORE_INFO, CATEGORIES } from '../data/storeData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#121214] text-zinc-300 pt-16 pb-12 border-t border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-zinc-800">
          {/* Brand Info */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-red-600 rounded-xl flex items-center justify-center text-white shadow-sm shadow-red-600/30">
                <ShoppingCart className="w-5 h-5" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-extrabold text-white font-heading tracking-tight leading-tight">
                  LOW PRICE
                </span>
                <span className="text-[10px] font-bold tracking-widest text-red-500 uppercase -mt-0.5">
                  SUPER STORE · PATNA
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
              Patna’s trusted modern supermarket offering 100% genuine branded groceries, fresh dairy, snacks, cosmetics & household essentials at everyday affordable prices.
            </p>

            <div className="pt-2 text-xs text-zinc-400 space-y-1.5 font-mono">
              <div>GSTIN: <span className="text-zinc-200">{STORE_INFO.legalGst}</span></div>
              <div>Google Rating: <span className="text-amber-400 font-bold">{STORE_INFO.rating}★</span> ({STORE_INFO.totalReviews} reviews)</div>
            </div>
          </div>

          {/* Quick Departments */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Departments
            </h4>
            <ul className="space-y-2 text-xs text-zinc-400">
              {CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <a
                    href="#categories"
                    className="hover:text-red-400 transition-colors flex items-center justify-between"
                  >
                    <span>{cat.name}</span>
                    <span className="text-zinc-600 text-[11px]">{cat.aisle}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs text-zinc-400">
              <li>
                <a href="#categories" className="hover:text-white transition-colors">Categories</a>
              </li>
              <li>
                <a href="#featured" className="hover:text-white transition-colors">Featured Products</a>
              </li>
              <li>
                <a href="#why-us" className="hover:text-white transition-colors">Why Choose Us</a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-white transition-colors">Store Gallery</a>
              </li>
              <li>
                <a href="#about" className="hover:text-white transition-colors">About Us</a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition-colors">Contact & Timings</a>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Store Contact
            </h4>
            <div className="space-y-3 text-xs text-zinc-400">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  {STORE_INFO.address.full}
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-red-500 shrink-0" />
                <a href={`tel:${STORE_INFO.phone}`} className="text-white hover:text-red-400 font-semibold">
                  {STORE_INFO.phoneDisplay}
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-red-500 shrink-0" />
                <span>{STORE_INFO.hours} (All 7 Days)</span>
              </div>

              <div className="pt-2 flex items-center gap-2">
                <a
                  href={`tel:${STORE_INFO.phone}`}
                  className="flex-1 py-2 px-3 rounded-lg bg-red-600 hover:bg-red-700 text-white font-semibold text-center text-xs transition-colors"
                >
                  Call Now
                </a>
                <a
                  href={STORE_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-2 px-3 rounded-lg border border-zinc-700 hover:border-zinc-500 text-zinc-300 font-medium text-center text-xs transition-colors flex items-center justify-center gap-1"
                >
                  <Navigation className="w-3 h-3 text-red-400" />
                  <span>Directions</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <p>© {new Date().getFullYear()} LOW PRICE SUPER STORE, Patna. All rights reserved.</p>

          <div className="flex items-center gap-6">
            <span>Ram Lakhan Mahto Road · Gardanibagh · Patna</span>
            <button
              onClick={scrollToTop}
              className="flex items-center gap-1 text-zinc-400 hover:text-white transition-colors"
              aria-label="Scroll to top"
            >
              <span>Back to top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
