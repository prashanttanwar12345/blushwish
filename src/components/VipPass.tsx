import * as motion from 'motion/react-client';
import { Crown, Sparkles, Wand2, ShieldCheck, Zap } from 'lucide-react';

export function VipPass({ onSelect }: { onSelect: () => void }) {
  return (
    <section id="vip-pass" className="relative overflow-visible py-24 lg:py-32 bg-stone-50 dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="bg-[#0b0f19] rounded-[2.5rem] sm:rounded-[3.5rem] p-8 sm:p-10 md:p-14 text-white shadow-2xl relative overflow-hidden ring-1 ring-white/10"
        >
          {/* Background decorative elements */}
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-br from-amber-400/20 to-orange-500/10 rounded-full blur-3xl translate-x-1/3 -translate-y-1/3 pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-gradient-to-tr from-rose-500/20 to-purple-500/10 rounded-full blur-3xl -translate-x-1/3 translate-y-1/3 pointer-events-none"></div>
          
          <div className="grid gap-12 md:gap-8 md:grid-cols-[1.5fr_1fr] items-center relative z-10">
            <div>
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="flex items-center gap-3 mb-6"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-amber-300 to-amber-500 rounded-xl flex items-center justify-center text-slate-900 dark:text-white shadow-lg shadow-amber-500/20">
                  <Crown className="w-6 h-6 fill-current" />
                </div>
                <span className="text-amber-400 font-mono text-sm tracking-[0.2em] font-bold uppercase">Member Pass v2.0</span>
              </motion.div>

              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-4xl sm:text-5xl lg:text-[4rem] font-serif font-bold leading-[1.05] text-white tracking-tight"
              >
                The VIP All-Access <br className="hidden sm:block"/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-orange-400 to-rose-400 italic pr-2">Bundle</span> 
              </motion.h2>
              
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="mt-6 text-lg sm:text-xl text-slate-300 leading-relaxed max-w-md font-light"
              >
                Unlock every premium template + <span className="font-medium text-amber-200">lifetime updates</span> with one simple payment. No watermarks, absolute freedom.
              </motion.p>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="mt-10 space-y-5"
              >
                <div className="flex items-center gap-4 group">
                  <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center rounded-xl bg-white/50 dark:bg-slate-900/50 shadow-sm border border-white/10 group-hover:bg-amber-500/20 group-hover:border-amber-500/30 transition-all">
                    <Sparkles className="w-5 h-5 text-amber-400" />
                  </div>
                  <p className="text-slate-200 text-base">Lifetime Access to <span className="text-white font-bold">Every</span> Template</p>
                </div>
                <div className="flex items-center gap-4 group">
                  <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center rounded-xl bg-white/50 dark:bg-slate-900/50 shadow-sm border border-white/10 group-hover:bg-rose-500/20 group-hover:border-rose-500/30 transition-all">
                    <Wand2 className="w-5 h-5 text-rose-400" />
                  </div>
                  <p className="text-slate-200 text-base">Remove All Branding & Watermarks</p>
                </div>
                <div className="flex items-center gap-4 group">
                  <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center rounded-xl bg-white/50 dark:bg-slate-900/50 shadow-sm border border-white/10 group-hover:bg-blue-500/20 group-hover:border-blue-500/30 transition-all">
                    <Zap className="w-5 h-5 text-blue-400" />
                  </div>
                  <p className="text-slate-200 text-base">Instant Email Delivery Priority Access</p>
                </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="mt-14 flex flex-col sm:flex-row items-center gap-6 border-t border-slate-700/50 pt-10"
              >
                <div className="flex flex-col text-left w-full sm:w-auto sm:mr-auto">
                  <span className="text-[11px] text-slate-400 uppercase tracking-widest font-bold flex items-center gap-1">
                     <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> Secure One-time payment
                  </span>
                  <div className="flex items-baseline gap-2 mt-1">
                    <div className="text-5xl font-serif font-extrabold text-emerald-400">₹399</div>
                    <div className="text-lg text-slate-500 dark:text-slate-400 line-through font-medium">₹1499</div>
                  </div>
                </div>

                <button onClick={onSelect} className="w-full sm:w-auto inline-flex items-center justify-center px-10 py-5 font-bold text-slate-900 dark:text-white bg-gradient-to-r from-amber-300 via-amber-400 to-orange-400 hover:from-amber-400 hover:to-orange-500 rounded-2xl shadow-[0_0_40px_rgba(251,191,36,0.3)] hover:shadow-[0_0_60px_rgba(251,191,36,0.5)] hover:-translate-y-1 transition-all text-lg">
                  Get Access Now
                </button>
              </motion.div>
            </div>

            <motion.div 
               initial={{ opacity: 0, scale: 0.9, rotate: -5 }}
               whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
               transition={{ duration: 0.7, delay: 0.3 }}
               className="hidden md:block relative h-full min-h-[400px] perspective-1000"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-amber-400/20 to-rose-500/20 rounded-[2.5rem] border border-white/10 transform rotate-3 scale-105 blur-xl group-hover:rotate-6 transition-transform duration-700"></div>
              <div className="absolute inset-0 bg-gradient-to-b from-slate-800 to-slate-900 rounded-[2.5rem] border border-slate-600/50 shadow-2xl p-8 flex flex-col justify-between transform -rotate-3 hover:rotate-0 hover:scale-105 transition-all duration-500 relative overflow-hidden group">
                {/* Shine effect */}
                <div className="absolute inset-0 -translate-x-[150%] bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-[-30deg] group-hover:animate-shine z-10"></div>
                
                <div className="flex justify-between items-start relative z-20">
                  <div className="w-12 h-12 bg-white/50 dark:bg-slate-900/50 rounded-full flex items-center justify-center backdrop-blur-md border border-white/10">
                     <Crown className="w-6 h-6 text-amber-400 fill-amber-400/20" />
                  </div>
                  <div className="bg-slate-950/50 px-3 py-1.5 rounded-lg border border-white/5">
                     <div className="text-[10px] text-amber-400/80 font-mono tracking-widest font-bold">NO. 4022</div>
                  </div>
                </div>
                
                <div className="my-12 text-center relative z-20">
                  <h3 className="font-serif text-5xl font-light tracking-widest text-white mb-2">ELITE</h3>
                  <div className="h-px w-24 bg-gradient-to-r from-transparent via-amber-400/50 to-transparent mx-auto mb-2"></div>
                  <p className="text-amber-400/80 font-mono text-[10px] tracking-[0.2em] uppercase font-bold">Unlimited Access</p>
                </div>
                
                <div className="mt-auto relative z-20">
                   <div className="flex justify-between text-[10px] text-slate-400 font-mono uppercase tracking-widest mb-3">
                      <span>Valid Thru</span>
                      <span className="text-emerald-400">Forever</span>
                   </div>
                   <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden border border-slate-700">
                     <div className="w-full h-full bg-gradient-to-r from-amber-400 via-orange-400 to-rose-500 relative">
                        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPgo8cmVjdCB3aWR0aD0iNCIgaGVpZ2h0PSI0IiBmaWxsPSIjZmZmIiBmaWxsLW9wYWNpdHk9IjAuMiIvPgo8L3N2Zz4=')] opacity-30"></div>
                     </div>
                   </div>
                </div>
              </div>
            </motion.div>

          </div>
        </motion.div>
      </div>
    </section>
  );
}
