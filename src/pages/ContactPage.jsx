import React from 'react';
import ContactSection from '../components/ContactSection';
import { Sparkles, MapPin } from 'lucide-react';

export default function ContactPage({ onOpenFormModal }) {
  return (
    <div className="pt-24 sm:pt-28 pb-16 bg-brand-blue-50/40">
      
      {/* Header Banner */}
      <section className="bg-gradient-to-b from-brand-blue-100/70 via-brand-blue-50 to-white py-14 sm:py-16 border-b border-brand-blue-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-brand-blue-200 text-brand-blue-700 text-xs font-bold uppercase tracking-wider mb-3 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-brand-green-500" />
            Get in Touch
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            Contact <span className="text-brand-green-500">Real Mithra</span>{' '}
            <span className="text-brand-blue-700">Townships</span>
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
            Schedule your personalized site visit, meet our senior land advisors, and get complete legal verification documents.
          </p>
        </div>
      </section>

      {/* Main Contact Section (with duplicate header removed) */}
      <ContactSection selectedProject="Dream City" hideHeader={true} />

      {/* Google Maps Location */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-brand-blue-200/80 shadow-lg">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 flex items-center gap-2">
              <MapPin className="w-5 h-5 text-brand-green-500" />
              Corporate Office Location
            </h2>
            <span className="text-xs font-bold text-brand-blue-700 bg-brand-blue-50 px-3 py-1 rounded-full border border-brand-blue-100">
              9HJ5+4H6, Road No. 7, Mamatha Nagar Colony, Nagole, Hyderabad, Telangana 500068
            </span>
          </div>

          <div className="w-full h-80 sm:h-96 rounded-2xl overflow-hidden border border-brand-blue-100">
            <iframe
              src="https://maps.google.com/maps?q=9HJ5%2B4H6%2C%20Road%20No.%207%2C%20Mamatha%20Nagar%20Colony%2C%20Nagole%2C%20Hyderabad%2C%20Telangana%20500068&z=16&output=embed"
              title="Real Mithra Townships Corporate Office Location"
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      </section>

    </div>
  );
}
