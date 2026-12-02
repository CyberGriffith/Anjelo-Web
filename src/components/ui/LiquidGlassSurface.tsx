import type { ReactNode } from 'react';

export type LiquidGlassVariant =
  | 'capsule'
  | 'capsule-scrolled'
  | 'frame'
  | 'panel';

export interface LiquidGlassSurfaceProps {
  variant?: LiquidGlassVariant;
  className?: string;
  children: ReactNode;
}

const VARIANT_CLASSES: Record<LiquidGlassVariant, string> = {
  capsule: 'liquid-glass-capsule rounded-full',
  'capsule-scrolled': 'liquid-glass-capsule-scrolled rounded-full',
  frame: 'liquid-glass-frame rounded-[2.25rem]',
  panel: 'liquid-glass-panel rounded-[2rem]',
};

export function LiquidGlassSurface({
  variant = 'panel',
  className = '',
  children,
}: LiquidGlassSurfaceProps) {
  return (
    <div className={`${VARIANT_CLASSES[variant]} ${className}`}>
      {children}
    </div>
  );
}
