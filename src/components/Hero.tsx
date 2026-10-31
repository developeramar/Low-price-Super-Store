import React from 'react';
import { ArrowDown, MapPin, Phone, Star, ShieldCheck, ShoppingCart, Sparkles } from 'lucide-react';
import { STORE_INFO } from '../data/storeData';

export const Hero: React.FC = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-zinc-50/50 to-white pt-8 pb-16 lg:py-20 border-b border-zinc-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Typography & CTAs */}
          <div className="lg:col-span-7 space-y-6">
            {/* Location & Rating kicker - unboxed text with dot separators */}
            <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-medium text-zinc-600">
              <span className="text-red-600 font-semibold flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5" /> Old Jakkanpur, Patna
              </span>
              <span aria-hidden="true" className="text-zinc-400">·</span>
              <span className="flex items-center gap-1 text-zinc-800">
                <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                <strong className="font-bold text-zinc-900">{STORE_INFO.rating}</strong>
                <span className="text-zinc-500">({STORE_INFO.totalReviews} Google Reviews)</span>
              </span>
              <span aria-hidden="true" className="text-zinc-400">·</span>
              <span className="text-emerald-700 font-medium">Open Everyday</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-zinc-900 font-heading leading-[1.1] [text-wrap:balance]">
              Everything You Need at the{' '}
              <span className="text-red-600 underline decoration-red-200 decoration-wavy underline-offset-4">
                Best Prices!
              </span>
            </h1>

            {/* Description */}
            <p className="text-base sm:text-lg text-zinc-600 leading-relaxed max-w-2xl">
              Welcome to <strong className="text-zinc-900 font-semibold">LOW PRICE SUPER STORE</strong>, 
              Patna’s premier destination for daily groceries, farm-fresh packaged dairy, tempting snacks, 
              personal care, and the official <span className="text-zinc-900 font-medium">SUGAR POP</span> cosmetics counter. 
              Air-conditioned aisles, shopping trolleys, and genuine products under one roof.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#categories"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-semibold text-base shadow-md shadow-red-600/25 transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                <span>Explore Store</span>
                <ArrowDown className="w-4 h-4" />
              </a>

              <a
                href={STORE_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl border border-zinc-300 hover:border-zinc-400 bg-white hover:bg-zinc-50 text-zinc-800 font-semibold text-base shadow-sm transition-all"
              >
                <MapPin className="w-4 h-4 text-red-600" />
                <span>Get Directions</span>
              </a>

              <a
                href={`tel:${STORE_INFO.phone}`}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl text-zinc-700 hover:text-red-600 hover:bg-red-50/80 font-medium text-sm transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>Call {STORE_INFO.phoneDisplay}</span>
              </a>
            </div>

            {/* Store Highlights Line */}
            <div className="pt-4 border-t border-zinc-200/80 grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs sm:text-sm text-zinc-600">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>100% Genuine Brands</span>
              </div>
              <div className="flex items-center gap-2">
                <ShoppingCart className="w-4 h-4 text-red-600 shrink-0" />
                <span>Modern Trolleys & Baskets</span>
              </div>
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-500 shrink-0" />
                <span>Full AC Shopping Floor</span>
              </div>
            </div>
          </div>

          {/* Right Column: Visual Showcase */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-lg lg:max-w-none">
              {/* Primary Image Container */}
              <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-zinc-900/15 border border-zinc-200/80 bg-zinc-900">
                <img
                  src="/assets/images/hero_supermarket_fresh.jpg"
                  alt="Inside Low Price Super Store - Modern supermarket aisles with fresh groceries and packaged foods"
                  className="w-full h-80 sm:h-96 object-cover object-center"
                  loading="eager"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />

                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <p className="text-xs uppercase tracking-wider text-red-400 font-bold">In-Store Experience</p>
                  <p className="text-base font-semibold leading-snug">Spacious, clean, and stocked with over 1,500 daily essentials.</p>
                </div>
              </div>

              {/* Floating Real Storefront Card */}
              <div className="mt-4 sm:absolute sm:-bottom-8 sm:-left-8 sm:mt-0 max-w-xs bg-white rounded-xl p-3 shadow-xl border border-zinc-200 flex items-center gap-3">
                <img
                  src="/assets/aistudio/image_9f824fd7.png"
                  alt="Low Price Super Store storefront signboard"
                  className="w-16 h-16 rounded-lg object-cover border border-zinc-100 shrink-0"
                />
                <div className="min-w-0">
                  <div className="text-[11px] font-bold text-red-600 tracking-wide uppercase">Real Storefront</div>
                  <div className="text-xs font-semibold text-zinc-900 truncate">Ram Lakhan Mahto Road</div>
                  <div className="text-[11px] text-zinc-500 truncate">Old Jakkanpur, Patna-1</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
