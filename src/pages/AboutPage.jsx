import React from 'react';
import { 
  Target, 
  Eye, 
  ShieldCheck, 
  Award, 
  HeartHandshake, 
  Sparkles, 
  Building, 
  Compass, 
  Trees, 
  CheckCircle2, 
  ArrowRight,
  TrendingUp,
  FileCheck,
  Users
} from 'lucide-react';
import { companyInfo } from '../data/projectsData';

export default function AboutPage({ onOpenFormModal }) {
  const values = [
    {
      icon: ShieldCheck,
      title: "100% Clear Title Assurance",
      desc: "Every inch of land undergoes exhaustive 30-year legal searches by senior advocates, ensuring 100% dispute-free titles and spot registration."
    },
    {
      icon: Compass,
      title: "100% Vastu Alignment",
      desc: "We respect traditional Vastu Shastra principles across every master plan, road alignment, and individual plot demarcation."
    },
    {
      icon: TrendingUp,
      title: "Strategic Growth Corridors",
      desc: "Our townships are selected in high-appreciation zones along expressways, industrial SEZs, and regional ring road corridors."
    },
    {
      icon: Trees,
      title: "Sustainable Green Infrastructure",
      desc: "Underground cabling, rainwater harvesting pits, overhead water storage, and avenue tree plantation for clean living."
    }
  ];

  return (
    <div className="pt-24 sm:pt-28 pb-16">
      
      {/* 1. Page Header */}
      <section className="bg-gradient-to-b from-brand-blue-100/70 via-brand-blue-50 to-white py-14 sm:py-20 border-b border-brand-blue-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-brand-blue-200 text-brand-blue-700 text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-brand-green-500" />
            Our Heritage & Values
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            About <span className="text-brand-green-500">Real Mithra</span>{' '}
            <span className="text-brand-blue-700">Townships</span>
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
            Crafting legally certified, sustainably engineered, and high-yielding gated communities for more than 14 years.
          </p>
        </div>
      </section>

      {/* 2. VISION & MISSION DEDICATED SECTION */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-green-600 bg-brand-green-50 px-3 py-1 rounded-full border border-brand-green-200">
              Our North Star
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-2">
              Vision & Mission
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-2">
              The guiding philosophy shaping every square yard of land we develop and every community we build.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            
            {/* Vision Card */}
            <div className="rounded-3xl p-8 sm:p-10 bg-gradient-to-br from-brand-blue-700 to-brand-blue-900 text-white shadow-xl relative overflow-hidden flex flex-col justify-between group">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-2xl pointer-events-none"></div>

              <div>
                <div className="w-16 h-16 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center text-brand-green-400 mb-6 group-hover:scale-110 transition-transform">
                  <Eye className="w-8 h-8" />
                </div>

                <div className="inline-block px-3 py-1 rounded-md bg-brand-green-500 text-white text-xs font-bold uppercase tracking-wider mb-3">
                  Our Corporate Vision
                </div>

                <h3 className="text-2xl sm:text-3xl font-extrabold mb-4 text-white leading-tight">
                  To Be the Benchmark for Trusted, Eco-Conscious Townships
                </h3>

                <p className="text-sm sm:text-base text-brand-blue-100 leading-relaxed">
                  "To be recognized as the gold standard in real estate and gated community development, setting benchmarks in legal transparency, sustainable infrastructure, and long-term wealth creation. We envision master-planned townships where green serene living seamlessly integrates with modern urban connectivity."
                </p>

                <div className="mt-6 pt-6 border-t border-brand-blue-500/50 space-y-2.5">
                  <div className="flex items-center gap-2.5 text-xs text-brand-blue-100">
                    <CheckCircle2 className="w-4 h-4 text-brand-green-400 flex-shrink-0" />
                    <span>Pioneering eco-friendly and energy-efficient township layouts</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-xs text-brand-blue-100">
                    <CheckCircle2 className="w-4 h-4 text-brand-green-400 flex-shrink-0" />
                    <span>Fostering generational wealth through high-growth strategic land</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-xs text-brand-blue-100">
                    <CheckCircle2 className="w-4 h-4 text-brand-green-400 flex-shrink-0" />
                    <span>100% adherence to legal compliance, customer trust, and clarity</span>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-4">
                <span className="text-[11px] font-bold text-brand-green-300 uppercase tracking-widest">
                  Real Mithra Long-Term Horizon
                </span>
              </div>
            </div>

            {/* Mission Card */}
            <div className="rounded-3xl p-8 sm:p-10 bg-gradient-to-br from-brand-green-500 via-brand-green-600 to-emerald-700 text-white shadow-xl relative overflow-hidden flex flex-col justify-between group">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-2xl pointer-events-none"></div>

              <div>
                <div className="w-16 h-16 rounded-2xl bg-white/20 border border-white/20 flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform">
                  <Target className="w-8 h-8" />
                </div>

                <div className="inline-block px-3 py-1 rounded-md bg-white text-brand-green-800 text-xs font-bold uppercase tracking-wider mb-3">
                  Our Everyday Mission
                </div>

                <h3 className="text-2xl sm:text-3xl font-extrabold mb-4 text-white leading-tight">
                  Delivering Impeccable Land Assets with Total Peace of Mind
                </h3>

                <p className="text-sm sm:text-base text-emerald-50 leading-relaxed">
                  "Our mission is to empower families and visionary investors by providing accessible, verified, and legally flawless gated villa plots. We commit to delivering DTCP & HMDA approved townships ahead of schedule, with superior 33' CC & BT roads, underground drainage, and zero hidden costs."
                </p>

                <div className="mt-6 pt-6 border-t border-white/20 space-y-2.5">
                  <div className="flex items-center gap-2.5 text-xs text-white">
                    <CheckCircle2 className="w-4 h-4 text-white flex-shrink-0" />
                    <span>Zero litigation guarantee with 30-year advocate search reports</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-xs text-white">
                    <CheckCircle2 className="w-4 h-4 text-white flex-shrink-0" />
                    <span>Rapid ground execution of 60', 50' & 40' roads, water & drainage</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-xs text-white">
                    <CheckCircle2 className="w-4 h-4 text-white flex-shrink-0" />
                    <span>Spot registration assistance with top nationalized bank loan approvals</span>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-4">
                <span className="text-[11px] font-bold text-white/90 uppercase tracking-widest">
                  Our Daily Commitment to Customers
                </span>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 3. The Real Mithra Story & Background */}
      <section className="py-16 bg-brand-blue-50/60 border-y border-brand-blue-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-6 relative">
              <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
                <img
                  src="https://images.unsplash.com/photo-1577495508048-b635879837f1?auto=format&fit=crop&w=1000&q=80"
                  alt="Real Mithra Story"
                  className="w-full h-[400px] object-cover"
                />
              </div>

              <div className="absolute -bottom-6 -right-4 sm:-right-6 bg-white p-4 rounded-2xl shadow-xl border border-brand-blue-100 flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-brand-green-100 flex items-center justify-center text-brand-green-600 font-bold">
                  <Users className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-lg font-extrabold text-slate-900">250+</div>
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
                  onClick={() => onOpenFormModal('About Us Executive Inquiry')}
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

      {/* 4. Core Values Grid */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Our 4 Pillars of Integrity
            </h3>
            <p className="text-sm text-slate-600 mt-2">
              Every township venture we launch stands on these unbreakable promises.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => {
              const IconComp = v.icon;
              return (
                <div
                  key={i}
                  className="p-6 rounded-2xl bg-brand-blue-50/50 border border-brand-blue-100 hover:border-brand-green-500 hover:shadow-lg transition-all duration-300"
                >
                  <div className="w-12 h-12 rounded-xl bg-white text-brand-green-600 flex items-center justify-center mb-4 shadow-sm border border-brand-blue-100">
                    <IconComp className="w-6 h-6" />
                  </div>
                  <h4 className="text-base font-extrabold text-slate-900 mb-2">{v.title}</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">{v.desc}</p>
                </div>
              );
            })}
          </div>

        </div>
      </section>

    </div>
  );
}
