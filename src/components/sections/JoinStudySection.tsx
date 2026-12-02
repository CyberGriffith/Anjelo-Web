import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { SITE_CONTENT } from '../../content/siteContent';
import { Button } from '../ui/Button';
import { LiquidGlassSurface } from '../ui/LiquidGlassSurface';

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function JoinStudySection() {
  const navigate = useNavigate();
  const { join } = SITE_CONTENT.homeSections;

  return (
    <section
      aria-labelledby="join-study-cta-heading"
      className="relative w-full section-padding"
    >
      <div className="site-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
        >
          <LiquidGlassSurface
            variant="panel"
            className="relative overflow-hidden rounded-[1.75rem] sm:rounded-[2.25rem] px-6 py-10 sm:px-12 sm:py-16 lg:px-16 lg:py-20"
          >
            {/* Subtle soft blue and mint luminous washes inside the glass surface */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'radial-gradient(56% 70% at 10% 10%, rgba(200, 227, 248, 0.42) 0%, rgba(255, 255, 255, 0) 70%), radial-gradient(52% 72% at 92% 90%, rgba(188, 235, 217, 0.42) 0%, rgba(255, 255, 255, 0) 72%)',
              }}
            />

            <div className="relative z-10 max-w-[42rem]">
              <p className="text-[14px] font-medium text-ocean tracking-[-0.005em]">
                {join.kicker}
              </p>

              <h2
                id="join-study-cta-heading"
                className="mt-4 font-display text-[clamp(1.85rem,3.6vw,3.15rem)] font-bold leading-[1.09] tracking-[-0.028em] text-ink-primary [text-wrap:balance]"
              >
                {join.title}
              </h2>

              <p className="mt-5 max-w-[52ch] text-[16px] sm:text-[18px] leading-[1.68] text-ink-secondary">
                {join.description}
              </p>

              <div className="mt-8 sm:mt-9 flex flex-wrap items-center gap-5 sm:gap-6">
                <Button
                  size="lg"
                  variant="primary"
                  onClick={() => navigate('/join')}
                  className="group"
                >
                  <span>{join.ctaLabel}</span>
                  <ArrowRight
                    size={17}
                    aria-hidden="true"
                    className="transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5"
                  />
                </Button>

                <Link
                  to="/contact"
                  className="min-h-[44px] inline-flex items-center px-1 text-[15px] font-medium text-ink-primary hover:text-ocean whitespace-nowrap shrink-0 transition-colors duration-200 border-b border-ink-primary/25 hover:border-ocean focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ocean/60 focus-visible:rounded-sm"
                >
                  {join.secondaryLabel}
                </Link>
              </div>
            </div>
          </LiquidGlassSurface>
        </motion.div>
      </div>
    </section>
  );
}
