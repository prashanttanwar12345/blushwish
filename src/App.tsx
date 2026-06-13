/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { TrustStrip } from './components/TrustStrip';
import { Templates } from './components/Templates';
import { VipPass } from './components/VipPass';
import { HowItWorks } from './components/HowItWorks';
import { Privacy } from './components/Privacy';
import { FAQ } from './components/FAQ';
import { Footer } from './components/Footer';
import { Modals } from './components/Modals';
import { ThemeToggle } from './components/ThemeToggle';
import { TEMPLATES as FALLBACK_TEMPLATES } from './data';
import { Template, ModalState } from './types';
import { MessageCircle, Instagram, Loader2 } from 'lucide-react';
import { AnimatePresence } from 'motion/react';

const API_URL = "https://script.google.com/macros/s/AKfycbzZQk9QZamjOB9qarn_BzJ2fIH86fPkG4tozF2N4-Yp-o51R_L6J8GP-krL8AEylqs/exec";

export default function App() {
  const [modalState, setModalState] = useState<ModalState>(null);
  const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(null);
  const [templates, setTemplates] = useState<Template[]>([]);
  const [isLoadingTemplates, setIsLoadingTemplates] = useState(true);

  useEffect(() => {
    const fetchTemplates = async () => {
      try {
        const response = await fetch(API_URL);
        const data = await response.json();
        
        let templatesData = data;
        
        if (data && !Array.isArray(data) && data.products) { // Support dynamic format with promo codes
          templatesData = data.products;
        }

        if (Array.isArray(templatesData) && templatesData.length > 0) {
          const mappedTemplates = templatesData.map((item: any, index: number) => ({
            id: item.ID || `tpl_${index}`,
            title: item.Title || 'Untitled Template',
            description: item.Description || '',
            icon: item.Category === 'Birthday' ? '🎂' : item.Category === 'Love' ? '💝' : '✨',
            price: item.Price?.toString() || '0',
            images: item.Image_URL ? [item.Image_URL] : ['https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&q=80&w=400'],
            demoUrl: item.Demo_URL || '#',
            category: item.Category || 'Other',
          }));
          setTemplates(mappedTemplates);
          
          const params = new URLSearchParams(window.location.search);
          const sharedId = params.get('template');
          if (sharedId) {
            const sharedTemplate = mappedTemplates.find((t: Template) => t.id.toString() === sharedId);
            if (sharedTemplate) {
              setSelectedTemplate(sharedTemplate);
              setModalState('detail');
            }
          }
        } else {
          setTemplates(FALLBACK_TEMPLATES);
        }
      } catch (error) {
        console.error("Failed to load templates from Google Sheets", error);
        setTemplates(FALLBACK_TEMPLATES);
      } finally {
        setIsLoadingTemplates(false);
      }
    };

    fetchTemplates();
  }, []);

  const handleSelectTemplate = (template: Template) => {
    setSelectedTemplate(template);
    setModalState('detail');
    // Save to localStorage as per original logic
    localStorage.setItem('selectedTemplate', JSON.stringify(template));
  };

  return (
    <div className="flex flex-col min-h-screen bg-stone-50 overflow-x-hidden">
      <Navbar />
      
      <main className="flex-grow">
        <Hero />
        {isLoadingTemplates ? (
          <div className="py-24 flex justify-center items-center">
            <Loader2 className="w-8 h-8 animate-spin text-rose-500" />
            <span className="ml-3 text-slate-500">Loading templates...</span>
          </div>
        ) : (
          <Templates 
            templates={templates} 
            onSelectTemplate={handleSelectTemplate} 
          />
        )}
        <VipPass onSelect={() => {
          setSelectedTemplate({
            id: 'vip_bundle',
            title: 'VIP All-Access Bundle',
            description: 'Unlock every premium template + lifetime updates with one simple payment. No watermarks, absolute freedom.',
            icon: '👑',
            price: '399',
            images: [],
            demoUrl: '#'
          });
          setModalState('checkout');
        }} />
        <HowItWorks />
        <Privacy />
        <FAQ />
      </main>

      <Footer />
      <TrustStrip />
      
      <ThemeToggle />

      {/* Floating Action Buttons */}
      <a 
        href="https://www.instagram.com/blushwish.in/" 
        target="_blank" 
        rel="noopener noreferrer" 
        className="fixed bottom-[84px] right-5 z-40 w-[52px] h-[52px] rounded-full flex items-center justify-center text-white shadow-[0_8px_24px_rgba(137,70,193,0.3)] hover:scale-105 hover:shadow-[0_12px_30px_rgba(137,70,193,0.5)] transition-all duration-300 bg-[radial-gradient(circle_at_30%_30%,#f58529,#dd2a7b_45%,#8134af_70%,#515bd4_100%)]"
        title="Visit Instagram"
      >
        <Instagram className="w-6 h-6" />
      </a>
      
      <a 
        href="https://wa.me/919530339508" 
        target="_blank" 
        rel="noopener noreferrer" 
        className="fixed bottom-5 right-5 z-40 w-[52px] h-[52px] rounded-full flex items-center justify-center text-white shadow-[0_8px_24px_rgba(37,211,102,0.3)] hover:scale-105 hover:bg-[#20b955] transition-all duration-300 bg-[#25D366] whatsapp-float"
        title="Chat on WhatsApp"
      >
        <MessageCircle className="w-6 h-6" />
      </a>

      <AnimatePresence>
        {modalState && (
          <Modals 
            modalState={modalState}
            selectedTemplate={selectedTemplate}
            onClose={() => setModalState(null)}
            onProceedToCheckout={() => setModalState('checkout')}
            onProceedToPayment={() => setModalState('payment')}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
