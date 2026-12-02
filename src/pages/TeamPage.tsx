import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  UserRound,
  X,
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { LiquidGlassSurface } from '../components/ui/LiquidGlassSurface';
import { SITE_CONTENT } from '../content/siteContent';

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];
const EASE_EDITORIAL: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface ExpertProfile {
  id: string;
  index: string;
  name: string;
  role: string;
  discipline: string;
  initials: string;
  studyFocus: string;
  /** Populate only when an official client-approved portrait photograph is available */
  photoSrc?: string;
  /** Populate only when a verified biography is officially published */
  verifiedBio?: string;
}

const TEAM_HERO = {
  kicker: 'Research Team · Colombo, Sri Lanka',
  heading: 'Meet Our Experts',
  introduction:
    'Sri Lanka’s first clinical age reversal study brings together local and international specialists across clinical research, geriatrics, psychology, and nutrition—working collaboratively to guide and safeguard every participant.',
  disciplines: [
    'Clinical Research',
    'Geriatric Medicine',
    'Psychology',
    'Nutrition',
  ],
} as const;

const EXPERT_PROFILES: ExpertProfile[] = [
  {
    id: 'ray-r-collins',
    index: '01',
    name: 'Ray R. Collins',
    role: 'Lead Scientist & Director',
    discipline: 'Study Leadership',
    initials: 'RC',
    studyFocus:
      'Directing scientific strategy and multidisciplinary research execution for Ceylon Healthspan’s year-long clinical study in Colombo.',
    photoSrc: SITE_CONTENT.pages.team.members[0]?.photoSrc,
    verifiedBio: undefined,
  },
  {
    id: 'dr-dilshan-fernando',
    index: '02',
    name: 'Dr. Dilshan Fernando',
    role: 'Principal Investigator',
    discipline: 'Clinical Investigation',
    initials: 'DF',
    studyFocus:
      'Leading clinical investigation and medical oversight of Sri Lanka’s first age reversal study under strict clinical and ethical approvals.',
    photoSrc: SITE_CONTENT.pages.team.members[1]?.photoSrc,
    verifiedBio: undefined,
  },
  {
    id: 'dr-sithira-senevirathne',
    index: '03',
    name: 'Dr. Sithira Senevirathne',
    role: 'Geriatrician',
    discipline: 'Geriatric Medicine',
    initials: 'SS',
    studyFocus:
      'Providing dedicated geriatric medical guidance and physical health monitoring for study participants aged 65 to 70.',
    photoSrc: SITE_CONTENT.pages.team.members[2]?.photoSrc,
    verifiedBio: undefined,
  },
  {
    id: 'ms-tina-solomons',
    index: '04',
    name: 'Ms. Tina Solomons',
    role: 'Psychologist',
    discipline: 'Psychological Care',
    initials: 'TS',
    studyFocus:
      'Guiding psychological care and lifestyle support focused on memory, cognitive clarity, and emotional well-being across the year-long programme.',
    photoSrc: SITE_CONTENT.pages.team.members[3]?.photoSrc,
    verifiedBio: undefined,
  },
  {
    id: 'ms-wasundara-rathnaweera',
    index: '05',
    name: 'Ms. Wasundara Rathnaweera',
    role: 'Nutritionist',
    discipline: 'Personalized Nutrition',
    initials: 'WR',
    studyFocus:
      'Designing and monitoring personalized dietary plans tailored to each participant throughout the year-long clinical study.',
    photoSrc: SITE_CONTENT.pages.team.members[4]?.photoSrc,
    verifiedBio: undefined,
  },
];

const LEADERSHIP_EXPERTS = EXPERT_PROFILES.slice(0, 2);
const SPECIALIST_EXPERTS = EXPERT_PROFILES.slice(2);

interface ExpertPortraitFrameProps {
  expert: ExpertProfile;
  interactiveZoom?: boolean;
  priority?: boolean;
}

function ExpertPortraitFrame({
  expert,
  interactiveZoom = false,
  priority = false,
}: ExpertPortraitFrameProps) {
  const [imgFailed, setImgFailed] = useState(false);

  const hasApprovedPhoto = Boolean(expert.photoSrc) && !imgFailed;

  return (
    <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.5rem] sm:rounded-[1.75rem] bg-sky-mist/45 border border-white/85">
      {hasApprovedPhoto ? (
        <img
          src={expert.photoSrc}
          alt={`${expert.name}, ${expert.role}`}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className={`h-full w-full object-cover object-top ${
            interactiveZoom
              ? 'transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04] will-change-transform'
              : ''
          }`}
        />
      ) : (
        <div
          aria-label={`${expert.name} — verified portrait forthcoming`}
          className={`relative flex h-full w-full flex-col items-center justify-center overflow-hidden ${
            interactiveZoom
              ? 'transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03] will-change-transform'
              : ''
          }`}
          style={{
            background:
              'linear-gradient(158deg, rgba(226, 240, 251, 0.85) 0%, rgba(255, 255, 255, 0.94) 50%, rgba(223, 246, 238, 0.85) 100%)',
          }}
        >
          {/* Subtle Architectural Contour Rings */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center justify-center"
          >
            <div className="h-56 w-56 sm:h-64 sm:w-64 rounded-full border border-ocean/[0.06]" />
            <div className="absolute h-40 w-40 sm:h-44 sm:w-44 rounded-full border border-teal-accent/[0.08]" />
          </div>

          {/* Luminous Editorial Monogram Medallion */}
          <div className="relative z-10 flex h-20 w-20 sm:h-24 sm:w-24 items-center justify-center rounded-full bg-white/85 backdrop-blur-md border border-white shadow-[0_14px_34px_-12px_rgba(13,35,55,0.12)]">
            <UserRound
              size={30}
              strokeWidth={1.45}
              aria-hidden="true"
              className="text-ocean/70"
            />
          </div>

          <span className="relative z-10 mt-5 font-display text-[15px] font-semibold tracking-[0.14em] text-ink-secondary">
            {expert.initials}
          </span>
          <span className="relative z-10 mt-1.5 text-[12px] font-medium text-ink-muted">
            {expert.discipline}
          </span>
        </div>
      )}

      {/* Subtle Soft Rim Highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[1.5rem] sm:rounded-[1.75rem]"
        style={{
          boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.8)',
        }}
      />
    </div>
  );
}

interface ExpertCardProps {
  expert: ExpertProfile;
  staggerIndex: number;
  onSelect: (expert: ExpertProfile) => void;
  reducedMotion: boolean;
  featured?: boolean;
}

function ExpertCard({
  expert,
  staggerIndex,
  onSelect,
  reducedMotion,
  featured = false,
}: ExpertCardProps) {
  return (
    <motion.div
      initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={
        reducedMotion
          ? { duration: 0.15 }
          : {
              duration: 0.74,
              delay: staggerIndex * 0.08,
              ease: EASE_EDITORIAL,
            }
      }
      className="h-full"
    >
      <button
        type="button"
        onClick={() => onSelect(expert)}
        aria-haspopup="dialog"
        aria-label={`View profile for ${expert.name}, ${expert.role}`}
        className="group block h-full w-full text-left cursor-pointer rounded-[2rem] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ocean/70 focus-visible:ring-offset-4 focus-visible:ring-offset-canvas"
      >
        <LiquidGlassSurface
          variant="panel"
          className="flex h-full flex-col rounded-[2rem] p-3.5 sm:p-4 transition-shadow duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:shadow-[0_34px_76px_-22px_rgba(13,35,55,0.18)]"
        >
          <ExpertPortraitFrame
            expert={expert}
            interactiveZoom
            priority={featured}
          />

          <div className="flex flex-1 items-end justify-between gap-4 px-2 pt-5 pb-2 sm:px-3 sm:pt-6 sm:pb-2.5">
            <div className="min-w-0">
              <p className="font-display text-[12px] font-semibold text-ocean tabular-nums">
                {expert.index}.
              </p>
              <h3
                className={`mt-1 font-display font-semibold leading-snug tracking-[-0.02em] text-ink-primary transition-colors duration-200 group-hover:text-ocean ${
                  featured
                    ? 'text-[21px] sm:text-[24px]'
                    : 'text-[19px] sm:text-[21px]'
                }`}
              >
                {expert.name}
              </h3>
              <p className="mt-1 text-[14.5px] sm:text-[15.5px] text-ink-secondary">
                {expert.role}
              </p>
            </div>

            <span
              aria-hidden="true"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/80 border border-white text-ink-muted transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:bg-ocean group-hover:border-ocean group-hover:text-white"
            >
              <ArrowUpRight
                size={16}
                className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </span>
          </div>
        </LiquidGlassSurface>
      </button>
    </motion.div>
  );
}

export function TeamPage() {
  const navigate = useNavigate();
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);

  const selectedIndex = selectedId
    ? EXPERT_PROFILES.findIndex((item) => item.id === selectedId)
    : -1;
  const selectedExpert =
    selectedIndex >= 0 ? EXPERT_PROFILES[selectedIndex] : null;

  const openProfile = useCallback((expert: ExpertProfile) => {
    lastTriggerRef.current = document.activeElement as HTMLElement | null;
    setSelectedId(expert.id);
  }, []);

  const closeProfile = useCallback(() => {
    setSelectedId(null);
    window.requestAnimationFrame(() => {
      lastTriggerRef.current?.focus();
    });
  }, []);

  const stepProfile = useCallback(
    (delta: number) => {
      if (selectedIndex < 0) return;
      const nextIndex =
        (selectedIndex + delta + EXPERT_PROFILES.length) %
        EXPERT_PROFILES.length;
      setSelectedId(EXPERT_PROFILES[nextIndex].id);
    },
    [selectedIndex]
  );

  // Lock body scroll and bind keyboard controls while the profile modal is open
  useEffect(() => {
    if (!selectedExpert) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 30);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeProfile();
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        stepProfile(1);
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        stepProfile(-1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [selectedExpert, closeProfile, stepProfile]);

  return (
    <div className="relative w-full">
      {/* 1. EDITORIAL PAGE HERO */}
      <section
        aria-labelledby="team-hero-heading"
        className="relative w-full pt-36 pb-12 sm:pt-44 sm:pb-16 lg:pt-48 lg:pb-20"
      >
        <div className="site-container">
          <motion.div
            initial={
              prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }
            }
            animate={{ opacity: 1, y: 0 }}
            transition={
              prefersReducedMotion
                ? { duration: 0.2 }
                : { duration: 0.72, ease: EASE_OUT_EXPO }
            }
            className="max-w-[46rem]"
          >
            <p className="text-[14px] font-medium tracking-[-0.005em] text-ocean">
              {TEAM_HERO.kicker}
            </p>

            <h1
              id="team-hero-heading"
              className="mt-4 font-display text-[clamp(2.35rem,calc(1.75rem+2.5vw),4.35rem)] font-bold leading-[1.06] tracking-[-0.032em] text-ink-primary [text-wrap:balance]"
            >
              {TEAM_HERO.heading}
            </h1>

            <p className="mt-6 max-w-[56ch] text-[clamp(1.02rem,calc(0.95rem+0.35vw),1.22rem)] leading-[1.68] text-ink-secondary">
              {TEAM_HERO.introduction}
            </p>

            <p className="mt-8 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 border-t border-ink-primary/10 pt-6 text-[13.5px] font-medium text-ink-muted">
              {TEAM_HERO.disciplines.map((item, idx) => (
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
          </motion.div>
        </div>
      </section>

      {/* 2. EDITORIAL RESEARCH TEAM DIRECTORY */}
      <section
        aria-label="Research team directory"
        className="relative w-full pb-20 sm:pb-24 lg:pb-28"
      >
        <div className="site-container space-y-16 sm:space-y-20 lg:space-y-24">
          {/* Leadership Tier — Two Spacious Editorial Portraits */}
          <div>
            <motion.div
              initial={
                prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }
              }
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
              className="mb-8 flex items-baseline justify-between gap-4 border-b border-ink-primary/10 pb-4"
            >
              <h2 className="font-display text-[15px] font-semibold tracking-[-0.01em] text-ink-primary">
                Study Leadership
              </h2>
              <span className="text-[13px] font-medium text-ink-muted">
                Select a specialist to view details
              </span>
            </motion.div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:gap-12">
              {LEADERSHIP_EXPERTS.map((expert, idx) => (
                <ExpertCard
                  key={expert.id}
                  expert={expert}
                  staggerIndex={idx}
                  onSelect={openProfile}
                  reducedMotion={prefersReducedMotion}
                  featured
                />
              ))}
            </div>
          </div>

          {/* Multidisciplinary Specialists Tier — Three Balanced Editorial Portraits */}
          <div>
            <motion.div
              initial={
                prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }
              }
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
              className="mb-8 flex items-baseline justify-between gap-4 border-b border-ink-primary/10 pb-4"
            >
              <h2 className="font-display text-[15px] font-semibold tracking-[-0.01em] text-ink-primary">
                Clinical & Care Specialists
              </h2>
              <span className="text-[13px] font-medium text-ink-muted tabular-nums">
                03 — 05
              </span>
            </motion.div>

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-10">
              {SPECIALIST_EXPERTS.map((expert, idx) => (
                <ExpertCard
                  key={expert.id}
                  expert={expert}
                  staggerIndex={idx}
                  onSelect={openProfile}
                  reducedMotion={prefersReducedMotion}
                />
              ))}
            </div>
          </div>

          {/* Quiet Editorial Closing Strip */}
          <motion.div
            initial={
              prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }
            }
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.72, ease: EASE_OUT_EXPO }}
          >
            <LiquidGlassSurface
              variant="panel"
              className="flex flex-col gap-6 rounded-[1.85rem] sm:rounded-[2.25rem] p-6 sm:p-10 lg:flex-row lg:items-center lg:justify-between lg:p-12"
            >
              <div className="max-w-[36rem]">
                <p className="text-[13.5px] font-medium text-ocean">
                  Multidisciplinary Clinical Oversight
                </p>
                <h2 className="mt-2 font-display text-[clamp(1.5rem,2.4vw,2.1rem)] font-bold leading-[1.15] tracking-[-0.025em] text-ink-primary [text-wrap:balance]">
                  Questions About the Research Team or Study?
                </h2>
                <p className="mt-2.5 text-[15.5px] leading-[1.66] text-ink-secondary">
                  Speak directly with our Colombo research coordinators or
                  register your interest in the year-long study.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-5 shrink-0">
                <Button
                  size="lg"
                  variant="primary"
                  onClick={() => navigate('/join')}
                  className="group"
                >
                  <span>{SITE_CONTENT.primaryCta.label}</span>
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
                  Contact Our Office
                </Link>
              </div>
            </LiquidGlassSurface>
          </motion.div>
        </div>
      </section>

      {/* 3. INTERACTIVE EXPERT PROFILE MODAL */}
      <AnimatePresence>
        {selectedExpert && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="expert-modal-title"
          >
            {/* Translucent Atmospheric Backdrop */}
            <motion.div
              key="modal-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: prefersReducedMotion ? 0.12 : 0.28 }}
              onClick={closeProfile}
              className="fixed inset-0 bg-ink-primary/28 backdrop-blur-md"
              aria-hidden="true"
            />

            {/* Liquid-Glass Profile Dialog */}
            <motion.div
              key={selectedExpert.id}
              initial={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 18, scale: 0.98 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 12, scale: 0.985 }
              }
              transition={
                prefersReducedMotion
                  ? { duration: 0.14 }
                  : { duration: 0.36, ease: EASE_OUT_EXPO }
              }
              className="relative z-10 w-full max-w-[54rem] max-h-[90dvh] overflow-y-auto rounded-[2rem] sm:rounded-[2.4rem] liquid-glass-panel p-5 sm:p-8 lg:p-10"
            >
              {/* Top Modal Header Controls */}
              <div className="mb-5 flex items-center justify-between gap-4">
                <p className="font-display text-[13px] font-semibold text-ocean tabular-nums">
                  {selectedExpert.index} / {String(EXPERT_PROFILES.length).padStart(2, '0')} · {selectedExpert.discipline}
                </p>

                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={closeProfile}
                  aria-label="Close specialist profile"
                  className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full bg-white/80 border border-white text-ink-primary hover:bg-white hover:text-ocean cursor-pointer transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ocean/60"
                >
                  <X size={18} aria-hidden="true" />
                </button>
              </div>

              <div className="grid grid-cols-1 gap-7 md:grid-cols-12 md:gap-9 items-start">
                {/* Portrait Column */}
                <div className="md:col-span-5 max-w-[18rem] md:max-w-none mx-auto md:mx-0 w-full">
                  <ExpertPortraitFrame expert={selectedExpert} />
                </div>

                {/* Verified Details Column */}
                <div className="md:col-span-7 flex flex-col">
                  <h2
                    id="expert-modal-title"
                    className="font-display text-[clamp(1.65rem,2.6vw,2.25rem)] font-bold leading-[1.12] tracking-[-0.028em] text-ink-primary"
                  >
                    {selectedExpert.name}
                  </h2>

                  <p className="mt-2 text-[16px] sm:text-[17px] font-medium text-ocean">
                    {selectedExpert.role}
                  </p>

                  <div className="mt-6 border-t border-ink-primary/10 pt-6 space-y-5">
                    <div>
                      <h3 className="text-[12.5px] font-medium text-ink-muted">
                        Role in the Study
                      </h3>
                      <p className="mt-2 text-[15.5px] sm:text-[16px] leading-[1.7] text-ink-secondary">
                        {selectedExpert.studyFocus}
                      </p>
                    </div>

                    {selectedExpert.verifiedBio ? (
                      <div>
                        <h3 className="text-[12.5px] font-medium text-ink-muted">
                          Biography
                        </h3>
                        <p className="mt-2 text-[15.5px] leading-[1.7] text-ink-secondary">
                          {selectedExpert.verifiedBio}
                        </p>
                      </div>
                    ) : (
                      <p className="text-[13.5px] leading-[1.6] text-ink-muted">
                        Ceylon Healthspan · Multidisciplinary Research Team,
                        Colombo, Sri Lanka.
                      </p>
                    )}
                  </div>

                  {/* Navigation & Action Footer inside Modal */}
                  <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-ink-primary/10 pt-6">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => stepProfile(-1)}
                        aria-label="Previous specialist"
                        className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full bg-white/80 border border-white text-ink-primary hover:bg-white hover:text-ocean cursor-pointer transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ocean/60"
                      >
                        <ArrowLeft size={16} aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => stepProfile(1)}
                        aria-label="Next specialist"
                        className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full bg-white/80 border border-white text-ink-primary hover:bg-white hover:text-ocean cursor-pointer transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ocean/60"
                      >
                        <ArrowRight size={16} aria-hidden="true" />
                      </button>
                    </div>

                    <Link
                      to="/contact"
                      onClick={closeProfile}
                      className="min-h-[44px] inline-flex items-center gap-1.5 text-[14.5px] font-medium text-ocean hover:text-ocean-hover whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ocean/60 focus-visible:rounded-sm"
                    >
                      <span>Contact Research Office</span>
                      <ArrowRight size={15} aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
