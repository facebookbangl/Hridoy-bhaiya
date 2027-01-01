import React, { useState, useRef, useEffect } from 'react';
import { 
  X, ShieldCheck, Flame, Sparkles, CheckCircle2, ShoppingBag, 
  Server, KeyRound, Share2, ChevronLeft, ChevronRight, Image as ImageIcon, 
  Video as VideoIcon, Play, Maximize2, ExternalLink, Clock, MessageCircle
} from 'lucide-react';
import { Account } from '../types';
import { getYouTubeEmbedUrl } from '../utils/mediaStorage';
import { trackPixelViewContent } from '../utils/metaPixel';
import { formatAccountWhatsAppOrderMessage, formatWhatsAppUrl } from '../utils/whatsapp';
import { getNewYearPricing, formatBnAmount } from '../utils/newYearDiscount';
import { OptimizedVideoPlayer } from './OptimizedVideoPlayer';

interface AccountDetailModalProps {
  account: Account | null;
  whatsappNumber?: string;
  onClose: () => void;
  onBuy: (account: Account) => void;
  onShare: (account: Account) => void;
}

export const AccountDetailModal: React.FC<AccountDetailModalProps> = ({
  account,
  whatsappNumber,
  onClose,
  onBuy,
  onShare,
}) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [activeMediaTab, setActiveMediaTab] = useState<'photos' | 'video'>('photos');

  // Compile full photo list (ensure fallback to account.image)
  const photos = account ? (account.images && account.images.length > 0 ? account.images : [account.image]) : [];
  const activeThumbRef = useRef<HTMLButtonElement | null>(null);

  // Reset slider and track Meta Pixel ViewContent event when opening a different account
  useEffect(() => {
    if (account) {
      setCurrentImageIndex(0);
      setActiveMediaTab('photos');
      trackPixelViewContent(account);
    }
  }, [account?.id]);

  // Keyboard navigation (ArrowLeft / ArrowRight / Escape)
  useEffect(() => {
    if (!account) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (activeMediaTab === 'photos' && photos.length > 1) {
        if (e.key === 'ArrowLeft') {
          setCurrentImageIndex((prev) => (prev - 1 + photos.length) % photos.length);
        } else if (e.key === 'ArrowRight') {
          setCurrentImageIndex((prev) => (prev + 1) % photos.length);
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [account?.id, activeMediaTab, photos.length, onClose]);

  // Keep active thumbnail visible in horizontal strip
  useEffect(() => {
    activeThumbRef.current?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  }, [currentImageIndex]);

  // Touch Swipe tracking for mobile image slider
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);
  const minSwipeDistance = 45;

  if (!account) return null;

  const isSold = Boolean(account.sold || account.status === 'sold');
  const isPending = account.status === 'pending';
  const isBooked = Boolean(account.booked && !isSold);
  const pricing = getNewYearPricing(account.price);

  // Direct WhatsApp fast order link
  const directWaMessage = formatAccountWhatsAppOrderMessage(account);
  const directWaUrl = formatWhatsAppUrl(whatsappNumber, directWaMessage);

  const onTouchStart = (e: React.TouchEvent) => {
    touchEndX.current = null;
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const onTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const onTouchEnd = () => {
    if (!touchStartX.current || !touchEndX.current) return;
    const distance = touchStartX.current - touchEndX.current;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;

    if (isLeftSwipe) {
      // Next image
      setCurrentImageIndex((prev) => (prev + 1) % photos.length);
    } else if (isRightSwipe) {
      // Prev image
      setCurrentImageIndex((prev) => (prev - 1 + photos.length) % photos.length);
    }
  };

  const handlePrevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + photos.length) % photos.length);
  };

  const handleNextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % photos.length);
  };

  const youtubeEmbedUrl = account.videoUrl ? getYouTubeEmbedUrl(account.videoUrl) : null;
  const isDirectVideo = account.videoUrl && !youtubeEmbedUrl;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-4 bg-black/88">
      <div 
        className="glass-panel w-full max-w-3xl max-h-[94vh] overflow-y-auto rounded-3xl relative border border-[#ff2a85]/40 shadow-[0_20px_60px_rgba(0,0,0,0.9)] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Floating Controls */}
        <div className="absolute top-3 right-3 z-30 flex items-center gap-2">
          <button
            onClick={() => onShare(account)}
            className="p-2.5 rounded-full bg-black/75 hover:bg-black text-white/90 hover:text-[#ff2a85] transition-all cursor-pointer border border-white/20 shadow-lg active:scale-95"
            title="পোস্ট শেয়ার করুন"
            aria-label="Share Post"
          >
            <Share2 className="w-4 h-4" />
          </button>

          <button
            onClick={onClose}
            className="p-2.5 rounded-full bg-black/75 hover:bg-black text-zinc-300 hover:text-white transition-colors cursor-pointer border border-white/20 shadow-lg"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Media Switcher Header (Photos vs Video) if video is present */}
        {account.videoUrl && (
          <div className="flex items-center gap-2 px-5 pt-4 pb-2 border-b border-white/10 bg-black/40">
            <button
              onClick={() => setActiveMediaTab('photos')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeMediaTab === 'photos'
                  ? 'bg-[#ff2a85] text-white shadow-md'
                  : 'bg-white/5 text-[#d8b4d8] hover:text-white'
              }`}
            >
              <ImageIcon className="w-3.5 h-3.5" />
              <span>ছবিসমূহ ({photos.length})</span>
            </button>

            <button
              onClick={() => setActiveMediaTab('video')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeMediaTab === 'video'
                  ? 'bg-red-600 text-white shadow-md'
                  : 'bg-white/5 text-[#d8b4d8] hover:text-white'
              }`}
            >
              <VideoIcon className="w-3.5 h-3.5 text-red-400" />
              <span>গেমপ্লে ভিডিও</span>
            </button>
          </div>
        )}

        {/* MAIN MEDIA DISPLAY AREA */}
        <div className="relative w-full shrink-0 bg-[#0c0610] overflow-hidden select-none">
          {activeMediaTab === 'photos' ? (
            /* ================= SWIPEABLE IMAGE SLIDER ================= */
            <div 
              className="relative w-full h-64 sm:h-96 shrink-0 flex items-center justify-center bg-black/60 touch-pan-y"
              onTouchStart={onTouchStart}
              onTouchMove={onTouchMove}
              onTouchEnd={onTouchEnd}
            >
              {/* Active Image */}
              <img
                key={photos[currentImageIndex]}
                src={photos[currentImageIndex]}
                alt={`${account.title} - ছবি ${currentImageIndex + 1}`}
                className="w-full h-full object-contain transition-opacity duration-200"
              />

              {/* Gradient Scrim */}
              <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/75 via-transparent to-black/25" />

              {/* Navigation Left / Right Buttons */}
              {photos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={handlePrevImage}
                    className="absolute left-2.5 sm:left-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/80 hover:bg-[#ff2a85] text-white border border-white/40 flex items-center justify-center transition-colors cursor-pointer shadow-lg active:scale-95 touch-manipulation"
                    aria-label="আগের ছবি"
                    title="আগের ছবি"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </button>

                  <button
                    type="button"
                    onClick={handleNextImage}
                    className="absolute right-2.5 sm:right-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/80 hover:bg-[#ff2a85] text-white border border-white/40 flex items-center justify-center transition-colors cursor-pointer shadow-lg active:scale-95 touch-manipulation"
                    aria-label="পরের ছবি"
                    title="পরের ছবি"
                  >
                    <ChevronRight className="w-6 h-6" />
                  </button>
                </>
              )}

              {/* Bottom Image Counter & Mobile Swipe Hint */}
              <div className="absolute bottom-3 left-3 right-3 z-10 flex items-center justify-between text-xs pointer-events-none">
                <span className="bg-black/85 px-2.5 py-1 rounded-md text-white border border-white/20 font-mono text-[11px] font-bold">
                  {currentImageIndex + 1} / {photos.length}
                </span>

                {photos.length > 1 && (
                  <span className="bg-black/75 px-2.5 py-1 rounded-md text-zinc-200 border border-white/15 text-[11px]">
                    ← বাটন বা সোয়াইপ করে ছবি বদলান →
                  </span>
                )}
              </div>
            </div>
          ) : (
            /* ================= VIDEO PLAYER EMBED ================= */
            <div className="relative w-full aspect-video max-h-96 bg-black flex items-center justify-center">
              {account.videoUrl ? (
                <OptimizedVideoPlayer
                  id={`modal-${account.id}`}
                  videoUrl={account.videoUrl}
                  posterUrl={photos[0] || account.image}
                  title={account.title}
                  autoPlayOnSelect={true}
                  showCloseButton={false}
                  aspectRatio="video"
                  className="max-h-96"
                />
              ) : (
                <div className="p-8 text-center text-zinc-400 text-xs">
                  ভিডিও লোড করা যায়নি।
                </div>
              )}
            </div>
          )}

          {/* Bottom Thumbnails Strip for 1-Tap Switching (If more than 1 image) */}
          {activeMediaTab === 'photos' && photos.length > 1 && (
            <div className="p-2.5 bg-black/75 border-t border-white/10 space-y-2">
              <div className="flex items-center justify-between gap-2 px-1">
                <span className="text-[11px] font-semibold text-[#d8b4d8]">
                  সব ছবি ({photos.length}টি) — ট্যাপ করে পরিবর্তন করুন
                </span>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={handlePrevImage}
                    className="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-[#ff2a85] text-white text-[11px] font-semibold flex items-center gap-0.5 cursor-pointer border border-white/15 transition-colors touch-manipulation"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                    <span>আগের</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleNextImage}
                    className="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-[#ff2a85] text-white text-[11px] font-semibold flex items-center gap-0.5 cursor-pointer border border-white/15 transition-colors touch-manipulation"
                  >
                    <span>পরের</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
              <div className="flex items-center gap-2 overflow-x-auto pb-1">
                {photos.map((imgUrl, idx) => (
                  <button
                    key={idx}
                    ref={currentImageIndex === idx ? activeThumbRef : null}
                    type="button"
                    onClick={() => setCurrentImageIndex(idx)}
                    className={`relative w-14 h-14 sm:w-16 sm:h-16 rounded-lg overflow-hidden shrink-0 border-2 transition-colors cursor-pointer ${
                      currentImageIndex === idx
                        ? 'border-[#ff2a85] opacity-100'
                        : 'border-white/15 opacity-60 hover:opacity-100'
                    }`}
                    aria-label={`ছবি ${idx + 1} দেখুন`}
                  >
                    <img
                      src={imgUrl}
                      alt={`Thumb ${idx + 1}`}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute bottom-0 right-0 bg-black/85 text-[9px] text-white px-1 font-mono">
                      {idx + 1}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* DETAILS BODY CONTENT */}
        <div className="p-5 sm:p-6 space-y-4">
          {/* Header Title & Price */}
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-3 border-b border-white/10">
            <div>
              <div className="flex items-center gap-2">
                <span className="bg-[#ff2a85] text-white text-xs font-black px-2.5 py-1 rounded tracking-widest shadow-md">
                  {account.code}
                </span>
                {isSold ? (
                  <span className="bg-red-600 text-white text-xs font-bold px-2 py-0.5 rounded shadow">
                    SOLD OUT
                  </span>
                ) : isPending ? (
                  <span className="bg-amber-500 text-black text-xs font-bold px-2.5 py-0.5 rounded shadow flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    <span>{isBooked ? 'BOOKED' : 'পেন্ডিং ডিল (Pending)'}</span>
                  </span>
                ) : (
                  <span className="bg-emerald-600 text-white text-xs font-semibold px-2 py-0.5 rounded flex items-center gap-1 shadow">
                    <CheckCircle2 className="w-3 h-3" />
                    <span>উপলব্ধ</span>
                  </span>
                )}
              </div>
              <h3 className="text-lg sm:text-2xl font-bold text-white mt-2.5 leading-[1.45]">
                {account.title}
              </h3>
            </div>

            <div className="bg-black/60 border border-[#ff2a85]/30 px-4 py-2.5 rounded-2xl shrink-0 self-start sm:self-auto text-right">
              {pricing.hasDiscount && (
                <div className="flex items-center justify-end gap-1.5 mb-0.5">
                  <span className="text-xs text-zinc-400 line-through tabular-nums">
                    ৳{formatBnAmount(pricing.originalPrice)}
                  </span>
                  <span className="inline-flex items-center px-1.5 py-0.5 rounded bg-amber-400/15 border border-amber-300/40 text-amber-200 text-[10px] font-bold tabular-nums">
                    New Year -৳{formatBnAmount(pricing.discountAmount)}
                  </span>
                </div>
              )}
              <span className="text-2xl sm:text-3xl font-black text-white tabular-nums block leading-tight">
                {formatBnAmount(pricing.finalPrice)}
                <span className="text-lg font-bold text-[#ff2a85] ml-1">৳</span>
              </span>
            </div>
          </div>

          {/* Key Attributes Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            <div className="p-3 rounded-xl bg-black/40 border border-white/5 text-center">
              <span className="text-[11px] text-[#d8b4d8] block">লেভেল</span>
              <span className="text-lg font-black text-white">{account.level}</span>
            </div>
            <div className="p-3 rounded-xl bg-[#ff2a85]/10 border border-[#ff2a85]/20 text-center">
              <span className="text-[11px] text-pink-200 block flex items-center justify-center gap-1">
                <Flame className="w-3.5 h-3.5 text-[#ff2a85]" /> ইভো গান
              </span>
              <span className="text-lg font-black text-[#ff2a85]">{account.evo} টি</span>
            </div>
            <div className="p-3 rounded-xl bg-purple-950/40 border border-purple-500/20 text-center">
              <span className="text-[11px] text-purple-200 block flex items-center justify-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-purple-400" /> ইমোটস
              </span>
              <span className="text-lg font-black text-purple-200">{account.emotes} টি</span>
            </div>
            <div className="p-3 rounded-xl bg-black/40 border border-white/5 text-center">
              <span className="text-[11px] text-[#d8b4d8] block flex items-center justify-center gap-1">
                <Server className="w-3.5 h-3.5 text-cyan-400" /> সার্ভার
              </span>
              <span className="text-xs font-bold text-white truncate block">{account.server || 'BD/South Asia'}</span>
            </div>
          </div>

          {/* Description & Account Perks */}
          {account.description && (
            <div className="p-4 rounded-xl bg-black/30 border border-white/10">
              <h4 className="text-xs font-bold text-white mb-1.5 flex items-center gap-1.5">
                <KeyRound className="w-3.5 h-3.5 text-[#ff2a85]" />
                <span>কালেকশন ও আইটেম বিবরণ</span>
              </h4>
              <p className="text-sm text-[#d8b4d8] leading-relaxed whitespace-pre-line">
                {account.description}
              </p>
            </div>
          )}

          {/* Guarantee / Safe Transfer Box */}
          <div className="p-3.5 rounded-xl bg-emerald-950/30 border border-emerald-500/20 space-y-1.5 text-xs">
            <div className="font-semibold text-emerald-300 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>জিরো পয়েন্ট এফএফ ১০০% সিকিউর ট্রান্সফার গ্যারান্টি:</span>
            </div>
            <ul className="text-zinc-300 space-y-1 list-disc list-inside text-[11px] sm:text-xs">
              <li>আইডির সম্পূর্ণ এক্সেস ও পাসওয়ার্ড ক্রেতার নিজস্ব ফোন নম্বর/রিকভারিতে সেট করে দেওয়া হয়।</li>
              <li>পেমেন্ট কনফার্মেশনের পর ৫ মিনিটের ভেতর সরাসরি WhatsApp এ ডেলিভারি।</li>
            </ul>
          </div>

          {/* Action Footer with Share & Buy */}
          <div className="pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => onShare(account)}
                className="px-3.5 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-white text-xs sm:text-sm font-semibold transition-[background-color,transform] duration-150 cursor-pointer flex items-center gap-1.5 border border-white/10 active:scale-95 whitespace-nowrap shrink-0 select-none touch-manipulation"
                title="বন্ধুদের সাথে শেয়ার করুন"
              >
                <Share2 className="w-4 h-4 text-[#ff2a85] shrink-0" />
                <span>শেয়ার করুন</span>
              </button>

              <button
                type="button"
                onClick={onClose}
                className="px-3.5 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-zinc-300 text-xs sm:text-sm font-medium transition-[background-color,transform] duration-150 cursor-pointer active:scale-95 whitespace-nowrap shrink-0 select-none touch-manipulation"
              >
                বন্ধ করুন
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
              {!isSold && !isPending && (
                <a
                  href={directWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 sm:flex-initial px-3.5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5 shadow-md active:scale-95 transition-[background-color,transform] duration-150 cursor-pointer border border-emerald-400/30 whitespace-nowrap shrink-0 select-none touch-manipulation"
                  title="অ্যাকাউন্ট কোড, দাম ও লিংকসহ হোয়াটসঅ্যাপে দ্রুত অর্ডার করুন"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-100 shrink-0" />
                  <span>Quick Order via WhatsApp</span>
                </a>
              )}

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onBuy(account);
                }}
                disabled={isSold || isPending}
                className={`flex-1 sm:flex-initial min-w-[160px] py-3 px-5 rounded-xl font-bold text-white transition-[background-color,opacity,transform] duration-150 cursor-pointer flex items-center justify-center gap-2 whitespace-nowrap select-none touch-manipulation ${
                  isSold
                    ? 'bg-zinc-800 text-zinc-500 cursor-not-allowed border border-zinc-700'
                    : isPending
                    ? 'bg-amber-900/60 text-amber-200 cursor-not-allowed border border-amber-500/40'
                    : 'bg-[#E2136E] hover:bg-[#c80f60] border border-pink-400/30 shadow-[0_4px_18px_rgba(226,19,110,0.35)] active:scale-[0.98]'
                }`}
              >
                <ShoppingBag className="w-4 h-4 shrink-0" />
                <span>
                  {isSold
                    ? 'ইতিমধ্যে বিক্রি হয়ে গেছে'
                    : isPending
                    ? isBooked
                      ? 'BOOKED'
                      : 'ডিল প্রক্রিয়াধীন (Pending)'
                    : 'এখনই কিনুন (Buy Now)'}
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
