import React from 'react';
import { Phone, MapPin, Clock, Navigation, Calendar, CreditCard, ShoppingBag } from 'lucide-react';
import { STORE_INFO } from '../data/storeData';

export const LocationContact: React.FC = () => {
  return (
    <section id="contact" className="py-16 sm:py-20 bg-zinc-50 border-b border-zinc-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-12">
          <div className="text-xs font-bold uppercase tracking-widest text-red-600 mb-2">
            Store Visit & Contact
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-zinc-900 font-heading tracking-tight mb-4">
            Visit Us in Gardanibagh, Patna
          </h2>
          <p className="text-base text-zinc-600 leading-relaxed">
            Conveniently located at Ram Lakhan Mahto Flats, Old Jakkanpur with easy road access, comfortable parking, and open every day from morning till night.
          </p>
        </div>

        {/* 3 Clean Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-8">
          {/* Card 1: Address */}
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-zinc-200 shadow-sm flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-xl bg-red-50 text-red-600 flex items-center justify-center mb-5">
                <MapPin className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-zinc-900 font-heading mb-2">
                Store Address
              </h3>
              <p className="text-sm text-zinc-700 leading-relaxed mb-4">
                <strong className="text-zinc-900 block font-semibold">{STORE_INFO.address.line1}</strong>
                {STORE_INFO.address.line2}<br />
                {STORE_INFO.address.city}, {STORE_INFO.address.state} – {STORE_INFO.address.pincode}
              </p>
              <div className="text-xs text-zinc-500 bg-zinc-50 p-3 rounded-lg border border-zinc-200">
                Landmark: Ram Lakhan Mahto Road, Old Jakkanpur, Gardanibagh.
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-zinc-100">
              <a
                href={STORE_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-red-600 hover:bg-red-700 text-white font-semibold text-sm shadow-sm transition-all hover:scale-[1.02]"
              >
                <Navigation className="w-4 h-4" />
                <span>Get Directions</span>
              </a>
            </div>
          </div>

          {/* Card 2: Phone */}
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-zinc-200 shadow-sm flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-xl bg-red-50 text-red-600 flex items-center justify-center mb-5">
                <Phone className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-zinc-900 font-heading mb-2">
                Phone & Inquiries
              </h3>
              <p className="text-sm text-zinc-600 leading-relaxed mb-3">
                Call our store team directly to inquire about product availability or monthly ration orders.
              </p>
              <div className="text-2xl font-extrabold text-zinc-900 font-heading tracking-tight mb-2">
                {STORE_INFO.phoneDisplay}
              </div>
              <div className="text-xs text-emerald-700 font-medium flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                <span>Quick phone assistance available everyday</span>
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-zinc-100">
              <a
                href={`tel:${STORE_INFO.phone}`}
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-white font-semibold text-sm shadow-sm transition-all hover:scale-[1.02]"
              >
                <Phone className="w-4 h-4 text-red-400" />
                <span>Call Now</span>
              </a>
            </div>
          </div>

          {/* Card 3: Timings */}
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-zinc-200 shadow-sm flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-xl bg-red-50 text-red-600 flex items-center justify-center mb-5">
                <Clock className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-zinc-900 font-heading mb-2">
                Store Timings
              </h3>
              <div className="space-y-3 text-sm mb-4">
                <div className="flex items-center justify-between pb-2 border-b border-zinc-100">
                  <span className="text-zinc-600 font-medium">Monday – Sunday:</span>
                  <span className="font-bold text-zinc-900">{STORE_INFO.hours}</span>
                </div>
                <div className="flex items-center justify-between pb-2 border-b border-zinc-100">
                  <span className="text-zinc-600 font-medium">Weekly Off:</span>
                  <span className="font-semibold text-emerald-700">Open 365 Days</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-zinc-600 font-medium">Accepted Modes:</span>
                  <span className="font-semibold text-zinc-800">Cash, UPI (GPay/PhonePe), Cards</span>
                </div>
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-zinc-100 text-xs text-zinc-500 flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-red-500 shrink-0" />
              <span>Full air-conditioned shopping environment</span>
            </div>
          </div>
        </div>

        {/* Simple Visit Notice Banner */}
        <div className="bg-white rounded-2xl p-6 border border-zinc-200 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-red-50 text-red-600 flex items-center justify-center shrink-0">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-zinc-900">
                Planning your weekly grocery run?
              </h4>
              <p className="text-xs text-zinc-500">
                Visit Low Price Super Store today for quality staples, fresh dairy, and cosmetics with easy trolley shopping.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <a
              href={`tel:${STORE_INFO.phone}`}
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 py-2.5 px-5 rounded-lg bg-red-600 hover:bg-red-700 text-white font-semibold text-xs transition-colors"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>Call Store</span>
            </a>
            <a
              href={STORE_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-lg border border-zinc-300 hover:bg-zinc-50 text-zinc-800 font-semibold text-xs transition-colors"
            >
              <Navigation className="w-3.5 h-3.5 text-red-600" />
              <span>Get Directions</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
