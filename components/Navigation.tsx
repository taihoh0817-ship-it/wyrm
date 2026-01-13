
import React, { useState, useEffect } from 'react';
import { Page } from '../types';
import Logo from './Logo';

interface NavigationProps {
  currentPage: Page;
  setPage: (page: Page) => void;
}

const Navigation: React.FC<NavigationProps> = ({ currentPage, setPage }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks: { label: string; value: Page }[] = [
    { label: 'Shop', value: 'shop' },
    { label: 'Lookbook', value: 'lookbook' },
    { label: 'About', value: 'about' },
    { label: 'Sustainability', value: 'sustainability' },
    { label: 'Contact', value: 'contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-700 ${
      isScrolled ? 'bg-white/95 backdrop-blur-xl shadow-[0_1px_0_0_rgba(0,0,0,0.03)]' : 'bg-transparent'
    }`}>
      <div className="max-w-[1400px] mx-auto px-8 flex flex-col items-center">
        
        {/* Tier 1: Logo and Utility Icons */}
        <div className={`w-full flex items-center justify-between transition-all duration-700 ${isScrolled ? 'py-3' : 'py-6'}`}>
          {/* Mobile Menu Toggle */}
          <div className="flex-1 md:hidden">
            <button 
              className="p-2 text-zinc-900"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d={isMobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 8h16M4 16h16"} />
              </svg>
            </button>
          </div>

          {/* Spacer for Desktop symmetry */}
          <div className="hidden md:flex flex-1" />

          {/* Central Logo Area - Reduced size as requested */}
          <div 
            className="flex flex-col items-center cursor-pointer group flex-1 text-center"
            onClick={() => setPage('home')}
          >
            <Logo size={isScrolled ? 24 : 32} className="mb-1 text-zinc-900 transition-all duration-700" />
            <span className={`font-serif tracking-[0.5em] translate-x-[0.25em] transition-all duration-700 ${isScrolled ? 'text-sm' : 'text-lg'}`}>WYRM</span>
          </div>

          {/* Utility Icons */}
          <div className="flex flex-1 justify-end items-center space-x-6 text-zinc-900">
             <button className="opacity-60 hover:opacity-100 transition-opacity hidden md:block">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
             </button>
             <button className="opacity-60 hover:opacity-100 transition-opacity">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>
             </button>
          </div>
        </div>

        {/* Tier 2: Symmetrical Category Menu (Desktop only) - Modified to stay visible on scroll */}
        <div className={`hidden md:flex w-full justify-center transition-all duration-700 border-t border-zinc-50 ${isScrolled ? 'pb-2' : 'pb-4'}`}>
          <div className="flex items-center space-x-12 text-[8px] lg:text-[9px] uppercase tracking-[0.4em] font-bold text-zinc-900 py-3">
            {navLinks.map((link) => (
              <button
                key={link.value}
                onClick={() => setPage(link.value)}
                className={`hover:opacity-40 transition-all relative group py-1 ${
                  currentPage === link.value ? 'opacity-100' : 'opacity-40'
                }`}
              >
                {link.label}
                <span className={`absolute -bottom-0.5 left-0 w-0 h-[1px] bg-zinc-900 transition-all duration-500 group-hover:w-full ${currentPage === link.value ? 'w-full' : ''}`} />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 top-0 bg-white z-[60] flex flex-col items-center justify-center space-y-10 animate-fade-in md:hidden">
          <button onClick={() => setIsMobileMenuOpen(false)} className="absolute top-8 right-8 text-zinc-400">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
          <Logo size={60} className="mb-4" />
          {navLinks.map((link) => (
            <button
              key={link.value}
              onClick={() => {
                setPage(link.value);
                setIsMobileMenuOpen(false);
              }}
              className="text-2xl font-serif tracking-widest italic"
            >
              {link.label}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navigation;
