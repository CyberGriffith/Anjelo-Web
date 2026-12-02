import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, UserRound } from 'lucide-react';
import { SITE_CONTENT } from '../../content/siteContent';
import { LiquidGlassSurface } from '../ui/LiquidGlassSurface';

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface ExpertPortraitProps {
  name: string;
  initials: string;
  photoSrc?: string;
}

function ExpertPortrait({ name, initials, photoSrc }: ExpertPortraitProps) {
  const [imgError, setImgError] = useState(false);

  if (photoSrc && !imgError) {
    return (
      <div className="aspect-[4/4.6] w-full overflow-hidden rounded-[1.25rem] bg-sky-mist/50">
        <img
          src={photoSrc}
          alt={name}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="h-full w-full object-cover object-top"
        />
      </div>
    );
  }

  return (
    <div
      aria-label={`${name} portrait placeholder`}
      className="relative flex aspect-[4/4.6] w-full flex-col items-center justify-center overflow-hidden rounded-[1.25rem] border border-white/85"
      style={{
        background:
          'linear-gradient(155deg, rgba(226, 240, 251, 0.72) 0%, rgba(255, 255, 255, 0.86) 54%, rgba(223, 246, 238, 0.72) 100%)',
      }}
    >
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/80 border border-white text-ocean/70 shadow-[0_6px_18px_-6px_rgba(13,35,55,0.1)]">
        <UserRound size={24} strokeWidth={1.6} aria-hidden="true" />
      </div>
      <span className="mt-3 font-display text-[13px] font-semibold tracking-[0.06em] text-ink-muted">
        {initials}
      </span>
    </div>
  );
}

export function ExpertsPreviewSection() {
  const { experts } = SITE_CONTENT.homeSections;
  const { members } = SITE_CONTENT.pages.team;

  return (
    <section
      aria-labelledby="experts-preview-heading"
      className="relative w-full section-padding"
    >
      <div className="site-container">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
          className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
        >
          <div className="max-w-[36rem]">
            <p className="text-[14px] font-medium text-ocean tracking-[-0.005em]">
              {experts.kicker}
            </p>
            <h2
              id="experts-preview-heading"
              className="mt-4 font-display text-[clamp(1.85rem,3.4vw,3rem)] font-bold leading-[1.1] tracking-[-0.028em] text-ink-primary [text-wrap:balance]"
            >
              {experts.title}
            </h2>
            <p className="mt-4 max-w-[48ch] text-[16px] sm:text-[16.5px] leading-[1.68] text-ink-secondary">
              {experts.description}
            </p>
          </div>

          <Link
            to="/team"
            className="group inline-flex min-h-[44px] items-center gap-2 text-[15px] font-medium text-ink-primary hover:text-ocean whitespace-nowrap shrink-0 transition-colors duration-200 border-b border-ink-primary/25 hover:border-ocean self-start md:self-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ocean/60 focus-visible:rounded-sm"
          >
            <span>{experts.linkLabel}</span>
            <ArrowRight
              size={16}
              aria-hidden="true"
              className="transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5"
            />
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7, delay: 0.08, ease: EASE_OUT_EXPO }}
          className="mt-10 sm:mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5 sm:gap-6"
        >
          {members.map((member) => (
            <LiquidGlassSurface
              key={member.name}
              variant="panel"
              className="flex flex-col p-3.5 rounded-[1.75rem]"
            >
              <ExpertPortrait
                name={member.name}
                initials={member.initials}
                photoSrc={member.photoSrc}
              />
              <div className="px-1.5 pt-4 pb-1.5">
                <h3 className="font-display text-[15.5px] font-semibold leading-snug tracking-[-0.015em] text-ink-primary">
                  {member.name}
                </h3>
                <p className="mt-1 text-[13.5px] leading-snug text-ink-muted">
                  {member.role}
                </p>
              </div>
            </LiquidGlassSurface>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
