
import React from 'react';
import { Page } from '../types';
import Logo from './Logo';

interface FooterProps {
  setPage: (page: Page) => void;
}

const Footer: React.FC<FooterProps> = ({ setPage }) => {
  return (
    <footer className="bg-white border-t border-zinc-50 py-32 px-8">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-4 gap-20">
        <div className="col-span-1">
          <div className="flex items-center space-x-4 mb-8">
            <Logo size={40} className="text-zinc-900" />
            <span className="text-2xl font-serif tracking-[0.4em]">WYRM</span>
          </div>
          <p className="text-zinc-400 text-sm leading-loose font-light italic max-w-xs">
            The intersection of precision engineering and heritage luxury tailoring. Curated for the modern golfer.
          </p>
        </div>
        
        <div>
          <h4 className="text-[10px] uppercase tracking-[0.4em] font-bold mb-10 text-zinc-900">Atelier</h4>
          <ul className="space-y-6 text-xs text-zinc-400 font-light italic uppercase tracking-widest">
            <li><button onClick={() => setPage('shop')} className="hover:text-black transition-colors">Archive</button></li>
            <li><button onClick={() => setPage('lookbook')} className="hover:text-black transition-colors">Visual Vol. 01</button></li>
            <li><button onClick={() => setPage('sustainability')} className="hover:text-black transition-colors">Finite Sourcing</button></li>
            <li><button onClick={() => setPage('about')} className="hover:text-black transition-colors">Our Story</button></li>
          </ul>
        </div>

        <div>
          <h4 className="text-[10px] uppercase tracking-[0.4em] font-bold mb-10 text-zinc-900">Assistance</h4>
          <ul className="space-y-6 text-xs text-zinc-400 font-light italic uppercase tracking-widest">
            <li><button onClick={() => setPage('contact')} className="hover:text-black transition-colors">Concierge</button></li>
            <li><button className="hover:text-black transition-colors">Care & Repair</button></li>
            <li><button className="hover:text-black transition-colors">Atelier Access</button></li>
            <li><button className="hover:text-black transition-colors">Journal</button></li>
          </ul>
        </div>

        <div>
          <h4 className="text-[10px] uppercase tracking-[0.4em] font-bold mb-10 text-zinc-900">Newsletter</h4>
          <p className="text-xs text-zinc-400 mb-8 italic">Join our collective for first access.</p>
          <div className="flex border-b border-zinc-100 pb-2">
            <input type="email" placeholder="YOUR EMAIL" className="bg-transparent text-[10px] uppercase tracking-widest w-full focus:outline-none" />
            <button className="text-[10px] uppercase tracking-widest ml-4 font-bold">Join</button>
          </div>
          <div className="mt-12 flex space-x-8 text-zinc-300">
             <button className="hover:text-black transition-colors"><svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg></button>
             <button className="hover:text-black transition-colors"><svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"/></svg></button>
          </div>
        </div>
      </div>
      <div className="max-w-[1400px] mx-auto mt-20 pt-10 border-t border-zinc-50 flex flex-col md:flex-row justify-between items-center text-[9px] uppercase tracking-[0.4em] text-zinc-300 italic">
        <span>© 2024 WYRM ATELIER. London.</span>
        <div className="flex space-x-12 mt-6 md:mt-0">
          <button className="hover:text-black">Privacy Protocol</button>
          <button className="hover:text-black">Terms of Access</button>
          <button className="hover:text-black">Cookie Logic</button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
