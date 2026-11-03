import React from 'react';
import { Phone, MessageCircle } from 'lucide-react';
import { companyInfo } from '../data/projectsData';

export default function FloatingActions({ onOpenFormModal }) {
  if (!companyInfo.phone) return null;
  const cleanPhone = companyInfo.phone.replace(/[^0-9]/g, '');

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3 pointer-events-auto">
      {/* WhatsApp Action */}
      <a
        href={`https://wa.me/${cleanPhone}?text=Hello%20Real%20Mithra%20Townships,%20I%20am%20interested%20in%20your%20projects.`}
        target="_blank"
        rel="noopener noreferrer"
        className="w-13 h-13 p-3 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white shadow-xl shadow-emerald-500/30 flex items-center justify-center hover:scale-110 transition-transform"
        title="Chat on WhatsApp"
        aria-label="WhatsApp"
      >
        <MessageCircle className="w-6 h-6 fill-white" />
      </a>

      {/* Instant Call Floating Button */}
      <a
        href={`tel:${companyInfo.phone}`}
        className="w-13 h-13 p-3 rounded-full bg-brand-blue-600 hover:bg-brand-blue-700 text-white shadow-xl shadow-brand-blue-600/30 flex items-center justify-center hover:scale-110 transition-transform"
        title="Call Real Mithra"
        aria-label="Call"
      >
        <Phone className="w-5 h-5 fill-white" />
      </a>
    </div>
  );
}
