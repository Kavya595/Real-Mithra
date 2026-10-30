import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  ShieldCheck, 
  MapPin, 
  ArrowRight, 
  Sparkles, 
  CheckCircle2, 
  Building2, 
  Compass, 
  Trees, 
  TrendingUp,
  FileCheck,
  ChevronRight,
  Award,
  Users
} from 'lucide-react';
import { companyInfo, projectsList, testimonials } from '../data/projectsData';

export default function HomePage({ onOpenFormModal }) {
  const coreHighlights = [
    {
      icon: ShieldCheck,
      title: "100% Clear Title Guarantee",
      desc: "Zero legal disputes, HMDA & DTCP sanctions, 30-year search report, and immediate spot registration."
    },
    {
      icon: Compass,
      title: "100% Sacred Vastu Compliance",
      desc: "Every road grid, entrance arch, and individual plot orientation is aligned with authentic Vastu science."
    },
    {
      icon: TrendingUp,
      title: "High-Growth Corridors",
      desc: "Positioned along national expressways, ORR, and upcoming metro extensions for rapid capital appreciation."
    },
    {
      icon: Trees,
      title: "Eco-Friendly Master Townships",
      desc: "Avenue plantation, wide BT roads, underground cabling, parks, and resort-style community clubhouses."
    }
  ];

  return (
    <div className="pt-24 sm:pt-28 pb-16">
      
      {/* 1. Hero Highlights Section */}
      <section className="relative pt-12 pb-20 lg:pb-24 overflow-hidden bg-gradient-to-b from-brand-blue-100/70 via-brand-blue-50 to-white">
        <div className="absolute inset-0 pointer-events-none opacity-[0.06] bg-[radial-gradient(#02629b_1px,transparent_1px)] [background-size:24px_24px]"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Highlights */}
            <div className="lg:col-span-7 space-y-6 sm:space-y-8 text-center lg:text-left">
              
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-brand-blue-200/80 shadow-sm text-brand-blue-700 text-xs sm:text-sm font-semibold">
                <span className="flex h-2 w-2 rounded-full bg-brand-green-500 animate-ping"></span>
                <Sparkles className="w-4 h-4 text-brand-green-500" />
                <span>Premier Real Estate & Gated Township Developers</span>
              </div>

              <h1 className="text-3xl sm:text-5xl xl:text-6xl font-extrabold text-slate-900 leading-[1.15] tracking-tight">
                Welcome to{' '}
                <span className="text-brand-green-500">Real Mithra</span>{' '}
                <span className="text-brand-blue-600">Townships</span>
              </h1>

              <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                Discover Hyderabad's finest gated residential plots, luxury farm villas, and commercial spaces. Crafted with unmatched engineering, clear titles, and lush green environments.
              </p>

              {/* Quick Highlight Pills */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-left max-w-xl mx-auto lg:mx-0">
                <div className="flex items-center gap-2 p-2.5 rounded-xl bg-white border border-brand-blue-100 shadow-sm">
                  <CheckCircle2 className="w-4 h-4 text-brand-green-500 flex-shrink-0" />
                  <span className="text-xs sm:text-sm font-bold text-slate-700">100% Clear Title</span>
                </div>
                <div className="flex items-center gap-2 p-2.5 rounded-xl bg-white border border-brand-blue-100 shadow-sm">
                  <CheckCircle2 className="w-4 h-4 text-brand-green-500 flex-shrink-0" />
                  <span className="text-xs sm:text-sm font-bold text-slate-700">100% Vastu Aligned</span>
                </div>
                <div className="flex items-center gap-2 p-2.5 rounded-xl bg-white border border-brand-blue-100 shadow-sm col-span-2 sm:col-span-1">
                  <CheckCircle2 className="w-4 h-4 text-brand-green-500 flex-shrink-0" />
                  <span className="text-xs sm:text-sm font-bold text-slate-700">Spot Registration</span>
                </div>
              </div>

              {/* Main CTAs */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => onOpenFormModal('Home Hero Inquiry')}
                  className="w-full sm:w-auto bg-brand-green-500 hover:bg-brand-green-600 text-white px-8 py-4 rounded-xl font-bold text-base shadow-lg shadow-brand-green-500/30 hover:shadow-xl hover:shadow-brand-green-500/40 hover:-translate-y-0.5 transition-all flex items-center justify-center gap-3 group"
                >
                  <span>Fill the Form (Enquire Now)</span>
                  <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                </button>

                <Link
                  to="/projects"
                  className="w-full sm:w-auto bg-white hover:bg-brand-blue-50 text-brand-blue-700 border-2 border-brand-blue-200 px-7 py-3.5 rounded-xl font-bold text-base shadow-sm hover:border-brand-blue-400 transition-all flex items-center justify-center gap-2"
                >
                  <Building2 className="w-5 h-5 text-brand-blue-600" />
                  <span>Explore Projects</span>
                </Link>
              </div>

            </div>

            {/* Right Visual Card */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                <div className="relative rounded-3xl overflow-hidden border-4 border-white shadow-2xl bg-white">
                  <img
                    src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80"
                    alt="Real Mithra Townships"
                    className="w-full h-[380px] sm:h-[460px] object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-black/20 pointer-events-none"></div>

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

                  <div className="absolute bottom-5 left-5 right-5 text-white">
                    <span className="px-2.5 py-1 bg-brand-green-500 text-white rounded-md text-xs font-bold uppercase tracking-wider inline-block mb-1.5">
                      Flagship Township
                    </span>
                    <h3 className="text-xl font-extrabold text-white">Mithra Royal Palm County</h3>
                    <p className="text-xs text-slate-200 flex items-center gap-1 mt-1">
                      <MapPin className="w-3.5 h-3.5 text-brand-green-400" />
                      Airport Highway • 45 Acres • 100% Vastu Gated Township
                    </p>
                  </div>
                </div>

                <div className="absolute -bottom-5 -left-4 sm:-left-6 bg-white p-4 rounded-2xl shadow-xl border border-brand-blue-100 flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-brand-green-100 flex items-center justify-center text-brand-green-600 font-bold">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-base font-extrabold text-slate-900 leading-tight">HMDA & RERA</div>
                    <div className="text-xs text-slate-500 font-medium">Clear Title Guaranteed</div>
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* Key Numbers Ribbon */}
          <div className="mt-16 pt-8 border-t border-brand-blue-200/60">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              <div className="p-4 rounded-2xl bg-white/80 border border-brand-blue-100 shadow-sm">
                <div className="text-2xl sm:text-4xl font-extrabold text-brand-blue-700">{companyInfo.experienceYears}</div>
                <div className="text-xs sm:text-sm font-semibold text-slate-600 mt-1">Years of Trust</div>
              </div>
              <div className="p-4 rounded-2xl bg-white/80 border border-brand-blue-100 shadow-sm">
                <div className="text-2xl sm:text-4xl font-extrabold text-brand-green-600">{companyInfo.acresDeveloped}</div>
                <div className="text-xs sm:text-sm font-semibold text-slate-600 mt-1">Acres Developed</div>
              </div>
              <div className="p-4 rounded-2xl bg-white/80 border border-brand-blue-100 shadow-sm">
                <div className="text-2xl sm:text-4xl font-extrabold text-brand-blue-700">{companyInfo.happyFamilies}</div>
                <div className="text-xs sm:text-sm font-semibold text-slate-600 mt-1">Happy Families</div>
              </div>
              <div className="p-4 rounded-2xl bg-white/80 border border-brand-blue-100 shadow-sm">
                <div className="text-2xl sm:text-4xl font-extrabold text-brand-green-600">{companyInfo.completedProjects}</div>
                <div className="text-xs sm:text-sm font-semibold text-slate-600 mt-1">Landmark Projects</div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 2. Highlighted Projects (NO PRICE DETAILS on Cards, with View Project button) */}
      <section className="py-16 sm:py-20 bg-brand-blue-50/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-brand-blue-200 text-brand-blue-700 text-xs font-bold uppercase tracking-wider mb-2">
                <Sparkles className="w-3.5 h-3.5 text-brand-green-500" />
                Featured Highlights
              </div>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                Our Signature <span className="text-brand-green-500">Township</span> Ventures
              </h2>
              <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-xl">
                Explore handpicked master-planned gated layouts with clear titles and prime highway connectivity.
              </p>
            </div>

            <Link
              to="/projects"
              className="mt-4 md:mt-0 inline-flex items-center gap-2 text-sm font-bold text-brand-blue-700 hover:text-brand-green-600 group"
            >
              <span>View All Projects</span>
              <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          {/* Cards Grid: Notice NO PRICE DETAILS on the cards! */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {projectsList.map((project) => (
              <div
                key={project.id}
                className="bg-white rounded-2xl overflow-hidden border border-brand-blue-200/80 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between group"
              >
                <div>
                  <div className="relative h-48 overflow-hidden bg-slate-100">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute top-3 left-3">
                      <span className="px-2.5 py-1 bg-brand-green-500 text-white text-[11px] font-bold rounded-md shadow-sm">
                        {project.badge}
                      </span>
                    </div>
                    <div className="absolute bottom-3 right-3 bg-slate-950/80 text-white text-[11px] px-2.5 py-1 rounded-md">
                      {project.approval}
                    </div>
                  </div>

                  <div className="p-5">
                    <span className="text-xs font-bold text-brand-blue-600 block mb-1">
                      {project.type}
                    </span>
                    <h3 className="text-lg font-extrabold text-slate-900 group-hover:text-brand-blue-600 transition-colors line-clamp-1">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-xs text-slate-500 flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-brand-green-500 flex-shrink-0" />
                      <span className="truncate">{project.location}</span>
                    </p>

                    <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600 font-semibold">
                      <span>Available Sizes:</span>
                      <span className="text-brand-blue-800 font-bold">{project.plotSizes}</span>
                    </div>
                  </div>
                </div>

                <div className="p-5 pt-0">
                  {/* View Project button directs to separate project details page */}
                  <Link
                    to={`/projects/${project.id}`}
                    className="w-full bg-brand-blue-50 hover:bg-brand-green-500 text-brand-blue-700 hover:text-white py-2.5 px-4 rounded-xl font-bold text-xs transition-all flex items-center justify-center gap-2 group/btn border border-brand-blue-200 hover:border-brand-green-500"
                  >
                    <span>View Project</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-1" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 3. Core Advantages & Highlights */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-brand-blue-50 border border-brand-blue-200 text-brand-blue-700 text-xs font-bold uppercase tracking-wider mb-2">
              <Award className="w-3.5 h-3.5 text-brand-green-500" />
              The Real Mithra Advantage
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900">
              Why Investors Highlight <span className="text-brand-green-500">Real Mithra</span>
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600">
              Our 4 foundational commitments ensuring your land investment is completely secure, legally vetted, and positioned for maximum capital appreciation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {coreHighlights.map((item, idx) => {
              const IconComp = item.icon;
              return (
                <div
                  key={idx}
                  className="p-6 rounded-2xl bg-brand-blue-50/50 border border-brand-blue-100 hover:border-brand-green-400 hover:shadow-lg transition-all duration-300"
                >
                  <div className="w-12 h-12 rounded-xl bg-brand-green-100 text-brand-green-600 flex items-center justify-center mb-4">
                    <IconComp className="w-6 h-6" />
                  </div>
                  <h3 className="text-base font-extrabold text-slate-900 mb-2">{item.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>

          {/* Social Proof Highlight */}
          <div className="mt-16 bg-gradient-to-r from-brand-blue-700 to-brand-blue-900 rounded-3xl p-8 sm:p-10 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-center md:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-brand-green-400 text-xs font-bold uppercase">
                <Users className="w-3.5 h-3.5" />
                Trusted by 4,500+ Families
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold">Ready to Explore Your Future Home or Plot?</h3>
              <p className="text-xs sm:text-sm text-brand-blue-200 max-w-xl">
                Get a personalized site tour with complimentary AC cab pickup for your family, detailed revenue record inspection, and expert consultation.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row items-center gap-3 flex-shrink-0">
              <button
                type="button"
                onClick={() => onOpenFormModal('Site Visit Pickup Request')}
                className="w-full sm:w-auto bg-brand-green-500 hover:bg-brand-green-600 text-white font-extrabold px-6 py-3.5 rounded-xl text-sm shadow-md transition-all flex items-center justify-center gap-2"
              >
                <span>Fill the Form</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <Link
                to="/about"
                className="w-full sm:w-auto bg-white/10 hover:bg-white/20 text-white font-bold px-5 py-3.5 rounded-xl text-sm transition-colors text-center"
              >
                Our Vision & Mission
              </Link>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
}
