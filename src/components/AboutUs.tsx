import React from 'react';
import { Star, MapPin, CheckCircle2, Shield, HeartHandshake, Sparkles, Building2 } from 'lucide-react';
import { STORE_INFO, REVIEWS_HIGHLIGHT } from '../data/storeData';

export const AboutUs: React.FC = () => {
  return (
    <section id="about" className="py-16 sm:py-24 bg-white border-b border-zinc-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Narrative & Values */}
          <div className="lg:col-span-7 space-y-6">
            <div className="text-xs font-bold uppercase tracking-widest text-red-600">
              Our Story & Commitment
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-zinc-900 font-heading tracking-tight leading-tight [text-wrap:balance]">
              Your Trusted Neighborhood Supermarket in Old Jakkanpur, Patna
            </h2>

            <p className="text-base text-zinc-600 leading-relaxed">
              Founded to make modern, air-conditioned supermarket shopping accessible to every resident of <strong className="text-zinc-900 font-semibold">Gardanibagh, Old Jakkanpur, and Central Patna</strong>, 
              <span className="text-zinc-900 font-semibold"> LOW PRICE SUPER STORE</span> combines true neighborhood affordability with the variety of a modern hypermarket.
            </p>

            <p className="text-base text-zinc-600 leading-relaxed">
              Whether you are shopping for your monthly ration of staples, daily fresh dairy, tea-time namkeens, or exploring our exclusive <strong className="text-zinc-900 font-semibold">SUGAR POP</strong> beauty and cosmetics counter, our store offers clean aisles, easy trolley navigation, and genuine branded goods with zero compromise on quality.
            </p>

            {/* Core Values Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-zinc-100">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-red-50 text-red-600 flex items-center justify-center shrink-0">
                  <Shield className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-zinc-900">Honest Pricing</h4>
                  <p className="text-xs text-zinc-500 leading-normal">Fair and transparent billing with everyday discount rates on FMCG items.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-red-50 text-red-600 flex items-center justify-center shrink-0">
                  <Building2 className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-zinc-900">Registered Local Business</h4>
                  <p className="text-xs text-zinc-500 leading-normal">GST registered ({STORE_INFO.legalGst}) with dedicated local management.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-red-50 text-red-600 flex items-center justify-center shrink-0">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-zinc-900">AC & Trolley Comfort</h4>
                  <p className="text-xs text-zinc-500 leading-normal">Avoid crowded streets and enjoy a cool, organized shopping environment.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-red-50 text-red-600 flex items-center justify-center shrink-0">
                  <HeartHandshake className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-zinc-900">Customer First</h4>
                  <p className="text-xs text-zinc-500 leading-normal">Floor assistance, quick billing counters, and prompt stock inquiries.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Google Review Card & Summary */}
          <div className="lg:col-span-5 space-y-6">
            {/* Google Rating Breakdown Box */}
            <div className="bg-zinc-50 rounded-2xl border border-zinc-200/90 p-6 sm:p-8 shadow-sm">
              <div className="flex items-center justify-between border-b border-zinc-200/80 pb-6 mb-6">
                <div>
                  <div className="flex items-center gap-1.5 mb-1">
                    <span className="text-3xl font-extrabold text-zinc-900 font-heading">
                      {STORE_INFO.rating}
                    </span>
                    <div className="flex items-center text-amber-400">
                      {[...Array(4)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 fill-amber-400" />
                      ))}
                      <Star className="w-5 h-5 fill-amber-400/50" />
                    </div>
                  </div>
                  <div className="text-xs font-semibold text-zinc-500">
                    Google Review Summary · {STORE_INFO.totalReviews} Reviews
                  </div>
                </div>

                <div className="text-right">
                  <div className="text-xs font-bold text-zinc-900 uppercase tracking-wider">Patna, Bihar</div>
                  <div className="text-[11px] text-zinc-500">Verified Local Business</div>
                </div>
              </div>

              {/* Star Rating Breakdown Bars */}
              <div className="space-y-2 mb-6">
                {REVIEWS_HIGHLIGHT.distribution.map((d) => (
                  <div key={d.stars} className="flex items-center gap-3 text-xs">
                    <span className="w-3 text-zinc-600 font-medium">{d.stars}★</span>
                    <div className="flex-1 h-2 bg-zinc-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-amber-400 rounded-full"
                        style={{ width: `${d.percentage}%` }}
                      />
                    </div>
                    <span className="w-8 text-right text-zinc-500 text-[11px] font-mono">
                      {d.percentage}%
                    </span>
                  </div>
                ))}
              </div>

              {/* Testimonials snippet */}
              <div className="space-y-3 pt-4 border-t border-zinc-200/80">
                <div className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                  Recent Shopper Feedback
                </div>
                {REVIEWS_HIGHLIGHT.testimonials.map((test, idx) => (
                  <div key={idx} className="bg-white p-3.5 rounded-xl border border-zinc-200 text-xs space-y-1">
                    <div className="flex items-center justify-between">
                      <strong className="text-zinc-800 font-semibold">{test.author}</strong>
                      <span className="text-[11px] text-zinc-400">{test.locality}</span>
                    </div>
                    <p className="text-zinc-600 leading-relaxed italic">"{test.comment}"</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
