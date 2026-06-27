import React from 'react';

interface LogoProps {
  className?: string;
  iconOnly?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export default function Logo({ className = '', iconOnly = false, size = 'md' }: LogoProps) {
  const containerSizes = {
    sm: 'w-5 h-5',
    md: 'w-8 h-8',
    lg: 'w-12 h-12',
  };

  const textSizes = {
    sm: 'text-xs sm:text-sm font-bold',
    md: 'text-base sm:text-lg font-extrabold',
    lg: 'text-xl sm:text-2xl font-black',
  };

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {/* Aesthetic, Simple Minimalist Vector Briefcase Logo matching the Purple Theme */}
      <div className={`${containerSizes[size]} shrink-0 select-none`}>
        <svg 
          viewBox="0 0 32 32" 
          className="w-full h-full overflow-visible" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Elegant Top Handle */}
          <path 
            d="M11 8V6C11 4.9 11.9 4 13 4H19C20.1 4 21 4.9 21 6V8" 
            stroke="#C084FC" 
            strokeWidth="2.5" 
            strokeLinecap="round" 
          />
          
          {/* Briefcase Main body */}
          <rect x="4" y="8" width="24" height="18" rx="4.5" fill="#A855F7" />
          
          {/* 3D Depth Flap */}
          <path 
            d="M4 14C4 14 10 17 16 17C22 17 28 14 28 14V22C28 24.2 26.2 26 24 26H8C5.8 26 4 24.2 4 22V14Z" 
            fill="#6D28D9" 
            opacity="0.6" 
          />
          
          {/* Aesthetic Gold Center Clasp */}
          <rect x="14" y="14" width="4" height="4" rx="1.2" fill="#FBBF24" />
          <circle cx="16" cy="16" r="1" fill="#D97706" />
        </svg>
      </div>

      {!iconOnly && (
        <div className="flex flex-col text-left leading-none select-none">
          <span className={`${textSizes[size]} tracking-tight text-white font-display`}>
            faithly<span className="text-[#A855F7] drop-shadow-[0_0_8px_rgba(168,85,247,0.35)]">hire</span>
          </span>
          {size === 'lg' && (
            <span className="text-[10px] text-neutral-400 font-semibold tracking-wide mt-1">
              Your journey. Your dream job. We help you get there.
            </span>
          )}
        </div>
      )}
    </div>
  );
}
