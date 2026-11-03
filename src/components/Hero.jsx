import React, { useState } from 'react';
import { 
  ShieldCheck, 
  MapPin, 
  ArrowRight, 
  Sparkles, 
  CheckCircle2, 
  Calendar,
  Building2,
  Users,
  Compass
} from 'lucide-react';
import { companyInfo } from '../data/projectsData';

export default function Hero({ onOpenFormModal }) {
  return (
    <section id="home" className="relative pt-32 sm:pt-36 pb-20 lg:pb-28 overflow-hidden bg-gradient-to-b from-brand-blue-100/70 via-brand-blue-50 to-white">
      {/* Background Decorative Architecture Patterns */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.06] bg-[radial-gradient(#02629b_1px,transparent_1px)] [background-size:24px_24px]"></div>
      
      {/* Ambient Gradient Glows */}
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-brand-blue-300/30 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute top-1/2 -right-24 w-96 h-96 bg-brand-green-300/25 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Headline & Content */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8 text-center lg:text-left">
            
            {/* Trust Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-brand-blue-200/80 shadow-sm text-brand-blue-700 text-xs sm:text-sm font-semibold">
              <span className="flex h-2 w-2 rounded-full bg-brand-green-500 animate-ping"></span>
              <Sparkles className="w-4 h-4 text-brand-green-500" />
              <span>Telangana & AP's Most Trusted Township Developers</span>
            </div>

            {/* Main Headline */}
            <h1 className="typewriter text-3xl sm:text-5xl xl:text-6xl font-extrabold text-slate-900 leading-[1.15] tracking-tight">
              Invest in Your Future with{' '}
              <span className="text-brand-green-500 block sm:inline">
                Real Mithra
              </span>{' '}
              <span className="text-brand-blue-600 block sm:inline">
                Townships
              </span>
            </h1>

            {/* Subheading */}
            <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Premium DTCP & HMDA approved gated villa plots crafted for prosperous living and timeless appreciation.
            </p>

            {/* Value Highlights */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-left max-w-xl mx-auto lg:mx-0">
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-white border border-brand-blue-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-brand-green-500 flex-shrink-0" />
                <span className="text-xs sm:text-sm font-bold text-slate-700">100% Clear Title</span>
              </div>
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-white border border-brand-blue-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-brand-green-500 flex-shrink-0" />
                <span className="text-xs sm:text-sm font-bold text-slate-700">100% Vastu Aligned</span>
              </div>
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-white border border-brand-blue-100 shadow-sm col-span-2 sm:col-span-1">
                <CheckCircle2 className="w-5 h-5 text-brand-green-500 flex-shrink-0" />
                <span className="text-xs sm:text-sm font-bold text-slate-700">Spot Registration</span>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <button
                type="button"
                onClick={onOpenFormModal}
                className="w-full sm:w-auto bg-brand-green-500 hover:bg-brand-green-600 text-white px-8 py-4 rounded-xl font-bold text-base shadow-lg shadow-brand-green-500/30 hover:shadow-xl hover:shadow-brand-green-500/40 hover:-translate-y-0.5 transition-all flex items-center justify-center gap-3 group"
              >
                <span>Enquire Now</span>
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </button>

              <a
                href="#projects"
                className="w-full sm:w-auto bg-white hover:bg-brand-blue-50 text-brand-blue-700 border-2 border-brand-blue-200 px-7 py-3.5 rounded-xl font-bold text-base shadow-sm hover:border-brand-blue-400 transition-all flex items-center justify-center gap-2"
              >
                <Building2 className="w-5 h-5 text-brand-blue-600" />
                <span>Explore Projects</span>
              </a>
            </div>

          </div>

          {/* Right Column: Interactive Visual Showcase */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Main Image Card with Glassmorphism */}
              <div className="relative rounded-3xl overflow-hidden border-4 border-white shadow-2xl bg-white">
                <img
                  src="/hero-house-family.png"
                  alt="Real Mithra Townships Venture Layout and Happy Family"
                  className="w-full h-[400px] sm:h-[480px] object-cover object-top"
                />
                
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-transparent to-black/20 pointer-events-none"></div>

                {/* Overlaid Logo Watermark Badge */}
                <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-md px-3.5 py-1.5 rounded-xl shadow-lg border border-brand-blue-100 flex items-center gap-2">
                  <img 
                    src="/logo.jpg" 
                    alt="Logo Badge" 
                    className="h-7 w-auto object-contain rounded"
                  />
                  <div>
                    <span className="block text-[11px] font-extrabold text-brand-green-600 leading-none">REAL MITHRA</span>
                    <span className="block text-[9px] font-bold text-brand-blue-700 tracking-wider">TOWN SHIPS</span>
                  </div>
                </div>

                {/* Bottom Overlay Info */}
                <div className="absolute bottom-5 left-5 right-5 text-white">
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="px-2.5 py-1 bg-brand-green-500 text-white rounded-md text-xs font-bold uppercase tracking-wider">
                      Royal Heights Venture Plots
                    </span>
                    <span className="text-xs bg-black/40 backdrop-blur-sm px-2.5 py-1 rounded-md text-slate-200">
                      Ibrahimpatnam, R.R. Dist
                    </span>
                  </div>
                  <h3 className="text-xl font-extrabold text-white">Awaiting Your Dream Home</h3>
                  <p className="text-xs text-slate-200 flex items-center gap-1 mt-1">
                    <MapPin className="w-3.5 h-3.5 text-brand-green-400" />
                    Dandumailaram • HMDA & TG RERA Approved • 100% Vastu
                  </p>
                </div>
              </div>
                  <p className="text-xs text-slate-200 flex items-center gap-1 mt-1">
                    <MapPin className="w-3.5 h-3.5 text-brand-green-400" />
                    Airport Highway • 45 Acres • 100% Vastu Gated Township
                  </p>
                </div>
              </div>

              {/* Floating Stat Card 1 */}
              <div className="absolute -bottom-6 -left-4 sm:-left-8 bg-white p-4 rounded-2xl shadow-xl border border-brand-blue-100 flex items-center gap-3.5 animate-float">
                <div className="w-12 h-12 rounded-xl bg-brand-green-100 flex items-center justify-center text-brand-green-600 font-bold">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-lg font-extrabold text-slate-900 leading-tight">100% Clear Title</div>
                  <div className="text-xs text-slate-500 font-medium">Bank Loan Approved</div>
                </div>
              </div>

              {/* Floating Stat Card 2 */}
              <div className="absolute -top-6 -right-4 sm:-right-6 bg-white p-3.5 rounded-2xl shadow-xl border border-brand-blue-100 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-brand-blue-100 flex items-center justify-center text-brand-blue-600">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-base font-extrabold text-slate-900">250+</div>
                  <div className="text-[11px] text-slate-500 font-medium">Happy Customers</div>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* Bottom Key Stats Ribbon */}
        <div className="mt-16 sm:mt-20 pt-8 border-t border-brand-blue-200/60 max-w-5xl mx-auto">
          <div className="grid grid-cols-3 gap-2.5 sm:gap-6 text-center">
            <div className="group p-3.5 sm:p-6 rounded-2xl bg-white/80 hover:bg-brand-green-500 border border-brand-blue-100 hover:border-brand-green-500 shadow-sm hover:shadow-lg hover:shadow-brand-green-500/25 hover:-translate-y-1 transition-all duration-300 cursor-pointer">
              <div className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-brand-blue-700 group-hover:text-white transition-colors duration-300">{companyInfo.experienceYears}</div>
              <div className="text-[11px] sm:text-base font-semibold text-slate-600 group-hover:text-white transition-colors duration-300 mt-1 sm:mt-2">Years of Experience</div>
            </div>
            <div className="group p-3.5 sm:p-6 rounded-2xl bg-white/80 hover:bg-brand-green-500 border border-brand-blue-100 hover:border-brand-green-500 shadow-sm hover:shadow-lg hover:shadow-brand-green-500/25 hover:-translate-y-1 transition-all duration-300 cursor-pointer">
              <div className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-brand-green-600 group-hover:text-white transition-colors duration-300">{companyInfo.happyCustomers}</div>
              <div className="text-[11px] sm:text-base font-semibold text-slate-600 group-hover:text-white transition-colors duration-300 mt-1 sm:mt-2">Happy Customers</div>
            </div>
            <div className="group p-3.5 sm:p-6 rounded-2xl bg-white/80 hover:bg-brand-green-500 border border-brand-blue-100 hover:border-brand-green-500 shadow-sm hover:shadow-lg hover:shadow-brand-green-500/25 hover:-translate-y-1 transition-all duration-300 cursor-pointer">
              <div className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-brand-blue-700 group-hover:text-white transition-colors duration-300">{companyInfo.completedProjects}</div>
              <div className="text-[11px] sm:text-base font-semibold text-slate-600 group-hover:text-white transition-colors duration-300 mt-1 sm:mt-2">Completed Project</div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
