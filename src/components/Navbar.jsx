import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { 
  Menu, 
  X, 
  FileText, 
  ChevronRight
} from 'lucide-react';
import { companyInfo } from '../data/projectsData';

export default function Navbar({ onOpenFormModal }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 25) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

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
        {/* Main Navbar: light white on top, bark white on scroll */}
        <nav 
          className={`transition-all duration-300 ${
            isHome && !isScrolled
              ? 'bg-white/40 backdrop-blur-md border-b border-white/20 shadow-sm shadow-slate-900/5'
              : 'bg-white/95 backdrop-blur-md shadow-md shadow-brand-blue-900/10 border-b border-brand-blue-100'
          }`}
        >
          <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16 sm:h-20">
              
              {/* Logo (Flush top-to-bottom with smooth curved corner edges) */}
              <Link 
                to="/" 
                onClick={closeMenu}
                className="h-16 sm:h-20 flex items-center group transition-transform duration-300 group-hover:scale-105"
                aria-label="Real Mithra Townships Home"
              >
                <img 
                  src="/logo.jpg" 
                  alt="Real Mithra Town Ships" 
                  className="h-full w-auto object-cover block rounded-2xl"
                />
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
                          ? 'text-brand-green-600 bg-brand-green-50/80 font-bold shadow-sm' 
                          : isHome && !isScrolled
                            ? 'text-slate-800 hover:text-brand-green-600 hover:bg-white/60 font-bold'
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

              {/* CTA Action Button: Get In Touch */}
              <div className="hidden sm:flex items-center gap-3">
                <button
                  type="button"
                  onClick={onOpenFormModal}
                  className="relative group overflow-hidden bg-brand-green-500 hover:bg-brand-green-600 text-white px-5 py-2.5 rounded-full font-bold text-sm tracking-wide shadow-md shadow-brand-green-500/25 transition-all duration-300 hover:shadow-lg hover:shadow-brand-green-500/40 hover:-translate-y-0.5 flex items-center gap-2"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    <FileText className="w-4 h-4 transition-transform group-hover:rotate-12" />
                    Get In Touch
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
                  Get In Touch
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
                    <span>Get In Touch</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </nav>
      </header>
  );
}
