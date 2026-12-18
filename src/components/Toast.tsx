import React from 'react';
import { CheckCircle2 } from 'lucide-react';

interface ToastProps {
  message: string | null;
}

export const Toast: React.FC<ToastProps> = ({ message }) => {
  if (!message) return null;

  return (
    <div className="fixed top-20 right-3 sm:right-4 z-50 max-w-[calc(100vw-24px)]">
      <div className="px-4 py-2.5 rounded-xl bg-[#1d1024] border border-[#ff2a85]/70 text-white text-xs sm:text-sm font-semibold shadow-[0_8px_24px_rgba(0,0,0,0.5)] flex items-center gap-2 leading-relaxed">
        <CheckCircle2 className="w-4 h-4 text-[#ff2a85] shrink-0" />
        <span>{message}</span>
      </div>
    </div>
  );
};
