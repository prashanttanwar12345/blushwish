import { Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* TOP NOTIFICATION BAR */}
      <div className="w-full bg-slate-950 text-white text-center py-2 px-4 text-xs sm:text-sm font-semibold tracking-wide flex items-center justify-center gap-2 shadow-sm relative z-50">
        <span>⚡</span> <span>Get Your Order Done In Just <strong className="text-emerald-400">30 Seconds</strong></span> <span className="hidden sm:inline">⚡</span>
      </div>

      {/* STICKY NAVBAR */}
      <nav className={`sticky top-0 z-40 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b transition-all duration-300 ${scrolled ? 'border-slate-200/50 shadow-[0_4px_24px_-10px_rgba(0,0,0,0.1)]' : 'border-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 flex items-center justify-between h-20 flex-shrink-0">
          <a href="#" className="flex items-center gap-3 flex-shrink-0 transition-transform hover:scale-[1.02]">
            <div className="w-10 h-10 bg-rose-500 rounded-xl flex items-center justify-center text-white text-2xl shadow-lg shadow-rose-200">💝</div>
            <span className="font-serif text-2xl font-bold tracking-tight text-slate-900 dark:text-white">Blush<span className="text-rose-500">Wish</span></span>
          </a>
          <div className="hidden md:flex items-center gap-10 text-sm font-semibold text-slate-600 dark:text-slate-300">
            <a href="#templates" className="hover:text-rose-500 transition-colors">Templates</a>
            <a href="#how-it-works" className="hover:text-rose-500 transition-colors">How It Works</a>
            <a href="#privacy" className="hover:text-rose-500 transition-colors">Privacy</a>
            <a href="#templates" className="inline-flex items-center gap-2 bg-rose-500 text-white px-6 py-2.5 rounded-full shadow-md shadow-rose-200 hover:bg-rose-600 transition-colors">
              Make Yours →
            </a>
          </div>
          <button 
            className="md:hidden text-slate-700 text-2xl p-2 focus:outline-none transition-colors hover:text-rose-500" 
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
        
        {/* Mobile Menu */}
        <div className={`md:hidden bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800 shadow-lg overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
          <div className="px-5 py-5 flex flex-col gap-4 text-sm font-semibold text-slate-600 dark:text-slate-300">
            <a href="#templates" onClick={() => setIsOpen(false)} className="py-2 hover:text-rose-500 border-b border-slate-50">Templates</a>
            <a href="#how-it-works" onClick={() => setIsOpen(false)} className="py-2 hover:text-rose-500 border-b border-slate-50">How It Works</a>
            <a href="#privacy" onClick={() => setIsOpen(false)} className="py-2 hover:text-rose-500 border-b border-slate-50">Privacy</a>
            <a href="#templates" onClick={() => setIsOpen(false)} className="inline-flex items-center justify-center gap-2 bg-rose-500 text-white px-5 py-3 rounded-full font-bold text-sm btn-hover-scale mt-2 text-center shadow-md shadow-rose-100">
              Make Yours →
            </a>
          </div>
        </div>
      </nav>
    </>
  );
}
