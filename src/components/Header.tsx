import React from 'react';
import { Lock, MessageCircle, Gem } from 'lucide-react';
import { SiteSettings } from '../types';
import { formatWhatsAppUrl } from '../utils/whatsapp';

interface HeaderProps {
  settings: SiteSettings;
  onOpenAdmin: () => void;
  onNavigateTo: (sectionId: string) => void;
  onOpenWelcomePopup?: () => void;
  onOpenTopUp?: () => void;
  onOpenYouTubePopup?: () => void;
}

export const Header: React.FC<HeaderProps> = React.memo(({ settings, onOpenAdmin, onNavigateTo }) => {

  return (
    <header className="sticky top-0 z-40 bg-[#0e0716]/95 border-b border-white/10 shadow-[0_4px_20px_rgba(0,0,0,0.45)]">
      <div className="max-w-6xl mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-3">
        {/* Brand Zone */}
        <div
          onClick={() => onNavigateTo('store-top')}
          className="flex items-center gap-2.5 sm:gap-3 cursor-pointer group shrink-0 select-none"
          title="ZERO POINT FF - হোম পেজ"
        >
          <div className="relative shrink-0">
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full p-[2px] bg-gradient-to-tr from-amber-400 via-[#ff2a85] to-purple-600 shadow-[0_0_12px_rgba(255,42,133,0.45)] flex items-center justify-center">
              <img
                src={settings.logoUrl || '/zero_point_logo.png'}
                alt="ZERO POINT FF Official Logo"
                width="44"
                height="44"
                loading="eager"
                fetchPriority="high"
                decoding="async"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  if (target.src !== '/zero_point_logo.png') {
                    target.src = '/zero_point_logo.png';
                  }
                }}
                className="w-full h-full rounded-full object-cover aspect-square bg-black"
              />
            </div>
            <span className="absolute -bottom-0.5 -right-0.5 bg-emerald-500 text-black text-[8px] font-black px-1 py-0.5 rounded-full border border-black leading-none">
              LIVE
            </span>
          </div>
          <div className="flex flex-col justify-center min-w-0">
            <div className="font-bold text-sm sm:text-base flex items-center gap-1 text-white leading-normal whitespace-nowrap">
              <span>ZERO POINT</span>
              <span className="text-[#ff2a85]">FF</span>
            </div>
          </div>
        </div>

        {/* Navigation Links for Desktop */}
        <nav className="hidden md:flex items-center gap-1.5 lg:gap-2.5 text-xs font-semibold text-[#d8b4d8]">
          <button
            type="button"
            onClick={() => onNavigateTo('id-grid-section')}
            className="px-3 py-1.5 rounded-xl hover:bg-white/[0.08] hover:text-white border border-transparent hover:border-white/10 transition-colors cursor-pointer whitespace-nowrap"
          >
            আইডি সমূহ
          </button>
          <button
            type="button"
            onClick={() => onNavigateTo('reviews-section')}
            className="px-3 py-1.5 rounded-xl hover:bg-white/[0.08] hover:text-white border border-transparent hover:border-white/10 transition-colors cursor-pointer whitespace-nowrap"
          >
            গ্রাহক রিভিউ
          </button>
          <button
            type="button"
            onClick={() => onNavigateTo('tutorial-video-section')}
            className="px-3 py-1.5 rounded-xl text-amber-300 hover:text-white bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 font-semibold transition-colors whitespace-nowrap cursor-pointer flex items-center gap-1"
          >
            <span>গাইড ভিডিও</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigateTo('rules-section')}
            className="px-3 py-1.5 rounded-xl hover:bg-white/[0.08] hover:text-white border border-transparent hover:border-white/10 transition-colors cursor-pointer whitespace-nowrap"
          >
            ডিল নিয়মাবলী
          </button>
          <button
            type="button"
            onClick={() => onNavigateTo('social-media-section')}
            className="px-3 py-1.5 rounded-xl hover:bg-white/[0.08] hover:text-white border border-transparent hover:border-white/10 transition-colors cursor-pointer whitespace-nowrap"
          >
            সোশ্যাল মিডিয়া
          </button>
          <a
            href={formatWhatsAppUrl(settings.whatsappNumber, 'আসসালামু আলাইকুম ZERO POINT FF, আমি আমার একটি ফ্রি ফায়ার একাউন্ট বিক্রি করতে চাই।')}
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-1.5 rounded-xl text-emerald-300 hover:text-white bg-emerald-500/10 hover:bg-emerald-500/25 border border-emerald-500/30 hover:border-emerald-400 font-semibold transition-colors whitespace-nowrap cursor-pointer flex items-center gap-1"
          >
            <span>একাউন্ট বিক্রি করুন</span>
          </a>
        </nav>

        {/* Action Controls */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href={formatWhatsAppUrl(
              settings.whatsappNumber,
              'আসসালামু আলাইকুম ZERO POINT FF, আমি আমার একটি ফ্রি ফায়ার একাউন্ট বিক্রি করতে চাই।'
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="h-9 px-2.5 sm:px-3 rounded-xl flex items-center gap-1.5 bg-emerald-600/20 border border-emerald-500/40 text-emerald-300 hover:text-white hover:bg-emerald-600 transition-colors cursor-pointer active:scale-95 shrink-0 text-xs font-semibold whitespace-nowrap"
            title="আপনার ফ্রি ফায়ার একাউন্ট বিক্রি করুন"
            aria-label="আপনার ফ্রি ফায়ার একাউন্ট বিক্রি করুন"
          >
            <div className="w-4 h-4 rounded-full overflow-hidden bg-white p-0.5 shrink-0 flex items-center justify-center">
              <img
                src="/assets/aistudio/images_1d3fa6a5.png"
                alt="WhatsApp"
                width="16"
                height="16"
                className="w-full h-full object-contain"
              />
            </div>
            <span className="hidden xs:inline">একাউন্ট বিক্রি</span>
            <span className="xs:hidden">বিক্রি</span>
          </a>

          <a
            href={formatWhatsAppUrl(settings.whatsappNumber, 'হ্যালো ZERO POINT FF, আমি একটি ফ্রি ফায়ার আইডি সম্পর্কে জানতে চাই।')}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 h-9 px-3 text-xs font-semibold text-emerald-300 bg-emerald-950/60 border border-emerald-500/40 rounded-xl hover:bg-emerald-900/70 transition-colors whitespace-nowrap"
          >
            <MessageCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            <span>হোয়াটসঅ্যাপ</span>
          </a>

          <button
            type="button"
            onClick={onOpenAdmin}
            className="w-9 h-9 rounded-xl flex items-center justify-center bg-white/[0.08] border border-white/15 text-zinc-300 hover:text-white hover:bg-[#ff2a85] hover:border-[#ff2a85] transition-colors cursor-pointer active:scale-95 shrink-0"
            title="এডমিন প্যানেল"
            aria-label="এডমিন প্যানেল"
          >
            <Lock className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
});
