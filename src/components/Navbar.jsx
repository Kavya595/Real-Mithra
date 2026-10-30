import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { 
  Menu, 
  X, 
  Phone, 
  FileText, 
  ChevronRight,
  Sparkles
} from 'lucide-react';
import { companyInfo } from '../data/projectsData';

export default function Navbar({ onOpenFormModal }) {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Project', path: '/projects' },
    { name: 'About Us', path: '/about' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Contact', path: '/contact' },
  ];

  const closeMenu = () => setIsOpen(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      {/* Top Notification Strip */}
      <div className="bg-brand-blue-700 text-white text-xs sm:text-sm py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-1 sm:gap-4">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-bold bg-brand-green-500 text-white animate-pulse">
              NEW LAUNCH
            </span>
            <span className="text-brand-blue-100 font-medium truncate">
              HMDA & RERA Approved Gated Townships • Clear Title & Spot Registration
            </span>
          </div>
          <div className="flex items-center gap-4 text-xs font-medium">
            <a 
              href={`tel:${companyInfo.phone.replace(/[^0-9+]/g, '')}`} 
              className="flex items-center gap-1.5 hover:text-brand-green-300 transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-brand-green-400" />
              <span>{companyInfo.phone}</span>
            </a>
            <span className="hidden md:inline text-brand-blue-300">|</span>
            <span className="hidden md:inline text-brand-blue-100">RERA: {companyInfo.reraReg.split('/')[0]}</span>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className="bg-white/95 backdrop-blur-md shadow-md shadow-brand-blue-900/5 py-3 border-b border-brand-blue-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            
            {/* Logo */}
            <Link 
              to="/" 
              onClick={closeMenu}
              className="flex items-center gap-3 group"
            >
              <div className="relative overflow-hidden rounded-xl p-1 bg-white shadow-sm border border-brand-blue-200/80 transition-transform duration-300 group-hover:scale-105">
                <img 
                  src="/logo.jpg" 
                  alt="Real Mithra Town Ships Logo" 
                  className="h-10 sm:h-12 w-auto object-contain rounded-lg"
                />
              </div>
              <div className="flex flex-col">
                <div className="flex items-center leading-none">
                  <span className="font-extrabold text-xl sm:text-2xl tracking-tight text-brand-green-500">
                    REAL MITHRA
                  </span>
                </div>
                <span className="text-[11px] sm:text-xs font-bold tracking-widest text-brand-blue-700 uppercase">
                  TOWN SHIPS
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <div className="hidden lg:flex items-center gap-1 xl:gap-2">
              {navLinks.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.path}
                  className={({ isActive }) =>
                    `relative px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${
                      isActive 
                        ? 'text-brand-green-600 bg-brand-green-50/70 font-bold shadow-sm' 
                        : 'text-slate-700 hover:text-brand-blue-600 hover:bg-brand-blue-50/60'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {link.name}
                      {isActive && (
                        <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-6 h-0.5 bg-brand-green-500 rounded-full"></span>
                      )}
                    </>
                  )}
                </NavLink>
              ))}
            </div>

            {/* CTA Action Button: Fill the Form */}
            <div className="hidden sm:flex items-center gap-3">
              <button
                type="button"
                onClick={onOpenFormModal}
                className="relative group overflow-hidden bg-brand-green-500 hover:bg-brand-green-600 text-white px-5 py-2.5 rounded-full font-bold text-sm tracking-wide shadow-md shadow-brand-green-500/25 transition-all duration-300 hover:shadow-lg hover:shadow-brand-green-500/40 hover:-translate-y-0.5 flex items-center gap-2"
              >
                <span className="relative z-10 flex items-center gap-2">
                  <FileText className="w-4 h-4 transition-transform group-hover:rotate-12" />
                  Fill the Form
                </span>
                <span className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></span>
              </button>
            </div>

            {/* Mobile Hamburger Button */}
            <div className="flex items-center gap-2 lg:hidden">
              <button
                type="button"
                onClick={onOpenFormModal}
                className="sm:hidden bg-brand-green-500 text-white px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1 shadow-sm"
              >
                <FileText className="w-3.5 h-3.5" />
                Fill Form
              </button>
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 rounded-lg text-brand-blue-700 hover:bg-brand-blue-50 transition-colors"
                aria-label="Toggle menu"
              >
                {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>

          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {isOpen && (
          <div className="lg:hidden bg-white/98 border-t border-brand-blue-100 px-4 pt-3 pb-6 shadow-xl animate-in fade-in duration-200">
            <div className="flex flex-col space-y-1">
              {navLinks.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.path}
                  onClick={closeMenu}
                  className={({ isActive }) =>
                    `flex items-center justify-between px-4 py-3 rounded-xl text-base font-semibold transition-colors ${
                      isActive 
                        ? 'text-brand-green-600 bg-brand-green-50 font-bold' 
                        : 'text-slate-700 hover:bg-brand-blue-50'
                    }`
                  }
                >
                  <span>{link.name}</span>
                  <ChevronRight className="w-4 h-4 text-slate-400" />
                </NavLink>
              ))}

              <div className="pt-3">
                <button
                  type="button"
                  onClick={() => {
                    closeMenu();
                    onOpenFormModal();
                  }}
                  className="w-full bg-brand-green-500 hover:bg-brand-green-600 text-white py-3.5 px-4 rounded-xl font-bold text-center flex items-center justify-center gap-2 shadow-lg shadow-brand-green-500/25 transition-all"
                >
                  <FileText className="w-5 h-5" />
                  <span>Fill the Form (Get Instant Callback)</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
