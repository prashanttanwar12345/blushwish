export function TrustStrip() {
  return (
    <footer className="bg-slate-950 text-white/50 py-5 sm:py-6 relative z-20 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-12 flex flex-wrap items-center justify-center gap-6 sm:gap-x-12 sm:gap-y-6 md:justify-around text-[10px] sm:text-xs font-bold uppercase tracking-[0.2em] text-center">
        <span className="flex items-center gap-2"><span className="text-emerald-500">●</span> Secure Payments</span>
        <span className="flex items-center gap-2"><span className="text-rose-500">●</span> No Subscription</span>
        <span className="flex items-center gap-2"><span className="text-purple-500">●</span> Live QR Generation</span>
        <span className="flex items-center gap-2"><span className="text-amber-500">●</span> 24/7 Support Desk</span>
      </div>
    </footer>
  );
}
