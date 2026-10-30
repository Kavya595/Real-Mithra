import React from 'react';
import { Star, Quote, CheckCircle2, Award } from 'lucide-react';
import { testimonials } from '../data/projectsData';

export default function Testimonials() {
  return (
    <section className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-brand-blue-50 border border-brand-blue-200 text-brand-blue-700 text-xs font-bold uppercase tracking-wider mb-3">
            <Award className="w-3.5 h-3.5 text-brand-green-500" />
            Customer Experiences
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
            Trusted by <span className="text-brand-green-500">4,500+</span> Proud Families
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Read heartfelt stories from doctors, tech leaders, and NRI investors who made Real Mithra Townships their home and wealth builder.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <div
              key={idx}
              className="bg-brand-blue-50/60 rounded-3xl p-8 border border-brand-blue-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between relative group hover:-translate-y-1"
            >
              <Quote className="absolute top-6 right-6 w-10 h-10 text-brand-blue-200/50 group-hover:text-brand-green-300 transition-colors pointer-events-none" />

              <div>
                {/* Rating Stars */}
                <div className="flex items-center gap-1 mb-4 text-amber-400">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>

                {/* Comment */}
                <p className="text-sm text-slate-700 leading-relaxed italic mb-6">
                  "{t.comment}"
                </p>
              </div>

              {/* Author Info */}
              <div className="pt-4 border-t border-brand-blue-200/50 flex items-center gap-3.5">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-brand-green-500"
                />
                <div>
                  <h4 className="text-sm font-extrabold text-slate-900 flex items-center gap-1.5">
                    {t.name}
                    <CheckCircle2 className="w-3.5 h-3.5 text-brand-green-600" />
                  </h4>
                  <div className="text-xs text-slate-500 font-medium">{t.role}</div>
                  <div className="text-[11px] font-bold text-brand-blue-700 mt-0.5">{t.project}</div>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
