import { PlayCircle, Gift, Lock, Zap } from 'lucide-react';
import * as motion from 'motion/react-client';

export function Hero() {
  return (
    <section id="hero" className="relative overflow-hidden bg-stone-50 dark:bg-slate-900 pt-10 pb-16 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-32">
      <div className="absolute rounded-full w-[600px] h-[600px] top-[-150px] right-[-150px] hidden lg:block bg-[radial-gradient(circle,rgba(244,63,94,0.06)_0%,rgba(168,85,247,0.03)_40%,transparent_70%)] blur-[60px] -z-10 pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex-1 text-center lg:text-left"
          >
            <div className="inline-flex items-center gap-2 bg-rose-50 border border-rose-100 rounded-full px-4 py-1.5 mb-6 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-green-500 pulse-dot"></span>
              <span className="text-[10px] sm:text-xs font-bold text-rose-700 uppercase tracking-wider">Live: 1,240 Gifts Created Today</span>
            </div>
            
            <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-bold text-slate-900 dark:text-white leading-[1.1] mb-6">
              Gift them <span className="text-rose-500 italic">Emotion</span>,<br className="hidden sm:block" /> Not Just a Message
            </h1>
            
            <p className="text-lg sm:text-xl text-slate-500 dark:text-slate-400 leading-relaxed mb-8 max-w-xl mx-auto lg:mx-0">
              Create beautifully crafted, highly personalized interactive mini-pages for every occasion. Share it instantly with a custom QR code.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-8 justify-center lg:justify-start max-w-2xl mx-auto lg:mx-0">
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-4 rounded-2xl shadow-sm flex items-center gap-4 w-full flex-1">
                <div className="w-12 h-12 flex-shrink-0 bg-purple-50 rounded-lg flex items-center justify-center text-purple-600 text-xl"><Zap className="w-6 h-6"/></div>
                <div className="text-left">
                  <p className="font-bold text-slate-800 dark:text-slate-100 text-sm">Instant Delivery</p>
                  <p className="text-xs text-slate-400">Ready in under 30 seconds</p>
                </div>
              </div>
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-4 rounded-2xl shadow-sm flex items-center gap-4 w-full flex-1">
                <div className="w-12 h-12 flex-shrink-0 bg-emerald-50 rounded-lg flex items-center justify-center text-emerald-600 text-xl"><Lock className="w-6 h-6"/></div>
                <div className="text-left">
                  <p className="font-bold text-slate-800 dark:text-slate-100 text-sm">Privacy Guaranteed</p>
                  <p className="text-xs text-slate-400">Bank-level encryption</p>
                </div>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <a href="#templates" className="inline-flex items-center gap-2 bg-rose-500 hover:bg-rose-600 text-white px-8 py-4 rounded-full font-bold text-base btn-hover-scale shadow-lg shadow-rose-500/30 w-full sm:w-auto justify-center transition-all">
                <Gift className="w-5 h-5" /> Explore Templates
              </a>
              <a href="#how-it-works" className="inline-flex items-center gap-2 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm border border-slate-200/60 hover:bg-white dark:bg-slate-900 text-slate-700 hover:text-rose-500 px-8 py-4 rounded-full font-bold text-base btn-hover-scale w-full sm:w-auto justify-center transition-all shadow-sm">
                <PlayCircle className="text-slate-400 w-5 h-5" /> See How It Works
              </a>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="flex-shrink-0 relative w-full lg:w-auto max-w-sm lg:max-w-none"
          >
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-rose-200/30 blur-3xl"></div>
            </div>
            <div className="phone-float relative mx-auto w-[260px] h-[520px] sm:w-[290px] sm:h-[580px] bg-slate-900 rounded-[44px] p-3 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.25)] border-4 border-slate-800">
              <div className="absolute top-4 left-1/2 -translate-x-1/2 w-28 h-6 bg-black rounded-full z-20 flex items-center justify-center">
                <div className="w-3 h-3 bg-slate-800 rounded-full mr-2"></div>
                <div className="w-8 h-1 bg-slate-900 rounded-full"></div>
              </div>
              <div className="w-full h-full bg-stone-50 dark:bg-slate-900 rounded-[34px] overflow-hidden relative flex items-center justify-center">
                <img src="https://res.cloudinary.com/duma115p1/image/upload/v1780512464/6125028719274430591_119_jibvce.jpg" alt="phone screen" className="w-full h-full object-cover rounded-[32px] transition-all hover:scale-105 duration-700" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
