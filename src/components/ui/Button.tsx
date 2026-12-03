import type { ButtonHTMLAttributes, ReactNode } from 'react';

export type ButtonVariant = 'primary' | 'glass' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
}

const VARIANT_STYLES: Record<ButtonVariant, string> = {
  primary:
    'bg-[#008579] text-[#FFFFFF] hover:bg-[#006F65] active:bg-[#005C54] shadow-[0_10px_24px_-6px_rgba(0,133,121,0.15)] hover:shadow-[0_12px_28px_-6px_rgba(0,133,121,0.15)] focus-visible:ring-4 focus-visible:ring-[rgba(0,133,121,0.30)] active:scale-[0.985]',
  glass:
    'liquid-glass-capsule text-ink-primary hover:bg-white/90 focus-visible:ring-2 focus-visible:ring-ocean/60 active:scale-[0.985]',
  ghost:
    'text-ink-primary hover:text-ocean bg-transparent hover:bg-sky-mist/50 focus-visible:ring-2 focus-visible:ring-ocean/60 active:scale-[0.985]',
};

const SIZE_STYLES: Record<ButtonSize, string> = {
  sm: 'min-h-[44px] h-11 px-5 text-sm',
  md: 'min-h-[44px] h-11 px-6 text-[15px]',
  lg: 'min-h-[48px] h-[52px] px-7 text-[15px]',
};

export function Button({
  variant = 'primary',
  size = 'md',
  className = '',
  type = 'button',
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center gap-2 rounded-full font-medium whitespace-nowrap shrink-0 cursor-pointer transition-[background-color,color,box-shadow,transform] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-none focus-visible:ring-offset-2 focus-visible:ring-offset-canvas disabled:opacity-50 disabled:pointer-events-none ${VARIANT_STYLES[variant]} ${SIZE_STYLES[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
