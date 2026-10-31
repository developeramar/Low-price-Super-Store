import React, { useState } from 'react';
import { Maximize2, X, MapPin, Camera, CheckCircle2 } from 'lucide-react';
import { GALLERY_PHOTOS } from '../data/storeData';
import { GalleryPhoto } from '../types/store';

export const StoreGallery: React.FC = () => {
  const [activePhoto, setActivePhoto] = useState<GalleryPhoto | null>(null);

  return (
    <section id="gallery" className="py-16 sm:py-24 bg-zinc-900 text-white relative overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-red-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-red-700/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-red-400 mb-2">
              <Camera className="w-4 h-4" />
              <span>Real Store Experience</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-heading tracking-tight text-white">
              Take a Look Inside Our Store
            </h2>
          </div>
          <div className="flex items-center gap-2 text-xs text-zinc-400 max-w-md">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Actual photographs from Low Price Super Store at Ram Lakhan Mahto Road, Old Jakkanpur, Patna.</span>
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {GALLERY_PHOTOS.map((photo) => (
            <div
              key={photo.id}
              onClick={() => setActivePhoto(photo)}
              className="group relative rounded-2xl overflow-hidden bg-zinc-800 border border-zinc-700/60 shadow-lg cursor-pointer transition-all hover:border-red-500/80 hover:shadow-2xl hover:shadow-red-950/40"
            >
              {/* Photo */}
              <div className="h-72 sm:h-80 w-full overflow-hidden bg-zinc-950 flex items-center justify-center">
                <img
                  src={photo.src}
                  alt={photo.title}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Scrim Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-85 group-hover:opacity-95 transition-opacity" />

              {/* Tag Badge */}
              <div className="absolute top-4 left-4">
                <span className="text-[11px] font-bold uppercase tracking-wider text-white bg-red-600 px-3 py-1 rounded-md shadow-md">
                  {photo.tag}
                </span>
              </div>

              {/* View Full Button */}
              <div className="absolute top-4 right-4 w-9 h-9 rounded-lg bg-black/60 backdrop-blur-md border border-white/20 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity">
                <Maximize2 className="w-4 h-4" />
              </div>

              {/* Content Description */}
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <div className="text-xs text-red-300 font-semibold mb-1 uppercase tracking-wider">
                  {photo.category}
                </div>
                <h3 className="text-lg font-bold font-heading mb-1 text-white group-hover:text-red-400 transition-colors">
                  {photo.title}
                </h3>
                <p className="text-xs text-zinc-300 line-clamp-2 leading-relaxed">
                  {photo.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activePhoto && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-in fade-in duration-200">
          <div className="relative max-w-4xl w-full bg-zinc-900 rounded-2xl overflow-hidden border border-zinc-700 shadow-2xl">
            {/* Close Button */}
            <button
              onClick={() => setActivePhoto(null)}
              className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-black/70 hover:bg-black text-white border border-white/20 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Large Image */}
            <div className="max-h-[70vh] bg-black flex items-center justify-center overflow-hidden">
              <img
                src={activePhoto.src}
                alt={activePhoto.title}
                className="max-h-[70vh] w-auto max-w-full object-contain mx-auto"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Modal Info Footer */}
            <div className="p-6 bg-zinc-900 border-t border-zinc-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-red-400">
                  {activePhoto.category} · {activePhoto.tag}
                </span>
                <h3 className="text-xl font-bold font-heading text-white mt-0.5">
                  {activePhoto.title}
                </h3>
                <p className="text-xs sm:text-sm text-zinc-300 mt-1 max-w-xl">
                  {activePhoto.description}
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <span className="text-xs text-zinc-400 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-red-500" />
                  Old Jakkanpur, Patna
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
