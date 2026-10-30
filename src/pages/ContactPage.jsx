import React from 'react';
import ContactSection from '../components/ContactSection';
import { Sparkles } from 'lucide-react';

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
      <ContactSection selectedProject="Mithra Royal Palm County" hideHeader={true} />

    </div>
  );
}
