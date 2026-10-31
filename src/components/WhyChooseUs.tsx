import React from 'react';
import { BadgePercent, Boxes, ShieldCheck, ShoppingBag, Check } from 'lucide-react';
import { WHY_CHOOSE_US } from '../data/storeData';

export const WhyChooseUs: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'BadgePercent':
        return <BadgePercent className="w-7 h-7 text-red-600" />;
      case 'Boxes':
        return <Boxes className="w-7 h-7 text-red-600" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-7 h-7 text-red-600" />;
      case 'ShoppingBag':
        return <ShoppingBag className="w-7 h-7 text-red-600" />;
      default:
        return <BadgePercent className="w-7 h-7 text-red-600" />;
    }
  };

  const featureBullets: Record<string, string[]> = {
    'Affordable Prices': [
      'Competitive daily grocery pricing',
      'Special bundle values on monthly rations',
      'Transparent billing without hidden charges',
    ],
    'Wide Product Range': [
      'Grains, pulses, oils, spices & ghee',
      'Exclusive SUGAR POP beauty counter',
      'Personal care, detergents & cleaning items',
    ],
    'Quality Products': [
      'Only genuine sealed FMCG brands',
      'Continuous stock turnover for maximum freshness',
      'Strict quality screening on all packed pulses',
    ],
    'Convenient Shopping': [
      'Full air-conditioned comfortable floor',
      'Clean shopping trolleys and baskets',
      'Friendly local staff to assist with your bags',
    ],
  };

  return (
    <section id="why-us" className="py-16 sm:py-24 bg-white border-b border-zinc-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="text-xs font-bold uppercase tracking-widest text-red-600 mb-2">
            The Supermarket Difference
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-zinc-900 font-heading tracking-tight mb-4 [text-wrap:balance]">
            Why Patna Families Choose Low Price Super Store
          </h2>
          <p className="text-base text-zinc-600 leading-relaxed">
            We are committed to delivering the best value shopping experience in Gardanibagh and Old Jakkanpur with fair rates, certified brands, and unmatched convenience.
          </p>
        </div>

        {/* 4 Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {WHY_CHOOSE_US.map((item, index) => (
            <div
              key={index}
              className="bg-zinc-50/70 border border-zinc-200/90 rounded-2xl p-7 flex flex-col justify-between hover:border-red-300 hover:shadow-lg hover:shadow-red-500/5 transition-all group"
            >
              <div>
                {/* Icon & Stat */}
                <div className="flex items-center justify-between mb-6">
                  <div className="w-14 h-14 rounded-xl bg-white border border-zinc-200 shadow-sm flex items-center justify-center group-hover:scale-105 transition-transform">
                    {getIcon(item.iconName)}
                  </div>
                  <span className="text-[11px] font-bold text-red-600 bg-red-50 border border-red-200/60 px-2.5 py-1 rounded-full">
                    {item.stat}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-zinc-900 mb-3 font-heading">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-zinc-600 leading-relaxed mb-6">
                  {item.description}
                </p>
              </div>

              {/* Bullet Points */}
              <div className="pt-4 border-t border-zinc-200/80 space-y-2">
                {featureBullets[item.title]?.map((bullet, bIdx) => (
                  <div key={bIdx} className="flex items-start gap-2 text-xs text-zinc-600">
                    <Check className="w-3.5 h-3.5 text-emerald-600 mt-0.5 shrink-0" />
                    <span>{bullet}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
