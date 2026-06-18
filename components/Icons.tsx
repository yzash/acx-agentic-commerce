// Monoline SVG icons — stroke 1.5, no fill, currentColor. Doctrine-compliant.
import React from "react";

type P = { size?: number; className?: string };

const base = (size: number) => ({
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
});

export const IconPhone = ({ size = 18, className }: P) => (
  <svg {...base(size)} className={className}>
    <rect x="7" y="3" width="10" height="18" />
    <line x1="11" y1="18.5" x2="13" y2="18.5" />
  </svg>
);

export const IconMonitor = ({ size = 18, className }: P) => (
  <svg {...base(size)} className={className}>
    <rect x="3" y="4" width="18" height="12" />
    <line x1="9" y1="20" x2="15" y2="20" />
    <line x1="12" y1="16" x2="12" y2="20" />
  </svg>
);

export const IconStore = ({ size = 18, className }: P) => (
  <svg {...base(size)} className={className}>
    <path d="M4 9V20H20V9" />
    <path d="M3 9L4.5 4H19.5L21 9" />
    <line x1="3" y1="9" x2="21" y2="9" />
  </svg>
);

export const IconCart = ({ size = 18, className }: P) => (
  <svg {...base(size)} className={className}>
    <circle cx="9" cy="20" r="1" />
    <circle cx="18" cy="20" r="1" />
    <path d="M2 3H4L6 15H19L21 6H5" />
  </svg>
);

export const IconSend = ({ size = 18, className }: P) => (
  <svg {...base(size)} className={className}>
    <line x1="21" y1="3" x2="10" y2="14" />
    <path d="M21 3L14 21L10 14L3 10L21 3Z" />
  </svg>
);

export const IconUser = ({ size = 18, className }: P) => (
  <svg {...base(size)} className={className}>
    <circle cx="12" cy="8" r="4" />
    <path d="M4 21C4 16 8 15 12 15C16 15 20 16 20 21" />
  </svg>
);

export const IconSpark = ({ size = 18, className }: P) => (
  <svg {...base(size)} className={className}>
    <path d="M12 3V8M12 16V21M3 12H8M16 12H21" />
    <path d="M12 9L13 11L15 12L13 13L12 15L11 13L9 12L11 11L12 9Z" />
  </svg>
);

export const IconCheck = ({ size = 18, className }: P) => (
  <svg {...base(size)} className={className}>
    <path d="M4 12L10 18L20 6" />
  </svg>
);

export const IconPin = ({ size = 18, className }: P) => (
  <svg {...base(size)} className={className}>
    <path d="M12 21C12 21 19 14.5 19 9C19 5 16 2.5 12 2.5C8 2.5 5 5 5 9C5 14.5 12 21 12 21Z" />
    <circle cx="12" cy="9" r="2.5" />
  </svg>
);

export const IconWallet = ({ size = 18, className }: P) => (
  <svg {...base(size)} className={className}>
    <rect x="3" y="6" width="18" height="13" />
    <path d="M3 9H21" />
    <circle cx="17" cy="14" r="1" />
  </svg>
);

export const IconLayers = ({ size = 18, className }: P) => (
  <svg {...base(size)} className={className}>
    <path d="M12 3L21 8L12 13L3 8L12 3Z" />
    <path d="M3 13L12 18L21 13" />
  </svg>
);

export const IconPlus = ({ size = 18, className }: P) => (
  <svg {...base(size)} className={className}>
    <line x1="12" y1="5" x2="12" y2="19" />
    <line x1="5" y1="12" x2="19" y2="12" />
  </svg>
);

export const IconPlay = ({ size = 18, className }: P) => (
  <svg {...base(size)} className={className}>
    <path d="M6 4L20 12L6 20V4Z" />
  </svg>
);

export const IconReset = ({ size = 18, className }: P) => (
  <svg {...base(size)} className={className}>
    <path d="M3 12A9 9 0 1 0 6 5.3" />
    <path d="M3 4V9H8" />
  </svg>
);
