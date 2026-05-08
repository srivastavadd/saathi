import { type SVGProps } from "react";

const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.4,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

/** Welcome — abstract parent + child silhouettes, no faces. */
export function IllWelcome(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 280 280" className="text-sage-deep" {...props}>
      <defs>
        <radialGradient id="welcomeGlow" cx="50%" cy="55%" r="55%">
          <stop offset="0%" stopColor="#C4D2B6" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#C4D2B6" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="140" cy="155" r="110" fill="url(#welcomeGlow)" />
      <g {...base}>
        {/* parent figure (taller) */}
        <circle cx="118" cy="100" r="14" />
        <path d="M118 114 Q116 145 110 175 Q108 200 110 220" />
        <path d="M118 130 Q140 130 152 145" />
        {/* child figure (smaller, beside) */}
        <circle cx="172" cy="155" r="10" />
        <path d="M172 165 Q172 195 168 220" />
        {/* connecting curve — holding hands */}
        <path d="M152 155 Q160 158 162 165" />
        {/* horizon line */}
        <path d="M70 240 Q140 248 220 240" strokeWidth="1" opacity="0.5" />
      </g>
    </svg>
  );
}

/** Camera — phone hovering over a paper card. */
export function IllCamera(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 200 200" className="text-sage-deep" {...props}>
      <defs>
        <radialGradient id="camGlow" cx="50%" cy="50%" r="55%">
          <stop offset="0%" stopColor="#C4D2B6" stopOpacity="0.30" />
          <stop offset="100%" stopColor="#C4D2B6" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="100" cy="100" r="85" fill="url(#camGlow)" />
      <g {...base}>
        {/* paper card below */}
        <rect x="38" y="118" width="124" height="56" rx="8" />
        <path d="M55 138 H145 M55 152 H120 M55 164 H100" opacity="0.7" />
        {/* phone above */}
        <rect x="68" y="36" width="64" height="86" rx="11" />
        <circle cx="100" cy="80" r="13" />
        <circle cx="100" cy="80" r="5" />
        {/* dotted lines */}
        <path d="M85 110 L75 122 M115 110 L125 122" strokeDasharray="2 4" opacity="0.6" />
      </g>
    </svg>
  );
}

/** Memory jar — abstract empty vessel. */
export function IllJar(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 240 240" className="text-rose-deep" {...props}>
      <defs>
        <radialGradient id="jarGlow" cx="50%" cy="55%" r="50%">
          <stop offset="0%" stopColor="#E8D5CE" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#E8D5CE" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="120" cy="135" r="95" fill="url(#jarGlow)" />
      <g {...base}>
        {/* jar */}
        <path d="M85 75 H155 V92 Q170 102 170 122 V190 Q170 212 150 212 H90 Q70 212 70 190 V122 Q70 102 85 92 Z" />
        {/* lid line */}
        <path d="M75 75 H165" strokeWidth="1.6" />
        <path d="M85 65 H155" opacity="0.6" />
        {/* floating bits inside */}
        <circle cx="105" cy="155" r="2.5" />
        <circle cx="135" cy="170" r="2.5" />
        <circle cx="120" cy="138" r="2.5" />
      </g>
    </svg>
  );
}

/** Two figures linked — co-parent. */
export function IllCoParent(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 240 200" className="text-sage-deep" {...props}>
      <g {...base}>
        <circle cx="80" cy="80" r="14" />
        <path d="M80 94 Q76 130 84 160" />
        <circle cx="160" cy="80" r="14" />
        <path d="M160 94 Q164 130 156 160" />
        <path d="M95 100 Q120 88 145 100" strokeDasharray="3 4" opacity="0.6" />
      </g>
    </svg>
  );
}

/** Breath visual for wellness sheet — refined */
export function BreathVisual({ animate = true }: { animate?: boolean }) {
  return (
    <div className="w-[160px] h-[160px] flex items-center justify-center relative">
      {/* Outer halo — barely visible */}
      <div className="absolute inset-0 rounded-full bg-sage-glow blur-2xl" />
      <svg viewBox="0 0 160 160" className="text-sage w-full h-full relative">
        <circle
          cx="80"
          cy="80"
          r="55"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeOpacity="0.25"
        />
        <circle
          cx="80"
          cy="80"
          r="48"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeOpacity="0.7"
          className={animate ? "origin-center animate-breath-v2" : ""}
        />
      </svg>
      <style>{`
        @keyframes breath-v2 {
          0%, 100% { transform: scale(0.92); opacity: 0.55; }
          50% { transform: scale(1.16); opacity: 0.95; }
        }
        .animate-breath-v2 {
          animation: breath-v2 6s cubic-bezier(0.4, 0, 0.2, 1) infinite;
          transform-origin: center;
          transform-box: fill-box;
        }
        @media (prefers-reduced-motion: reduce) {
          .animate-breath-v2 { animation: none; }
        }
      `}</style>
    </div>
  );
}
