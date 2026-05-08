import { type SVGProps } from "react";

const baseProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

type IconProps = SVGProps<SVGSVGElement>;

export const ChevronLeft = (p: IconProps) => (
  <svg {...baseProps} {...p}><path d="M15 6l-6 6 6 6" /></svg>
);
export const ChevronRight = (p: IconProps) => (
  <svg {...baseProps} {...p}><path d="M9 6l6 6-6 6" /></svg>
);
export const ChevronDown = (p: IconProps) => (
  <svg {...baseProps} {...p}><path d="M6 9l6 6 6-6" /></svg>
);
export const X = (p: IconProps) => (
  <svg {...baseProps} {...p}><path d="M6 6l12 12M18 6L6 18" /></svg>
);
export const Plus = (p: IconProps) => (
  <svg {...baseProps} {...p}><path d="M12 5v14M5 12h14" /></svg>
);
export const Camera = (p: IconProps) => (
  <svg {...baseProps} {...p}>
    <path d="M3 8a2 2 0 012-2h2.5l1.5-2h6l1.5 2H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V8z"/>
    <circle cx="12" cy="13" r="4"/>
  </svg>
);
export const Mic = (p: IconProps) => (
  <svg {...baseProps} {...p}>
    <rect x="9" y="3" width="6" height="12" rx="3"/>
    <path d="M5 11a7 7 0 0014 0M12 18v3"/>
  </svg>
);
export const Sparkle = (p: IconProps) => (
  <svg {...baseProps} {...p}>
    <path d="M12 4l1.6 4.4L18 10l-4.4 1.6L12 16l-1.6-4.4L6 10l4.4-1.6L12 4z"/>
  </svg>
);
export const SpeechBubble = (p: IconProps) => (
  <svg {...baseProps} {...p}>
    <path d="M21 12a8 8 0 01-8 8H5l3-3v-1A8 8 0 1121 12z"/>
  </svg>
);
export const Star = (p: IconProps) => (
  <svg {...baseProps} {...p}>
    <path d="M12 4l1.8 5.4L19 11l-5.2 1.6L12 18l-1.8-5.4L5 11l5.2-1.6L12 4z"/>
  </svg>
);
export const MoreDots = (p: IconProps) => (
  <svg {...baseProps} {...p}>
    <circle cx="6" cy="12" r="1.4"/>
    <circle cx="12" cy="12" r="1.4"/>
    <circle cx="18" cy="12" r="1.4"/>
  </svg>
);
export const Check = (p: IconProps) => (
  <svg {...baseProps} {...p}><path d="M5 13l4 4L19 7"/></svg>
);
export const Circle = (p: IconProps) => (
  <svg {...baseProps} {...p}><circle cx="12" cy="12" r="8"/></svg>
);
export const Stethoscope = (p: IconProps) => (
  <svg {...baseProps} {...p}>
    <path d="M6 3v6a4 4 0 008 0V3M10 18a4 4 0 008 0v-2"/>
    <circle cx="18" cy="14" r="2"/>
  </svg>
);
export const Send = (p: IconProps) => (
  <svg {...baseProps} {...p}><path d="M3 12l18-9-7 18-3-7-8-2z"/></svg>
);
export const Pencil = (p: IconProps) => (
  <svg {...baseProps} {...p}>
    <path d="M4 20l4-1 12-12-3-3L5 16l-1 4z"/>
  </svg>
);
export const QuestionMark = (p: IconProps) => (
  <svg {...baseProps} {...p}>
    <path d="M9 9a3 3 0 116 0c0 2-3 2-3 4M12 17v.01"/>
  </svg>
);
export const Heart = (p: IconProps) => (
  <svg {...baseProps} {...p}>
    <path d="M12 20s-7-4-7-10a4 4 0 017-2 4 4 0 017 2c0 6-7 10-7 10z"/>
  </svg>
);
export const Syringe = (p: IconProps) => (
  <svg {...baseProps} {...p}>
    <path d="M16 4l4 4M14 6l4 4M9 11l4 4-7 7-3-3 1-1-1-1 1-1-1-1 1-1 5-5z"/>
  </svg>
);
export const Pill = (p: IconProps) => (
  <svg {...baseProps} {...p}>
    <rect x="2" y="9" width="20" height="6" rx="3" transform="rotate(-30 12 12)"/>
    <path d="M9 7l6 6"/>
  </svg>
);
export const Document = (p: IconProps) => (
  <svg {...baseProps} {...p}>
    <path d="M6 3h9l5 5v13a1 1 0 01-1 1H6a1 1 0 01-1-1V4a1 1 0 011-1z"/>
    <path d="M14 3v6h6"/>
  </svg>
);
export const Chart = (p: IconProps) => (
  <svg {...baseProps} {...p}>
    <path d="M4 20V4M4 20h16M8 16l3-4 3 2 5-7"/>
  </svg>
);
export const Alert = (p: IconProps) => (
  <svg {...baseProps} {...p}>
    <path d="M12 4l10 17H2L12 4zM12 10v4M12 17v.01"/>
  </svg>
);
export const Home = (p: IconProps) => (
  <svg {...baseProps} {...p}>
    <path d="M4 11l8-7 8 7v9a1 1 0 01-1 1h-4v-6h-6v6H5a1 1 0 01-1-1v-9z"/>
  </svg>
);
export const User = (p: IconProps) => (
  <svg {...baseProps} {...p}>
    <circle cx="12" cy="8" r="4"/>
    <path d="M4 21a8 8 0 0116 0"/>
  </svg>
);
export const Folder = (p: IconProps) => (
  <svg {...baseProps} {...p}>
    <path d="M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V7z"/>
  </svg>
);
export const Settings = (p: IconProps) => (
  <svg {...baseProps} {...p}>
    <circle cx="12" cy="12" r="3"/>
    <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 01-2.83 2.83l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09a1.65 1.65 0 00-1-1.51 1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09a1.65 1.65 0 001.51-1 1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06a1.65 1.65 0 001.82.33h0a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51h0a1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06a1.65 1.65 0 00-.33 1.82v0a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"/>
  </svg>
);
