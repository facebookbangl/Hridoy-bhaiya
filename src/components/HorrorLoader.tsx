import React from 'react';
import { Flame } from 'lucide-react';

interface HorrorLoaderProps {
  message?: string;
  mini?: boolean;
}

export const HorrorLoader: React.FC<HorrorLoaderProps> = ({ 
  message = 'লোড হচ্ছে...', 
  mini = false 
}) => {
  if (mini) {
    return (
      <div className="flex items-center justify-center gap-2 p-3 text-xs text-[#d8b4d8]">
        <div className="w-4 h-4 border-2 border-[#ff2a85]/30 border-t-[#ff2a85] rounded-full animate-spin" />
        <span>{message}</span>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4">
      <div className="glass-panel p-6 sm:p-8 rounded-2xl max-w-sm w-full flex flex-col items-center justify-center text-center border border-[#ff2a85]/35">
        <div className="relative w-14 h-14 flex items-center justify-center mb-4">
          <div className="absolute inset-0 rounded-full border-2 border-t-[#ff2a85] border-r-transparent border-b-purple-500 border-l-transparent animate-spin" style={{ animationDuration: '1s' }} />
          <div className="text-[#ff2a85]">
            <Flame className="w-6 h-6 fill-[#ff2a85]/20" />
          </div>
        </div>

        <div className="font-bold text-base text-white mb-1 leading-normal">
          ZERO POINT <span className="text-[#ff2a85]">FF</span>
        </div>
        <p className="text-xs text-[#d8b4d8] leading-relaxed">
          {message}
        </p>
      </div>
    </div>
  );
};
