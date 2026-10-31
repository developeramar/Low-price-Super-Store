import React from 'react';
import { 
  Wheat, 
  Cookie, 
  Coffee, 
  Sparkles, 
  HeartHandshake, 
  Milk, 
  Home, 
  ArrowRight,
  MapPin
} from 'lucide-react';
import { CATEGORIES } from '../data/storeData';
import { Category } from '../types/store';

interface CategoriesProps {
  onSelectCategory: (categoryId: string) => void;
  selectedCategory: string;
}

export const Categories: React.FC<CategoriesProps> = ({ onSelectCategory, selectedCategory }) => {
  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'Wheat':
        return <Wheat className="w-6 h-6 text-red-600" />;
      case 'Cookie':
        return <Cookie className="w-6 h-6 text-red-600" />;
      case 'Coffee':
        return <Coffee className="w-6 h-6 text-red-600" />;
      case 'Sparkles':
        return <Sparkles className="w-6 h-6 text-red-600" />;
      case 'HeartHandshake':
        return <HeartHandshake className="w-6 h-6 text-red-600" />;
      case 'Milk':
        return <Milk className="w-6 h-6 text-red-600" />;
      case 'Home':
        return <Home className="w-6 h-6 text-red-600" />;
      default:
        return <Wheat className="w-6 h-6 text-red-600" />;
    }
  };

  return (
    <section id="categories" className="py-16 sm:py-20 bg-white border-b border-zinc-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <div className="text-xs font-bold uppercase tracking-widest text-red-600 mb-2">
              Departments & Aisles
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-zinc-900 font-heading tracking-tight">
              Shop by Category
            </h2>
          </div>
          <p className="text-sm sm:text-base text-zinc-600 max-w-md">
            Explore 7 full-stocked supermarket sections curated for everyday domestic and household living.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {CATEGORIES.map((cat: Category) => {
            const isSelected = selectedCategory === cat.name;

            return (
              <div
                key={cat.id}
                onClick={() => {
                  onSelectCategory(cat.name);
                  const featuredElem = document.getElementById('featured');
                  if (featuredElem) {
                    featuredElem.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className={`group relative rounded-xl border p-6 transition-all cursor-pointer bg-white flex flex-col justify-between ${
                  isSelected
                    ? 'border-red-600 shadow-lg ring-2 ring-red-600/10'
                    : 'border-zinc-200 hover:border-red-300 hover:shadow-md'
                }`}
              >
                <div>
                  {/* Top line: Icon & Aisle Tag */}
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-red-50 flex items-center justify-center group-hover:scale-105 transition-transform">
                      {getCategoryIcon(cat.iconName)}
                    </div>
                    <span className="text-xs font-medium text-zinc-500 flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-red-500" />
                      {cat.aisle}
                    </span>
                  </div>

                  {/* Category Title */}
                  <h3 className="text-lg font-bold text-zinc-900 group-hover:text-red-600 transition-colors mb-1.5 font-heading">
                    {cat.name}
                  </h3>

                  {/* Tagline */}
                  <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed mb-4">
                    {cat.tagline}
                  </p>

                  {/* Popular items preview */}
                  <div className="pt-3 border-t border-zinc-100 mb-4">
                    <span className="text-[11px] font-semibold text-zinc-400 uppercase tracking-wider block mb-2">
                      Popular Items
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {cat.popularItems.slice(0, 3).map((item, idx) => (
                        <span
                          key={idx}
                          className="text-[11px] text-zinc-700 bg-zinc-100 px-2 py-0.5 rounded"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Bottom Action Footer */}
                <div className="pt-2 flex items-center justify-between text-xs font-semibold text-red-600 group-hover:translate-x-0.5 transition-transform">
                  <span>View Products</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
