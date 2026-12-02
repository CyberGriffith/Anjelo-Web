import { useState } from 'react';
import { SITE_CONTENT } from '../../content/siteContent';

export interface CeylonHealthspanLogoProps {
  /**
   * Optional path to the original unmodified Ceylon Healthspan logo image.
   * When provided, the image is rendered at its natural aspect ratio without modification.
   */
  logoSrc?: string;
  className?: string;
}

export function CeylonHealthspanLogo({
  logoSrc,
  className = '',
}: CeylonHealthspanLogoProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (logoSrc && !imgFailed) {
    return (
      <span className={`inline-flex items-center shrink-0 ${className}`}>
        <img
          src={logoSrc}
          alt={SITE_CONTENT.brand.name}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="h-9 w-auto object-contain select-none"
        />
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none ${className}`}
    >
      <svg
        width="30"
        height="30"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <defs>
          <linearGradient
            id="ceylon-mark-outer"
            x1="4"
            y1="4"
            x2="28"
            y2="28"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#0C4E6E" />
            <stop offset="100%" stopColor="#1B8F85" />
          </linearGradient>
          <linearGradient
            id="ceylon-mark-inner"
            x1="8"
            y1="8"
            x2="24"
            y2="24"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#5BB8E8" />
            <stop offset="100%" stopColor="#4CC9A4" />
          </linearGradient>
        </defs>
        <path
          d="M24.2 10.1C22.4 7.3 19.3 5.5 15.8 5.5C10.1 5.5 5.5 10.1 5.5 15.8C5.5 21.5 10.1 26.1 15.8 26.1C19.6 26.1 22.9 24.1 24.7 21"
          stroke="url(#ceylon-mark-outer)"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M15.8 10.2C18.9 10.2 21.5 12.7 21.5 15.8C21.5 18.9 18.9 21.4 15.8 21.4C14.1 21.4 12.6 20.6 11.6 19.4"
          stroke="url(#ceylon-mark-inner)"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
        <circle cx="15.8" cy="15.8" r="2.1" fill="#0C4E6E" />
      </svg>
      <span className="font-display text-[15.5px] sm:text-[17px] font-bold tracking-[-0.02em] text-ink-primary whitespace-nowrap">
        {SITE_CONTENT.brand.name}
      </span>
    </span>
  );
}
