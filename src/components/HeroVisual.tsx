import React from 'react';

/**
 * Lightweight, CSS & SVG abstract 3D-inspired digital hero visual.
 * Respects prefers-reduced-motion via global CSS rules.
 */
export const HeroVisual: React.FC = () => {
  return (
    <div
      className="relative mx-auto flex h-[320px] w-full max-w-[460px] items-center justify-center sm:h-[400px] lg:h-[460px] lg:max-w-[500px]"
      aria-hidden="true"
    >
      {/* Ambient soft blue/cyan glow */}
      <div className="hero-orb pointer-events-none absolute inset-6 rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.28)_0%,rgba(54,201,255,0.12)_38%,transparent_72%)] blur-2xl" />

      {/* Outer orbital ring */}
      <div className="hero-ring-slow pointer-events-none absolute h-[280px] w-[280px] rounded-full border border-[#25334D]/80 sm:h-[360px] sm:w-[360px] lg:h-[410px] lg:w-[410px]">
        <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-[#36C9FF] shadow-[0_0_12px_rgba(54,201,255,0.9)]" />
        <span className="absolute bottom-8 right-6 h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
      </div>

      {/* Tilted elliptical tech ring */}
      <div className="pointer-events-none absolute h-[220px] w-[280px] -rotate-12 rounded-[100%] border border-[#36C9FF]/25 sm:h-[270px] sm:w-[380px] lg:h-[300px] lg:w-[430px]" />

      {/* Core glassmorphic geometric cube / prism composition */}
      <div className="hero-float relative flex h-[220px] w-[220px] items-center justify-center sm:h-[270px] sm:w-[270px]">
        {/* Back offset plate */}
        <div className="absolute inset-4 rotate-12 rounded-3xl border border-[#2563EB]/30 bg-[#10182B]/40 backdrop-blur-sm" />

        {/* Main glass prism panel */}
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-3xl border border-[#25334D] bg-[linear-gradient(145deg,rgba(16,24,43,0.88),rgba(8,13,27,0.94))] shadow-[0_24px_80px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-xl">
          {/* Subtle inner circuit grid */}
          <svg
            viewBox="0 0 260 260"
            className="h-full w-full opacity-90"
            fill="none"
          >
            <defs>
              <linearGradient id="hv-edge" x1="20" y1="20" x2="240" y2="240" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#36C9FF" stopOpacity="0.95" />
                <stop offset="50%" stopColor="#2563EB" stopOpacity="0.7" />
                <stop offset="100%" stopColor="#36C9FF" stopOpacity="0.2" />
              </linearGradient>
              <linearGradient id="hv-plane-a" x1="130" y1="44" x2="62" y2="176" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#2563EB" stopOpacity="0.34" />
                <stop offset="100%" stopColor="#080D1B" stopOpacity="0.65" />
              </linearGradient>
              <linearGradient id="hv-plane-b" x1="130" y1="44" x2="198" y2="176" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#36C9FF" stopOpacity="0.28" />
                <stop offset="100%" stopColor="#10182B" stopOpacity="0.7" />
              </linearGradient>
              <pattern id="hv-dots" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
                <circle cx="1" cy="1" r="1" fill="#94A3B8" fillOpacity="0.2" />
              </pattern>
            </defs>

            <rect width="260" height="260" fill="url(#hv-dots)" />

            {/* Subtle diagonal circuit lines */}
            <path d="M0 64H44L68 88" stroke="#2563EB" strokeOpacity="0.4" strokeWidth="1.2" />
            <circle cx="68" cy="88" r="2.5" fill="#36C9FF" />
            <path d="M260 196H214L192 174" stroke="#36C9FF" strokeOpacity="0.38" strokeWidth="1.2" />
            <circle cx="192" cy="174" r="2.5" fill="#36C9FF" />

            {/* Isometric 3D wireframe cube */}
            <polygon points="130,46 198,85 130,124 62,85" fill="#36C9FF" fillOpacity="0.12" stroke="url(#hv-edge)" strokeWidth="1.5" />
            <polygon points="62,85 130,124 130,202 62,163" fill="url(#hv-plane-a)" stroke="#2563EB" strokeOpacity="0.7" strokeWidth="1.4" />
            <polygon points="198,85 130,124 130,202 198,163" fill="url(#hv-plane-b)" stroke="#36C9FF" strokeOpacity="0.6" strokeWidth="1.4" />

            {/* Inner precision geometric core (echoes NexByte N mark) */}
            <path
              d="M104 150V108H116L144 140V108H156V150H144L116 118V150H104Z"
              fill="#FFFFFF"
              fillOpacity="0.92"
            />
            <rect x="104" y="108" width="6" height="6" fill="#36C9FF" />
            <rect x="150" y="144" width="6" height="6" fill="#36C9FF" />

            {/* Vertices */}
            <circle cx="130" cy="46" r="3.2" fill="#36C9FF" />
            <circle cx="198" cy="85" r="2.6" fill="#FFFFFF" />
            <circle cx="62" cy="85" r="2.6" fill="#FFFFFF" />
            <circle cx="130" cy="202" r="3.2" fill="#2563EB" />
          </svg>
        </div>

        {/* Floating minimal chip badge - Top Right */}
        <div className="hero-float-delayed absolute -right-5 -top-4 rounded-xl border border-[#25334D] bg-[#10182B]/90 px-3 py-2 shadow-xl backdrop-blur-md sm:-right-8 sm:-top-5">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#36C9FF]" />
            <span className="text-[11px] font-medium tracking-wide text-slate-200">
              UI Architecture
            </span>
          </div>
        </div>

        {/* Floating minimal chip badge - Bottom Left */}
        <div className="hero-float-slow absolute -bottom-4 -left-5 rounded-xl border border-[#25334D] bg-[#10182B]/90 px-3 py-2 shadow-xl backdrop-blur-md sm:-bottom-6 sm:-left-9">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#2563EB]" />
            <span className="text-[11px] font-medium tracking-wide text-slate-200">
              Performance First
            </span>
          </div>
        </div>

        {/* Subtle geometric floating pixel accents */}
        <span className="pointer-events-none absolute -left-8 top-10 h-3 w-3 rounded-[2px] border border-[#36C9FF]/60 bg-[#36C9FF]/15" />
        <span className="pointer-events-none absolute -right-6 bottom-16 h-2.5 w-2.5 rounded-[2px] bg-[#2563EB]/70" />
      </div>
    </div>
  );
};
