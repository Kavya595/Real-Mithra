import React from 'react';
import { 
  ShieldCheck, 
  Compass, 
  Trees, 
  Zap, 
  Droplets, 
  Sparkles,
  Award,
  Video,
  Car,
  Waves
} from 'lucide-react';
import { amenitiesList } from '../data/projectsData';

const iconMap = {
  ShieldCheck: ShieldCheck,
  Compass: Compass,
  Road: Car,
  Trees: Trees,
  Zap: Zap,
  Droplets: Droplets,
  Cctv: Video,
  Award: Waves
};

export default function Amenities() {
  return (
    <section className="py-20 bg-gradient-to-b from-white via-brand-blue-50/50 to-brand-blue-50/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-brand-blue-200 text-brand-blue-700 text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-brand-green-500" />
            World-Class Infrastructure
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
            Township Amenities Designed for a <span className="text-brand-green-500">Royal Lifestyle</span>
          </h2>
          <p className="mt-4 text-base text-slate-600">
            Every Real Mithra township is engineered with top-tier infrastructure, lush greenery, and future-ready facilities for unmatched comfort.
          </p>
        </div>

        {/* Amenities Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {amenitiesList.map((item, index) => {
            const IconComponent = iconMap[item.icon] || Sparkles;
            return (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 border border-brand-blue-100 shadow-sm hover:shadow-xl hover:border-brand-green-400 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-brand-green-100/70 text-brand-green-600 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <h3 className="text-base font-extrabold text-slate-900 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
                
                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center text-[11px] font-bold text-brand-blue-600 uppercase tracking-wider">
                  <span>Guaranteed Feature</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
