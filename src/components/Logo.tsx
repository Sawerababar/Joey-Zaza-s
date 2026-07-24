import React from 'react';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
  variant?: 'yellow-bg' | 'dark-bg' | 'inline';
}

export const Logo: React.FC<LogoProps> = ({
  className = '',
  size = 'md',
  showText = true,
  variant = 'yellow-bg'
}) => {
  const sizeClasses = {
    sm: 'w-9 h-9 text-xs',
    md: 'w-11 h-11 text-sm',
    lg: 'w-14 h-14 text-base',
    xl: 'w-20 h-20 text-xl'
  };

  const textSizes = {
    sm: 'text-sm sm:text-base',
    md: 'text-lg sm:text-xl',
    lg: 'text-2xl sm:text-3xl',
    xl: 'text-3xl sm:text-5xl'
  };

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      {/* Restored Clean Circular JZ Emblem with #FBD914 yellow & black border */}
      <div
        className={`relative ${sizeClasses[size]} rounded-full flex items-center justify-center font-black bg-[#FBD914] text-neutral-950 border-2 border-neutral-950 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] shrink-0 transition-transform hover:scale-105 cursor-pointer`}
      >
        <div className="relative z-10 flex flex-col items-center justify-center leading-none text-center">
          <span className="font-black text-base sm:text-lg tracking-tighter text-neutral-950 font-serif">
            JZ
          </span>
          <span className="text-[6px] font-black tracking-widest uppercase text-neutral-950 -mt-0.5">
            PERTH
          </span>
        </div>
      </div>

      {showText && (
        <div className="flex flex-col justify-center">
          <div className="flex items-center gap-2">
            <span
              className={`font-serif font-black tracking-tight ${textSizes[size]} ${
                variant === 'dark-bg' ? 'text-amber-50' : 'text-neutral-950'
              }`}
            >
              JOEY ZAZA'S
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

