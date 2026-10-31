import React from 'react';
import { Phone, Navigation, Clock } from 'lucide-react';
import { STORE_INFO } from '../data/storeData';

export const MobileBottomBar: React.FC = () => {
  return (
    <aside aria-label="Quick contact" className="lg:hidden fixed bottom-0 left-0 right-0 z-30 bg-white/95 backdrop-blur-md border-t border-zinc-200 px-4 py-2.5 shadow-lg shadow-black/10">
      <div className="flex items-center justify-between gap-3 max-w-md mx-auto">
        <a
          href={`tel:${STORE_INFO.phone}`}
          className="flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-red-600 active:bg-red-700 text-white font-semibold text-xs tracking-wide shadow-sm"
        >
          <Phone className="w-4 h-4" />
          <span>Call Now</span>
        </a>

        <a
          href={STORE_INFO.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl border border-zinc-300 bg-white active:bg-zinc-50 text-zinc-800 font-semibold text-xs"
        >
          <Navigation className="w-3.5 h-3.5 text-red-600" />
          <span>Get Directions</span>
        </a>
      </div>
    </aside>
  );
};
