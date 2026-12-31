import React from 'react';
import { BadgeCheck, MessageCircle } from 'lucide-react';
import { formatWhatsAppUrl, OFFICIAL_WHATSAPP_NUMBER } from '../utils/whatsapp';

interface AdminHeroBannerProps {
  whatsappNumber?: string;
}

const ADMIN_PHOTO_SRC = '/assets/aistudio/-6114093788369635342_121_aa26c8a6.jpg';

export const AdminHeroBanner: React.FC<AdminHeroBannerProps> = ({ whatsappNumber }) => {
  // Preserve existing official WhatsApp binding from site settings / constant
  const targetWaNumber = whatsappNumber || OFFICIAL_WHATSAPP_NUMBER;
  const waUrl = formatWhatsAppUrl(
    targetWaNumber,
    'আসসালামু আলাইকুম ADMIN HRIDOY, আমি ZERO POINT FF থেকে Free Fire আইডি কেনাবেচা সম্পর্কে জানতে চাই।'
  );

  return (
    <section
      aria-label="ADMIN HRIDOY - Official Admin"
      className="relative w-full overflow-hidden rounded-2xl border border-white/15 bg-[#0d0714] shadow-[0_12px_36px_rgba(0,0,0,0.5)] aspect-[16/10] sm:aspect-[16/7] md:aspect-[21/8] min-h-[210px] max-h-[340px]"
    >
      {/* Full-bleed single official admin photo */}
      <img
        src={ADMIN_PHOTO_SRC}
        alt="ADMIN HRIDOY - Official Admin of ZERO POINT FF"
        loading="eager"
        decoding="async"
        className="w-full h-full object-cover object-[50%_18%]"
      />

      {/* Sleek dark gradient overlay for crisp text contrast inside the photo */}
      <div
        className="absolute inset-0 bg-gradient-to-t from-[#09040f]/95 via-[#09040f]/45 to-[#09040f]/10 pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-[#09040f]/75 via-[#09040f]/20 to-transparent pointer-events-none"
        aria-hidden="true"
      />

      {/* Subtle top brand hairline */}
      <div
        className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#ff2a85] via-purple-500 to-transparent pointer-events-none"
        aria-hidden="true"
      />

      {/* Verified pill top-right inside photo */}
      <div className="absolute top-3 right-3 sm:top-4 sm:right-4 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-black/65 backdrop-blur-sm border border-emerald-400/40 text-emerald-300 text-[10px] sm:text-[11px] font-bold tracking-wide">
        <BadgeCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
        <span>VERIFIED ADMIN</span>
      </div>

      {/* All text & CTA neatly inside the bottom of the photo */}
      <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div className="min-w-0 space-y-1">
          <div className="text-[10px] sm:text-[11px] font-bold tracking-[0.16em] uppercase text-pink-300 leading-snug">
            ZERO POINT FF · Official Admin
          </div>
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-wide text-white leading-tight">
            ADMIN HRIDOY
          </h1>
          <p className="text-xs sm:text-sm text-zinc-200 leading-snug max-w-md">
            নিরাপদ Free Fire অ্যাকাউন্ট কেনাবেচা ও ২৪/৭ সরাসরি সাপোর্ট
          </p>
        </div>

        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 self-start sm:self-end px-4 py-2 sm:py-2.5 rounded-xl bg-[#25D366] hover:bg-[#1ebe5d] text-black text-xs sm:text-sm font-bold transition-colors active:scale-[0.98] touch-manipulation whitespace-nowrap shrink-0 shadow-lg"
        >
          <MessageCircle className="w-4 h-4 shrink-0" />
          <span>WhatsApp</span>
        </a>
      </div>
    </section>
  );
};
