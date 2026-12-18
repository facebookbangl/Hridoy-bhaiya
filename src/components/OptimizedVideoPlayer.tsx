import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Play, RotateCcw, AlertCircle, X, ExternalLink, Loader2 } from 'lucide-react';
import { extractYouTubeId } from '../utils/mediaStorage';

// Global playback coordinator: ensures only one video is active at any time
type VideoListener = (activeId: string | null) => void;
const listeners = new Set<VideoListener>();
let currentActiveVideoId: string | null = null;

export function setActiveVideo(id: string | null) {
  currentActiveVideoId = id;
  listeners.forEach((listener) => listener(id));
}

export function subscribeToActiveVideo(listener: VideoListener) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

interface OptimizedVideoPlayerProps {
  id: string; // Unique identifier (e.g. account code or code + context)
  videoUrl: string;
  posterUrl?: string;
  title?: string;
  autoPlayOnSelect?: boolean;
  className?: string;
  aspectRatio?: 'video' | 'square' | 'auto';
  onClose?: () => void;
  showCloseButton?: boolean;
}

export const OptimizedVideoPlayer: React.FC<OptimizedVideoPlayerProps> = ({
  id,
  videoUrl,
  posterUrl,
  title = 'Gameplay Video',
  autoPlayOnSelect = false,
  className = '',
  aspectRatio = 'video',
  onClose,
  showCloseButton = true,
}) => {
  const [isPlaying, setIsPlaying] = useState(autoPlayOnSelect);
  const [isBuffering, setIsBuffering] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [retryCount, setRetryCount] = useState(0);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const isPlayingRef = useRef(isPlaying);
  isPlayingRef.current = isPlaying;

  const ytId = extractYouTubeId(videoUrl);
  const isDirectVideo = Boolean(
    !ytId && (videoUrl.includes('.mp4') || videoUrl.includes('.webm') || videoUrl.startsWith('data:') || videoUrl.startsWith('/'))
  );

  // Subscribe once per id: pause this video if another starts playing
  useEffect(() => {
    const unsubscribe = subscribeToActiveVideo((activeId) => {
      if (activeId !== id && isPlayingRef.current) {
        setIsPlaying(false);
        setIsBuffering(false);
        if (videoRef.current) {
          videoRef.current.pause();
        }
      }
    });
    return unsubscribe;
  }, [id]);

  // Clean up active video pointer on unmount
  useEffect(() => {
    return () => {
      if (currentActiveVideoId === id) {
        setActiveVideo(null);
      }
    };
  }, [id]);

  const handleStartPlay = useCallback(() => {
    setHasError(false);
    setIsBuffering(Boolean(!ytId));
    setIsPlaying(true);
    setActiveVideo(id);
  }, [id, ytId]);

  const handleStop = useCallback(() => {
    setIsPlaying(false);
    setIsBuffering(false);
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
    if (currentActiveVideoId === id) {
      setActiveVideo(null);
    }
    if (onClose) {
      onClose();
    }
  }, [id, onClose]);

  const handleRetry = useCallback(() => {
    setHasError(false);
    setErrorMessage('');
    setRetryCount((prev) => prev + 1);
    setIsBuffering(true);
    if (videoRef.current) {
      videoRef.current.load();
      videoRef.current.play().catch(() => {});
    }
  }, []);

  const aspectClass = aspectRatio === 'video' ? 'aspect-video' : aspectRatio === 'square' ? 'aspect-square' : '';

  // Lightweight poster thumbnail (mqdefault is lighter and faster on slow mobile connections)
  const effectivePoster = posterUrl || (ytId ? `https://i.ytimg.com/vi/${ytId}/hqdefault.jpg` : '/zero_point_logo.png');

  // YOUTUBE EMBED (mounted ONLY after explicit user click; no loading="lazy" so it starts immediately on click)
  if (isPlaying && ytId) {
    return (
      <div className={`relative w-full ${aspectClass} bg-black overflow-hidden select-none ${className}`}>
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${ytId}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
          title={title}
          className="w-full h-full border-0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />

        <div className="absolute top-2 right-2 flex items-center gap-1.5 z-30">
          <a
            href={`https://youtu.be/${ytId}`}
            target="_blank"
            rel="noopener noreferrer"
            className="p-1.5 rounded-lg bg-black/85 hover:bg-black text-white border border-white/20 transition-colors text-xs flex items-center gap-1 active:scale-95"
            title="YouTube অ্যাপে দেখুন"
            aria-label="YouTube অ্যাপে দেখুন"
          >
            <ExternalLink className="w-3.5 h-3.5 text-red-400" />
            <span className="hidden sm:inline text-[11px] font-medium">YouTube</span>
          </a>

          {showCloseButton && (
            <button
              type="button"
              onClick={handleStop}
              className="p-1.5 rounded-lg bg-black/85 hover:bg-red-600 text-white transition-colors border border-white/20 cursor-pointer active:scale-95"
              title="ভিডিও বন্ধ করুন"
              aria-label="ভিডিও বন্ধ করুন"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>
    );
  }

  // DIRECT MP4/WEBM VIDEO (mounted ONLY after explicit user click; preload="none" prevents background downloads)
  if (isPlaying && isDirectVideo) {
    return (
      <div className={`relative w-full ${aspectClass} bg-black overflow-hidden select-none flex items-center justify-center ${className}`}>
        <video
          key={`${videoUrl}-${retryCount}`}
          ref={videoRef}
          src={videoUrl}
          poster={effectivePoster}
          controls
          autoPlay
          playsInline
          preload="none"
          className="w-full h-full object-contain"
          onLoadStart={() => setIsBuffering(true)}
          onWaiting={() => setIsBuffering(true)}
          onCanPlay={() => setIsBuffering(false)}
          onPlaying={() => {
            setIsBuffering(false);
            setHasError(false);
          }}
          onError={(e) => {
            setIsBuffering(false);
            setHasError(true);
            const err = e.currentTarget.error;
            let msg = 'ভিডিও লোড হতে সমস্যা হয়েছে।';
            if (err?.code === 2) msg = 'নেটওয়ার্ক ড্রপ হয়েছে। সংযোগ পরীক্ষা করুন।';
            if (err?.code === 3) msg = 'ভিডিও ডিকোড হতে সমস্যা হয়েছে।';
            if (err?.code === 4) msg = 'ভিডিও ফরম্যাট এই ডিভাইসে সাপোর্ট করছে না।';
            setErrorMessage(msg);
          }}
        >
          আপনার ব্রাউজার সরাসরি এই ভিডিও সাপোর্ট করে না।
        </video>

        {isBuffering && !hasError && (
          <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center gap-2 pointer-events-none z-20">
            <Loader2 className="w-7 h-7 text-[#ff2a85] animate-spin" />
            <span className="text-xs font-semibold text-white">ভিডিও লোড হচ্ছে...</span>
          </div>
        )}

        {hasError && (
          <div className="absolute inset-0 bg-black/92 p-4 flex flex-col items-center justify-center gap-3 text-center z-25">
            <AlertCircle className="w-7 h-7 text-amber-400" />
            <p className="text-xs text-zinc-200 max-w-xs leading-relaxed">{errorMessage || 'ভিডিও প্লে করতে ব্যর্থ হয়েছে।'}</p>
            <div className="flex items-center gap-2 mt-1">
              <button
                type="button"
                onClick={handleRetry}
                className="px-3.5 py-1.5 rounded-lg bg-[#ff2a85] hover:bg-[#e01972] text-white text-xs font-bold flex items-center gap-1.5 active:scale-95 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>আবার চেষ্টা করুন</span>
              </button>
              <button
                type="button"
                onClick={handleStop}
                className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-semibold active:scale-95 cursor-pointer"
              >
                বন্ধ করুন
              </button>
            </div>
          </div>
        )}

        {showCloseButton && (
          <div className="absolute top-2 right-2 z-30">
            <button
              type="button"
              onClick={handleStop}
              className="p-1.5 rounded-lg bg-black/85 hover:bg-red-600 text-white transition-colors border border-white/20 cursor-pointer active:scale-95"
              title="ভিডিও বন্ধ করুন"
              aria-label="ভিডিও বন্ধ করুন"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>
    );
  }

  // LIGHTWEIGHT POSTER PREVIEW (Zero video network request until user taps Play)
  return (
    <div
      className={`relative w-full ${aspectClass} bg-[#140d1c] overflow-hidden group/thumb cursor-pointer select-none ${className}`}
      onClick={handleStartPlay}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleStartPlay();
        }
      }}
      aria-label={`প্লে করুন: ${title}`}
    >
      <img
        src={effectivePoster}
        alt={title}
        loading="lazy"
        decoding="async"
        width="480"
        height="270"
        className="w-full h-full object-cover"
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

      <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/20 pointer-events-none" />

      <div className="absolute inset-0 m-auto w-12 h-9 sm:w-14 sm:h-10 rounded-xl bg-red-600/95 text-white flex items-center justify-center shadow-[0_4px_14px_rgba(0,0,0,0.5)] group-hover/thumb:bg-red-600 active:scale-95 transition-transform duration-150 z-10 border border-white/25">
        <Play className="w-5 h-5 sm:w-6 sm:h-6 fill-white text-white ml-0.5" />
      </div>

      <div className="absolute bottom-2 left-2 z-10">
        <span className="bg-black/85 text-white text-[10px] font-bold px-2 py-0.5 rounded border border-white/15">
          {ytId ? 'YouTube' : 'ভিডিও'}
        </span>
      </div>
    </div>
  );
};
