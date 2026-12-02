import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { SITE_CONTENT } from '../../content/siteContent';
import { Button } from '../ui/Button';
import { LiquidGlassSurface } from '../ui/LiquidGlassSurface';

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function AboutStudySection() {
  const navigate = useNavigate();
  const [imageError, setImageError] = useState(false);
  const { about } = SITE_CONTENT.homeSections;

  return (
    <section
      aria-labelledby="about-study-heading"
      className="relative w-full section-padding"
    >
      <div className="site-container">
        <div className="grid grid-cols-1 items-center gap-10 md:gap-12 lg:grid-cols-12 lg:gap-14 xl:gap-16">
          {/* Photography Left (alternates with Hero) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
            className="lg:col-span-6 w-full"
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
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[1.55rem] bg-sky-mist/60">
                {!imageError ? (
                  <img
                    src={about.image.src}
                    alt={about.image.alt}
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div
                    className="flex h-full w-full items-center justify-center p-8 text-center"
                    style={{
                      background:
                        'linear-gradient(145deg, #E2F0FB 0%, #FFFFFF 50%, #DFF6EE 100%)',
                    }}
                  >
                    <span className="font-display text-lg font-semibold text-ink-primary">
                      {about.kicker}
                    </span>
                  </div>
                )}
              </div>
            </LiquidGlassSurface>
          </motion.div>

          {/* Editorial Introduction Right */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.08, ease: EASE_OUT_EXPO }}
            className="lg:col-span-6 flex flex-col items-start lg:pl-4"
          >
            <p className="text-[14px] font-medium text-ocean tracking-[-0.005em]">
              {about.kicker}
            </p>

            <h2
              id="about-study-heading"
              className="mt-4 font-display text-[clamp(2rem,3.4vw,3rem)] font-bold leading-[1.1] tracking-[-0.028em] text-ink-primary [text-wrap:balance] max-w-[16ch]"
            >
              {about.title}
            </h2>

            <p className="mt-6 max-w-[48ch] text-[16.5px] sm:text-[17.5px] leading-[1.7] text-ink-secondary">
              {about.description}
            </p>

            <div className="mt-7 w-full border-t border-ink-primary/10 pt-5">
              <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-[13.5px] font-medium text-ink-muted">
                {about.highlights.map((item, idx) => (
                  <span key={item} className="inline-flex items-center gap-2.5">
                    {idx > 0 && (
                      <span aria-hidden="true" className="text-ink-muted/50">
                        ·
                      </span>
                    )}
                    <span>{item}</span>
                  </span>
                ))}
              </p>
            </div>

            <div className="mt-8">
              <Button
                size="lg"
                variant="glass"
                onClick={() => navigate('/about')}
                className="group"
              >
                <span>{about.ctaLabel}</span>
                <ArrowRight
                  size={16}
                  aria-hidden="true"
                  className="transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5"
                />
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
