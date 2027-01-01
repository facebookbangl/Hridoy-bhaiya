import React, { useState, useEffect, useCallback, useRef } from 'react';
import { X, Minus, Sparkles, ArrowRight } from 'lucide-react';
import { safeGetItem, safeSetItem } from '../utils/safeStorage';

interface NewYearPopupProps {
  onViewOffers: () => void;
}

const DISMISS_STORAGE_KEY = 'zp_ny2027_popup_dismissed';
const OPEN_DELAY_MS = 2500;
const AUTO_HIDE_MS = 9000;

export const NewYearPopup: React.FC<NewYearPopupProps> = ({ onViewOffers }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [progress, setProgress] = useState(100);

  const autoHideTimerRef = useRef<number | null>(null);
  const progressTimerRef = useRef<number | null>(null);

  const clearTimers = useCallback(() => {
    if (autoHideTimerRef.current) {
      window.clearTimeout(autoHideTimerRef.current);
      autoHideTimerRef.current = null;
    }
    if (progressTimerRef.current) {
      window.clearInterval(progressTimerRef.current);
      progressTimerRef.current = null;
    }
  }, []);

  const dismissForever = useCallback(() => {
    clearTimers();
    safeSetItem(DISMISS_STORAGE_KEY, 'true');
    setIsVisible(false);
    setIsMinimized(false);
  }, [clearTimers]);

  // Show once after 2.5 seconds if the visitor hasn't dismissed it before
  useEffect(() => {
    if (safeGetItem(DISMISS_STORAGE_KEY) === 'true') {
      return;
    }

    const openTimer = window.setTimeout(() => {
      setIsVisible(true);
    }, OPEN_DELAY_MS);

    return () => {
      window.clearTimeout(openTimer);
    };
  }, []);

  // Auto-hide after 9 seconds when open and not minimized
  useEffect(() => {
    clearTimers();
    if (!isVisible || isMinimized) return;

    const startedAt = Date.now();
    setProgress(100);

    progressTimerRef.current = window.setInterval(() => {
      const elapsed = Date.now() - startedAt;
      const remainingPct = Math.max(0, 100 - (elapsed / AUTO_HIDE_MS) * 100);
      setProgress(remainingPct);
    }, 100);

    autoHideTimerRef.current = window.setTimeout(() => {
      setIsVisible(false);
      setIsMinimized(false);
      clearTimers();
    }, AUTO_HIDE_MS);

    return clearTimers;
  }, [isVisible, isMinimized, clearTimers]);

  const handleMinimize = () => {
    clearTimers();
    setIsMinimized(true);
  };

  const handleRestore = () => {
    setIsMinimized(false);
  };

  const handleViewOffers = () => {
    dismissForever();
    onViewOffers();
  };

  if (!isVisible) return null;

  // Compact minimized pill anchored bottom-left so it doesn't overlap WhatsApp/AI buttons
  if (isMinimized) {
    return (
      <div className="fixed bottom-4 left-3.5 z-50 flex items-center gap-1.5 rounded-2xl bg-[#1a0d26]/90 backdrop-blur-md border border-amber-400/45 shadow-[0_8px_28px_rgba(0,0,0,0.65)] px-3 py-2 text-white zp-ny-pop">
        <button
          type="button"
          onClick={handleRestore}
          className="flex items-center gap-1.5 text-xs font-bold text-amber-200 hover:text-white transition-colors cursor-pointer"
          aria-label="New Year 2027 অফার খুলুন"
        >
          <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0" />
          <span>New Year 2027 অফার</span>
        </button>
        <button
          type="button"
          onClick={dismissForever}
          className="ml-1 w-5 h-5 rounded-full bg-white/10 hover:bg-white/20 text-zinc-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
          aria-label="বন্ধ করুন"
          title="বন্ধ করুন"
        >
          <X className="w-3 h-3" />
        </button>
      </div>
    );
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-[3px]"
      onClick={dismissForever}
      role="dialog"
      aria-modal="true"
      aria-labelledby="ny2027-popup-title"
    >
      <div
        className="relative w-full max-w-[360px] rounded-3xl overflow-hidden bg-gradient-to-b from-[#231036]/95 via-[#160a24]/95 to-[#12071d]/95 backdrop-blur-xl border border-amber-300/35 shadow-[0_20px_60px_rgba(0,0,0,0.85),0_0_40px_rgba(255,42,133,0.18)] text-white zp-ny-pop"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Celebratory Accent Hairline */}
        <div className="h-1 w-full bg-gradient-to-r from-amber-400 via-[#ff2a85] to-purple-500" />

        {/* Lightweight Decorative Sparkles (CSS only, zero heavy canvas) */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-11 left-5 text-sm zp-ny-float opacity-85"
        >
          ✨
        </span>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-14 right-6 text-xs zp-ny-float-delay opacity-75"
        >
          🎊
        </span>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-16 left-4 text-xs zp-ny-float-delay opacity-65"
        >
          ✨
        </span>

        {/* Top-Right Controls: Minimize & Close */}
        <div className="absolute top-3 right-3 z-20 flex items-center gap-1.5">
          <button
            type="button"
            onClick={handleMinimize}
            className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-zinc-200 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
            aria-label="মিনিমাইজ করুন"
            title="মিনিমাইজ"
          >
            <Minus className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={dismissForever}
            className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-zinc-200 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
            aria-label="বন্ধ করুন"
            title="বন্ধ করুন"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Popup Body */}
        <div className="relative z-10 px-6 pt-7 pb-5 text-center space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/15 border border-amber-300/35 text-amber-200 text-[11px] font-bold">
            <Sparkles className="w-3 h-3 text-amber-300 shrink-0" />
            <span>New Year Special Campaign</span>
          </div>

          <h2
            id="ny2027-popup-title"
            className="text-lg sm:text-xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-yellow-100 to-pink-200 leading-snug"
          >
            🎉 HAPPY NEW YEAR 2027 🎉
          </h2>

          <div className="space-y-1.5 text-[13px] text-zinc-200 leading-relaxed">
            <p className="font-semibold text-white">
              ZERO POINT FF-এর পক্ষ থেকে সবাইকে নতুন বছরের শুভেচ্ছা!
            </p>
            <p className="text-zinc-300">
              নতুন বছরের আনন্দে প্রতিটি Free Fire অ্যাকাউন্টে থাকছে বিশেষ ছাড়!
            </p>
          </div>

          <div className="py-2 px-3 rounded-xl bg-gradient-to-r from-[#ff2a85]/18 via-amber-500/15 to-[#ff2a85]/18 border border-[#ff2a85]/35 space-y-0.5">
            <p className="text-sm font-extrabold text-amber-200">
              🔥 Special Discount চলছে!
            </p>
            <p className="text-[11.5px] text-zinc-200">
              এখনই পছন্দের অ্যাকাউন্টটি কিনে ফেলুন বিশেষ অফারে।
            </p>
          </div>

          <button
            type="button"
            onClick={handleViewOffers}
            className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-[#E2136E] to-[#ff2a85] hover:from-[#c80f60] hover:to-[#e91e78] text-white font-bold text-sm flex items-center justify-center gap-2 shadow-[0_8px_22px_rgba(226,19,110,0.4)] active:scale-[0.98] transition-all cursor-pointer touch-manipulation"
          >
            <span>অফার দেখুন</span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </button>

          <p className="text-[11px] font-semibold text-zinc-400 pt-0.5">
            ZERO POINT FF ❤️
          </p>
        </div>

        {/* Auto-dismiss subtle progress bar */}
        <div className="h-1 w-full bg-white/10">
          <div
            className="h-full bg-gradient-to-r from-amber-400 to-[#ff2a85] transition-[width] duration-100 ease-linear"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
};
