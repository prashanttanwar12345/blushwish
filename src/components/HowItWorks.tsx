import { PenTool, Paintbrush, Link2, Share2 } from 'lucide-react';
import * as motion from 'motion/react-client';

export function HowItWorks() {
  const steps = [
    {
      id: "01",
      title: "Pick a template you love 🎨",
      description: "Browse through premium interactive templates and find the one that fits your exact vibe or moment.",
      icon: <Paintbrush className="w-5 h-5" />
    },
    {
      id: "02",
      title: "Fill in the memories ✍️",
      description: "Add your private letters, custom photo timelines, names, and milestones. No complex builder tools are needed.",
      icon: <PenTool className="w-5 h-5" />
    },
    {
      id: "03",
      title: "Grab your template 🎟️",
      description: "Take your time polishing your work. When you're ready, publish to generate a permanent link.",
      icon: <Link2 className="w-5 h-5" />
    },
    {
      id: "04",
      title: "Share with a custom QR code 📲",
      description: "Get beautiful QR code styles (bloom, sunset, bubble) and a direct link. Stick the QR on a card, print it, or send it directly on WhatsApp.",
      icon: <Share2 className="w-5 h-5" />
    }
  ];

  return (
    <section id="how-it-works" className="py-20 sm:py-28 bg-stone-50 dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white leading-tight">
            Four steps to something <span className="text-rose-500 font-serif italic text-3xl sm:text-4xl lg:text-5xl">they'll cherish ✨</span>
          </h2>
          <p className="mt-4 text-slate-500 dark:text-slate-400 max-w-xl mx-auto text-sm sm:text-base">Pick a design, add your personal touch, and share the link with a beautiful custom QR. That's really it 💌</p>
        </div>

        <div className="relative">
          <div className="absolute left-7 top-6 bottom-6 w-px bg-slate-200 hidden sm:block"></div>

          <div className="space-y-12">
            {steps.map((step, idx) => (
              <motion.div 
                key={step.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="relative flex flex-col sm:flex-row gap-6 sm:gap-10"
              >
                <div className="flex-shrink-0 relative z-10 w-fit">
                  <div className="w-14 h-14 bg-white dark:bg-slate-900 rounded-2xl flex items-center justify-center text-slate-700 icon-float shadow-sm border border-slate-200 dark:border-slate-700">
                    {step.icon}
                  </div>
                </div>
                <div className="flex-1 bg-white/60 dark:bg-slate-900/60 backdrop-blur-sm border border-slate-200/60 p-6 sm:p-8 rounded-[2rem] shadow-sm hover:shadow-lg hover:shadow-slate-200/50 transition-all">
                  <div className="text-[10px] uppercase text-rose-500 font-bold tracking-widest mb-2">STEP {step.id}</div>
                  <h3 className="font-sans text-xl sm:text-2xl text-slate-900 dark:text-white font-bold mt-1">{step.title}</h3>
                  <p className="mt-3 text-slate-500 dark:text-slate-400 text-sm sm:text-base leading-relaxed">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
