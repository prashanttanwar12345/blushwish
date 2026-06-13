import { useState, useMemo } from 'react';
import { Template } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { Filter, ArrowUpDown, Search } from 'lucide-react';

interface TemplatesProps {
  templates: Template[];
  onSelectTemplate: (template: Template) => void;
}

export function Templates({ templates, onSelectTemplate }: TemplatesProps) {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [sortOrder, setSortOrder] = useState<'low-high' | 'high-low'>('low-high');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = useMemo(() => {
    const cats = new Set(templates.map(t => t.category).filter(Boolean) as string[]);
    return ['All', ...Array.from(cats)];
  }, [templates]);

  const filteredAndSortedTemplates = useMemo(() => {
    let result = [...templates];
    
    if (activeCategory !== 'All') {
      result = result.filter(t => t.category === activeCategory);
    }
    
    if (searchQuery.trim() !== '') {
      const query = searchQuery.toLowerCase();
      result = result.filter(t => 
        t.title.toLowerCase().includes(query) || 
        t.description.toLowerCase().includes(query)
      );
    }
    
    if (sortOrder === 'low-high') {
      result.sort((a, b) => Number(a.price) - Number(b.price));
    } else if (sortOrder === 'high-low') {
      result.sort((a, b) => Number(b.price) - Number(a.price));
    }
    
    return result;
  }, [templates, activeCategory, sortOrder, searchQuery]);

  return (
    <section id="templates" className="py-16 sm:py-24 bg-white dark:bg-slate-900 border-y border-slate-100 dark:border-slate-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row items-center justify-between mb-8 gap-6"
        >
          <div className="text-center md:text-left">
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white mb-4">
              Featured Templates
            </h2>
            <p className="text-slate-500 dark:text-slate-400 text-base max-w-xl">Browse handcrafted interactive templates for every occasion & relationship.</p>
          </div>
          <div className="flex gap-2">
            <button 
              onClick={() => setSortOrder(prev => prev === 'low-high' ? 'high-low' : 'low-high')}
              className="flex items-center gap-2 text-sm font-bold px-5 py-2.5 rounded-full transition-colors bg-slate-50 dark:bg-slate-800 text-slate-700 hover:bg-slate-100 border border-slate-200/60"
            >
              <ArrowUpDown className="w-4 h-4" /> 
              {sortOrder === 'low-high' ? 'Price: Low to High' : 'Price: High to Low'}
            </button>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-8 sm:mb-12 relative max-w-2xl mx-auto md:mx-0 group"
        >
          <div className="absolute inset-y-0 left-0 pl-6 flex items-center pointer-events-none transition-transform duration-300 group-focus-within:scale-110 group-focus-within:-rotate-3">
            <Search className="h-6 w-6 text-slate-400 group-focus-within:text-rose-500 transition-colors duration-300 drop-shadow-sm" />
          </div>
          <input
            type="text"
            className="block w-full pl-16 pr-6 py-5 sm:py-6 bg-white dark:bg-slate-800/80 border-2 border-slate-200/80 dark:border-slate-700/80 rounded-[2.5rem] text-slate-900 dark:text-white placeholder-slate-400/80 font-semibold focus:outline-none focus:ring-[6px] focus:ring-rose-500/15 focus:border-rose-400 dark:focus:border-rose-500 transition-all duration-300 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.08)] hover:shadow-[0_15px_50px_-15px_rgba(0,0,0,0.12)] hover:border-slate-300 dark:hover:border-slate-600 sm:text-xl relative z-10"
            placeholder="✨ Search our premium templates..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <div className="absolute inset-0 -z-0 bg-gradient-to-r from-rose-500/0 via-rose-500/5 to-emerald-500/0 opacity-0 group-focus-within:opacity-100 rounded-[2.5rem] blur-xl transition-opacity duration-500"></div>
        </motion.div>
        
        {categories.length > 1 && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-wrap items-center justify-center md:justify-start gap-2 mb-10"
          >
            <Filter className="w-4 h-4 text-slate-400 hidden sm:block mr-1" />
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-bold transition-all ${
                  activeCategory === cat 
                    ? 'bg-rose-500 text-white shadow-md shadow-rose-200' 
                    : 'bg-stone-50 dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:bg-rose-50 hover:text-rose-600'
                }`}
              >
                {cat}
              </button>
            ))}
          </motion.div>
        )}
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          <AnimatePresence mode="popLayout">
            {filteredAndSortedTemplates.length === 0 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="col-span-1 lg:col-span-2 py-20 sm:py-32 text-center bg-slate-50/50 dark:bg-slate-800/20 rounded-[3rem] border-2 border-dashed border-slate-200 dark:border-slate-700"
              >
                <div className="w-20 h-20 sm:w-24 sm:h-24 bg-white dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm border border-slate-100 dark:border-slate-700">
                  <Search className="w-10 h-10 sm:w-12 sm:h-12 text-slate-300 dark:text-slate-500" />
                </div>
                <h4 className="text-xl sm:text-2xl font-black text-slate-800 dark:text-white mb-3">No templates found</h4>
                <p className="text-slate-500 dark:text-slate-400 max-w-sm mx-auto text-sm sm:text-base leading-relaxed">
                  We couldn't find any templates matching <span className="font-semibold text-slate-700 dark:text-slate-200">"{searchQuery}"</span>. Try adjusting your search or category filters.
                </p>
              </motion.div>
            )}
            {filteredAndSortedTemplates.map((tpl, i) => (
              <motion.div
                layout
                layoutId={`template-card-${tpl.id}`}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                key={tpl.id}
                className="group cursor-pointer bg-white dark:bg-slate-900 border-2 border-transparent p-4 sm:p-5 rounded-[2.5rem] shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] hover:shadow-[0_20px_40px_-10px_rgba(0,0,0,0.1)] hover:border-emerald-100 hover:-translate-y-1 transition-all duration-500 flex flex-col sm:flex-row items-center gap-4 sm:gap-6 relative"
                onClick={() => onSelectTemplate(tpl)}
              >
              {i === 1 && (
                <div className="absolute -top-3 -right-3 z-10 bg-amber-400 text-white text-[10px] font-bold px-3 py-1.5 rounded-full shadow-sm shadow-amber-200">
                  HOT
                </div>
              )}
              <div className="w-full sm:w-40 h-48 sm:h-40 rounded-[1.5rem] overflow-hidden bg-gradient-to-br from-rose-100 to-indigo-50 border border-slate-100 dark:border-slate-800 flex-shrink-0 relative shadow-[inset_0_2px_10px_rgba(0,0,0,0.02)] isolate">
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/20 to-transparent z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <motion.img 
                  layoutId={`template-image-${tpl.id}`}
                  src={tpl.images[0]} 
                  alt={tpl.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 z-0 relative" 
                />
                <div className="absolute top-3 right-3 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md px-2.5 py-1 rounded-full text-xs font-extrabold text-slate-800 dark:text-slate-100 shadow-sm z-20 border border-white">
                  {tpl.icon}
                </div>
              </div>
              <div className="flex-1 flex flex-col w-full text-left justify-center py-2">
                <p className="text-[10px] font-bold text-rose-500 uppercase tracking-widest mb-1.5">Premium</p>
                <h4 className="font-bold text-slate-900 dark:text-white text-lg mb-1">{tpl.title}</h4>
                <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-2 max-w-sm">{tpl.description}</p>
                
                <div className="mt-4 flex items-center justify-between w-full pt-4 border-t border-slate-200/60">
                  <span className="font-bold text-emerald-600 text-xl">₹{tpl.price}</span>
                  <div className="flex gap-2">
                    {tpl.demoUrl && tpl.demoUrl !== '#' && (
                      <a 
                        href={tpl.demoUrl} 
                        target="_blank" 
                        rel="noreferrer" 
                        onClick={(e) => e.stopPropagation()}
                        className="bg-slate-100 text-slate-700 hover:bg-slate-200 text-xs font-bold px-3 py-2 rounded-xl transition-colors shadow-sm flex items-center"
                      >
                        Try Demo
                      </a>
                    )}
                    <button className="bg-slate-900 text-white text-xs font-bold px-4 py-2 rounded-xl group-hover:bg-rose-500 transition-colors shadow-sm">
                      Customize Now
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
