import React from 'react';

interface LogoProps {
  className?: string;
  size?: number; // Size of the icon
  variant?: 'icon' | 'full' | 'horizontal';
}

export default function Logo({ className = '', size = 48, variant = 'horizontal' }: LogoProps) {
  // SVG gradient and filter configurations
  const renderDefs = () => (
    <defs>
      {/* Orange Gradient */}
      <linearGradient id="logo-orange-radial" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#FFA600" />
        <stop offset="50%" stopColor="#FF6B00" />
        <stop offset="100%" stopColor="#D94000" />
      </linearGradient>

      {/* Dark Metallic Gray Gradient */}
      <linearGradient id="logo-gray-metallic" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#555555" />
        <stop offset="40%" stopColor="#2A2A2A" />
        <stop offset="100%" stopColor="#121212" />
      </linearGradient>

      {/* Subtle Shadow Filter for 3D overlap depth */}
      <filter id="logo-depth-shadow" x="-10%" y="-10%" width="130%" height="130%">
        <feDropShadow dx="4" dy="4" stdDeviation="5" floodColor="#000" floodOpacity="0.8" />
      </filter>

      {/* Glow effect for high-fidelity styling */}
      <filter id="logo-orange-glow" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="8" result="blur" />
        <feComposite in="SourceGraphic" in2="blur" operator="over" />
      </filter>
    </defs>
  );

  const LogoIconRaw = ({ inlineSize = 500 }: { inlineSize?: number }) => (
    <svg
      viewBox="0 0 500 500"
      width="100%"
      height="100%"
      className="select-none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {renderDefs()}

      {/* 1. Main elegant glowing outer orange circular ring */}
      <circle
        cx="250"
        cy="250"
        r="232"
        fill="#020202"
        stroke="url(#logo-orange-radial)"
        strokeWidth="11"
        className="drop-shadow-[0_4px_12px_rgba(255,107,0,0.25)]"
      />

      {/* 2. Stylized 'V' Left Segment: Curved Orange Wing */}
      <path
        d="M 125 125 
           L 185 125 
           C 205 125, 230 155, 245 185 
           L 290 280 
           C 305 315, 280 345, 260 365 
           L 242 384 
           C 230 396, 212 396, 200 384 
           L 115 160 
           C 108 145, 115 125, 125 125 Z"
        fill="url(#logo-orange-radial)"
        filter="url(#logo-depth-shadow)"
      />

      {/* 3. Stylized 'V' Right Segment: Sleek Dark Gray/Charcoal Wing overlapping the left segment */}
      <path
        d="M 390 125 
           L 320 125 
           C 300 125, 280 145, 272 165
           L 254 280
           C 252 292, 258 300, 268 296
           L 352 165
           C 360 150, 375 125, 390 125 Z"
        fill="url(#logo-gray-metallic)"
        filter="url(#logo-depth-shadow)"
      />

      {/* Inner small connection point at V base */}
      <path
        d="M 235 345
           L 253 290
           C 256 280, 266 270, 275 280
           L 260 330
           C 252 345, 242 355, 235 345 Z"
        fill="#1a1a1a"
      />

      {/* 4. Real-time acoustic soundwave visualizer (5 orange bars to the right) */}
      <g transform="translate(45, 20)">
        {/* Bar 1 */}
        <rect
          x="280"
          y="185"
          width="12"
          height="90"
          rx="6"
          fill="url(#logo-orange-radial)"
          className="animate-pulse"
          style={{ animationDuration: '1s' }}
        />
        {/* Bar 2 (tallest, center-ish) */}
        <rect
          x="305"
          y="110"
          width="14"
          height="240"
          rx="7"
          fill="url(#logo-orange-radial)"
          className="animate-pulse"
          style={{ animationDuration: '1.4s' }}
        />
        {/* Bar 3 */}
        <rect
          x="332"
          y="145"
          width="12"
          height="170"
          rx="6"
          fill="url(#logo-orange-radial)"
          className="animate-pulse"
          style={{ animationDuration: '0.8s' }}
        />
        {/* Bar 4 */}
        <rect
          x="356"
          y="180"
          width="10"
          height="100"
          rx="5"
          fill="url(#logo-orange-radial)"
          className="animate-pulse"
          style={{ animationDuration: '1.8s' }}
        />
      </g>
    </svg>
  );

  if (variant === 'icon') {
    return (
      <div className={`relative ${className}`} style={{ width: size, height: size }}>
        <LogoIconRaw />
      </div>
    );
  }

  if (variant === 'full') {
    return (
      <div className={`p-8 rounded-full bg-[#000000] border-2 border-gray-950 flex flex-col items-center justify-center text-center shadow-[0_20px_40px_rgba(0,0,0,0.8)] max-w-sm mx-auto ${className}`}>
        {/* Iconic Ring Symbol */}
        <div style={{ width: size, height: size }} className="mb-4">
          <LogoIconRaw />
        </div>

        {/* Lettering "V A K T R A A   A I" */}
        <h1 className="text-3xl font-black tracking-[0.2em] font-sans text-white uppercase text-center mt-2 flex items-center justify-center gap-1">
          VAKTRA<span className="text-white">A</span> <span className="text-[#FF6B00]">AI</span>
        </h1>

        {/* Sub slogan separator line */}
        <div className="flex items-center gap-3 w-full my-4 justify-center">
          <span className="h-[1px] w-8 bg-[#FF6B00]"></span>
          <span className="text-[9px] font-black uppercase text-[#FF6B00] tracking-widest">AI VOICE NODES</span>
          <span className="h-[1px] w-8 bg-[#FF6B00]"></span>
        </div>

        {/* Custom description text */}
        <p className="text-[10px] uppercase font-bold text-gray-400 tracking-wider font-mono">
          TALK, ENGAGE &amp; CONVERT
        </p>
      </div>
    );
  }

  // default 'horizontal' (for Navbars & Headers)
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {/* Mini logo icon */}
      <div style={{ width: size, height: size }} className="shrink-0">
        <LogoIconRaw />
      </div>

      <div className="flex flex-col select-none">
        <span className="text-lg sm:text-xl font-black font-sans text-white tracking-[0.15em] leading-none uppercase">
          VAKTRA<span className="text-white">A</span> <span className="text-[#FF6B00]">AI</span>
        </span>
        <span className="text-[8px] font-bold text-gray-500 uppercase tracking-[0.12em] block mt-1 font-mono">
          Talk • Engage • Convert
        </span>
      </div>
    </div>
  );
}
