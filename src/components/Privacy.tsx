import { ShieldCheck, Lock, Clock, EyeOff } from 'lucide-react';
import * as motion from 'motion/react-client';

export function Privacy() {
  return (
    <section id="privacy" className="py-16 sm:py-24 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="max-w-xl mx-auto px-4 sm:px-6 text-center"
      >
        <div className="inline-flex items-center justify-center w-16 h-16 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border border-slate-200 dark:border-slate-700 rounded-3xl mb-6 shadow-sm text-slate-800 dark:text-slate-100">
          <ShieldCheck className="w-8 h-8" />
        </div>
        <h3 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-4">100% Privacy Guaranteed</h3>
        <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-4 text-sm sm:text-base">All interactions are protected with <strong className="text-slate-800 dark:text-slate-100">bank-level encryption</strong>. Random cryptographic IDs prevent any unauthorized guessing of URLs.</p>
        <p className="text-slate-400 text-xs">Optional auto-deletion after 30 days. No third-party tracking cookies or ad analytics.</p>
        <div className="flex flex-wrap justify-center gap-3 mt-6 text-xs text-slate-500 dark:text-slate-400">
          <span className="bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm border border-slate-200/60 px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-sm"><Lock className="w-3 h-3 text-emerald-500" /> AES-256</span>
          <span className="bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm border border-slate-200/60 px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-sm"><Clock className="w-3 h-3 text-rose-500" /> 30-day delete option</span>
          <span className="bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm border border-slate-200/60 px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-sm"><EyeOff className="w-3 h-3 text-purple-500" /> No third parties</span>
        </div>
      </motion.div>
    </section>
  );
}
