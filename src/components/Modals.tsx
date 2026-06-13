import { X, Gift, Lock, Loader2, CheckCircle2, Clock, MessageCircle, Instagram, Eye, Link2, Tag } from 'lucide-react';
import { Template } from '../types';
import { useState, useEffect } from 'react';
import * as motion from 'motion/react-client';

const API_URL = "https://script.google.com/macros/s/AKfycbzZQk9QZamjOB9qarn_BzJ2fIH86fPkG4tozF2N4-Yp-o51R_L6J8GP-krL8AEylqs/exec";

interface ModalsProps {
  modalState: 'detail' | 'checkout' | 'payment' | null;
  selectedTemplate: Template | null;
  onClose: () => void;
  onProceedToCheckout: () => void;
  onProceedToPayment?: () => void;
}

export function Modals({ modalState, selectedTemplate, onClose, onProceedToCheckout, onProceedToPayment }: ModalsProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [timeLeft, setTimeLeft] = useState(294); // 4:54
  const [copiedLink, setCopiedLink] = useState(false);
  
  useEffect(() => {
    if (modalState === 'payment') {
      const timer = setInterval(() => {
        setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [modalState]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };
  
  const [formData, setFormData] = useState({
    name: '',
    email: ''
  });

  if (!modalState || !selectedTemplate) return null;

  const isFree = Number(selectedTemplate.price) === 0;

  const handleCopyLink = () => {
    const url = new URL(window.location.href);
    url.searchParams.set('template', selectedTemplate.id.toString());
    navigator.clipboard.writeText(url.toString());
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handlePayment = async () => {
    if (!formData.name || !formData.email) {
      alert("Please fill in all details.");
      return;
    }

    setIsLoading(true);
    
    try {
      const orderId = 'BW-' + Date.now();
      const params = new URLSearchParams();
      params.append('Order_ID', orderId);
      params.append('Sender_Name', formData.name);
      params.append('Payment_Amount', selectedTemplate.price);
      params.append('Email', formData.email);
      params.append('Template_Title', selectedTemplate.title);
      if (isFree) {
        params.append('Payment_Status', 'Success');
      }
      params.append('Timestamp', new Date().toLocaleString());

      await fetch(API_URL, {
        method: 'POST',
        body: params,
      });

      if (onProceedToPayment) {
        onProceedToPayment();
      }
      
    } catch (error) {
      console.error("Payment failed", error);
      alert("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center sm:p-4">
      {/* Backdrop */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-md"
        onClick={onClose}
      />

      {modalState === 'detail' && (
        <motion.div 
          layoutId={`template-card-${selectedTemplate.id}`}
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative bg-white dark:bg-slate-900 sm:rounded-[2.5rem] shadow-[0_32px_64px_-16px_rgba(0,0,0,0.2)] max-w-4xl lg:max-w-5xl w-full h-[100dvh] sm:h-auto sm:max-h-[85vh] overflow-y-auto md:overflow-hidden [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] z-10 flex flex-col md:flex-row md:h-[600px] lg:h-[700px]"
        >
          <button onClick={onClose} className="absolute top-4 right-4 sm:top-6 sm:right-6 z-30 bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm shadow-md border border-slate-100 dark:border-slate-800 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:text-white w-10 h-10 flex items-center justify-center rounded-full transition-all hover:scale-105">
            <X className="w-5 h-5" />
          </button>

          {/* Top/Left: Beautiful Presentation */}
          <div className="w-full md:w-1/2 lg:w-[45%] bg-slate-50/50 dark:bg-slate-800/50 pt-16 pb-6 px-4 flex flex-col justify-center items-center relative overflow-hidden border-b md:border-b-0 md:border-r border-slate-100/60 shrink-0">
            {/* Background elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-rose-200/40 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 z-0"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-200/40 rounded-full blur-3xl translate-y-1/2 -translate-x-1/3 z-0"></div>

            <div className="w-full max-w-[320px] sm:max-w-[420px] relative z-10 flex flex-col items-center justify-center h-full">
               {selectedTemplate.images && selectedTemplate.images[0] ? (
                  <motion.img layoutId={`template-image-${selectedTemplate.id}`} src={selectedTemplate.images[0]} alt={selectedTemplate.title} className="w-full h-auto max-h-[50vh] md:max-h-[35vh] object-contain drop-shadow-[0_20px_40px_rgba(0,0,0,0.2)] transition-transform duration-700 hover:scale-[1.02] shrink-0" />
                ) : (
                   <div className="w-full aspect-[4/5] rounded-[2rem] bg-slate-100/50 dark:bg-slate-800/30 flex flex-col items-center justify-center border-2 border-dashed border-slate-200/60 dark:border-slate-700/60 shrink-0 shadow-sm relative overflow-hidden">
                     <div className="absolute inset-0 bg-gradient-to-tr from-rose-100/20 to-transparent dark:from-rose-900/10"></div>
                     <span className="text-5xl mb-4 relative z-10">{selectedTemplate.icon}</span>
                     <span className="text-xs font-bold tracking-widest uppercase text-slate-400 dark:text-slate-500 relative z-10">Premium Template</span>
                   </div>
                )}
                
                <div className="hidden md:block w-full mt-6 px-4 md:overflow-y-auto md:max-h-[25vh] [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
                  <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed text-left pb-4">
                    {(() => {
                      const text = selectedTemplate.description;
                      try {
                        const emojiRegex = /(\p{Emoji_Presentation}|\p{Extended_Pictographic})/gu;
                        let formatted = text.replace(emojiRegex, '$1\n');
                        formatted = formatted.replace(/\.(?=\s|[A-Za-z0-9]|$)/g, '.\n');
                        
                        return formatted.split('\n')
                          .map(l => l.trim())
                          .filter(l => l.length > 0)
                          .map((line, i) => (
                            <span key={i} className="block mb-2">{line}</span>
                          ));
                      } catch (e) {
                         // Fallback just in case regex fails
                         return text.split('. ').map((l, i) => <span key={i} className="block mb-2">{l}.</span>);
                      }
                    })()}
                  </p>
                </div>
            </div>
          </div>

          {/* Bottom/Right: Content Details */}
          <div className="w-full md:w-1/2 lg:w-[55%] flex flex-col bg-white dark:bg-slate-900 shrink-0 relative md:overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
            <div className="p-6 sm:p-10 flex-1">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <span className="text-3xl sm:text-4xl">{selectedTemplate.icon}</span>
                  <span className="inline-flex items-center gap-1.5 bg-rose-50 text-rose-600 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest">
                    Premium
                  </span>
                </div>
                <button
                  onClick={handleCopyLink}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-600 dark:text-slate-300 rounded-full text-xs font-bold transition-colors"
                >
                  {copiedLink ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" /> : <Link2 className="w-3.5 h-3.5" />}
                  {copiedLink ? 'Copied' : 'Share'}
                </button>
              </div>
              
              <h3 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white mb-4 leading-tight">{selectedTemplate.title}</h3>
              
              <div className="flex items-baseline gap-3 mb-6 md:mt-2">
                <span className="text-4xl sm:text-5xl font-extrabold text-emerald-600">
                  {isFree ? 'Free' : `₹${selectedTemplate.price}`}
                </span>
                {!isFree && (
                  <span className="text-lg text-slate-400 line-through font-medium">₹{Math.round(Number(selectedTemplate.price) * 1.5)}</span>
                )}
              </div>
              
              <div className="md:hidden bg-slate-50/70 dark:bg-slate-800/70 rounded-2xl p-5 border border-slate-100 dark:border-slate-800 mb-8 mt-2">
                <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed text-left">
                  {(() => {
                      const text = selectedTemplate.description;
                      try {
                        const emojiRegex = /(\p{Emoji_Presentation}|\p{Extended_Pictographic})/gu;
                        let formatted = text.replace(emojiRegex, '$1\n');
                        formatted = formatted.replace(/\.(?=\s|[A-Za-z0-9]|$)/g, '.\n');
                        
                        return formatted.split('\n')
                          .map(l => l.trim())
                          .filter(l => l.length > 0)
                          .map((line, i) => (
                            <span key={i} className="block mb-2">{line}</span>
                          ));
                      } catch (e) {
                         return text.split('. ').map((l, i) => <span key={i} className="block mb-2">{l}.</span>);
                      }
                  })()}
                </p>
              </div>

              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-4 p-4 md:p-5 rounded-2xl bg-white dark:bg-slate-900 border border-emerald-100/60 shadow-sm shadow-emerald-500/5">
                  <div className="bg-emerald-50 text-emerald-600 p-2.5 rounded-xl shrink-0 mt-0.5"><CheckCircle2 className="w-5 h-5" /></div>
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white text-sm mb-1">Instant Setup</h4>
                    <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">Delivered within seconds of purchase. Ready to use immediately.</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4 p-4 md:p-5 rounded-2xl bg-white dark:bg-slate-900 border border-rose-100/60 shadow-sm shadow-rose-500/5">
                  <div className="bg-rose-50 text-rose-600 p-2.5 rounded-xl shrink-0 mt-0.5"><Gift className="w-5 h-5" /></div>
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white text-sm mb-1">Make it Yours</h4>
                    <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">Easily customize photos, text, and details. No coding skills required.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-4 sm:p-6 sm:px-10 border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 sticky bottom-0 z-20 shadow-[0_-10px_20px_-10px_rgba(0,0,0,0.04)] shrink-0">
               <div className="grid grid-cols-2 gap-3 sm:gap-4 max-w-md mx-auto sm:max-w-none">
                 {selectedTemplate.demoUrl && selectedTemplate.demoUrl !== '#' && (
                   <a 
                     href={selectedTemplate.demoUrl}
                     target="_blank"
                     rel="noreferrer"
                     className="flex items-center justify-center gap-2 bg-slate-100 text-slate-700 hover:bg-slate-200 py-3.5 sm:py-4 rounded-xl font-bold text-sm sm:text-base transition-colors border border-slate-200/60"
                   >
                     <Eye className="w-5 h-5" /> Live Demo
                   </a>
                 )}
                <button 
                  onClick={onProceedToCheckout}
                  className={(selectedTemplate.demoUrl && selectedTemplate.demoUrl !== '#') ? "flex items-center justify-center gap-2 bg-rose-500 text-white hover:bg-rose-600 py-3.5 sm:py-4 rounded-xl font-bold text-sm sm:text-base shadow-lg shadow-rose-500/20 transition-colors btn-hover-scale" : "col-span-2 flex items-center justify-center gap-2 bg-rose-500 text-white hover:bg-rose-600 py-3.5 sm:py-4 px-6 rounded-xl font-bold text-sm sm:text-base shadow-lg shadow-rose-500/30 transition-colors btn-hover-scale"}
                >
                  <Gift className="w-5 h-5" /> {isFree ? 'Get for Free' : 'Checkout Now'}
                </button>
               </div>
            </div>
          </div>
        </motion.div>
      )}

      {modalState === 'checkout' && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative bg-white/80 dark:bg-slate-900/80 backdrop-blur-2xl border border-white/50 rounded-[2.5rem] shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1),inset_0_0_0_1px_rgba(255,255,255,0.4)] max-w-md w-full p-6 sm:p-10 z-10 max-h-[90vh] overflow-y-auto custom-scrollbar"
        >
          <button onClick={onClose} className="absolute top-5 right-5 text-slate-400 hover:text-slate-700 text-xl">
            <X className="w-6 h-6" />
          </button>
          
          <div className="text-center mb-6">
            <span className="text-4xl">🎁</span>
            <h3 className="font-serif text-2xl font-bold text-slate-900 dark:text-white mt-2">Almost yours!</h3>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">Fill details to complete your order.</p>
          </div>
          
          <div className="space-y-4 mb-6 text-left">
            <div>
              <label className="block text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">Your Name</label>
              <input 
                type="text" 
                placeholder="Ex: Alice Spark" 
                required 
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full border-2 border-slate-200 dark:border-slate-700/80 rounded-2xl px-5 py-4 text-base font-medium bg-slate-50/50 dark:bg-slate-800/80 text-slate-900 dark:text-white placeholder-slate-400/80 hover:border-slate-300 dark:hover:border-slate-600 focus:bg-white dark:focus:bg-slate-800 focus:border-rose-400 dark:focus:border-rose-400 focus:ring-[6px] focus:ring-rose-500/15 transition-all duration-300 outline-none shadow-sm" 
              />
            </div>
            <div>
              <label className="block text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">Email Address</label>
              <input 
                type="email" 
                placeholder="hello@example.com" 
                required 
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full border-2 border-slate-200 dark:border-slate-700/80 rounded-2xl px-5 py-4 text-base font-medium bg-slate-50/50 dark:bg-slate-800/80 text-slate-900 dark:text-white placeholder-slate-400/80 hover:border-slate-300 dark:hover:border-slate-600 focus:bg-white dark:focus:bg-slate-800 focus:border-rose-400 dark:focus:border-rose-400 focus:ring-[6px] focus:ring-rose-500/15 transition-all duration-300 outline-none shadow-sm" 
              />
            </div>
          </div>
          
          <div className="mb-6">
            <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2 text-center">Payment Amount</p>
            <div className="text-center p-4 bg-emerald-50 dark:bg-emerald-900/10 rounded-2xl border border-emerald-100 dark:border-emerald-800/30">
              <p className="text-3xl font-extrabold text-emerald-600 dark:text-emerald-400">{isFree ? 'Free' : `₹${selectedTemplate.price}`}</p>
              {!isFree && <p className="text-xs text-rose-600 dark:text-rose-400 mt-1">Product price (one-time fee)</p>}
            </div>
          </div>
          
          <button 
            onClick={handlePayment}
            disabled={isLoading}
            className="w-full bg-rose-500 hover:bg-rose-600 text-white py-4 rounded-full font-bold text-sm btn-hover-scale shadow-lg shadow-rose-500/30 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed transition-all"
          >
            {isLoading ? (
              <><Loader2 className="w-4 h-4 animate-spin" /> Processing...</>
            ) : isFree ? (
              <><Gift className="w-4 h-4" /> Get for Free</>
            ) : (
              <><Lock className="w-4 h-4" /> Pay Securely</>
            )}
          </button>
          
          <p className="text-center text-[10px] text-slate-400 mt-3.5">🔒 Bank-grade 256-bit secure checkout.</p>
        </motion.div>
      )}

      {modalState === 'payment' && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative bg-white/80 dark:bg-slate-900/80 backdrop-blur-2xl border border-white/50 rounded-[2.5rem] shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1),inset_0_0_0_1px_rgba(255,255,255,0.4)] max-w-4xl w-full p-6 sm:p-12 z-10 max-h-[90vh] overflow-y-auto custom-scrollbar"
        >
          <button onClick={onClose} className="absolute top-5 right-5 z-20 text-slate-400 hover:text-slate-700 text-xl bg-white/80 dark:bg-slate-900/80 backdrop-blur-md rounded-full w-10 h-10 flex items-center justify-center shadow-sm border border-slate-200/50 transition-colors">
            <X className="w-5 h-5" />
          </button>
          
          {isFree ? (
            <div className="text-center py-10 pb-6 mb-2">
              <div className="w-24 h-24 bg-emerald-100 dark:bg-emerald-900/40 text-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="w-12 h-12" />
              </div>
              <h3 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white mb-4">Success!</h3>
              <p className="text-lg text-slate-600 dark:text-slate-300 max-w-md mx-auto">
                Your template will be sent to <span className="font-bold text-slate-800 dark:text-white">{formData.email}</span>.
              </p>
            </div>
          ) : (
            <>
              <div className="text-center mb-10">
                <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white mb-3">Checkout</h3>
                <p className="text-sm font-medium text-slate-500 dark:text-slate-400 max-w-sm mx-auto">Scan the secure QR code using any UPI app to finalize your purchase.</p>
              </div>

              <div className="flex flex-col md:flex-row gap-8 lg:gap-10 mb-8">
                {/* Order Summary Section */}
                <div className="flex-1 bg-white/40 dark:bg-slate-900/40 backdrop-blur-md rounded-[2rem] p-6 sm:p-8 border border-white/60 shadow-lg ring-1 ring-slate-900/5 flex flex-col">
                  <h4 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-6">Order Summary</h4>
                  
                  <div className="flex items-center gap-4 mb-8">
                    <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden bg-white dark:bg-slate-900 shadow-sm border border-slate-100 dark:border-slate-800 flex-shrink-0">
                      {selectedTemplate.images && selectedTemplate.images[0] ? (
                        <img src={selectedTemplate.images[0]} alt={selectedTemplate.title} className="w-full h-full object-contain p-2" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-2xl bg-slate-100">{selectedTemplate.icon}</div>
                      )}
                    </div>
                    <div className="flex-1">
                      <span className="inline-flex items-center gap-1.5 bg-rose-50 text-rose-600 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-widest mb-2">
                        Premium Template
                      </span>
                      <h5 className="font-bold text-slate-900 dark:text-white text-lg leading-tight mb-1">{selectedTemplate.title}</h5>
                      <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2">{selectedTemplate.description}</p>
                    </div>
                  </div>
                  
                  <div className="border-t border-slate-200/60 pt-4 mt-auto space-y-3">
                    <div className="flex justify-between items-center text-sm text-slate-600 dark:text-slate-300">
                      <span>Regular Price</span>
                      <span className="line-through">₹{Math.round(Number(selectedTemplate.price) * 1.5)}</span>
                    </div>
                    <div className="flex justify-between items-center text-sm font-medium text-emerald-600">
                      <span>Instant Discount</span>
                      <span>-₹{Math.round(Number(selectedTemplate.price) * 1.5) - Number(selectedTemplate.price)}</span>
                    </div>
                    <div className="flex justify-between items-center text-xs text-slate-500 dark:text-slate-400 border-t border-dashed border-slate-200/80 pt-3">
                      <span>Delivery to {formData.email || 'your email'}</span>
                      <span className="text-emerald-600 font-bold">Free</span>
                    </div>
                  </div>
                  
                  <div className="border-t border-slate-200 dark:border-slate-700 pt-4 mt-4 flex justify-between items-end">
                    <span className="text-sm font-bold text-slate-900 dark:text-white">Total Price</span>
                    <span className="text-3xl font-extrabold text-emerald-600">₹{selectedTemplate.price}</span>
                  </div>
                </div>

                {/* QR Payment Section */}
                <div className="flex-1 bg-white/60 dark:bg-slate-900/60 backdrop-blur-md rounded-[2rem] p-6 sm:p-8 flex flex-col items-center justify-center border border-white/60 shadow-xl relative overflow-hidden ring-1 ring-slate-900/5">
                   {/* Background ambient light */}
                   <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-rose-400/20 rounded-full blur-3xl z-0"></div>

                   <div className="bg-white dark:bg-slate-900 p-4 rounded-3xl shadow-lg border border-slate-100/80 mb-6 z-10 relative group">
                      <div className="absolute inset-0 bg-gradient-to-tr from-rose-500/10 to-[#8134af]/10 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
                      <img src="https://i.postimg.cc/hv3vLNr5/qr.jpg" alt="Payment QR Code" className="w-48 h-48 sm:w-56 sm:h-56 object-contain relative z-10 drop-shadow-sm rounded-xl" />
                   </div>
                   
                   <div className="flex flex-col items-center z-10 w-full max-w-[260px]">
                      <p className="text-sm font-bold text-slate-700 tracking-wide mb-1">Scan and Pay <span className="text-emerald-600">₹{selectedTemplate.price}</span></p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mb-6 text-center">Open your preferred UPI app (GPay, PhonePe, Paytm) and scan.</p>
                      
                      <div className="bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm px-5 py-3 rounded-2xl border border-rose-100/60 shadow-sm flex items-center justify-between gap-4 w-full">
                        <div className="flex items-center gap-3">
                           <Clock className="w-5 h-5 text-rose-500"/>
                           <div className="flex flex-col">
                              <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest leading-none mb-1">Expires In</span>
                              <span className="text-lg font-mono font-bold text-rose-600 leading-none">{formatTime(timeLeft)}</span>
                           </div>
                        </div>
                      </div>
                   </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
                <div className="bg-emerald-50/80 backdrop-blur-sm text-emerald-700 text-sm p-5 rounded-2xl border border-emerald-200/50 flex items-start gap-4">
                  <CheckCircle2 className="w-6 h-6 flex-shrink-0 mt-0.5 text-emerald-500" />
                  <div>
                    <p className="font-bold text-slate-800 dark:text-slate-100 mb-1">Instant Delivery</p>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">Your template order details will be sent to your email instantly after payment confirmation.</p>
                  </div>
                </div>

                <div className="bg-slate-50/80 dark:bg-slate-800/80 backdrop-blur-sm p-5 rounded-2xl border border-slate-200/50 flex flex-col justify-center h-full">
                  <p className="text-xs font-bold text-slate-700 mb-3 text-center">Need Support?</p>
                  <div className="flex flex-wrap items-center justify-center gap-3">
                    <a href="https://wa.me/919530339508" target="_blank" rel="noreferrer" className="flex items-center gap-2 bg-[#25D366] text-white px-4 py-2.5 rounded-xl text-xs font-bold hover:bg-[#20b955] transition-colors"><MessageCircle className="w-4 h-4"/> WhatsApp</a>
                    <a href="https://www.instagram.com/blushwish.in/" target="_blank" rel="noreferrer" className="flex items-center gap-2 bg-gradient-to-r from-[#f58529] via-[#dd2a7b] to-[#8134af] text-white px-4 py-2.5 rounded-xl text-xs font-bold hover:opacity-90 transition-opacity"><Instagram className="w-4 h-4"/> Instagram</a>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-200/50 flex justify-center items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                <Lock className="w-4 h-4 text-emerald-500" /> <span className="font-medium">100% Secure & Encrypted Checkout</span>
              </div>
            </>
          )}
        </motion.div>
      )}
    </div>
  );
}
