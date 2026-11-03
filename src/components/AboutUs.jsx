import React from 'react';
import { 
  Award, 
  Target, 
  Eye, 
  HeartHandshake, 
  ShieldCheck, 
  TrendingUp, 
  CheckCircle2, 
  Building
} from 'lucide-react';
import { companyInfo } from '../data/projectsData';

export default function AboutUs({ onOpenFormModal }) {
  const values = [
    {
      icon: ShieldCheck,
      title: "100% Clear Title Assurance",
      desc: "Every inch of land under Real Mithra undergoes rigorous 30-year legal searches and approvals by leading advocates before project launch."
    },
    {
      icon: TrendingUp,
      title: "High Growth Corridors",
      desc: "We cherry-pick locations along upcoming highways, expressways, and industrial corridors to ensure extraordinary return on investment."
    },
    {
      icon: Award,
      title: "Quality Construction",
      desc: "Superior engineering standards for BT roads, underground drainage, water tanks, electricity grids, and round-the-clock gated security."
    },
    {
      icon: HeartHandshake,
      title: "Customer Trust First",
      desc: "Over 4,500 happy families stand testimony to our transparent pricing, zero hidden charges, and prompt spot registration."
    }
  ];

  return (
    <section id="about" className="py-20 lg:py-28 bg-white relative overflow-hidden">
      {/* Subtle Background Glow */}
      <div className="absolute top-1/4 -right-20 w-80 h-80 bg-brand-blue-100/50 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-10 -left-20 w-80 h-80 bg-brand-green-100/50 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Grid: Story & Visual */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Visual Column */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="relative">
              {/* Main Image */}
              <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-brand-blue-100">
                <img
                  src="https://images.unsplash.com/photo-1577495508048-b635879837f1?auto=format&fit=crop&w=1000&q=80"
                  alt="Real Mithra Townships Architecture and Team"
                  className="w-full h-[420px] object-cover"
                />
              </div>

              {/* Floating Badge Card with Logo */}
              <div className="absolute -bottom-6 -right-4 sm:-right-8 bg-brand-blue-700 text-white p-5 rounded-2xl shadow-xl max-w-xs">
                <div className="flex items-center gap-3">
                  <div className="h-12 w-auto rounded-xl overflow-hidden flex-shrink-0 shadow-sm border border-white/20">
                    <img src="/logo.jpg" alt="Logo" className="h-12 w-auto object-cover rounded-xl" />
                  </div>
                  <div>
                    <div className="text-xl font-extrabold text-brand-green-400">3+ Years</div>
                    <div className="text-xs text-brand-blue-100">Building Dreams & Communities</div>
                  </div>
                </div>
              </div>

              {/* Decorative Corner Element */}
              <div className="absolute -top-4 -left-4 w-24 h-24 border-t-4 border-l-4 border-brand-green-500 rounded-tl-2xl pointer-events-none"></div>
            </div>
          </div>

          {/* Right Narrative Column */}
          <div className="lg:col-span-7 order-1 lg:order-2 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-brand-blue-50 border border-brand-blue-200 text-brand-blue-700 text-xs font-bold uppercase tracking-wider">
              <span className="w-2 h-2 rounded-full bg-brand-green-500"></span>
              About Real Mithra Townships
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 leading-tight">
              Pioneering Tomorrow’s <br />
              <span className="text-brand-green-500">Living Spaces</span> with Absolute Trust
            </h2>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              Founded with the vision to deliver legal clarity, prime geographic appreciation, and modern infrastructure, <strong className="text-brand-blue-700 font-bold">Real Mithra Townships</strong> has emerged as a premier developer in DTCP and HMDA approved gated villa layouts, residential townships, and prime land developments.
            </p>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              We don't merely sell plots; we cultivate thriving, secure, and serene gated villa communities where families build their dream homes and investments compound. Our commitment to 100% Vastu compliance, clear legal titles, and eco-sustainable green avenues sets us leagues apart.
            </p>

            {/* Vision & Mission Mini Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-2xl bg-brand-blue-50/70 border border-brand-blue-200/60">
                <div className="flex items-center gap-2.5 text-brand-blue-800 font-bold text-sm mb-1.5">
                  <Target className="w-4 h-4 text-brand-green-500" />
                  <span>Our Mission</span>
                </div>
                <p className="text-xs text-slate-600 leading-normal">
                  To provide accessible, legally impeccable, and high-yielding real estate assets through world-class planning and ethical execution.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-brand-green-50/70 border border-brand-green-200/60">
                <div className="flex items-center gap-2.5 text-brand-green-800 font-bold text-sm mb-1.5">
                  <Eye className="w-4 h-4 text-brand-green-600" />
                  <span>Our Vision</span>
                </div>
                <p className="text-xs text-slate-600 leading-normal">
                  To be the gold standard in township development, recognized across the nation for innovation, green living, and unshakeable customer trust.
                </p>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => onOpenFormModal('About Us Inquiry')}
                className="bg-brand-green-500 hover:bg-brand-green-600 text-white px-7 py-3.5 rounded-xl font-bold text-sm shadow-md shadow-brand-green-500/25 transition-all inline-flex items-center gap-2"
              >
                <span>Connect with Our Leadership</span>
                <HeartHandshake className="w-4 h-4" />
              </button>
            </div>

          </div>

        </div>

        {/* Core Pillars / Values Section */}
        <div className="mt-20">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Why 250+ Customers Choose <span className="text-brand-green-500">Real Mithra</span>
            </h3>
            <p className="text-sm text-slate-600 mt-2">
              Our 4 foundation pillars guarantee peace of mind and lifelong wealth creation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => {
              const IconComp = v.icon;
              return (
                <div
                  key={i}
                  className="p-6 rounded-2xl bg-white border border-brand-blue-100 shadow-sm hover:shadow-xl hover:border-brand-blue-300 transition-all duration-300 group"
                >
                  <div className="w-12 h-12 rounded-xl bg-brand-blue-50 text-brand-blue-600 group-hover:bg-brand-green-500 group-hover:text-white transition-colors flex items-center justify-center mb-4">
                    <IconComp className="w-6 h-6" />
                  </div>
                  <h4 className="text-base font-extrabold text-slate-900 mb-2">{v.title}</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">{v.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
