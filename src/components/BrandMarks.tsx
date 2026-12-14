import React from 'react';

export function PrincessCrownMark({
  className = 'w-11 h-8',
  variant = 'magenta',
}: {
  className?: string;
  variant?: 'magenta' | 'gold';
}) {
  const fill = variant === 'magenta' ? '#E0157A' : 'url(#phGoldGrad)';
  return (
    <svg
      viewBox="0 0 64 46"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="phGoldGrad" x1="0" y1="0" x2="64" y2="46" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#A9733F" />
          <stop offset="45%" stopColor="#F3D3A6" />
          <stop offset="100%" stopColor="#D9A36A" />
        </linearGradient>
      </defs>
      {/* 3-pointed crown silhouette with central house cutout */}
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M32 6L41.5 21L56 12L51 36C50.6 38.2 48.7 39.8 46.5 39.8H17.5C15.3 39.8 13.4 38.2 13 36L8 12L22.5 21L32 6ZM32 18.2L24.5 24.4V34.2H29.6V29.2C29.6 28 30.6 27 31.8 27H32.2C33.4 27 34.4 28 34.4 29.2V34.2H39.5V24.4L32 18.2Z"
        fill={fill}
      />
      <circle cx="8" cy="10" r="2.6" fill={fill} />
      <circle cx="32" cy="4" r="3" fill={fill} />
      <circle cx="56" cy="10" r="2.6" fill={fill} />
    </svg>
  );
}

export function PrincessHouseLogo({ className = '' }: { className?: string }) {
  return (
    <div className={`inline-flex flex-col items-center select-none ${className}`}>
      <PrincessCrownMark className="w-12 h-9 md:w-14 md:h-10 mb-1 drop-shadow-[0_4px_14px_rgba(224,21,122,0.45)]" />
      <span className="font-display font-bold text-[22px] md:text-[26px] leading-none text-white tracking-[-0.02em] whitespace-nowrap mt-1">
        Princess House
      </span>
    </div>
  );
}

export function CrownOrnament({ className = 'w-5 h-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="ornamentGold" x1="0" y1="0" x2="36" y2="24" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#A9733F" />
          <stop offset="50%" stopColor="#F3D3A6" />
          <stop offset="100%" stopColor="#D9A36A" />
        </linearGradient>
      </defs>
      <path
        d="M5 19L2.5 7.5L11.5 13L18 4L24.5 13L33.5 7.5L31 19H5Z"
        stroke="url(#ornamentGold)"
        strokeWidth="1.6"
        strokeLinejoin="round"
        fill="rgba(243,211,166,0.14)"
      />
      <circle cx="2.5" cy="6.2" r="1.4" fill="#F3D3A6" />
      <circle cx="18" cy="2.6" r="1.6" fill="#F3D3A6" />
      <circle cx="33.5" cy="6.2" r="1.4" fill="#F3D3A6" />
    </svg>
  );
}

export function GoldDivider({ className = '' }: { className?: string }) {
  return (
    <div
      className={`w-full max-w-[1200px] mx-auto px-6 md:px-16 flex items-center gap-5 ${className}`}
      aria-hidden="true"
    >
      <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#D9A36A]/55 to-[#D9A36A]/20" />
      <CrownOrnament className="w-6 h-4 shrink-0 opacity-85" />
      <div className="h-px flex-1 bg-gradient-to-l from-transparent via-[#D9A36A]/55 to-[#D9A36A]/20" />
    </div>
  );
}

export function ScrollProgressCrown({ progress }: { progress: number }) {
  const clamped = Math.max(0, Math.min(1, progress));
  const fillPercent = Math.round(clamped * 100);
  const clipY = 46 - 46 * clamped;

  return (
    <div
      className="fixed top-5 right-5 md:top-7 md:right-7 z-40 pointer-events-none select-none flex flex-col items-center gap-1"
      aria-label={`Progresso de leitura: ${fillPercent}%`}
    >
      <div className="w-10 h-10 rounded-full glass-wine flex items-center justify-center shadow-[0_10px_30px_rgba(0,0,0,0.45)]">
        <svg viewBox="0 0 64 46" className="w-6 h-5" aria-hidden="true">
          <defs>
            <linearGradient id="progressGold" x1="0" y1="0" x2="64" y2="46" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#A9733F" />
              <stop offset="50%" stopColor="#F3D3A6" />
              <stop offset="100%" stopColor="#D9A36A" />
            </linearGradient>
            <clipPath id="progressClip">
              <rect x="0" y={clipY} width="64" height="46" />
            </clipPath>
          </defs>
          <path
            d="M32 6L41.5 21L56 12L51 36C50.6 38.2 48.7 39.8 46.5 39.8H17.5C15.3 39.8 13.4 38.2 13 36L8 12L22.5 21L32 6Z"
            stroke="#E0157A"
            strokeWidth="3.2"
            strokeLinejoin="round"
            fill="none"
          />
          <path
            d="M32 6L41.5 21L56 12L51 36C50.6 38.2 48.7 39.8 46.5 39.8H17.5C15.3 39.8 13.4 38.2 13 36L8 12L22.5 21L32 6Z"
            fill="url(#progressGold)"
            clipPath="url(#progressClip)"
          />
        </svg>
      </div>
    </div>
  );
}

export function WhatsAppIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.31 20.62C8.76 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.04 14.69 2 12.04 2ZM17.85 16.01C17.61 16.69 16.43 17.32 15.86 17.4C15.34 17.47 14.68 17.51 13.96 17.28C13.52 17.14 12.95 16.95 12.23 16.64C9.2 15.33 7.22 12.28 7.07 12.08C6.92 11.88 5.84 10.44 5.84 8.95C5.84 7.46 6.62 6.73 6.9 6.43C7.18 6.13 7.51 6.05 7.72 6.05C7.92 6.05 8.13 6.05 8.31 6.06C8.5 6.07 8.75 5.99 9 6.59C9.26 7.22 9.88 8.73 9.96 8.88C10.04 9.03 10.09 9.21 9.99 9.41C9.89 9.61 9.84 9.74 9.69 9.91C9.54 10.08 9.37 10.3 9.24 10.43C9.09 10.58 8.93 10.74 9.11 11.05C9.29 11.35 9.9 12.36 10.81 13.17C11.98 14.21 12.96 14.54 13.27 14.69C13.58 14.84 13.76 14.82 13.94 14.62C14.12 14.42 14.71 13.72 14.92 13.42C15.12 13.12 15.33 13.17 15.61 13.27C15.89 13.37 17.39 14.11 17.7 14.26C18.01 14.41 18.21 14.49 18.29 14.62C18.37 14.75 18.37 15.33 17.85 16.01Z" />
    </svg>
  );
}

export function DeliverableLineIcon({
  type,
  className = 'w-9 h-9',
}: {
  type: 'invite' | 'reels' | 'raw' | 'institutional';
  className?: string;
}) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`iconGold-${type}`} x1="4" y1="4" x2="36" y2="36" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F3D3A6" />
          <stop offset="100%" stopColor="#D9A36A" />
        </linearGradient>
      </defs>
      {type === 'invite' && (
        <>
          <rect
            x="4"
            y="10"
            width="32"
            height="22"
            rx="3.5"
            stroke={`url(#iconGold-${type})`}
            strokeWidth="1.6"
          />
          <path d="M5 12L20 22.5L35 12" stroke={`url(#iconGold-${type})`} strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M14.5 7.5L16.5 4L20 6.5L23.5 4L25.5 7.5H14.5Z" fill="#E0157A" />
        </>
      )}
      {type === 'reels' && (
        <>
          <rect
            x="11"
            y="4"
            width="18"
            height="32"
            rx="3.5"
            stroke={`url(#iconGold-${type})`}
            strokeWidth="1.6"
          />
          <path d="M17.5 15.5L24.5 20L17.5 24.5V15.5Z" fill="#E0157A" />
          <line x1="17" y1="32" x2="23" y2="32" stroke={`url(#iconGold-${type})`} strokeWidth="1.5" strokeLinecap="round" />
        </>
      )}
      {type === 'raw' && (
        <>
          <path
            d="M11 29H29.5C32.5 29 35 26.7 35 23.8C35 21.1 32.9 18.9 30.2 18.7C29.4 13.7 25.1 10 20 10C15.5 10 11.7 12.9 10.3 17C7.2 17.5 5 20.1 5 23.2C5 26.4 7.7 29 11 29Z"
            stroke={`url(#iconGold-${type})`}
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path d="M20 17V25M20 25L16.5 21.5M20 25L23.5 21.5" stroke="#E0157A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </>
      )}
      {type === 'institutional' && (
        <>
          <rect
            x="4"
            y="11"
            width="22"
            height="18"
            rx="3"
            stroke={`url(#iconGold-${type})`}
            strokeWidth="1.6"
          />
          <path d="M26 17L35 12.5V27.5L26 23V17Z" stroke={`url(#iconGold-${type})`} strokeWidth="1.6" strokeLinejoin="round" />
          <circle cx="15" cy="18" r="2.7" fill="#E0157A" />
          <path d="M10.5 25C11.2 22.8 12.9 21.8 15 21.8C17.1 21.8 18.8 22.8 19.5 25" stroke="#E0157A" strokeWidth="1.6" strokeLinecap="round" />
        </>
      )}
    </svg>
  );
}
