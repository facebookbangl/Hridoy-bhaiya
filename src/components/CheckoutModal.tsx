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
  Smartphone,
  Hash,
  Info,
  Lock,
} from 'lucide-react';
import { Account, SiteSettings, Order } from '../types';
import { initialSiteSettings } from '../data/initialData';
import { formatWhatsAppUrl, OFFICIAL_WHATSAPP_NUMBER } from '../utils/whatsapp';
import { getNewYearPricing, formatBnAmount } from '../utils/newYearDiscount';
import { trackPixelInitiateCheckout, trackPixelContact } from '../utils/metaPixel';
import { safeSessionGet } from '../utils/safeStorage';

interface CheckoutModalProps {
  account: Account | null;
  settings: SiteSettings;
  onClose: () => void;
  onOrderSuccess: (order: Order) => void;
  onShowToast: (msg: string) => void;
}

type PaymentMethod = 'bKash' | 'Nagad';
type ModalStep = 'payment_form' | 'handoff';

// Strict 11-digit Bangladesh mobile number format (e.g., 017XXXXXXXX, 018XXXXXXXX, etc.)
const BD_PHONE_REGEX = /^01[3-9]\d{8}$/;
// bKash Personal single Send Money limit helper threshold
const BKASH_SINGLE_LIMIT = 30000;

function clampCountdown(val: unknown): number {
  const num = Math.round(Number(val));
  if (!Number.isFinite(num)) return 15;
  return Math.min(30, Math.max(10, num));
}

function formatBDT(amount: number): string {
  return `৳${Number(amount || 0).toLocaleString('en-US')}`;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  account,
  settings,
  onClose,
  onOrderSuccess,
  onShowToast,
}) => {
  const configuredCountdown = clampCountdown(settings.paymentCountdownSeconds);

  // =========================================================================
  // PRESERVED EXISTING CONFIG BINDINGS (NO numbers invented or modified here)
  // - bKash Personal number is read directly from `settings.bkash`
  //   with fallback to existing constant `initialSiteSettings.bkash`.
  // - Nagad Personal number is read directly from `settings.nagad`
  //   with fallback to existing constant `initialSiteSettings.nagad`.
  // - WhatsApp number is read directly from `settings.whatsappNumber`
  //   with fallback to existing constant `OFFICIAL_WHATSAPP_NUMBER`.
  // =========================================================================
  const existingBkashNumber = settings.bkash || initialSiteSettings.bkash;
  const existingNagadNumber = settings.nagad || initialSiteSettings.nagad;
  const existingWhatsAppNumber = settings.whatsappNumber || OFFICIAL_WHATSAPP_NUMBER;

  const [step, setStep] = useState<ModalStep>('payment_form');
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod>('bKash');
  const [splitMode, setSplitMode] = useState<boolean>(false);
  const [splitPreset, setSplitPreset] = useState<'equal' | 'cap25k'>('equal');
  const [copiedState, setCopiedState] = useState<boolean>(false);
  const [senderNumber, setSenderNumber] = useState<string>('');
  const [trxId, setTrxId] = useState<string>('');
  const [trxId2, setTrxId2] = useState<string>('');
  const [senderError, setSenderError] = useState<string | null>(null);
  const [trxError, setTrxError] = useState<string | null>(null);
  const [trxError2, setTrxError2] = useState<string | null>(null);

  // Handoff & countdown state
  const [secondsLeft, setSecondsLeft] = useState<number>(configuredCountdown);
  const [totalCountdown, setTotalCountdown] = useState<number>(configuredCountdown);
  const [redirectUrl, setRedirectUrl] = useState<string>('');
  const [submittedOrder, setSubmittedOrder] = useState<Order | null>(null);
  const [submittedSplit, setSubmittedSplit] = useState<{
    first: number;
    second: number;
    trx1: string;
    trx2: string;
  } | null>(null);
  const [autoRedirectDone, setAutoRedirectDone] = useState<boolean>(false);

  const waAnchorRef = useRef<HTMLAnchorElement | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  // Preserve existing YouTube Subscription promotional coupon (YT100)
  const [appliedCoupon] = useState<string | null>(() => {
    const active = safeSessionGet('zp_active_coupon');
    return active === 'YT100' ? 'YT100' : null;
  });

  // Reset form cleanly whenever a different account is opened
  useEffect(() => {
    if (!account) return;
    const accNyPricing = getNewYearPricing(account.price);
    const accCouponDiscount = appliedCoupon === 'YT100' ? 100 : 0;
    const accFinal = Math.max(0, accNyPricing.finalPrice - accCouponDiscount);
    setStep('payment_form');
    setSplitMode(accFinal > BKASH_SINGLE_LIMIT);
    setSplitPreset('equal');
    setCopiedState(false);
    setTrxId('');
    setTrxId2('');
    setSenderError(null);
    setTrxError(null);
    setTrxError2(null);
    setAutoRedirectDone(false);
    setSubmittedOrder(null);
    setSubmittedSplit(null);
    setRedirectUrl('');
    trackPixelInitiateCheckout(account);
  }, [account?.id, appliedCoupon]);

  // Lock body scroll & handle Escape key while modal is open
  useEffect(() => {
    if (!account) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && step === 'payment_form') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [account, step, onClose]);

  // Clear copy feedback timer on unmount
  useEffect(() => {
    return () => {
      if (copyTimerRef.current) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  // Countdown tick and iframe-safe automatic WhatsApp navigation on completion
  useEffect(() => {
    if (step !== 'handoff' || autoRedirectDone) return;

    if (secondsLeft <= 0) {
      setAutoRedirectDone(true);
      if (redirectUrl) {
        try {
          if (typeof window !== 'undefined' && window.self === window.top) {
            window.location.href = redirectUrl;
          } else if (waAnchorRef.current) {
            waAnchorRef.current.click();
          }
        } catch {
          // User can tap the visible "Open WhatsApp Now" link directly
        }
      }
      return;
    }

    const timer = window.setTimeout(() => {
      setSecondsLeft((prev) => Math.max(0, prev - 1));
    }, 1000);

    return () => window.clearTimeout(timer);
  }, [step, secondsLeft, redirectUrl, autoRedirectDone]);

  if (!account) return null;

  const nyPricing = getNewYearPricing(account.price);
  const couponDiscount = appliedCoupon === 'YT100' ? 100 : 0;
  const discountAmount = nyPricing.discountAmount + couponDiscount;
  const finalPrice = Math.max(0, nyPricing.finalPrice - couponDiscount);

  const isBkash = selectedMethod === 'bKash';
  const activeNumber = isBkash ? existingBkashNumber : existingNagadNumber;
  const activeMethodTitle = isBkash ? 'bKash Personal' : 'Nagad Personal';
  const activeMethodBn = isBkash ? 'বিকাশ পার্সোনাল (bKash Personal)' : 'নগদ পার্সোনাল (Nagad Personal)';
  const activeAccentHex = isBkash ? '#E2136E' : '#F7941D';

  // Split payment calculation for accounts priced above 30,000 BDT
  const needsSplitOption = finalPrice > BKASH_SINGLE_LIMIT;
  const isSplitActive = needsSplitOption && splitMode;
  const canUseCap25k = needsSplitOption && finalPrice - 25000 > 0 && finalPrice - 25000 <= BKASH_SINGLE_LIMIT;

  const equalFirst = Math.ceil(finalPrice / 2);
  const firstInstallment =
    needsSplitOption
      ? finalPrice > BKASH_SINGLE_LIMIT * 2
        ? BKASH_SINGLE_LIMIT
        : splitPreset === 'cap25k' && canUseCap25k
        ? 25000
        : equalFirst
      : finalPrice;
  const secondInstallment = needsSplitOption ? Math.max(0, finalPrice - firstInstallment) : 0;

  const handleSelectMethod = (method: PaymentMethod) => {
    if (method === selectedMethod) return;
    setSelectedMethod(method);
    if (method === 'bKash' && finalPrice > BKASH_SINGLE_LIMIT) {
      setSplitMode(true);
    }
    setCopiedState(false);
    setSenderError(null);
    setTrxError(null);
    setTrxError2(null);
    if (copyTimerRef.current) {
      window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = null;
    }
  };

  // One-click Copy with mobile WebView fallback & temporary "Copied" feedback
  const handleCopyNumber = () => {
    const numberToCopy = String(activeNumber || '').trim();
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        navigator.clipboard.writeText(numberToCopy);
      } else {
        const el = document.createElement('textarea');
        el.value = numberToCopy;
        el.setAttribute('readonly', '');
        el.style.position = 'fixed';
        el.style.opacity = '0';
        document.body.appendChild(el);
        el.select();
        document.execCommand('copy');
        document.body.removeChild(el);
      }
      setCopiedState(true);
      onShowToast(`${activeMethodTitle} নম্বর (${numberToCopy}) কপি হয়েছে`);
    } catch {
      setCopiedState(true);
      onShowToast(`${activeMethodTitle} নম্বর: ${numberToCopy}`);
    }

    if (copyTimerRef.current) {
      window.clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = window.setTimeout(() => {
      setCopiedState(false);
    }, 2500);
  };

  const handleConfirmSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSenderError(null);
    setTrxError(null);
    setTrxError2(null);

    const normalizedSender = senderNumber.trim().replace(/[\s-]/g, '');
    const normalizedTrx = trxId.trim().toUpperCase();
    const normalizedTrx2 = trxId2.trim().toUpperCase();

    let hasError = false;

    if (!normalizedSender) {
      setSenderError('আপনার সেন্ডার মোবাইল নম্বরটি লিখুন (যেমন: 01XXXXXXXXX)।');
      hasError = true;
    } else if (!BD_PHONE_REGEX.test(normalizedSender)) {
      setSenderError('সঠিক ১১ ডিজিটের বাংলাদেশি মোবাইল নম্বর দিন (ফরম্যাট: 013–019 দিয়ে শুরু)।');
      hasError = true;
    }

    if (!normalizedTrx) {
      setTrxError(
        isSplitActive
          ? `১ম কিস্তির (${formatBDT(firstInstallment)}) Transaction ID লিখুন।`
          : `আপনার ${activeMethodTitle} Transaction ID (TrxID) লিখুন।`
      );
      hasError = true;
    } else if (normalizedTrx.length < 4 || !/^[A-Z0-9_-]+$/.test(normalizedTrx)) {
      setTrxError('সঠিক Transaction ID লিখুন (কমপক্ষে ৪ অক্ষরের ইংরেজি বর্ণ বা সংখ্যা)।');
      hasError = true;
    }

    if (isSplitActive) {
      if (!normalizedTrx2) {
        setTrxError2(`২য় কিস্তির (${formatBDT(secondInstallment)}) Transaction ID লিখুন।`);
        hasError = true;
      } else if (normalizedTrx2.length < 4 || !/^[A-Z0-9_-]+$/.test(normalizedTrx2)) {
        setTrxError2('সঠিক ২য় Transaction ID লিখুন (কমপক্ষে ৪ অক্ষরের ইংরেজি বর্ণ বা সংখ্যা)।');
        hasError = true;
      } else if (normalizedTrx2 === normalizedTrx) {
        setTrxError2('১ম ও ২য় কিস্তির Transaction ID আলাদা হতে হবে।');
        hasError = true;
      }
    }

    if (hasError) {
      onShowToast(
        isSplitActive
          ? 'অনুগ্রহ করে সঠিক নম্বর ও দুটি আলাদা Transaction ID দিন।'
          : 'অনুগ্রহ করে সঠিক মোবাইল নম্বর ও Transaction ID দিন।'
      );
      return;
    }

    const storedTrxId = isSplitActive ? `${normalizedTrx} / ${normalizedTrx2}` : normalizedTrx;

    // Record pending order using existing persistence callback (POST /api/orders + local fallback)
    const pendingOrder: Order = {
      id: `order_${Date.now()}`,
      type: 'id_purchase',
      accountId: account.id,
      accountCode: account.code,
      price: finalPrice,
      customerName: 'Customer',
      senderNumber: normalizedSender,
      method: selectedMethod, // 'bKash' | 'Nagad'
      trxId: storedTrxId,
      status: 'Pending', // Strictly manual verification — never auto-approved
      timestamp: new Date().toLocaleString('bn-BD'),
      couponCode: appliedCoupon || undefined,
      discountAmount: discountAmount > 0 ? discountAmount : undefined,
    };

    onOrderSuccess(pendingOrder);
    trackPixelContact(
      `Manual Order Inquiry (${selectedMethod}${isSplitActive ? ' Split' : ''}): ${account.code}`
    );

    const paymentLines = isSplitActive
      ? `পেমেন্ট ধরন: ২ কিস্তিতে (Split Send Money)
১ম কিস্তি: ${formatBDT(firstInstallment)} · TrxID: ${normalizedTrx}
২য় কিস্তি: ${formatBDT(secondInstallment)} · TrxID: ${normalizedTrx2}`
      : `Transaction ID (TrxID): ${normalizedTrx}`;

    const priceSummaryLines = nyPricing.hasDiscount
      ? `মূল দাম: ${formatBDT(nyPricing.originalPrice)}
New Year 2027 Discount: -${formatBDT(nyPricing.discountAmount)}${
          couponDiscount > 0 ? `\nকুপন ছাড় (${appliedCoupon}): -${formatBDT(couponDiscount)}` : ''
        }
অফার মূল্য: ${formatBDT(finalPrice)}`
      : `নির্ধারিত মূল্য: ${formatBDT(finalPrice)}`;

    // Build clean Bengali order summary for manual WhatsApp verification
    const bengaliSummary = `আসসালামু আলাইকুম ZERO POINT FF,

আমি ম্যানুয়াল Send Money পেমেন্ট সম্পন্ন করে অর্ডার কনফার্মেশনের জন্য তথ্য পাঠাচ্ছি। অনুগ্রহ করে যাচাই করে পরবর্তী নির্দেশনা দিন।

অ্যাকাউন্ট টাইটেল: ${account.title}
অ্যাকাউন্ট আইডি: ${account.code}
${priceSummaryLines}
পেমেন্ট মাধ্যম: ${activeMethodBn} (Send Money)
প্রাপক নম্বর: ${activeNumber}
সেন্ডার নম্বর: ${normalizedSender}
${paymentLines}
স্ট্যাটাস: Pending (ম্যানুয়াল যাচাইয়ের অপেক্ষায়)

প্রয়োজনে আমি পেমেন্টের স্ক্রিনশটও পাঠিয়ে দেব। ধন্যবাদ।`;

    // Build encoded WhatsApp URL using the preserved existing WhatsApp number constant/setting
    const waUrl = formatWhatsAppUrl(existingWhatsAppNumber, bengaliSummary);

    setSubmittedOrder(pendingOrder);
    setSubmittedSplit(
      isSplitActive
        ? {
            first: firstInstallment,
            second: secondInstallment,
            trx1: normalizedTrx,
            trx2: normalizedTrx2,
          }
        : null
    );
    setRedirectUrl(waUrl);
    setTotalCountdown(configuredCountdown);
    setSecondsLeft(configuredCountdown);
    setAutoRedirectDone(false);
    setStep('handoff');
  };

  const progressPercent =
    totalCountdown > 0
      ? Math.min(100, Math.max(0, Math.round(((totalCountdown - secondsLeft) / totalCountdown) * 100)))
      : 100;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200"
      onClick={() => {
        if (step === 'payment_form') onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="checkout-modal-title"
    >
      {/* Modal / Mobile Bottom-Sheet Drawer Container */}
      <div
        className="w-full sm:max-w-[500px] max-h-[94dvh] sm:max-h-[90dvh] flex flex-col rounded-t-3xl sm:rounded-3xl bg-[#0e0716] border border-white/15 shadow-[0_24px_80px_rgba(0,0,0,0.9)] text-white overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Subtle Accent Top Hairline matching selected fintech method */}
        <div
          className="h-1 w-full shrink-0 transition-colors duration-200"
          style={{
            background: isBkash
              ? 'linear-gradient(90deg, #E2136E 0%, #9b1c6d 100%)'
              : 'linear-gradient(90deg, #F7941D 0%, #d96b14 100%)',
          }}
        />

        {/* Header */}
        <div className="px-5 py-3.5 border-b border-white/10 bg-[#140a20]/90 flex items-center justify-between gap-3 shrink-0">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h2
                id="checkout-modal-title"
                className="text-sm sm:text-[15px] font-bold text-white tracking-tight truncate"
              >
                {step === 'payment_form' ? 'ম্যানুয়াল পেমেন্ট কনফার্মেশন' : 'অর্ডার রিকোয়েস্ট সংরক্ষিত হয়েছে'}
              </h2>
              <span className="hidden xs:inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white/[0.06] border border-white/10 text-[10px] font-medium text-zinc-300 shrink-0">
                <Lock className="w-2.5 h-2.5 text-emerald-400" />
                <span>P2P</span>
              </span>
            </div>
            <p className="text-[11px] text-zinc-400 mt-0.5">
              ZERO POINT FF · {step === 'payment_form' ? 'Send Money করে TrxID সাবমিট করুন' : 'WhatsApp-এ অ্যাডমিনের যাচাই করুন'}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/[0.06] hover:bg-white/[0.14] border border-white/10 text-zinc-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
            aria-label="বন্ধ করুন"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto flex-1 overscroll-contain">
          {/* Pre-loaded Read-Only Account Summary */}
          <div className="px-4 py-2.5 bg-white/[0.025] border-b border-white/10 flex items-center gap-3">
            <img
              src={account.image}
              alt={account.title}
              className="w-11 h-11 rounded-xl object-cover border border-white/15 shrink-0 bg-black"
            />
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5 mb-0.5">
                <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-[#ff2a85]/15 border border-[#ff2a85]/35 text-[#ff70ae]">
                  {account.code}
                </span>
                <span className="text-[10px] font-mono text-zinc-400 px-1.5 py-0.5 rounded bg-white/[0.05]">
                  Lv.{account.level}
                </span>
              </div>
              <h3 className="text-xs font-semibold text-zinc-100 leading-snug truncate">
                {account.title}
              </h3>
            </div>
            <div className="text-right shrink-0 pl-2 border-l border-white/10">
              {nyPricing.hasDiscount ? (
                <div className="flex items-center justify-end gap-1 leading-none mb-0.5">
                  <span className="text-[10px] text-zinc-400 line-through tabular-nums">
                    ৳{formatBnAmount(nyPricing.originalPrice)}
                  </span>
                  <span className="text-[9.5px] font-bold text-amber-300 tabular-nums">
                    -৳{formatBnAmount(nyPricing.discountAmount)}
                  </span>
                </div>
              ) : (
                <span className="text-[10px] text-zinc-400 block">মূল্য</span>
              )}
              <div className="text-base font-extrabold text-white font-mono tabular-nums leading-tight">
                {formatBDT(finalPrice)}
              </div>
              {couponDiscount > 0 && (
                <span className="text-[10px] font-semibold text-emerald-400 block">
                  -৳{couponDiscount} কুপন
                </span>
              )}
            </div>
          </div>

          {/* =============================================================== */}
          {/* STEP 1: Method Tabs + Instructions + Copy + Validated Form      */}
          {/* =============================================================== */}
          {step === 'payment_form' && (
            <form onSubmit={handleConfirmSubmit} noValidate className="p-4 space-y-3.5">
              {/* 1. Original Fintech Method Tabs (NO official logo impersonations) */}
              <div className="space-y-2">
                <span className="text-[11px] font-semibold text-zinc-300 block">
                  পেমেন্ট মাধ্যম বেছে নিন
                </span>
                <div
                  role="tablist"
                  aria-label="Payment Method"
                  className="grid grid-cols-2 gap-2.5 p-1 rounded-2xl bg-black/50 border border-white/10"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={isBkash}
                    onClick={() => handleSelectMethod('bKash')}
                    className={`rounded-xl px-3 py-2.5 text-left transition-all cursor-pointer flex items-center gap-2.5 touch-manipulation border ${
                      isBkash
                        ? 'bg-[#E2136E]/15 border-[#E2136E]/80 shadow-[0_0_20px_rgba(226,19,110,0.18)]'
                        : 'bg-transparent border-transparent hover:bg-white/[0.04]'
                    }`}
                  >
                    {/* Crisp non-trademark fintech monogram badge */}
                    <span
                      className={`w-8 h-8 rounded-lg flex items-center justify-center text-[11px] font-black tracking-tight shrink-0 border ${
                        isBkash
                          ? 'bg-[#E2136E] text-white border-[#E2136E]'
                          : 'bg-[#E2136E]/15 text-[#ff6fa8] border-[#E2136E]/35'
                      }`}
                      aria-hidden="true"
                    >
                      bK
                    </span>
                    <span className="min-w-0">
                      <span className="text-xs font-bold text-white block truncate">
                        bKash Personal
                      </span>
                      <span className="text-[10px] font-mono text-zinc-300 block truncate">
                        {existingBkashNumber}
                      </span>
                    </span>
                  </button>

                  <button
                    type="button"
                    role="tab"
                    aria-selected={!isBkash}
                    onClick={() => handleSelectMethod('Nagad')}
                    className={`rounded-xl px-3 py-2.5 text-left transition-all cursor-pointer flex items-center gap-2.5 touch-manipulation border ${
                      !isBkash
                        ? 'bg-[#F7941D]/15 border-[#F7941D]/80 shadow-[0_0_20px_rgba(247,148,29,0.18)]'
                        : 'bg-transparent border-transparent hover:bg-white/[0.04]'
                    }`}
                  >
                    {/* Crisp non-trademark fintech monogram badge */}
                    <span
                      className={`w-8 h-8 rounded-lg flex items-center justify-center text-[11px] font-black tracking-tight shrink-0 border ${
                        !isBkash
                          ? 'bg-[#F7941D] text-black border-[#F7941D]'
                          : 'bg-[#F7941D]/15 text-[#ffb457] border-[#F7941D]/35'
                      }`}
                      aria-hidden="true"
                    >
                      Ng
                    </span>
                    <span className="min-w-0">
                      <span className="text-xs font-bold text-white block truncate">
                        Nagad Personal
                      </span>
                      <span className="text-[10px] font-mono text-zinc-300 block truncate">
                        {existingNagadNumber}
                      </span>
                    </span>
                  </button>
                </div>
              </div>

              {/* 2. Simple Payment Instructions & Copy Number Card */}
              <div
                className="rounded-2xl border p-4 space-y-3 transition-colors duration-200"
                style={{
                  borderColor: isBkash ? 'rgba(226,19,110,0.4)' : 'rgba(247,148,29,0.4)',
                  background: isBkash
                    ? 'linear-gradient(180deg, rgba(226,19,110,0.1) 0%, rgba(14,7,22,0.55) 100%)'
                    : 'linear-gradient(180deg, rgba(247,148,29,0.1) 0%, rgba(14,7,22,0.55) 100%)',
                }}
              >
                {/* Personal Number + One-click Copy */}
                <div className="flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 text-[11px] text-zinc-300">
                      <span
                        className="w-2 h-2 rounded-full shrink-0"
                        style={{ backgroundColor: activeAccentHex }}
                      />
                      <span className="truncate font-medium">{activeMethodTitle} · Send Money</span>
                    </div>
                    <span className="font-mono text-xl sm:text-[22px] font-extrabold tracking-wider text-white tabular-nums select-all block mt-0.5 truncate">
                      {activeNumber}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopyNumber}
                    className={`px-3.5 py-2.5 rounded-xl text-xs font-bold flex items-center gap-1.5 shrink-0 transition-all cursor-pointer active:scale-95 touch-manipulation ${
                      copiedState
                        ? 'bg-emerald-500 text-black'
                        : isBkash
                        ? 'bg-[#E2136E] hover:bg-[#c80f60] text-white'
                        : 'bg-[#F7941D] hover:bg-[#de8112] text-black'
                    }`}
                  >
                    {copiedState ? (
                      <>
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="h-px bg-white/10" />

                {/* Clean Amount Row (auto-simplified 2-part split for > ৳30,000 IDs) */}
                {needsSplitOption ? (
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11.5px] font-medium text-zinc-200">
                        {isBkash ? '৩০,০০০৳+ তাই ২ বারে পাঠান' : '২ বারে পাঠানোর সুবিধা'}
                      </span>
                      <div className="inline-flex rounded-lg bg-black/50 p-0.5 border border-white/10 shrink-0">
                        <button
                          type="button"
                          onClick={() => {
                            setSplitMode(true);
                            setTrxError(null);
                            setTrxError2(null);
                          }}
                          className={`px-2.5 py-1 rounded-md text-[11px] font-bold transition-colors cursor-pointer ${
                            isSplitActive
                              ? isBkash
                                ? 'bg-[#E2136E] text-white'
                                : 'bg-[#F7941D] text-black'
                              : 'text-zinc-400 hover:text-white'
                          }`}
                        >
                          ২ বার
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setSplitMode(false);
                            setTrxError(null);
                            setTrxError2(null);
                          }}
                          className={`px-2.5 py-1 rounded-md text-[11px] font-bold transition-colors cursor-pointer ${
                            !isSplitActive
                              ? 'bg-white/20 text-white'
                              : 'text-zinc-400 hover:text-white'
                          }`}
                        >
                          ১ বার
                        </button>
                      </div>
                    </div>

                    {isSplitActive ? (
                      <div className="space-y-1.5">
                        <div className="grid grid-cols-2 divide-x divide-white/10 rounded-xl bg-black/45 border border-white/10">
                          <div className="px-3 py-2 text-center">
                            <span className="text-[10.5px] text-zinc-400 block">১ম বার</span>
                            <span className="font-mono text-base font-extrabold text-white tabular-nums block">
                              {formatBDT(firstInstallment)}
                            </span>
                          </div>
                          <div className="px-3 py-2 text-center">
                            <span className="text-[10.5px] text-zinc-400 block">২য় বার</span>
                            <span className="font-mono text-base font-extrabold text-white tabular-nums block">
                              {formatBDT(secondInstallment)}
                            </span>
                          </div>
                        </div>
                        {canUseCap25k && (
                          <button
                            type="button"
                            onClick={() =>
                              setSplitPreset((prev) => (prev === 'equal' ? 'cap25k' : 'equal'))
                            }
                            className="text-[11px] text-zinc-400 hover:text-white underline underline-offset-2 transition-colors cursor-pointer block"
                          >
                            {splitPreset === 'equal'
                              ? `অথবা ৳25,000 + ${formatBDT(finalPrice - 25000)} করে পাঠান`
                              : `সমান ২ ভাগে (${formatBDT(equalFirst)} + ${formatBDT(finalPrice - equalFirst)}) পাঠান`}
                          </button>
                        )}
                      </div>
                    ) : (
                      <div className="flex items-center justify-between text-xs px-1">
                        <span className="text-zinc-400">পাঠানোর পরিমাণ</span>
                        <span className="font-mono text-base font-extrabold text-white tabular-nums">
                          {formatBDT(finalPrice)}
                        </span>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-zinc-400">পাঠানোর পরিমাণ</span>
                    <span className="font-mono text-base font-extrabold text-white tabular-nums">
                      {formatBDT(finalPrice)}
                    </span>
                  </div>
                )}

                {/* One-line Bengali Send Money Note */}
                <p className="text-[11.5px] text-zinc-300 leading-relaxed">
                  {isSplitActive
                    ? 'উপরের নম্বরে ২ বারে Send Money করে নিচে ২টি TrxID দিন। (Cash Out নয়)'
                    : 'উপরের নম্বরে Send Money করে নিচে আপনার নম্বর ও TrxID দিন। (Cash Out নয়)'}
                </p>
              </div>

              {/* 3. Sender Mobile Number & TrxID Inputs */}
              <div className="space-y-3.5">
                {/* Sender Mobile Number */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="checkout-sender-number"
                    className="text-xs font-semibold text-zinc-100 flex items-center justify-between gap-2"
                  >
                    <span className="flex items-center gap-1.5">
                      <Smartphone className="w-3.5 h-3.5 text-zinc-400" />
                      <span>সেন্ডার মোবাইল নম্বর (Sender Number)</span>
                      <span className="text-[#ff4d94]">*</span>
                    </span>
                    <span className="text-[10px] text-zinc-400 font-normal">১১ ডিজিট (01XXXXXXXXX)</span>
                  </label>
                  <input
                    id="checkout-sender-number"
                    type="tel"
                    inputMode="numeric"
                    autoComplete="tel"
                    maxLength={14}
                    value={senderNumber}
                    onChange={(e) => {
                      setSenderNumber(e.target.value);
                      if (senderError) setSenderError(null);
                    }}
                    placeholder="01XXXXXXXXX"
                    aria-invalid={Boolean(senderError)}
                    aria-describedby={senderError ? 'sender-number-error' : undefined}
                    className={`w-full px-3.5 py-2.5 rounded-xl bg-black/70 border text-sm font-mono tracking-wider text-white placeholder-zinc-500 focus:outline-none transition-colors ${
                      senderError
                        ? 'border-red-500 focus:border-red-400 ring-1 ring-red-500/40'
                        : 'border-white/15 focus:border-white/50'
                    }`}
                  />
                  {senderError && (
                    <p
                      id="sender-number-error"
                      role="alert"
                      className="text-[11px] text-red-400 flex items-start gap-1.5 pt-0.5"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                      <span>{senderError}</span>
                    </p>
                  )}
                </div>

                {/* Transaction ID / TrxID (1 or 2 fields for Split Payment) */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="checkout-trx-id"
                    className="text-xs font-semibold text-zinc-100 flex items-center justify-between gap-2"
                  >
                    <span className="flex items-center gap-1.5">
                      <Hash className="w-3.5 h-3.5 text-zinc-400" />
                      <span>
                        {isSplitActive
                          ? `১ম কিস্তির TrxID (${formatBDT(firstInstallment)})`
                          : 'Transaction ID (TrxID)'}
                      </span>
                      <span className="text-[#ff4d94]">*</span>
                    </span>
                    <span className="text-[10px] text-zinc-400 font-normal">
                      {isBkash ? 'bKash' : 'Nagad'} SMS / History
                    </span>
                  </label>
                  <input
                    id="checkout-trx-id"
                    type="text"
                    autoCapitalize="characters"
                    autoComplete="off"
                    value={trxId}
                    onChange={(e) => {
                      setTrxId(e.target.value.toUpperCase());
                      if (trxError) setTrxError(null);
                    }}
                    placeholder={isBkash ? 'যেমন: BKL8M9K2P1' : 'যেমন: 73K92MA8'}
                    aria-invalid={Boolean(trxError)}
                    aria-describedby={trxError ? 'trx-id-error' : undefined}
                    className={`w-full px-3.5 py-2.5 rounded-xl bg-black/70 border text-sm font-mono uppercase tracking-widest text-white placeholder-zinc-500 focus:outline-none transition-colors ${
                      trxError
                        ? 'border-red-500 focus:border-red-400 ring-1 ring-red-500/40'
                        : 'border-white/15 focus:border-white/50'
                    }`}
                  />
                  {trxError && (
                    <p
                      id="trx-id-error"
                      role="alert"
                      className="text-[11px] text-red-400 flex items-start gap-1.5 pt-0.5"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                      <span>{trxError}</span>
                    </p>
                  )}
                </div>

                {isSplitActive && (
                  <div className="space-y-1.5">
                    <label
                      htmlFor="checkout-trx-id-2"
                      className="text-xs font-semibold text-zinc-100 flex items-center justify-between gap-2"
                    >
                      <span className="flex items-center gap-1.5">
                        <Hash className="w-3.5 h-3.5 text-zinc-400" />
                        <span>২য় কিস্তির TrxID ({formatBDT(secondInstallment)})</span>
                        <span className="text-[#ff4d94]">*</span>
                      </span>
                      <span className="text-[10px] text-zinc-400 font-normal">
                        আলাদা TrxID দিন
                      </span>
                    </label>
                    <input
                      id="checkout-trx-id-2"
                      type="text"
                      autoCapitalize="characters"
                      autoComplete="off"
                      value={trxId2}
                      onChange={(e) => {
                        setTrxId2(e.target.value.toUpperCase());
                        if (trxError2) setTrxError2(null);
                      }}
                      placeholder={isBkash ? 'যেমন: BKL4P7X9Q2' : 'যেমন: 82R51NB4'}
                      aria-invalid={Boolean(trxError2)}
                      aria-describedby={trxError2 ? 'trx-id-error-2' : undefined}
                      className={`w-full px-3.5 py-2.5 rounded-xl bg-black/70 border text-sm font-mono uppercase tracking-widest text-white placeholder-zinc-500 focus:outline-none transition-colors ${
                        trxError2
                          ? 'border-red-500 focus:border-red-400 ring-1 ring-red-500/40'
                          : 'border-white/15 focus:border-white/50'
                      }`}
                    />
                    {trxError2 && (
                      <p
                        id="trx-id-error-2"
                        role="alert"
                        className="text-[11px] text-red-400 flex items-start gap-1.5 pt-0.5"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                        <span>{trxError2}</span>
                      </p>
                    )}
                  </div>
                )}
              </div>

              {/* 4. Manual P2P Disclosure Note */}
              <div className="p-3 rounded-xl bg-white/[0.035] border border-white/10 flex items-start gap-2.5 text-[11px] text-zinc-300 leading-relaxed">
                <Info className="w-4 h-4 text-zinc-400 shrink-0 mt-0.5" />
                <span>
                  এটি একটি <strong className="text-zinc-100">ম্যানুয়াল পিয়ার-টু-পিয়ার (P2P) পেমেন্ট কনফার্মেশন</strong> ব্যবস্থা (অটোমেটেড গেটওয়ে নয়)। WhatsApp-এ অ্যাডমিন তথ্য যাচাই করার পরেই অ্যাকাউন্ট হস্তান্তর করা হবে।
                </span>
              </div>

              {/* 5. Actions */}
              <div className="flex items-center gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-3 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-zinc-300 text-xs font-semibold transition-colors cursor-pointer shrink-0"
                >
                  বাতিল
                </button>
                <button
                  type="submit"
                  className={`flex-1 py-3 px-4 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer flex items-center justify-center gap-2 shadow-lg active:scale-[0.99] touch-manipulation ${
                    isBkash
                      ? 'bg-[#E2136E] hover:bg-[#c80f60] text-white'
                      : 'bg-[#F7941D] hover:bg-[#de8112] text-black'
                  }`}
                >
                  <span>Confirm &amp; Continue to WhatsApp</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </button>
              </div>
            </form>
          )}

          {/* =============================================================== */}
          {/* STEP 2: Pending Receipt + Countdown + Immediate WhatsApp Link   */}
          {/* =============================================================== */}
          {step === 'handoff' && submittedOrder && (
            <div className="p-5 sm:p-6 space-y-4">
              <div className="text-center space-y-2">
                <div className="w-12 h-12 mx-auto rounded-2xl bg-[#25D366]/15 border border-[#25D366]/40 text-[#25D366] flex items-center justify-center">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-amber-500/15 border border-amber-400/35 text-amber-300 text-[11px] font-bold">
                  <Clock className="w-3 h-3" />
                  <span>Pending · ম্যানুয়াল যাচাইয়ের অপেক্ষায়</span>
                </div>
                <h3 className="text-base sm:text-lg font-bold text-white">
                  WhatsApp-এ আপনার অর্ডার সামারি পাঠান
                </h3>
                <p className="text-xs text-zinc-300 leading-relaxed max-w-sm mx-auto">
                  {autoRedirectDone
                    ? 'WhatsApp ওপেন না হলে নিচের বাটনে ট্যাপ করে প্রস্তুত মেসেজটি পাঠান।'
                    : `${secondsLeft} সেকেন্ড পর স্বয়ংক্রিয়ভাবে WhatsApp ওপেন হবে — অথবা এখনই নিচের বাটনে ট্যাপ করুন।`}
                </p>
              </div>

              {/* Progress Bar */}
              {!autoRedirectDone && (
                <div className="space-y-1">
                  <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-[#ff2a85] to-[#25D366] transition-all duration-700"
                      style={{ width: `${progressPercent}%` }}
                    />
                  </div>
                </div>
              )}

              {/* Saved Bengali Order Summary Receipt */}
              <div className="p-4 rounded-2xl bg-black/50 border border-white/10 space-y-2 text-xs">
                <div className="flex items-center justify-between gap-2 pb-2 border-b border-white/10">
                  <span className="text-zinc-400">অ্যাকাউন্ট আইডি</span>
                  <span className="font-mono font-bold text-white">{submittedOrder.accountCode}</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-zinc-400">নির্ধারিত মূল্য</span>
                  <span className="font-mono font-bold text-white">{formatBDT(submittedOrder.price)}</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-zinc-400">পেমেন্ট মাধ্যম</span>
                  <span className="font-semibold text-zinc-100">
                    {submittedOrder.method === 'bKash' ? 'bKash Personal' : 'Nagad Personal'} (Send Money)
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-zinc-400">সেন্ডার নম্বর</span>
                  <span className="font-mono text-zinc-100">{submittedOrder.senderNumber}</span>
                </div>
                {submittedSplit ? (
                  <>
                    <div className="flex items-center justify-between gap-2 pt-1 border-t border-white/10">
                      <span className="text-zinc-400">১ম কিস্তি ({formatBDT(submittedSplit.first)})</span>
                      <span className="font-mono font-bold text-amber-300">{submittedSplit.trx1}</span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-zinc-400">২য় কিস্তি ({formatBDT(submittedSplit.second)})</span>
                      <span className="font-mono font-bold text-amber-300">{submittedSplit.trx2}</span>
                    </div>
                  </>
                ) : (
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-zinc-400">Transaction ID</span>
                    <span className="font-mono font-bold text-amber-300">{submittedOrder.trxId}</span>
                  </div>
                )}
              </div>

              {/* Primary Immediate WhatsApp Action (Uses existing WhatsApp number via wa.me) */}
              <div className="space-y-2 pt-1">
                <a
                  ref={waAnchorRef}
                  href={redirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 px-4 rounded-xl bg-[#25D366] hover:bg-[#1fc05c] text-black font-bold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-lg"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Open WhatsApp Now</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>

                <button
                  type="button"
                  onClick={onClose}
                  className="w-full py-2.5 px-4 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-zinc-300 text-xs font-semibold transition-colors cursor-pointer"
                >
                  বন্ধ করুন
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
