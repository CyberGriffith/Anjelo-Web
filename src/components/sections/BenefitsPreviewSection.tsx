import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Activity, ArrowRight, Award, Leaf, Stethoscope } from 'lucide-react';
import { SITE_CONTENT } from '../../content/siteContent';
import { LiquidGlassSurface } from '../ui/LiquidGlassSurface';

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

const AREA_ICONS = {
  vitality: Activity,
  personalized: Leaf,
  oversight: Stethoscope,
  rewards: Award,
} as const;

export function BenefitsPreviewSection() {
  const [imageError, setImageError] = useState(false);
  const { benefits } = SITE_CONTENT.homeSections;

  return (
    <section
      aria-labelledby="benefits-preview-heading"
      className="relative w-full section-padding"
    >
      <div className="site-container">
        <div className="grid grid-cols-1 items-center gap-10 md:gap-12 lg:grid-cols-12 lg:gap-14 xl:gap-16">
          {/* Minimalist Benefits Overview Left (alternates with About) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
            className="lg:col-span-6 order-2 lg:order-1 flex flex-col items-start"
          >
            <p className="text-[14px] font-medium text-ocean tracking-[-0.005em]">
              {benefits.kicker}
            </p>

            <h2
              id="benefits-preview-heading"
              className="mt-4 font-display text-[clamp(1.85rem,3.4vw,3rem)] font-bold leading-[1.1] tracking-[-0.028em] text-ink-primary [text-wrap:balance] max-w-[16ch]"
            >
              {benefits.title}
            </h2>

            <p className="mt-5 max-w-[46ch] text-[16px] sm:text-[16.5px] leading-[1.68] text-ink-secondary">
              {benefits.description}
            </p>

            <ul className="mt-8 w-full divide-y divide-ink-primary/8 border-t border-b border-ink-primary/8">
              {benefits.areas.map((area) => {
                const Icon = AREA_ICONS[area.id];
                return (
                  <li
                    key={area.id}
                    className="flex items-start gap-4 py-4.5"
                  >
                    <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/75 border border-white/90 text-ocean shadow-[0_4px_12px_-4px_rgba(13,35,55,0.08)]">
                      <Icon size={17} strokeWidth={1.8} aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-display text-[16px] font-semibold tracking-[-0.015em] text-ink-primary">
                        {area.title}
                      </h3>
                      <p className="mt-0.5 text-[14.5px] leading-[1.6] text-ink-secondary">
                        {area.summary}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>

            <div className="mt-8">
              <Link
                to="/benefits"
                className="group inline-flex min-h-[44px] items-center gap-2 text-[15px] font-medium text-ink-primary hover:text-ocean whitespace-nowrap shrink-0 transition-colors duration-200 border-b border-ink-primary/25 hover:border-ocean focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ocean/60 focus-visible:rounded-sm"
              >
                <span>{benefits.linkLabel}</span>
                <ArrowRight
                  size={16}
                  aria-hidden="true"
                  className="transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5"
                />
              </Link>
            </div>
          </motion.div>

          {/* Approved Photography Right */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.08, ease: EASE_OUT_EXPO }}
            className="lg:col-span-6 order-1 lg:order-2 w-full"
          >
            <LiquidGlassSurface
              variant="frame"
              className="relative p-2.5 sm:p-3"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-[2.25rem]"
                style={{
                  background:
                    'linear-gradient(135deg, rgba(255,255,255,0.48) 0%, rgba(255,255,255,0.04) 40%, rgba(255,255,255,0) 70%)',
                }}
              />
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[1.55rem] bg-mint-mist/60">
                {!imageError ? (
                  <img
                    src={benefits.image.src}
                    alt={benefits.image.alt}
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="h-full w-full object-cover object-center"
                  />
                ) : (
                  <div
                    className="flex h-full w-full items-center justify-center p-8 text-center"
                    style={{
                      background:
                        'linear-gradient(145deg, #DFF6EE 0%, #FFFFFF 50%, #E2F0FB 100%)',
                    }}
                  >
                    <span className="font-display text-lg font-semibold text-ink-primary">
                      {benefits.kicker}
                    </span>
                  </div>
                )}
              </div>
            </LiquidGlassSurface>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
