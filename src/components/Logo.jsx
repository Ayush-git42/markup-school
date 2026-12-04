import React from 'react';

/**
 * Custom geometric SVG emblem + wordmark for Markup School.
 * Combines code angle brackets (< >) with an arcade play/spark glyph.
 */
export default function Logo({ size = 'md', showWordmark = true, className = '' }) {
  const sizes = {
    sm: { icon: 28, text: 'text-base', badge: 'text-[10px]' },
    md: { icon: 36, text: 'text-xl', badge: 'text-[10px]' },
    lg: { icon: 48, text: 'text-2xl', badge: 'text-xs' },
  };

  const current = sizes[size] || sizes.md;

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <svg
        width={current.icon}
        height={current.icon}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0 drop-shadow-[0_4px_12px_rgba(255,107,43,0.22)]"
      >
        <rect
          x="2"
          y="2"
          width="60"
          height="60"
          rx="15"
          fill="#262D37"
          stroke="#343D4B"
          strokeWidth="2.5"
        />
        <path
          d="M21 22L11 32L21 42"
          stroke="#14B8A6"
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M43 22L53 32L43 42"
          stroke="#14B8A6"
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M28 21.5L40.5 32L28 42.5V21.5Z"
          fill="#FF6B2B"
          stroke="#FF6B2B"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M49 12L50.3 15.2L53.5 16.5L50.3 17.8L49 21L47.7 17.8L44.5 16.5L47.7 15.2L49 12Z"
          fill="#FF6B2B"
        />
      </svg>

      {showWordmark && (
        <div className="flex flex-col leading-none">
          <div className={`font-extrabold tracking-tight text-white ${current.text}`}>
            Markup<span className="text-[#FF6B2B]">School</span>
          </div>
          <span
            className={`font-mono uppercase tracking-[0.18em] text-[#14B8A6] mt-1 ${current.badge}`}
          >
            Arcade Studio
          </span>
        </div>
      )}
    </div>
  );
}
