import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  {
    question: "When will I receive my template?",
    answer: "You will receive your template access links directly via email within a few minutes after a successful payment."
  },
  {
    question: "What should I do after scanning the QR code and paying?",
    answer: "After a successful payment, your order will be processed. If you haven't received your confirmation email within an hour, please contact our support via WhatsApp with your transaction screenshot."
  },
  {
    question: "Do I need technical skills to use these templates?",
    answer: "Not at all! Our templates are designed for easy customization, even if you are a beginner. You can directly edit text, modify colors, and drag-and-drop your elements effortlessly."
  },
  {
    question: "Are there any hidden charges?",
    answer: "No, there are absolutely no hidden charges. It's a one-time payment for lifetime access with no recurring subscriptions."
  }
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 md:py-32 bg-stone-50 dark:bg-slate-900 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-rose-100/30 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-indigo-100/30 rounded-full blur-3xl translate-y-1/2 -translate-x-1/3"></div>

      <div className="container mx-auto px-4 md:px-6 max-w-4xl relative z-10">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-6">Got Questions?</h2>
          <p className="text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
            Everything you need to know about our secure payment and instant delivery process.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`bg-white dark:bg-slate-900 rounded-2xl border transition-all duration-300 ${openIndex === index ? 'border-rose-200 shadow-md shadow-rose-500/5' : 'border-slate-200 dark:border-slate-700 shadow-sm hover:border-rose-100'}`}
            >
              <motion.button
                onClick={() => toggleFAQ(index)}
                className="w-full flex items-center justify-between p-5 md:p-6 text-left focus:outline-none"
                whileHover={{ backgroundColor: 'rgba(0,0,0,0.01)' }}
              >
                <span className={`font-bold text-lg pr-8 transition-colors ${openIndex === index ? 'text-rose-600' : 'text-slate-800 dark:text-slate-100'}`}>{faq.question}</span>
                <motion.span 
                  animate={{ rotate: openIndex === index ? 45 : 0, backgroundColor: openIndex === index ? '#ffe4e6' : '#f1f5f9', color: openIndex === index ? '#e11d48' : '#64748b' }}
                  transition={{ duration: 0.3 }}
                  className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center p-1.5"
                >
                  <Plus className="w-full h-full" />
                </motion.span>
              </motion.button>
              
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                    className="overflow-hidden"
                  >
                    <div className="p-5 md:p-6 pt-0 text-slate-600 dark:text-slate-300 leading-relaxed text-sm md:text-base border-t border-slate-50 mt-2">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
