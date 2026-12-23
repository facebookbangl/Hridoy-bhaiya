import React, { useState, useEffect, useRef } from 'react';
import {
  X,
  Copy,
  Check,
  MessageCircle,
  ShieldCheck,
  ArrowRight,
  Clock,
  AlertCircle,
  ExternalLink,
  ListChecks,
} from 'lucide-react';
import { Account, SiteSettings, Order } from '../types';
import { formatWhatsAppUrl, OFFICIAL_WHATSAPP_NUMBER } from '../utils/whatsapp';
import { trackPixelInitiateCheckout, trackPixelContact } from '../utils/metaPixel';
import { safeSessionGet } from '../utils/safeStorage';

interface CheckoutModalProps {
  account: Account | null;
  settings: SiteSettings;
  onClose: () => void;
  onOrderSuccess: (order: Order) => void;
  onShowToast: (msg: string) => void;
}

// Official-style SVG Logo for bKash Personal
const BKashLogo: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <rect width="100" height="100" rx="22" fill="#e2136e" />
    <path d="M52 18L24 52H48L44 82L76 46H52L56 18H52Z" fill="#fff" />
  </svg>
);

// Official-style SVG Logo for Nagad Personal
const NagadLogo: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <circle cx="50" cy="50" r="46" fill="#f7941d" />
    <path d="M50 18 C32 18 22 34 22 50 C22 68 35 82 50 82 C66 82 78 69 78 52 C78 39 70 29 59 26 L53 38 C60 40 65 45 65 53 C65 62 58 69 50 69 C41 69 35 61 35 50 C35 39 41 31 50 31 Z" fill="#fff" />
    <circle cx="56" cy="24" r="7" fill="#ec1c24" />
  </svg>
);

type PaymentStep = 'payment_form' | 'countdown' | 'redirecting';

function clampCountdown(val: unknown): number {
  const num = Math.round(Number(val));
  if (!Number.isFinite(num)) return 15;
  return Math.min(30, Math.max(10, num));
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  account,
  settings,
  onClose,
  onOrderSuccess,
  onShowToast,
}) => {
  const configuredCountdown = clampCountdown(settings.paymentCountdownSeconds);

  const [step, setStep] = useState<PaymentStep>('payment_form');
  const [selectedMethod, setSelectedMethod] = useState<'bKash' | 'Nagad'>('bKash');
  const [hasCopiedNumber, setHasCopiedNumber] = useState<boolean>(false);
  const [trxId, setTrxId] = useState<string>('');
  const [trxError, setTrxError] = useState<string | null>(null);
  const [secondsLeft, setSecondsLeft] = useState<number>(configuredCountdown);
  const [totalCountdown, setTotalCountdown] = useState<number>(configuredCountdown);
  const [redirectUrl, setRedirectUrl] = useState<string>('');
  const waAnchorRef = useRef<HTMLAnchorElement | null>(null);

  // YouTube Subscription Promotional Coupon System (Preserved)
  const [appliedCoupon] = useState<string | null>(() => {
    const active = safeSessionGet('zp_active_coupon');
    return active === 'YT100' ? 'YT100' : null;
  });

  // Track Meta Pixel InitiateCheckout event
  useEffect(() => {
    if (account) {
      trackPixelInitiateCheckout(account);
    }
  }, [account?.id]);

  // Countdown tick and automatic WhatsApp redirect on completion
  useEffect(() => {
    if (step !== 'countdown') return;

    if (secondsLeft <= 0) {
      setStep('redirecting');
      if (redirectUrl) {
        try {
          if (typeof window !== 'undefined' && window.self === window.top) {
            window.location.href = redirectUrl;
          } else if (waAnchorRef.current) {
            waAnchorRef.current.click();
          }
        } catch {
          // User can tap the fallback WhatsApp button right on screen
        }
      }
      return;
    }

    const timer = window.setTimeout(() => {
      setSecondsLeft((prev) => Math.max(0, prev - 1));
    }, 1000);

    return () => {
      window.clearTimeout(timer);
    };
  }, [step, secondsLeft, redirectUrl]);

  if (!account) return null;

  const discountAmount = appliedCoupon === 'YT100' ? 100 : 0;
  const finalPrice = Math.max(0, account.price - discountAmount);
  const bkashNumber = settings.bkash || '01312452160';
  const nagadNumber = settings.nagad || '01823371501';
  const isBkash = selectedMethod === 'bKash';
  const activeNumber = isBkash ? bkashNumber : nagadNumber;
  const activeLabelBn = isBkash ? 'bKash Personal' : 'নগদ পার্সোনাল (Nagad Personal)';
  const instructions =
    settings.paymentInstructions && settings.paymentInstructions.length > 0
      ? settings.paymentInstructions
      : [
          `পছন্দমতো অফিসিয়াল bKash Personal (${bkashNumber}) অথবা নগদ পার্সোনাল (${nagadNumber}) অপশন বেছে নিয়ে 'Copy Number' বাটনে চাপ দিয়ে নম্বরটি কপি করুন।`,
          "আপনার bKash বা নগদ (Nagad) অ্যাপ ওপেন করে অবশ্যই 'Send Money' অপশন ব্যবহার করে নির্ধারিত টাকা পাঠান। ⚠️ Cash Out করবেন না।",
          'পেমেন্ট সম্পন্ন হলে প্রাপ্ত Transaction ID (TrxID) ইনপুট বক্সে সঠিকভাবে লিখে সাবমিট করুন অথবা পেমেন্টের স্ক্রিনশট আমাদের পাঠান।',
          'টাইমার শেষ হওয়া পর্যন্ত অপেক্ষা করুন—স্বয়ংক্রিয়ভাবে WhatsApp ওপেন হবে।',
          'WhatsApp-এ অ্যাডমিনের যাচাইয়ের পরই অ্যাকাউন্ট হস্তান্তর করা হবে।',
        ];

  const handleSelectMethod = (method: 'bKash' | 'Nagad') => {
    setSelectedMethod(method);
    setHasCopiedNumber(false);
    setTrxError(null);
  };

  // Copy active Personal number to clipboard (with fallback for mobile WebViews)
  const handleCopyNumber = () => {
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        navigator.clipboard.writeText(activeNumber);
      } else {
        const el = document.createElement('textarea');
        el.value = activeNumber;
        el.setAttribute('readonly', '');
        el.style.position = 'fixed';
        el.style.opacity = '0';
        document.body.appendChild(el);
        el.select();
        document.execCommand('copy');
        document.body.removeChild(el);
      }
      setHasCopiedNumber(true);
      onShowToast(`${activeLabelBn} নম্বর (${activeNumber}) কপি করা হয়েছে!`);
    } catch {
      setHasCopiedNumber(true);
      onShowToast(`${activeLabelBn} নম্বর: ${activeNumber}`);
    }
  };

  // Submit mandatory Transaction ID (Saves as Pending — NEVER auto-approved)
  const handleSubmitTrx = (e: React.FormEvent) => {
    e.preventDefault();
    setTrxError(null);

    const cleanTrxId = trxId.trim().toUpperCase();
    if (!cleanTrxId) {
      const msg = `অনুগ্রহ করে আপনার ${selectedMethod === 'bKash' ? 'bKash' : 'নগদ (Nagad)'} Transaction ID (TrxID) লিখুন।`;
      setTrxError(msg);
      onShowToast(msg);
      return;
    }

    if (cleanTrxId.length < 4 || !/^[A-Z0-9_-]+$/.test(cleanTrxId)) {
      const msg = 'সঠিক Transaction ID লিখুন (কমপক্ষে ৪ অক্ষরের ইংরেজি বর্ণ বা সংখ্যা)।';
      setTrxError(msg);
      onShowToast(msg);
      return;
    }

    // Save order with strictly Pending status (Admin manual verification required)
    const newOrder: Order = {
      id: `order_${Date.now()}`,
      type: 'id_purchase',
      accountId: account.id,
      accountCode: account.code,
      price: finalPrice,
      customerName: 'Customer',
      senderNumber: '',
      method: selectedMethod,
      trxId: cleanTrxId,
      status: 'Pending',
      timestamp: new Date().toLocaleString('bn-BD'),
      couponCode: appliedCoupon || undefined,
      discountAmount: discountAmount > 0 ? discountAmount : undefined,
    };

    onOrderSuccess(newOrder);
    trackPixelContact(`Order Inquiry TrxID (${selectedMethod}): ${account.code}`);

    // General WhatsApp contact & verification inquiry message (NO automatic Payment Success / Approved claims)
    const formattedMessage = `আসসালামু আলাইকুম ZERO POINT FF,

আমি একটি অর্ডার রিকোয়েস্ট ও Transaction ID সাবমিট করেছি। অনুগ্রহ করে তথ্যগুলো যাচাই করে পরবর্তী নির্দেশনা দিন।

অ্যাকাউন্ট কোড: ${account.code}
নির্ধারিত মূল্য: ${finalPrice} ৳
পেমেন্ট মাধ্যম: ${isBkash ? 'bKash Personal (Send Money)' : 'নগদ পার্সোনাল (Send Money)'}
পেমেন্ট নম্বর: ${activeNumber}
Transaction ID: ${cleanTrxId}
স্ট্যাটাস: Pending (যাচাইয়ের অপেক্ষায়)

প্রয়োজনে আমি পেমেন্টের স্ক্রিনশটও পাঠিয়ে দেব। ধন্যবাদ।`;

    const targetWaNumber = settings.whatsappNumber || OFFICIAL_WHATSAPP_NUMBER;
    const waUrl = formatWhatsAppUrl(targetWaNumber, formattedMessage);
    setRedirectUrl(waUrl);

    const duration = clampCountdown(settings.paymentCountdownSeconds);
    setTotalCountdown(duration);
    setSecondsLeft(duration);
    setStep('countdown');
  };

  const progressPercent =
    totalCountdown > 0
      ? Math.min(100, Math.max(0, Math.round(((totalCountdown - secondsLeft) / totalCountdown) * 100)))
      : 100;

  return (
    <>
      {/* TOP-OF-SCREEN COUNTDOWN TIMER BANNER (Visible right at the top when countdown is active) */}
      {(step === 'countdown' || step === 'redirecting') && (
        <div
          role="status"
          aria-live="polite"
          className="fixed top-2.5 inset-x-2.5 sm:inset-x-auto sm:left-1/2 sm:-translate-x-1/2 sm:w-full sm:max-w-md z-[80] rounded-2xl bg-[#13081c] border border-[#e2136e]/65 shadow-[0_12px_36px_rgba(0,0,0,0.85)] p-3 sm:p-3.5 text-white"
        >
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-10 h-10 rounded-xl bg-[#e2136e]/20 border border-[#e2136e]/50 flex items-center justify-center shrink-0">
                {step === 'countdown' ? (
                  <span className="font-mono font-black text-base text-[#ff4d94] tabular-nums">
                    {secondsLeft}s
                  </span>
                ) : (
                  <MessageCircle className="w-5 h-5 text-[#25D366]" />
                )}
              </div>
              <div className="min-w-0">
                <div className="text-xs font-bold text-white truncate">
                  {step === 'countdown'
                    ? `WhatsApp-এ যাওয়ার জন্য অপেক্ষা করুন (${secondsLeft} সেকেন্ড)`
                    : 'WhatsApp লিংক প্রস্তুত!'}
                </div>
                <div className="text-[11px] text-zinc-300 truncate">
                  TrxID: <span className="font-mono font-bold text-amber-300">{trxId.trim().toUpperCase()}</span> · স্ট্যাটাস: Pending
                </div>
              </div>
            </div>

            <span className="px-2 py-0.5 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-300 text-[10px] font-bold shrink-0">
              Pending
            </span>
          </div>

          <div className="mt-2 h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#e2136e] via-pink-400 to-[#25D366] transition-all duration-700"
              style={{ width: `${step === 'redirecting' ? 100 : progressPercent}%` }}
            />
          </div>
        </div>
      )}

      {/* MAIN CHECKOUT MODAL */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
        <div
          className="w-full max-w-lg max-h-[92dvh] overflow-y-auto rounded-3xl relative border border-[#e2136e]/40 shadow-[0_25px_60px_rgba(0,0,0,0.95),0_0_30px_rgba(226,19,110,0.22)] bg-[#0c0612] text-white"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Top Gradient Band */}
          <div className="h-1.5 w-full bg-gradient-to-r from-[#e2136e] via-pink-500 to-[#f7941d]" />

          {/* Modal Top Bar */}
          <div className="flex items-center justify-between px-4 sm:px-5 pt-4 pb-3 border-b border-white/10 bg-black/40">
            <div className="flex items-center gap-2">
              <span className={`w-2 h-2 rounded-full ${isBkash ? 'bg-[#e2136e]' : 'bg-[#f7941d]'}`} />
              <span className="font-extrabold text-sm tracking-wide text-white">
                ZERO POINT <span className="text-[#ff2a85]">FF</span>
              </span>
              <span className="text-[10px] text-pink-200/90">· bKash ও নগদ পার্সোনাল</span>
            </div>

            {step === 'payment_form' && (
              <button
                type="button"
                onClick={onClose}
                className="p-1.5 rounded-full bg-white/5 hover:bg-white/15 text-zinc-400 hover:text-white transition-colors cursor-pointer"
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Account Brief Header */}
          <div className="px-4 sm:px-5 py-3 bg-gradient-to-b from-white/[0.04] to-transparent border-b border-white/5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <img
                src={account.image}
                alt={account.title}
                className="w-11 h-11 rounded-xl object-cover border border-white/15 shadow-sm shrink-0"
              />
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="text-xs font-mono font-black text-[#ff2a85] tracking-wider">
                    {account.code}
                  </span>
                  <span className="text-[10px] bg-white/10 text-zinc-300 px-1.5 py-0.2 rounded font-mono">
                    Lv.{account.level}
                  </span>
                </div>
                <h4 className="text-xs font-semibold text-zinc-200 line-clamp-1">{account.title}</h4>
              </div>
            </div>

            <div className="text-right shrink-0">
              <span className="text-[10px] text-zinc-400 block font-medium">নির্ধারিত মূল্য</span>
              <div className="text-base sm:text-lg font-black text-white tabular-nums">
                {finalPrice.toLocaleString('bn-BD')}
                <span className="text-xs ml-1 font-bold text-[#ff4d94]">৳</span>
              </div>
              {appliedCoupon && (
                <span className="text-[9px] text-emerald-400 font-bold bg-emerald-500/10 px-1 py-0.2 rounded">
                  -১০০৳ ছাড়
                </span>
              )}
            </div>
          </div>

          {/* ============================================================== */}
          {/* STEP 1: bKash / Nagad Personal Send Money + Mandatory TrxID    */}
          {/* ============================================================== */}
          {step === 'payment_form' && (
            <form onSubmit={handleSubmitTrx} className="p-4 sm:p-5 space-y-4 animate-in fade-in duration-200">
              {/* Dual Payment Method Selector: bKash Personal & Nagad Personal */}
              <div className="space-y-2">
                <span className="text-[11px] font-bold text-zinc-300 block">
                  পেমেন্ট মাধ্যম নির্বাচন করুন (Send Money):
                </span>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => handleSelectMethod('bKash')}
                    className={`p-3 rounded-xl border text-left transition-all cursor-pointer flex items-center gap-2.5 touch-manipulation ${
                      isBkash
                        ? 'bg-[#e2136e]/20 border-[#e2136e] shadow-[0_0_16px_rgba(226,19,110,0.3)]'
                        : 'bg-white/[0.03] border-white/15 hover:border-[#e2136e]/50 opacity-80 hover:opacity-100'
                    }`}
                  >
                    <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center p-0.5 shrink-0">
                      <BKashLogo className="w-full h-full" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-white truncate">bKash Personal</div>
                      <div className="text-[10px] font-mono text-pink-200 truncate">{bkashNumber}</div>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleSelectMethod('Nagad')}
                    className={`p-3 rounded-xl border text-left transition-all cursor-pointer flex items-center gap-2.5 touch-manipulation ${
                      !isBkash
                        ? 'bg-[#f7941d]/20 border-[#f7941d] shadow-[0_0_16px_rgba(247,148,29,0.3)]'
                        : 'bg-white/[0.03] border-white/15 hover:border-[#f7941d]/50 opacity-80 hover:opacity-100'
                    }`}
                  >
                    <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center p-0.5 shrink-0">
                      <NagadLogo className="w-full h-full" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-white truncate">নগদ পার্সোনাল</div>
                      <div className="text-[10px] font-mono text-orange-200 truncate">{nagadNumber}</div>
                    </div>
                  </button>
                </div>
              </div>

              {/* Active Official Payment Method Card */}
              <div
                className={`rounded-2xl border p-4 space-y-3 transition-colors ${
                  isBkash
                    ? 'border-[#e2136e]/55 bg-gradient-to-b from-[#e2136e]/20 via-[#e2136e]/5 to-transparent'
                    : 'border-[#f7941d]/55 bg-gradient-to-b from-[#f7941d]/20 via-[#f7941d]/5 to-transparent'
                }`}
              >
                <div className="flex items-center justify-between pb-2.5 border-b border-white/10">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-xl bg-white flex items-center justify-center p-1 shrink-0 shadow">
                      {isBkash ? (
                        <BKashLogo className="w-full h-full" />
                      ) : (
                        <NagadLogo className="w-full h-full" />
                      )}
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-white">{activeLabelBn}</h3>
                      <p className={`text-[11px] ${isBkash ? 'text-pink-200' : 'text-orange-200'}`}>
                        পেমেন্ট মাধ্যম: Send Money
                      </p>
                    </div>
                  </div>

                  <span
                    className={`text-[10px] font-bold px-2.5 py-1 rounded-full text-white shadow-sm shrink-0 ${
                      isBkash ? 'bg-[#e2136e]' : 'bg-[#f7941d]'
                    }`}
                  >
                    Send Money
                  </span>
                </div>

                {/* Active Number + Copy Button */}
                <div className="p-3.5 rounded-xl bg-black/75 border border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <span className="text-[10px] text-zinc-400 block font-medium uppercase tracking-wider">
                      {isBkash ? 'bKash Personal নম্বর:' : 'নগদ পার্সোনাল নম্বর:'}
                    </span>
                    <span className="font-mono text-xl sm:text-2xl font-black tracking-widest text-white tabular-nums select-all block mt-0.5">
                      {activeNumber}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopyNumber}
                    className={`px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-colors cursor-pointer flex items-center justify-center gap-1.5 shrink-0 shadow-lg active:scale-95 touch-manipulation ${
                      hasCopiedNumber
                        ? 'bg-emerald-500 text-black'
                        : isBkash
                        ? 'bg-[#e2136e] hover:bg-[#c80e5f] text-white'
                        : 'bg-[#f7941d] hover:bg-[#dc7f11] text-white'
                    }`}
                  >
                    {hasCopiedNumber ? (
                      <>
                        <Check className="w-4 h-4 stroke-[3]" />
                        <span>কপি হয়েছে</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        <span>Copy Number</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Strict Send Money Only Warning */}
                <div className="p-2.5 rounded-xl bg-amber-500/15 border border-amber-400/40 text-amber-200 text-xs font-semibold flex items-start gap-2 leading-relaxed">
                  <AlertCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <span>অবশ্যই Send Money করবেন। Cash Out করবেন না।</span>
                </div>

                <div className="text-[11px] text-zinc-200 flex items-start gap-2 leading-relaxed">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>
                    পেমেন্ট সম্পন্ন হলে <strong className="text-white">Transaction ID</strong> নিচের বক্সে দিন অথবা{' '}
                    <strong className="text-white">পেমেন্টের স্ক্রিনশট</strong> আমাদের WhatsApp-এ পাঠাবেন।
                  </span>
                </div>
              </div>

              {/* Payment Instructions */}
              <div className="rounded-xl bg-white/[0.03] border border-white/10 p-3 space-y-1.5">
                <div className="flex items-center gap-1.5 text-[11px] font-bold text-zinc-200">
                  <ListChecks className="w-3.5 h-3.5 text-[#ff4d94]" />
                  <span>পেমেন্ট ও অর্ডার নির্দেশনা:</span>
                </div>
                <ol className="text-[11px] text-zinc-300 space-y-1 list-decimal list-inside leading-relaxed">
                  {instructions.map((stepText, idx) => (
                    <li key={idx}>{stepText}</li>
                  ))}
                </ol>
              </div>

              {/* Mandatory Transaction ID Input */}
              <div className="space-y-1.5">
                <label
                  htmlFor="bkash-trx-id-input"
                  className="text-xs font-bold text-white flex items-center justify-between"
                >
                  <span>
                    Transaction ID (TrxID) <span className="text-[#ff2a85]">* বাধ্যতামূলক</span>
                  </span>
                  <span className="text-[10px] text-zinc-400 font-normal">
                    {isBkash ? 'bKash' : 'Nagad'} SMS / History থেকে নিন
                  </span>
                </label>

                <input
                  id="bkash-trx-id-input"
                  type="text"
                  required
                  value={trxId}
                  onChange={(e) => {
                    setTrxId(e.target.value);
                    if (trxError) setTrxError(null);
                  }}
                  placeholder={isBkash ? 'যেমন: BKL8M9K2P1 বা 9M5K7P2Q' : 'যেমন: 73K92MA8 বা 9M5K7P2Q'}
                  className={`w-full px-4 py-3 rounded-xl bg-black/80 border text-white placeholder-zinc-500 text-sm font-mono uppercase tracking-widest focus:outline-none transition-all ${
                    trxError
                      ? 'border-red-500 ring-1 ring-red-500/60'
                      : trxId.trim()
                      ? isBkash
                        ? 'border-[#e2136e] ring-1 ring-[#e2136e]/60'
                        : 'border-[#f7941d] ring-1 ring-[#f7941d]/60'
                      : isBkash
                      ? 'border-white/20 focus:border-[#e2136e]'
                      : 'border-white/20 focus:border-[#f7941d]'
                  }`}
                />

                {trxError && (
                  <p className="text-xs text-red-400 flex items-center gap-1.5 pt-0.5">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{trxError}</span>
                  </p>
                )}

                <p className="text-[11px] text-zinc-400 leading-relaxed">
                  সাবমিট করার পর আপনার Transaction ID সংরক্ষণ হবে এবং {configuredCountdown} সেকেন্ডের টাইমার শেষে অ্যাডমিনের সাথে WhatsApp-এ যোগাযোগ হবে।
                </p>
              </div>

              {/* Submit Button */}
              <div className="pt-1 flex items-center gap-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 text-zinc-300 text-xs font-semibold transition-colors cursor-pointer"
                >
                  বাতিল
                </button>

                <button
                  type="submit"
                  disabled={!trxId.trim()}
                  className={`flex-1 py-3.5 px-4 rounded-xl font-bold text-sm text-white transition-colors flex items-center justify-center gap-2 shadow-lg touch-manipulation ${
                    trxId.trim()
                      ? isBkash
                        ? 'bg-[#e2136e] hover:bg-[#c80e5f] cursor-pointer active:scale-98'
                        : 'bg-[#f7941d] hover:bg-[#dc7f11] cursor-pointer active:scale-98'
                      : 'bg-zinc-800 text-zinc-500 cursor-not-allowed opacity-60'
                  }`}
                >
                  <span>Transaction ID সাবমিট করুন</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          )}

          {/* ============================================================== */}
          {/* STEP 2: COUNTDOWN TIMER SCREEN (Pending Verification — Wait)   */}
          {/* ============================================================== */}
          {step === 'countdown' && (
            <div className="p-6 sm:p-8 text-center space-y-5 animate-in fade-in duration-300">
              {/* Countdown Visual Ring */}
              <div className="relative w-24 h-24 mx-auto flex items-center justify-center">
                <div
                  className="absolute inset-0 rounded-full border-2 border-dashed border-[#e2136e] animate-spin"
                  style={{ animationDuration: '6s' }}
                />
                <div className="relative z-10 w-18 h-18 rounded-2xl bg-black border border-[#e2136e]/50 flex flex-col items-center justify-center shadow-[0_0_24px_rgba(226,19,110,0.3)]">
                  <span className="font-mono text-2xl font-black text-white tabular-nums leading-none">
                    {secondsLeft}
                  </span>
                  <span className="text-[10px] text-pink-300 font-semibold mt-0.5">সেকেন্ড</span>
                </div>
              </div>

              <div className="space-y-2">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-400/40 text-amber-300 text-xs font-bold">
                  <Clock className="w-3.5 h-3.5" />
                  <span>অর্ডার স্ট্যাটাস: Pending (যাচাইয়ের অপেক্ষায়)</span>
                </div>

                <h3 className="text-lg sm:text-xl font-black text-white">
                  অনুগ্রহ করে অপেক্ষা করুন...
                </h3>
                <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed max-w-sm mx-auto">
                  আপনার Transaction ID সংরক্ষণ করা হয়েছে।{' '}
                  <strong className="text-white">{secondsLeft} সেকেন্ড</strong> পর স্বয়ংক্রিয়ভাবে অ্যাডমিনের{' '}
                  <strong className="text-emerald-300">WhatsApp</strong>-এ নিয়ে যাওয়া হবে।
                </p>
              </div>

              {/* Progress Bar */}
              <div className="w-full max-w-xs mx-auto space-y-1.5">
                <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden p-0.5">
                  <div
                    className="h-full rounded-full transition-all duration-700 bg-gradient-to-r from-[#e2136e] to-[#25D366]"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
                <span className="text-[11px] text-zinc-400 block">
                  অ্যাডমিনের সাথে যোগাযোগ ও যাচাই সম্পন্ন হওয়ার পরই অ্যাকাউন্ট হস্তান্তর করা হবে।
                </span>
              </div>

              <div className="p-3 rounded-xl bg-white/[0.03] border border-white/10 text-xs text-zinc-300 max-w-sm mx-auto space-y-1">
                <div>
                  আইডি কোড: <strong className="text-white font-mono">{account.code}</strong> · মূল্য:{' '}
                  <strong className="text-white">{finalPrice} ৳</strong>
                </div>
                <div>
                  Transaction ID:{' '}
                  <strong className="text-amber-300 font-mono">{trxId.trim().toUpperCase()}</strong>
                </div>
              </div>

              {/* Hidden anchor for iframe-safe fallback trigger */}
              <a
                ref={waAnchorRef}
                href={redirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="sr-only"
                aria-hidden="true"
              >
                Open WhatsApp
              </a>
            </div>
          )}

          {/* ============================================================== */}
          {/* STEP 3: WHATSAPP REDIRECT SCREEN (Customer sends message self) */}
          {/* ============================================================== */}
          {step === 'redirecting' && (
            <div className="p-6 sm:p-8 text-center space-y-5 animate-in fade-in duration-300">
              <div className="relative w-20 h-20 mx-auto flex items-center justify-center">
                <div
                  className="absolute inset-0 rounded-full bg-emerald-500/20 animate-ping"
                  style={{ animationDuration: '2s' }}
                />
                <div className="relative z-10 w-16 h-16 rounded-3xl bg-[#25D366] text-white flex items-center justify-center shadow-[0_0_28px_rgba(37,211,102,0.55)]">
                  <MessageCircle className="w-8 h-8 fill-white" />
                </div>
              </div>

              <div className="space-y-2">
                <h3 className="text-lg sm:text-xl font-black text-white">
                  WhatsApp-এ যোগাযোগ করুন
                </h3>
                <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed max-w-sm mx-auto">
                  আপনার Transaction ID ও অর্ডারের তথ্য প্রস্তুত করা হয়েছে। WhatsApp ওপেন হলে নিজে{' '}
                  <strong className="text-white">Send</strong> বাটনে চাপুন এবং অ্যাডমিনের যাচাইয়ের জন্য অপেক্ষা করুন।
                </p>
              </div>

              <div className="pt-1 space-y-2.5 max-w-xs mx-auto">
                <a
                  href={redirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 px-4 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-[0_4px_20px_rgba(37,211,102,0.4)] transition-all cursor-pointer active:scale-98"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp-এ মেসেজ পাঠান</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>

                <button
                  type="button"
                  onClick={onClose}
                  className="w-full py-2.5 px-4 rounded-xl bg-white/5 hover:bg-white/10 text-zinc-300 text-xs font-semibold transition-colors cursor-pointer"
                >
                  বন্ধ করুন
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};
