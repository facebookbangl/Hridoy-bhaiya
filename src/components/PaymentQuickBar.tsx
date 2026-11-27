import React, { useState } from 'react';
import { Smartphone, ShieldCheck, Copy, Check } from 'lucide-react';
import { SiteSettings } from '../types';

interface PaymentQuickBarProps {
  settings: SiteSettings;
  onShowToast: (msg: string) => void;
  onNavigateToIds?: () => void;
}

export const PaymentQuickBar: React.FC<PaymentQuickBarProps> = React.memo(({ settings, onShowToast }) => {
  const [copied, setCopied] = useState(false);
  const bkashNumber = settings.bkash || '01312452160';

  const handleCopy = () => {
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        navigator.clipboard.writeText(bkashNumber);
      } else {
        const el = document.createElement('textarea');
        el.value = bkashNumber;
        el.setAttribute('readonly', '');
        el.style.position = 'fixed';
        el.style.opacity = '0';
        document.body.appendChild(el);
        el.select();
        document.execCommand('copy');
        document.body.removeChild(el);
      }
      setCopied(true);
      onShowToast(`bKash Personal নম্বর (${bkashNumber}) কপি করা হয়েছে!`);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      onShowToast(`bKash নম্বর: ${bkashNumber}`);
    }
  };

  return (
    <div id="payment-numbers-section" className="scroll-mt-20">
      <div className="glass-panel-glow p-3.5 sm:p-4 rounded-2xl relative overflow-hidden">
        {/* Glow accent */}
        <div className="absolute -top-10 -right-10 w-32 h-32 bg-[#e2136e]/20 rounded-full blur-2xl pointer-events-none" />

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#e2136e]/20 border border-[#e2136e]/40 flex items-center justify-center text-[#ff4d94] shrink-0">
              <Smartphone className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-white text-sm sm:text-base leading-tight">
                অফিসিয়াল পেমেন্ট মাধ্যম (শুধুমাত্র bKash Personal)
              </h3>
              <p className="text-[11px] text-[#d8b4d8] leading-tight mt-0.5">
                bKash অ্যাপ থেকে <strong className="text-white">Send Money</strong> করে Transaction ID সাবমিট করুন
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            {/* bKash Number + Copy Pill */}
            <div className="flex items-center gap-2.5 px-3 py-1.5 rounded-xl bg-black/50 border border-[#e2136e]/40">
              <div>
                <span className="text-[9px] font-bold text-pink-300 block leading-none uppercase tracking-wider">
                  bKash Personal · Send Money
                </span>
                <span className="font-mono text-sm font-black text-white tracking-wider tabular-nums">
                  {bkashNumber}
                </span>
              </div>
              <button
                type="button"
                onClick={handleCopy}
                className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold transition-all cursor-pointer flex items-center gap-1 shrink-0 active:scale-95 touch-manipulation ${
                  copied
                    ? 'bg-emerald-500 text-black'
                    : 'bg-[#e2136e] hover:bg-[#c20e5c] text-white shadow-sm'
                }`}
                aria-label="bKash নম্বর কপি করুন"
              >
                {copied ? (
                  <>
                    <Check className="w-3 h-3 stroke-[3]" />
                    <span>কপি হয়েছে</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl glass-badge-emerald text-emerald-300 text-[11px] font-semibold shrink-0 shadow-sm">
              <ShieldCheck className="w-3.5 h-3.5 shrink-0 text-emerald-400" />
              <span>অ্যাডমিন যাচাইয়ের পর ডেলিভারি</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
});
