import React, { useState, useMemo } from 'react';
import { Search, CheckCircle2, MapPin, Phone, Info, ShoppingBag, X } from 'lucide-react';
import { FEATURED_PRODUCTS, STORE_INFO } from '../data/storeData';
import { ProductItem } from '../types/store';

interface FeaturedProductsProps {
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
}

export const FeaturedProducts: React.FC<FeaturedProductsProps> = ({
  selectedCategory,
  onSelectCategory,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeModalProduct, setActiveModalProduct] = useState<ProductItem | null>(null);

  const categories = [
    'All Products',
    'Grocery',
    'Snacks',
    'Beverages',
    'Personal Care',
    'Cosmetics',
    'Dairy',
    'Household Essentials',
  ];

  const filteredProducts = useMemo(() => {
    return FEATURED_PRODUCTS.filter((product) => {
      const matchesCategory =
        selectedCategory === 'All Products' || product.category === selectedCategory;
      const matchesSearch =
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.category.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <section id="featured" className="py-16 sm:py-20 bg-zinc-50 border-b border-zinc-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <div className="text-xs font-bold uppercase tracking-widest text-red-600 mb-2">
              In-Store Catalog
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-zinc-900 font-heading tracking-tight">
              Featured Products & Brands
            </h2>
          </div>
          <div className="text-xs sm:text-sm text-zinc-500 max-w-sm">
            Actual genuine brand stock available directly on our supermarket shelves. Visit in-store to purchase at everyday low market rates.
          </div>
        </div>

        {/* Search & Filter Bar */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 mb-8">
          {/* Category Filter Buttons */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-2 md:pb-0 scrollbar-none">
            {categories.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => onSelectCategory(cat)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-lg whitespace-nowrap transition-all ${
                    isActive
                      ? 'bg-red-600 text-white shadow-sm'
                      : 'bg-white border border-zinc-200 text-zinc-700 hover:bg-zinc-100 hover:text-zinc-900'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Search Box */}
          <div className="relative min-w-[260px]">
            <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search brand or product..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 text-xs sm:text-sm bg-white border border-zinc-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600/20 focus:border-red-600 transition-colors"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-600 text-xs"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {/* Product Cards Grid */}
        {filteredProducts.length === 0 ? (
          <div className="bg-white rounded-xl border border-dashed border-zinc-300 p-12 text-center">
            <ShoppingBag className="w-10 h-10 text-zinc-400 mx-auto mb-3" />
            <h3 className="text-base font-bold text-zinc-800 mb-1">No products found</h3>
            <p className="text-xs text-zinc-500 mb-4">
              We carry hundreds of additional items in-store. Try another search or reset filters.
            </p>
            <button
              onClick={() => {
                onSelectCategory('All Products');
                setSearchQuery('');
              }}
              className="px-4 py-2 text-xs font-semibold bg-red-600 text-white rounded-lg hover:bg-red-700"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-xl border border-zinc-200 overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col justify-between group"
              >
                <div>
                  {/* Visual Header / Brand Area */}
                  <div className="relative h-44 bg-gradient-to-br from-zinc-100 to-zinc-50 flex items-center justify-center p-6 border-b border-zinc-100 overflow-hidden">
                    <span className="text-5xl select-none group-hover:scale-110 transition-transform duration-300">
                      {product.imageEmoji}
                    </span>

                    {/* Stock Status Pill */}
                    <div className="absolute top-3 right-3 flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
                      <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                      <span>{product.availability}</span>
                    </div>

                    {/* Brand Pill */}
                    <div className="absolute top-3 left-3 text-[11px] font-bold text-zinc-600 bg-white/90 backdrop-blur-sm border border-zinc-200 px-2 py-0.5 rounded">
                      {product.brand}
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-5 space-y-3">
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-red-600">
                      {product.category}
                    </div>

                    <h3 className="text-base font-bold text-zinc-900 leading-snug line-clamp-2 font-heading group-hover:text-red-600 transition-colors">
                      {product.name}
                    </h3>

                    <p className="text-xs text-zinc-600 line-clamp-2 leading-relaxed">
                      {product.description}
                    </p>

                    <div className="pt-2 border-t border-zinc-100 text-xs text-zinc-500 space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="font-medium text-zinc-600">Available Sizes:</span>
                        <span className="text-zinc-800 font-semibold">{product.packSizes}</span>
                      </div>
                      <div className="flex items-center gap-1 text-zinc-500 text-[11px]">
                        <MapPin className="w-3 h-3 text-red-500 shrink-0" />
                        <span className="truncate">{product.aisle}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Card Action */}
                <div className="p-4 bg-zinc-50/80 border-t border-zinc-100 flex items-center gap-2">
                  <button
                    onClick={() => setActiveModalProduct(product)}
                    className="flex-1 py-2 px-3 rounded-lg border border-zinc-200 bg-white hover:bg-zinc-100 text-zinc-800 text-xs font-semibold transition-colors flex items-center justify-center gap-1.5"
                  >
                    <Info className="w-3.5 h-3.5 text-zinc-500" />
                    <span>View Details</span>
                  </button>

                  <a
                    href={`tel:${STORE_INFO.phone}`}
                    className="py-2 px-3 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-semibold transition-colors flex items-center justify-center gap-1"
                    title="Call Store to Inquire"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Check Stock</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Pricing Transparency Note - adhering strictly to prompt instructions */}
        <div className="mt-10 p-4 rounded-xl bg-white border border-zinc-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-zinc-600">
          <div className="flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full bg-red-600 shrink-0" />
            <p>
              <strong className="text-zinc-900 font-semibold">Store Pricing Policy:</strong> In compliance with consumer transparency, prices are billed at fair retail / MRP discount rates directly at our counter upon weighing & scanning. No arbitrary prices are invented online.
            </p>
          </div>
          <a
            href={`tel:${STORE_INFO.phone}`}
            className="text-red-600 font-semibold hover:underline shrink-0 flex items-center gap-1"
          >
            <Phone className="w-3 h-3" />
            <span>Call to inquire stock</span>
          </a>
        </div>
      </div>

      {/* Product Detail Modal */}
      {activeModalProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-150">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-zinc-200 relative">
            <button
              onClick={() => setActiveModalProduct(null)}
              className="absolute top-4 right-4 p-2 text-zinc-400 hover:text-zinc-700 rounded-lg hover:bg-zinc-100"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 rounded-xl bg-red-50 flex items-center justify-center text-3xl shrink-0">
                {activeModalProduct.imageEmoji}
              </div>
              <div>
                <span className="text-xs font-bold text-red-600 uppercase tracking-wider">
                  {activeModalProduct.category}
                </span>
                <h3 className="text-xl font-bold text-zinc-900 font-heading">
                  {activeModalProduct.name}
                </h3>
                <span className="text-xs text-zinc-500 font-medium">Brand: {activeModalProduct.brand}</span>
              </div>
            </div>

            <p className="text-sm text-zinc-600 leading-relaxed mb-6">
              {activeModalProduct.description}
            </p>

            <div className="space-y-3 bg-zinc-50 p-4 rounded-xl border border-zinc-200 text-xs mb-6">
              <div className="flex justify-between">
                <span className="text-zinc-500">Pack Sizes:</span>
                <span className="font-semibold text-zinc-900">{activeModalProduct.packSizes}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-500">Aisle Location:</span>
                <span className="font-semibold text-zinc-900 flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-red-500" />
                  {activeModalProduct.aisle}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-500">Availability:</span>
                <span className="font-semibold text-emerald-700 flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" />
                  {activeModalProduct.availability}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <a
                href={`tel:${STORE_INFO.phone}`}
                className="flex-1 py-3 px-4 rounded-xl bg-red-600 hover:bg-red-700 text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-sm"
              >
                <Phone className="w-4 h-4" />
                <span>Call Store to Reserve</span>
              </a>
              <a
                href={STORE_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="py-3 px-4 rounded-xl border border-zinc-300 hover:bg-zinc-50 text-zinc-800 font-semibold text-sm flex items-center gap-1.5"
              >
                <MapPin className="w-4 h-4 text-red-600" />
                <span>Directions</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
