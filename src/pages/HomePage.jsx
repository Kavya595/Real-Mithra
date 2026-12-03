import React, { useState, useEffect } from 'react';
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
import ContactSection from '../components/ContactSection';

export default function HomePage({ onOpenFormModal }) {
  // Typewriter animation for Hero Main Header (Types once on load, does not repeat)
  const fullP1 = "Welcome to ";
  const fullP2 = "Real Mithra";
  const fullP3 = " Townships";
  const totalChars = fullP1.length + fullP2.length + fullP3.length;

  const [charIndex, setCharIndex] = useState(0);

  useEffect(() => {
    if (charIndex < totalChars) {
      const timer = setTimeout(() => {
        setCharIndex((prev) => prev + 1);
      }, 70);
      return () => clearTimeout(timer);
    }
  }, [charIndex, totalChars]);

  const p1Len = fullP1.length;
  const p2Len = fullP2.length;
  const p1 = fullP1.slice(0, Math.min(charIndex, p1Len));
  const p2 = charIndex > p1Len ? fullP2.slice(0, Math.min(charIndex - p1Len, p2Len)) : "";
  const p3 = charIndex > p1Len + p2Len ? fullP3.slice(0, Math.min(charIndex - p1Len - p2Len, fullP3.length)) : "";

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
    <div className="pb-16">
      
      {/* 1. Full Viewport Hero Section (Total Hero Section) */}
      <section className="relative w-full lg:h-screen lg:min-h-[600px] flex items-center overflow-hidden border-b border-brand-blue-100 shadow-sm bg-gradient-to-b from-brand-blue-950 via-slate-900 to-slate-950 lg:bg-none">
        
        {/* Desktop Full-Screen Background Image (Desktop only) */}
        <div className="hidden lg:block absolute inset-0 z-0">
          <img
            src="/hero-house-family-bg.jpg"
            alt="Real Mithra Townships Modern Luxury Villa & Happy Family"
            className="w-full h-full object-cover object-[center_35%] lg:object-[right_center]"
          />
          {/* Directional gradient overlay to ensure text is crisp & readable while keeping the house and family completely clear */}
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/85 via-slate-950/65 to-transparent lg:w-3/5"></div>
        </div>

        {/* Hero Content Container */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 sm:pt-24 lg:pt-28 pb-10 lg:pb-16 relative z-10 w-full flex flex-col justify-center">
          
          {/* Mobile Layout (Clean Stacked View: Headline on Top, Full Photo Below with No Cutoff) */}
          <div className="lg:hidden flex flex-col space-y-4 pt-1">
            
            {/* Trust Pill */}
            <div className="animate-hero-pill inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/95 backdrop-blur-md border border-brand-blue-200 text-brand-blue-900 text-xs font-bold shadow-md self-start">
              <span className="flex h-2 w-2 rounded-full bg-brand-green-500 animate-ping"></span>
              <Sparkles className="w-4 h-4 text-brand-green-500" />
              <span>HMDA, DTCP & TG RERA Approved • 100% Vastu</span>
            </div>

            {/* Main Headline with Typewriter Animation */}
            <h1 className="typewriter text-2xl sm:text-3xl font-extrabold leading-tight tracking-tight min-h-[64px] sm:min-h-[76px]">
              <span className="text-white">{p1}</span>
              {p2 && (
                <span className="text-brand-green-400 whitespace-nowrap text-gradient-shimmer">
                  {p2}
                </span>
              )}
              {charIndex > p1Len + p2Len && <br />}
              {p3 && (
                <span className="text-brand-blue-300">
                  {p3.trimStart()}
                </span>
              )}
              <span className="inline-block w-[2.5px] sm:w-[3px] h-[0.85em] ml-1 bg-brand-green-400 animate-typewriter-cursor align-middle" />
            </h1>

            {/* Subheading */}
            <p className="animate-hero-sub text-xs sm:text-sm text-slate-200 leading-relaxed max-w-md">
              Awaiting your dream home with premium gated villa plots, luxury community infrastructure, and clear title bank loan approvals.
            </p>

            {/* Full Dream Home & Family Photo Card: 100% visible, no cutoffs, no text covering faces */}
            <div className="animate-hero-image relative rounded-2xl overflow-hidden shadow-2xl border border-white/15 my-1 group bg-slate-900">
              <img
                src="/hero-house-family-bg.jpg"
                alt="Real Mithra Townships Dream Home & Happy Family"
                className="w-full h-auto object-contain block"
              />
              <div className="absolute inset-0 ring-1 ring-inset ring-white/10 rounded-2xl pointer-events-none"></div>
            </div>

            {/* 3 Value Pillars Badges (After the Image) */}
            <div className="animate-hero-badges flex flex-wrap items-center gap-2 pt-1">
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/95 backdrop-blur-md border border-brand-blue-200/80 text-slate-900 text-[11px] font-bold shadow-sm">
                <CheckCircle2 className="w-3.5 h-3.5 text-brand-green-500 flex-shrink-0" />
                <span>100% Clear Title</span>
              </div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/95 backdrop-blur-md border border-brand-blue-200/80 text-slate-900 text-[11px] font-bold shadow-sm">
                <CheckCircle2 className="w-3.5 h-3.5 text-brand-green-500 flex-shrink-0" />
                <span>100% Vastu Aligned</span>
              </div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/95 backdrop-blur-md border border-brand-blue-200/80 text-slate-900 text-[11px] font-bold shadow-sm">
                <CheckCircle2 className="w-3.5 h-3.5 text-brand-green-500 flex-shrink-0" />
                <span>Spot Registration</span>
              </div>
            </div>

            {/* Hero CTA Action Buttons (After the Image) */}
            <div className="animate-hero-cta flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => onOpenFormModal('Hero Enquire Now')}
                className="bg-brand-green-500 hover:bg-brand-green-600 text-white font-extrabold px-5 py-3 rounded-xl text-xs sm:text-sm shadow-md flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <span>Enquire Now</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <Link
                to="/projects"
                className="bg-white hover:bg-slate-50 text-brand-blue-900 font-extrabold px-5 py-3 rounded-xl text-xs sm:text-sm shadow-sm border border-brand-blue-200 flex items-center justify-center gap-2 transition-all"
              >
                <Building2 className="w-4 h-4 text-brand-blue-600" />
                <span>Explore Projects</span>
              </Link>
            </div>

          </div>

          {/* Desktop Layout (Text on Left, Cinematic Full Background Image on Right) */}
          <div className="hidden lg:block max-w-3xl text-left space-y-4 sm:space-y-5">
            
            {/* Trust Pill */}
            <div className="animate-hero-pill inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/95 backdrop-blur-md border border-brand-blue-200 text-brand-blue-900 text-xs sm:text-sm font-bold shadow-md">
              <span className="flex h-2 w-2 rounded-full bg-brand-green-500 animate-ping"></span>
              <Sparkles className="w-4 h-4 text-brand-green-500" />
              <span>HMDA, DTCP & TG RERA Approved • 100% Vastu</span>
            </div>

            {/* Main Headline with Typewriter Animation */}
            <h1 className="typewriter text-3xl sm:text-5xl lg:text-5xl xl:text-6xl font-extrabold leading-[1.14] tracking-tight drop-shadow-md min-h-[110px] lg:min-h-[135px] xl:min-h-[148px]">
              <span className="text-white">{p1}</span>
              {p2 && (
                <span className="text-brand-green-400 whitespace-nowrap text-gradient-shimmer">
                  {p2}
                </span>
              )}
              {charIndex > p1Len + p2Len && <br />}
              {p3 && (
                <span className="text-brand-blue-300">
                  {p3.trimStart()}
                </span>
              )}
              <span className="inline-block w-[3px] sm:w-[4px] h-[0.85em] ml-1.5 bg-brand-green-400 animate-typewriter-cursor align-middle" />
            </h1>

            {/* Subheading */}
            <p className="animate-hero-sub text-base sm:text-lg text-slate-100 max-w-xl leading-relaxed drop-shadow">
              Awaiting your dream home with premium gated villa plots, luxury community infrastructure, and clear title bank loan approvals.
            </p>

            {/* 3 Value Pillars Badges (100% Clear Title, 100% Vastu Aligned, Spot Registration) */}
            <div className="animate-hero-badges flex flex-wrap items-center gap-3 pt-1">
              <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/95 backdrop-blur-md border border-white/40 text-slate-900 text-xs sm:text-sm font-bold shadow-md">
                <CheckCircle2 className="w-4 h-4 text-brand-green-500 flex-shrink-0" />
                <span>100% Clear Title</span>
              </div>
              <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/95 backdrop-blur-md border border-white/40 text-slate-900 text-xs sm:text-sm font-bold shadow-md">
                <CheckCircle2 className="w-4 h-4 text-brand-green-500 flex-shrink-0" />
                <span>100% Vastu Aligned</span>
              </div>
              <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/95 backdrop-blur-md border border-white/40 text-slate-900 text-xs sm:text-sm font-bold shadow-md">
                <CheckCircle2 className="w-4 h-4 text-brand-green-500 flex-shrink-0" />
                <span>Spot Registration</span>
              </div>
            </div>

            {/* Hero CTA Action Buttons: Fill the Form & Explore Projects */}
            <div className="animate-hero-cta flex flex-wrap items-center gap-3.5 pt-2">
              <button
                type="button"
                onClick={() => onOpenFormModal('Hero Enquire Now')}
                className="bg-brand-green-500 hover:bg-brand-green-600 text-white font-extrabold px-6 py-3.5 rounded-xl text-sm sm:text-base shadow-lg shadow-brand-green-500/30 hover:shadow-xl hover:shadow-brand-green-500/40 hover:-translate-y-0.5 transition-all flex items-center gap-2 group cursor-pointer"
              >
                <span>Enquire Now</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>

              <Link
                to="/projects"
                className="bg-white hover:bg-slate-50 text-brand-blue-900 font-extrabold px-6 py-3.5 rounded-xl text-sm sm:text-base shadow-md border border-brand-blue-200/80 flex items-center gap-2 transition-all hover:-translate-y-0.5"
              >
                <Building2 className="w-4 h-4 text-brand-blue-600" />
                <span>Explore Projects</span>
              </Link>
            </div>

          </div>

        </div>
      </section>

      {/* Key Numbers Ribbon */}
      <section className="bg-white border-b border-brand-blue-100 py-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-3 gap-2.5 sm:gap-6 text-center">
            <div className="group p-3.5 sm:p-6 rounded-2xl bg-brand-blue-50/60 hover:bg-brand-green-500 border border-brand-blue-100 hover:border-brand-green-500 shadow-sm hover:shadow-lg hover:shadow-brand-green-500/25 hover:-translate-y-1 transition-all duration-300 cursor-pointer">
              <div className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-brand-blue-700 group-hover:text-white transition-colors duration-300">{companyInfo.experienceYears}</div>
              <div className="text-[11px] sm:text-base font-semibold text-slate-700 group-hover:text-white transition-colors duration-300 mt-1 sm:mt-2">Years of Experience</div>
            </div>
            <div className="group p-3.5 sm:p-6 rounded-2xl bg-brand-blue-50/60 hover:bg-brand-green-500 border border-brand-blue-100 hover:border-brand-green-500 shadow-sm hover:shadow-lg hover:shadow-brand-green-500/25 hover:-translate-y-1 transition-all duration-300 cursor-pointer">
              <div className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-brand-green-600 group-hover:text-white transition-colors duration-300">{companyInfo.happyCustomers}</div>
              <div className="text-[11px] sm:text-base font-semibold text-slate-700 group-hover:text-white transition-colors duration-300 mt-1 sm:mt-2">Happy Customers</div>
            </div>
            <div className="group p-3.5 sm:p-6 rounded-2xl bg-brand-blue-50/60 hover:bg-brand-green-500 border border-brand-blue-100 hover:border-brand-green-500 shadow-sm hover:shadow-lg hover:shadow-brand-green-500/25 hover:-translate-y-1 transition-all duration-300 cursor-pointer">
              <div className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-brand-blue-700 group-hover:text-white transition-colors duration-300">{companyInfo.completedProjects}</div>
              <div className="text-[11px] sm:text-base font-semibold text-slate-700 group-hover:text-white transition-colors duration-300 mt-1 sm:mt-2">Completed Projects</div>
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
                Our Signature <span className="text-brand-green-500">Villa Plot</span> Projects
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

          {/* Cards Grid: 2 Signature Projects Styled Elegantly */}
          <div className="grid grid-cols-1 md:grid-cols-2 max-w-5xl mx-auto gap-8">
            {projectsList.map((project) => (
              <div
                key={project.id}
                className="bg-white rounded-2xl overflow-hidden border border-brand-blue-200/80 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between group"
              >
                <div>
                  <div className="relative h-64 sm:h-72 overflow-hidden bg-slate-900">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute top-3 left-3">
                      <span className="px-2.5 py-1 bg-brand-green-500 text-white text-[11px] font-bold rounded-md shadow-sm">
                        {project.badge}
                      </span>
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

      {/* 3. About Us Section (Building Real Relationships, Creating Lifelong Value) */}
      <section id="about" className="py-16 sm:py-20 bg-brand-blue-50/60 border-y border-brand-blue-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-6 relative">
              <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
                <img
                  src="https://images.unsplash.com/photo-1577495508048-b635879837f1?auto=format&fit=crop&w=1000&q=80"
                  alt="About Real Mithra"
                  className="w-full h-[360px] sm:h-[420px] object-cover"
                />
              </div>

              <div className="absolute -bottom-6 -right-4 sm:-right-6 bg-white p-4 rounded-2xl shadow-xl border border-brand-blue-100 flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-brand-green-100 flex items-center justify-center text-brand-green-600 font-bold">
                  <Users className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-lg font-extrabold text-slate-900">5k+</div>
                  <div className="text-xs text-slate-500 font-medium">Happy Customers</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-brand-blue-200 text-brand-blue-700 text-xs font-bold uppercase tracking-wider shadow-sm">
                <Sparkles className="w-3.5 h-3.5 text-brand-green-500" />
                About Us
              </div>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 leading-tight">
                About Us: Building Real Relationships, Creating Lifelong Value
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Founded with a mission to bring unmatched legal transparency to the township and plotting industry, <strong>Real Mithra Townships</strong> has grown into a leading name trusted by doctors, corporate executives, entrepreneurs, and NRI families.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                We believe that buying real estate is the most emotional and critical financial milestone in a person's life. That is why our projects are located in government-sanctioned growth corridors where infrastructure and value surge consistently.
              </p>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onOpenFormModal('Home About Inquiry')}
                  className="bg-brand-green-500 hover:bg-brand-green-600 text-white font-extrabold px-6 py-3.5 rounded-xl text-sm shadow-md transition-all inline-flex items-center gap-2"
                >
                  <span>Fill the Form to Connect With Us</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 4. Core Advantages & Highlights */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-brand-blue-50 border border-brand-blue-200 text-brand-blue-700 text-xs font-bold uppercase tracking-wider mb-2">
              <Award className="w-3.5 h-3.5 text-brand-green-500" />
              The Real Mithra Advantage
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900">
              Why Investors Choose <span className="text-brand-green-500">Real Mithra</span>
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600">
              Our 4 foundational commitments ensuring your villa plot investment is completely secure, legally vetted, and positioned for maximum capital appreciation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {coreHighlights.map((item, idx) => {
              const IconComp = item.icon;
              return (
                <div
                  key={idx}
                  className="p-6 rounded-2xl bg-brand-green-100 border-2 border-transparent hover:border-brand-green-500 shadow-sm hover:shadow-xl hover:shadow-brand-green-500/15 hover:-translate-y-1.5 transition-all duration-300 cursor-pointer"
                >
                  <div className="w-12 h-12 rounded-xl bg-white text-brand-green-700 flex items-center justify-center mb-4 shadow-md border border-brand-green-200">
                    <IconComp className="w-6 h-6" />
                  </div>
                  <h3 className="text-base font-extrabold text-slate-900 mb-2">{item.title}</h3>
                  <p className="text-xs text-slate-700 leading-relaxed font-medium">{item.desc}</p>
                </div>
              );
            })}
          </div>

          {/* Social Proof Highlight */}
          <div className="mt-16 bg-gradient-to-r from-brand-blue-700 to-brand-blue-900 rounded-3xl p-8 sm:p-10 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-center md:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-brand-green-400 text-xs font-bold uppercase">
                <Users className="w-3.5 h-3.5" />
                Trusted by 5k+ Happy Customers
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold">Ready to Explore Your Future Villa Plot?</h3>
              <p className="text-xs sm:text-sm text-brand-blue-200 max-w-xl">
                Get a personalized guided site tour for your family, detailed revenue record inspection, and expert consultation.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row items-center gap-3 flex-shrink-0">
              <button
                type="button"
                onClick={() => onOpenFormModal('Site Visit Request')}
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

      {/* 5. Contact Section directly on Homepage */}
      <ContactSection />

    </div>
  );
}
