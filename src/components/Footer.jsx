import React from 'react';
import { Link } from 'react-router-dom';
import { 
  MapPin, 
  ArrowUp, 
  ShieldCheck, 
  ChevronRight,
  FileText,
  Mail,
  Phone
} from 'lucide-react';
import { companyInfo, projectsList } from '../data/projectsData';

export default function Footer({ onOpenFormModal }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-brand-blue-950 text-white pt-16 pb-8 border-t-4 border-brand-green-500 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-brand-blue-800/80">
          
          {/* Brand Info */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="inline-flex items-center rounded-2xl shadow-md border border-white/20 hover:scale-105 transition-transform overflow-hidden" aria-label="Real Mithra Townships Home">
              <img 
                src="/logo.jpg" 
                alt="Real Mithra Town Ships" 
                className="h-12 sm:h-16 w-auto object-cover rounded-2xl"
              />
            </Link>

            <p className="text-xs sm:text-sm text-brand-blue-200 leading-relaxed pr-4">
              Real Mithra Townships is committed to delivering world-class residential gated communities, DTCP & HMDA approved villa plots, and luxury townships with 100% clear titles, modern engineering, and exceptional lifestyle value.
            </p>

            <div className="pt-1">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-brand-blue-900/80 border border-brand-blue-700/60 text-xs text-brand-blue-100">
                <ShieldCheck className="w-4 h-4 text-brand-green-400" />
                <span>RERA Registered: {companyInfo.reraReg.split('/')[0]}</span>
              </div>
            </div>
          </div>

          {/* Quick Nav Links */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-sm font-extrabold text-white uppercase tracking-wider border-b border-brand-blue-800 pb-2">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-xs text-brand-blue-200">
              <li>
                <Link to="/" className="hover:text-brand-green-400 transition-colors flex items-center gap-1.5">
                  <ChevronRight className="w-3.5 h-3.5 text-brand-green-500" />
                  Home
                </Link>
              </li>
              <li>
                <Link to="/projects" className="hover:text-brand-green-400 transition-colors flex items-center gap-1.5">
                  <ChevronRight className="w-3.5 h-3.5 text-brand-green-500" />
                  Project
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-brand-green-400 transition-colors flex items-center gap-1.5">
                  <ChevronRight className="w-3.5 h-3.5 text-brand-green-500" />
                  About Us (Vision & Mission)
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="hover:text-brand-green-400 transition-colors flex items-center gap-1.5">
                  <ChevronRight className="w-3.5 h-3.5 text-brand-green-500" />
                  Gallery
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-brand-green-400 transition-colors flex items-center gap-1.5">
                  <ChevronRight className="w-3.5 h-3.5 text-brand-green-500" />
                  Contact
                </Link>
              </li>
              <li className="pt-1">
                <button
                  type="button"
                  onClick={() => onOpenFormModal()}
                  className="text-brand-green-400 hover:text-brand-green-300 font-bold flex items-center gap-1.5"
                >
                  <FileText className="w-3.5 h-3.5 text-brand-green-500" />
                  Get In Touch
                </button>
              </li>
            </ul>
          </div>

          {/* Featured Projects */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-sm font-extrabold text-white uppercase tracking-wider border-b border-brand-blue-800 pb-2">
              Our Projects
            </h4>
            <ul className="space-y-2.5 text-xs text-brand-blue-200">
              {projectsList.map((p) => (
                <li key={p.id}>
                  <Link
                    to={`/projects/${p.id}`}
                    className="hover:text-brand-green-400 transition-colors text-left flex items-start gap-1.5 group"
                  >
                    <ChevronRight className="w-3.5 h-3.5 text-brand-green-500 flex-shrink-0 mt-0.5 group-hover:translate-x-0.5 transition-transform" />
                    <div>
                      <span className="block font-semibold text-white group-hover:text-brand-green-400">{p.title}</span>
                      <span className="text-[11px] text-brand-blue-300">{p.plotSizes} • {p.approval}</span>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-sm font-extrabold text-white uppercase tracking-wider border-b border-brand-blue-800 pb-2">
              Contact Desk
            </h4>
            <div className="space-y-3 text-xs text-brand-blue-200">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-brand-green-400 flex-shrink-0 mt-0.5" />
                <span>{companyInfo.address}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-brand-green-400 flex-shrink-0" />
                <a href="mailto:realmithratownships1@gmail.com" className="hover:text-brand-green-400 transition-colors">
                  realmithratownships1@gmail.com
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-brand-green-400 flex-shrink-0" />
                <a href="tel:9440515404" className="hover:text-brand-green-400 transition-colors">
                  Contact No : 9440515404
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Strip */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-brand-blue-300">
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-center sm:text-left">
            <span>
              © {new Date().getFullYear()} <strong className="text-white">Real Mithra Townships</strong>. All Rights Reserved.
            </span>
            <span className="hidden sm:inline text-brand-blue-700">|</span>
            <span>
              Designed & Developed by{' '}
              <a
                href="https://qwikdigitalsolutions.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-brand-green-400 hover:text-brand-green-300 hover:underline transition-colors"
              >
                qwikdigital & It solutions
              </a>
            </span>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={scrollToTop}
              className="flex items-center gap-1.5 text-xs text-brand-green-400 hover:text-brand-green-300 font-bold bg-brand-blue-900/80 px-3.5 py-1.5 rounded-lg border border-brand-blue-800 hover:bg-brand-blue-900 transition-colors cursor-pointer"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
