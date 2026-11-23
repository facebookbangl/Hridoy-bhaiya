import React, { useState, useEffect } from 'react';
import { formatWhatsAppUrl } from '../utils/whatsapp';

interface FloatingWhatsAppProps {
  whatsappNumber: string;
}

export const FloatingWhatsApp: React.FC<FloatingWhatsAppProps> = ({ whatsappNumber }) => {
  const [isVisible, setIsVisible] = useState(false);
  const url = formatWhatsAppUrl(whatsappNumber, 'হ্যালো ZERO POINT FF, আমি একটি ফ্রি ফায়ার আইডি কিনতে চাই।');

  useEffect(() => {
    let timerId: ReturnType<typeof setTimeout> | undefined;

    const triggerEntrance = () => {
      timerId = setTimeout(() => {
        setIsVisible(true);
      }, 350);
    };

    if (document.readyState === 'complete') {
      triggerEntrance();
    } else {
      const handleLoad = () => {
        triggerEntrance();
      };
      window.addEventListener('load', handleLoad, { once: true });
      const fallbackTimer = setTimeout(() => {
        setIsVisible(true);
      }, 1000);

      return () => {
        window.removeEventListener('load', handleLoad);
        clearTimeout(fallbackTimer);
        if (timerId) clearTimeout(timerId);
      };
    }

    return () => {
      if (timerId) clearTimeout(timerId);
    };
  }, []);

  return (
    <aside
      aria-label="WhatsApp Helpline"
      style={{
        transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
      }}
      className={`fixed bottom-3 right-3 sm:bottom-4 sm:right-4 z-40 transition-all duration-700 ${
        isVisible
          ? 'translate-x-0 translate-y-0 opacity-100 scale-100 pointer-events-auto'
          : 'translate-x-12 translate-y-12 opacity-0 scale-90 pointer-events-none'
      }`}
    >
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp Helpline"
        title="সরাসরি অফিসিয়াল হোয়াটসঅ্যাপে যোগাযোগ করুন"
        className="group relative flex items-center gap-1.5 px-2.5 py-1.5 sm:px-3 sm:py-1.5 rounded-full bg-gradient-to-r from-[#128c7e]/95 via-[#20ba5a]/95 to-[#25d366]/95 backdrop-blur-md text-white shadow-[0_4px_18px_rgba(37,211,102,0.45),inset_0_1px_1px_rgba(255,255,255,0.3)] hover:shadow-[0_0_24px_rgba(37,211,102,0.8)] hover:scale-105 active:scale-95 transition-all duration-200 border border-white/40 select-none cursor-pointer touch-manipulation"
      >
        {/* Glow backdrop */}
        <span className="absolute -inset-0.5 rounded-full bg-[#25d366] opacity-25 blur-sm group-hover:opacity-60 transition-opacity pointer-events-none" />

        {/* WhatsApp Reference Logo Container */}
        <div className="relative z-10 flex items-center justify-center shrink-0">
          <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full overflow-hidden bg-white shadow-[0_1px_4px_rgba(0,0,0,0.25)] p-0.5 flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
            <img
              src="/assets/aistudio/images_1d3fa6a5.png"
              alt="WhatsApp"
              className="w-full h-full object-contain"
              loading="eager"
            />
          </div>
          <span className="absolute -top-0.5 -right-0.5 flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-200 opacity-80" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-300 border border-white" />
          </span>
        </div>

        {/* Text Details */}
        <span className="relative z-10 whitespace-nowrap font-bold tracking-wide text-[11px] sm:text-xs leading-tight text-white drop-shadow-sm pr-0.5">
          WhatsApp হেল্পলাইন
        </span>
      </a>
    </aside>
  );
};
