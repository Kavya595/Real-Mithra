import React from 'react';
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
        className="w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#1ebe57] text-white shadow-xl shadow-[#25D366]/35 flex items-center justify-center hover:scale-110 transition-transform"
        title="Chat on WhatsApp"
        aria-label="WhatsApp"
      >
        <svg
          viewBox="0 0 32 32"
          className="w-8 h-8 fill-white"
          aria-hidden="true"
        >
          <path d="M16.004 2.667C8.64 2.667 2.667 8.64 2.667 16c0 2.352.616 4.648 1.787 6.672L2.56 29.44l6.944-1.821A13.28 13.28 0 0 0 16.004 29.333C23.364 29.333 29.333 23.36 29.333 16S23.364 2.667 16.004 2.667zm0 24.426c-2.069 0-4.099-.557-5.869-1.608l-.421-.25-4.12 1.08 1.099-4.016-.275-.437A11.04 11.04 0 0 1 4.91 16c0-6.117 4.976-11.093 11.094-11.093 6.117 0 11.093 4.976 11.093 11.093 0 6.117-4.976 11.093-11.093 11.093zm6.085-8.309c-.333-.167-1.973-.973-2.279-1.084-.307-.112-.529-.167-.752.167-.223.333-.863 1.084-1.057 1.307-.195.223-.39.25-.723.084-.333-.167-1.407-.519-2.68-1.654-.991-.884-1.66-1.976-1.855-2.309-.195-.333-.021-.513.146-.679.15-.149.333-.39.5-.585.167-.195.223-.333.333-.557.112-.223.056-.418-.028-.585-.084-.167-.752-1.811-1.031-2.48-.271-.651-.547-.563-.752-.573-.195-.01-.418-.012-.641-.012s-.585.084-.891.418c-.307.333-1.17 1.143-1.17 2.787s1.198 3.232 1.365 3.455c.167.223 2.357 3.599 5.71 5.046.798.345 1.421.551 1.906.705.8.254 1.529.218 2.104.132.642-.096 1.973-.807 2.251-1.586.278-.779.278-1.447.195-1.586-.084-.139-.307-.223-.641-.39z" />
        </svg>
      </a>
    </div>
  );
}
