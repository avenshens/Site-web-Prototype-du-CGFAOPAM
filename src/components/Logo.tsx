/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
}

export default function Logo({ className = '', size = 'md', showText = true }: LogoProps) {
  const dimensions = {
    sm: { box: 'w-10 h-10', text: 'text-sm' },
    md: { box: 'w-14 h-14', text: 'text-base' },
    lg: { box: 'w-20 h-20', text: 'text-xl' },
    xl: { box: 'w-32 h-32', text: 'text-2xl' }
  };

  const current = dimensions[size];

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {/* SVG Seal Logo */}
      <div className={`relative flex-shrink-0 ${current.box} rounded-full bg-blue-800 flex items-center justify-center border-2 border-amber-400 shadow-md transition-all duration-300 hover:scale-105`}>
        <svg 
          viewBox="0 0 100 100" 
          className="w-full h-full text-amber-400 fill-current"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Inner ring */}
          <circle cx="50" cy="50" r="45" fill="none" stroke="#fbbf24" strokeWidth="1" strokeDasharray="2,2" />
          
          {/* FAO wheat sheaves left and right */}
          <g id="wheat-sheaf">
            {/* Left side wheat */}
            <path d="M 28,65 C 26,55 30,42 40,32 C 34,42 32,55 34,65 Z" opacity="0.8" />
            <path d="M 26,58 C 23,50 28,40 36,32 M 22,50 C 20,44 26,36 32,30 M 20,40 C 20,35 25,29 30,25" fill="none" stroke="#fbbf24" strokeWidth="1.5" strokeLinecap="round" />
            
            {/* Right side wheat */}
            <path d="M 72,65 C 74,55 70,42 60,32 C 66,42 68,55 66,65 Z" opacity="0.8" />
            <path d="M 74,58 C 77,50 72,40 64,32 M 78,50 C 80,44 74,36 68,30 M 80,40 C 80,35 75,29 70,25" fill="none" stroke="#fbbf24" strokeWidth="1.5" strokeLinecap="round" />
          </g>

          {/* Central Central PAM globe and hands/dove symbol */}
          <circle cx="50" cy="50" r="16" className="text-blue-950 fill-current" stroke="#fbbf24" strokeWidth="1.5" />
          
          {/* Stylized Globe lines */}
          <path d="M 34,50 A 16,16 0 0,0 66,50 Z" fill="none" stroke="#fbbf24" strokeWidth="0.8" opacity="0.5" />
          <path d="M 50,34 A 16,16 0 0,0 50,66 Z" fill="none" stroke="#fbbf24" strokeWidth="0.8" opacity="0.5" />
          <path d="M 37,42 Q 50,48 63,42" fill="none" stroke="#fbbf24" strokeWidth="0.8" opacity="0.4" />
          <path d="M 37,58 Q 50,52 63,58" fill="none" stroke="#fbbf24" strokeWidth="0.8" opacity="0.4" />

          {/* Central Maize/Corn or Food Spike (representing FAO/PAM unity) */}
          <path d="M 50,60 C 47,53 47,43 50,36 C 53,43 53,53 50,60 Z" className="text-amber-400 fill-current" />
          <circle cx="50" cy="42" r="2" className="text-blue-900 fill-current" />
          <circle cx="50" cy="48" r="2.5" className="text-blue-900 fill-current" />
          <circle cx="50" cy="54" r="2" className="text-blue-900 fill-current" />
          
          {/* Leaves */}
          <path d="M 50,56 Q 44,52 46,46 Q 50,50 50,56" />
          <path d="M 50,56 Q 56,52 54,46 Q 50,50 50,56" />

          {/* Golden star on top */}
          <polygon points="50,11 52,16 57,16 53,19 55,24 50,21 45,24 47,19 43,16 48,16" className="text-amber-400 fill-current" />
        </svg>

        {/* Small badge overlay */}
        <span className="absolute -bottom-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-amber-400 text-[8px] font-bold text-blue-950 shadow">
          UN
        </span>
      </div>

      {showText && (
        <div className="flex flex-col">
          <span className={`${current.text} font-bold tracking-tight text-slate-900 dark:text-slate-50 font-sans leading-none`}>
            CGFAOPAM
          </span>
          <span className="text-[9px] font-medium uppercase tracking-wider text-blue-600 font-mono mt-0.5">
            Comité FAO & PAM
          </span>
        </div>
      )}
    </div>
  );
}
