import React, { useState, useEffect } from 'react';
import {
  Shield, Flame, Sparkles, CheckCircle2, Share2,
  Image as ImageIcon, Video, ChevronLeft, ChevronRight, ShoppingBag
} from 'lucide-react';
import { Account } from '../types';
import { extractYouTubeId } from '../utils/mediaStorage';
import { getNewYearPricing, formatBnAmount } from '../utils/newYearDiscount';
import { OptimizedVideoPlayer } from './OptimizedVideoPlayer';

interface AccountCardProps {
  account: Account;
  index?: number;
  onBuy: (account: Account) => void;
  onViewDetails: (account: Account) => void;
  onShare: (account: Account) => void;
}

export const AccountCard: React.FC<AccountCardProps> = React.memo(({
  account,
  index = 0,
  onBuy,
  onViewDetails,
  onShare,
}) => {
  const photos = account.images && account.images.length > 0 ? account.images : [account.image];
  const imageCount = photos.length;
  const [photoIndex, setPhotoIndex] = useState(0);
  const hasVideo = Boolean(account.videoUrl);
  const ytId = account.videoUrl ? extractYouTubeId(account.videoUrl) : null;

  useEffect(() => {
    setPhotoIndex(0);
  }, [account.id]);

  const safePhotoIndex = photoIndex < photos.length ? photoIndex : 0;
  const activeImage = photos[safePhotoIndex] || account.image;

  const handlePrevPhoto = (e: React.MouseEvent) => {
    e.stopPropagation();
    setPhotoIndex((prev) => (prev - 1 + photos.length) % photos.length);
  };

  const handleNextPhoto = (e: React.MouseEvent) => {
    e.stopPropagation();
    setPhotoIndex((prev) => (prev + 1) % photos.length);
  };

  const isPending = account.status === 'pending';
  const isBooked = Boolean(account.booked && account.status !== 'sold' && !account.sold);
  const isSold = Boolean(account.sold || account.status === 'sold');
  const eagerLoad = index < 2;
  const pricing = getNewYearPricing(account.price);

  return (
    <div
      className={`account-card-container glass-panel rounded-2xl overflow-hidden flex flex-col justify-between transition-[border-color,box-shadow] duration-200 relative group ${
        isSold
          ? 'opacity-85 border-zinc-800'
          : isPending
          ? 'border-amber-500/40 hover:border-amber-500/70'
          : 'hover:border-[#ff2a85]/55'
      }`}
    >
      {/* Media / Thumbnail Area (16:9 Aspect Ratio) with Lazy Poster-First Player */}
      {hasVideo && !isSold && !isPending ? (
        <OptimizedVideoPlayer
          id={`card-${account.id}`}
          videoUrl={account.videoUrl!}
          posterUrl={account.image}
          title={account.title}
          aspectRatio="video"
          showCloseButton={true}
        />
      ) : (
        <div
          className="relative w-full aspect-video bg-[#140d1c] overflow-hidden cursor-pointer"
          onClick={() => onViewDetails(account)}
        >
          <img
            src={activeImage}
            alt={`${account.title} - ছবি ${safePhotoIndex + 1}`}
            loading={eagerLoad ? 'eager' : 'lazy'}
            decoding="async"
            width="480"
            height="270"
            className={`w-full h-full object-cover ${
              isSold ? 'grayscale opacity-70' : ''
            }`}
            onError={(e) => {
              const target = e.currentTarget;
              target.onerror = null;
              if (ytId && !target.src.includes('hqdefault.jpg')) {
                target.src = `https://i.ytimg.com/vi/${ytId}/hqdefault.jpg`;
              } else {
                target.src = '/zero_point_logo.png';
              }
            }}
          />

          {imageCount > 1 && !isSold && !isPending && (
            <>
              <button
                type="button"
                onClick={handlePrevPhoto}
                className="absolute left-2 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-black/80 hover:bg-[#ff2a85] text-white border border-white/35 flex items-center justify-center shadow-lg cursor-pointer active:scale-95 transition-colors touch-manipulation"
                aria-label="আগের ছবি"
                title="আগের ছবি"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={handleNextPhoto}
                className="absolute right-2 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-black/80 hover:bg-[#ff2a85] text-white border border-white/35 flex items-center justify-center shadow-lg cursor-pointer active:scale-95 transition-colors touch-manipulation"
                aria-label="পরের ছবি"
                title="পরের ছবি"
              >
                <ChevronRight className="w-5 h-5" />
              </button>

              <span className="absolute bottom-2 right-2 z-20 bg-black/80 text-white text-[11px] font-bold px-2 py-0.5 rounded-md border border-white/20 font-mono pointer-events-none">
                {safePhotoIndex + 1} / {imageCount}
              </span>
            </>
          )}

          {isSold ? (
            <div className="absolute inset-0 bg-black/70 flex items-center justify-center z-10">
              <span className="bg-red-600 text-white text-xs sm:text-sm font-bold px-3.5 py-1.5 rounded-lg">
                SOLD OUT
              </span>
            </div>
          ) : isPending ? (
            <div className="absolute inset-0 bg-black/60 flex items-center justify-center z-10">
              <span className="bg-amber-500 text-black text-xs sm:text-sm font-bold px-3.5 py-1.5 rounded-lg tracking-wide shadow-lg">
                {isBooked ? 'BOOKED' : 'PENDING DEAL'}
              </span>
            </div>
          ) : null}
        </div>
      )}

      {/* Body Content */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-3.5">
        <div className="space-y-2.5">
          {/* Clean Meta Row */}
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="glass-badge-pink text-[#ff66a6] text-xs font-bold px-2 py-0.5 rounded font-mono">
                {account.code}
              </span>

              {account.loginMethod && (
                <span className="glass-pill text-[#e3c7e3] text-[11px] font-medium px-2 py-0.5 rounded flex items-center gap-1">
                  <Shield className="w-3 h-3 text-cyan-400 shrink-0" />
                  <span>{account.loginMethod}</span>
                </span>
              )}

              {imageCount > 1 && (
                <span className="glass-pill text-zinc-200 text-[11px] font-medium px-1.5 py-0.5 rounded flex items-center gap-1">
                  <ImageIcon className="w-3 h-3 text-[#ff2a85] shrink-0" />
                  <span>{imageCount} ছবি</span>
                </span>
              )}

              {hasVideo && (
                <span className="bg-red-950/60 text-red-200 border border-red-500/35 text-[11px] font-medium px-1.5 py-0.5 rounded flex items-center gap-1">
                  <Video className="w-3 h-3 text-red-400 shrink-0" />
                  <span>ভিডিও</span>
                </span>
              )}
            </div>

            <div className="shrink-0">
              {isSold ? (
                <span className="bg-red-600 text-white text-[11px] font-bold px-2 py-0.5 rounded">
                  SOLD
                </span>
              ) : isPending ? (
                <span className="bg-amber-500/20 text-amber-300 border border-amber-500/40 text-[11px] font-bold px-2 py-0.5 rounded">
                  {isBooked ? 'BOOKED' : 'পেন্ডিং ডিল'}
                </span>
              ) : (
                <span className="glass-badge-emerald text-emerald-300 text-[11px] font-semibold px-2 py-0.5 rounded flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3 text-emerald-400 shrink-0" />
                  <span>উপলব্ধ</span>
                </span>
              )}
            </div>
          </div>

          <h4
            className="font-bold text-white text-[15px] sm:text-base leading-[1.5] line-clamp-2 hover:text-[#ff66a6] transition-colors cursor-pointer"
            onClick={() => onViewDetails(account)}
            title={account.title}
          >
            {account.title}
          </h4>

          {/* Clean metadata row */}
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#d8b4d8] leading-relaxed">
            <span className="flex items-center gap-1 font-semibold text-white whitespace-nowrap">
              <Shield className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span>লেভেল {account.level}</span>
            </span>
            <span className="text-zinc-600" aria-hidden="true">·</span>
            <span className="flex items-center gap-1 font-semibold text-pink-200 whitespace-nowrap">
              <Flame className="w-3.5 h-3.5 text-[#ff2a85] shrink-0" />
              <span>{account.evo} ইভো গান</span>
            </span>
            <span className="text-zinc-600" aria-hidden="true">·</span>
            <span className="flex items-center gap-1 font-semibold text-purple-200 whitespace-nowrap">
              <Sparkles className="w-3.5 h-3.5 text-purple-400 shrink-0" />
              <span>{account.emotes} ইমোট</span>
            </span>
          </div>
        </div>

        {/* Card Footer with New Year Discounted Price, Share, Details, and Buy Button */}
        <div className="pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 mt-auto">
          <div className="flex flex-col shrink-0 leading-tight">
            {pricing.hasDiscount && (
              <div className="flex items-center gap-1.5 mb-0.5">
                <span className="text-[11px] font-medium text-zinc-400 line-through tabular-nums whitespace-nowrap">
                  ৳{formatBnAmount(pricing.originalPrice)}
                </span>
                <span className="inline-flex items-center px-1.5 py-0.5 rounded bg-amber-400/15 border border-amber-300/40 text-amber-200 text-[10px] font-bold tabular-nums whitespace-nowrap">
                  -৳{formatBnAmount(pricing.discountAmount)}
                </span>
              </div>
            )}
            <div className="text-xl sm:text-2xl font-bold text-white flex items-baseline gap-1 tabular-nums whitespace-nowrap leading-none">
              <span>{formatBnAmount(pricing.finalPrice)}</span>
              <span className="text-sm font-bold text-[#ff2a85]">৳</span>
            </div>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0 ml-auto">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onShare(account);
              }}
              className="bg-white/[0.08] hover:bg-white/[0.14] border border-white/20 hover:border-[#ff2a85]/50 p-2 sm:px-2.5 sm:py-2 text-xs font-semibold rounded-xl text-white/90 hover:text-[#ff66a6] cursor-pointer flex items-center gap-1 shrink-0 whitespace-nowrap select-none touch-manipulation transition-colors active:scale-95"
              title="শেয়ার করুন"
              aria-label="শেয়ার করুন"
            >
              <Share2 className="w-3.5 h-3.5 shrink-0" />
              <span className="hidden sm:inline">শেয়ার</span>
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onViewDetails(account);
              }}
              className="bg-white/[0.08] hover:bg-white/[0.14] border border-white/20 hover:border-white/35 px-2.5 py-2 text-xs font-semibold rounded-xl text-white/90 hover:text-white cursor-pointer shrink-0 whitespace-nowrap select-none touch-manipulation transition-colors active:scale-95"
            >
              বিস্তারিত
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onBuy(account);
              }}
              disabled={isSold || isPending}
              className={`px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-bold rounded-xl shrink-0 whitespace-nowrap select-none touch-manipulation transition-all cursor-pointer flex items-center gap-1.5 ${
                isSold
                  ? 'bg-zinc-800 text-zinc-400 cursor-not-allowed border border-zinc-700'
                  : isPending
                  ? 'bg-amber-950/80 text-amber-300 border border-amber-500/40 cursor-not-allowed'
                  : 'bg-[#E2136E] hover:bg-[#c80f60] text-white border border-pink-400/30 shadow-[0_4px_14px_rgba(226,19,110,0.3)] active:scale-[0.97]'
              }`}
            >
              {!isSold && !isPending && <ShoppingBag className="w-3.5 h-3.5 shrink-0" />}
              <span>{isSold ? 'বিক্রি শেষ' : isPending ? (isBooked ? 'BOOKED' : 'ডিল চলছে') : 'Buy Now'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
});
