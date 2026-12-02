export function OrganicWavesBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-canvas"
    >
      {/* Soft luminous base washes: crisp white, pale sky blue, and serene mint green */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(68% 60% at 14% 12%, rgba(210, 236, 255, 0.72) 0%, rgba(246, 250, 253, 0) 68%), radial-gradient(58% 54% at 88% 18%, rgba(206, 244, 231, 0.64) 0%, rgba(246, 250, 253, 0) 70%), radial-gradient(62% 52% at 52% 94%, rgba(219, 241, 255, 0.56) 0%, rgba(255, 255, 255, 0) 72%)',
        }}
      />

      {/* Upper translucent organic silk wave */}
      <svg
        viewBox="0 0 1440 900"
        fill="none"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
        className="animate-wave-slow absolute -top-12 -left-[6%] h-[112%] w-[112%] opacity-90"
      >
        <defs>
          <linearGradient
            id="wave-blue-mint"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#CBE6FA" stopOpacity="0.48" />
            <stop offset="48%" stopColor="#FFFFFF" stopOpacity="0.62" />
            <stop offset="100%" stopColor="#C4EFE0" stopOpacity="0.44" />
          </linearGradient>
          <linearGradient
            id="wave-pearl-highlight"
            x1="15%"
            y1="0%"
            x2="85%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.82" />
            <stop offset="55%" stopColor="#E1F2FE" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#D2F3E8" stopOpacity="0.42" />
          </linearGradient>
        </defs>

        <path
          d="M-60 248C178 134 398 112 634 218C870 324 1136 336 1504 168L1504 -40L-60 -40Z"
          fill="url(#wave-blue-mint)"
        />
        <path
          d="M-40 622C242 522 466 566 742 648C1018 730 1252 676 1500 544L1500 940L-40 940Z"
          fill="url(#wave-pearl-highlight)"
        />
      </svg>

      {/* Secondary overlapping translucent organic mint-blue fluid ribbon */}
      <svg
        viewBox="0 0 1440 900"
        fill="none"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
        className="animate-wave-reverse absolute -bottom-10 -left-[5%] h-[108%] w-[110%] opacity-85"
      >
        <defs>
          <linearGradient
            id="wave-mint-glass"
            x1="100%"
            y1="15%"
            x2="0%"
            y2="85%"
          >
            <stop offset="0%" stopColor="#BCEBD9" stopOpacity="0.42" />
            <stop offset="52%" stopColor="#E6F4FE" stopOpacity="0.36" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.7" />
          </linearGradient>
          <linearGradient
            id="wave-edge-stroke"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="0%"
          >
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.1" />
            <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.15" />
          </linearGradient>
        </defs>

        <path
          d="M-80 486C190 404 426 446 694 532C962 618 1226 576 1520 420L1520 920L-80 920Z"
          fill="url(#wave-mint-glass)"
        />
        <path
          d="M-80 486C190 404 426 446 694 532C962 618 1226 576 1520 420"
          stroke="url(#wave-edge-stroke)"
          strokeWidth="1.5"
        />
        <path
          d="M-40 622C242 522 466 566 742 648C1018 730 1252 676 1500 544"
          stroke="url(#wave-edge-stroke)"
          strokeWidth="1.25"
        />
      </svg>
    </div>
  );
}
