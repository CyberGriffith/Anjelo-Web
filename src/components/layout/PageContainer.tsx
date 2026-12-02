import type { ReactNode } from 'react';
import { motion } from 'motion/react';

export interface PageContainerProps {
  kicker: string;
  title: string;
  lead: string;
  children: ReactNode;
}

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function PageContainer({
  kicker,
  title,
  lead,
  children,
}: PageContainerProps) {
  return (
    <section className="relative min-h-[100dvh] w-full pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-24">
      <div className="site-container">
        <div className="max-w-[42rem]">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
            className="text-[14px] font-medium text-ocean tracking-[-0.005em]"
          >
            {kicker}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.06, ease: EASE_OUT_EXPO }}
            className="mt-4 font-display text-[clamp(2.25rem,4vw,3.45rem)] font-bold leading-[1.08] tracking-[-0.03em] text-ink-primary [text-wrap:balance]"
          >
            {title}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12, ease: EASE_OUT_EXPO }}
            className="mt-5 max-w-[54ch] text-[16.5px] sm:text-[18px] leading-[1.68] text-ink-secondary"
          >
            {lead}
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.18, ease: EASE_OUT_EXPO }}
          className="mt-12 sm:mt-14"
        >
          {children}
        </motion.div>
      </div>
    </section>
  );
}
