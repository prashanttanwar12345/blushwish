export function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400 py-12 text-center text-sm relative z-10">
      <div className="max-w-4xl mx-auto px-4">
        <p className="mb-4">
          <span className="font-serif text-white text-2xl font-bold">Blush<span className="text-rose-500">Wish</span></span>
        </p>
        <p className="text-slate-500 dark:text-slate-400">© 2026 BlushWish. Made with 💖 for your precious moments.</p>
        <p className="text-xs mt-4 text-slate-500 dark:text-slate-400">
          Support: <a href="mailto:blushwish.in@gmail.com" className="text-rose-400 hover:text-rose-300 underline">blushwish.in@gmail.com</a>
        </p>
      </div>
    </footer>
  );
}
