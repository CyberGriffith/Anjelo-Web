import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { LiquidGlassSurface } from '../components/ui/LiquidGlassSurface';
import { SITE_CONTENT } from '../content/siteContent';
import aboutHeroScienceImg from '../assets/images/about_hero_science_1796190977041.jpg';
import aboutClinicalResearchImg from '../assets/images/about_clinical_research_1796183463826.jpg';
import aboutHealthyAgeingImg from '../assets/images/about_healthy_ageing_1796190989541.jpg';
import approachNutritionImg from '../assets/images/approach_nutrition_1796190980876.jpg';
import approachExerciseImg from '../assets/images/approach_exercise_1796191111025.jpg';
import approachPsychologicalImg from '../assets/images/approach_psychological_1796191112761.jpg';
import aboutRecruitmentCtaImg from '../assets/images/about_recruitment_cta_1796191112957.jpg';

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];
const EASE_EDITORIAL: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface ApproachPillar {
  index: string;
  title: string;
  description: string;
  focusLine: string;
  image: {
    src: string;
    alt: string;
    objectPosition?: string;
  };
}

interface JourneyMilestone {
  step: string;
  phase: string;
  title: string;
  description: string;
}

const ABOUT_HERO = {
  kicker: 'About Us · Colombo, Sri Lanka',
  heading: 'The Science of Healthy Ageing',
  supportingText:
    'On a mission to give time back to life through Sri Lanka’s first clinical age reversal study.',
  metadata: [
    'Year-long clinical study',
    'Sri Lankans aged 65 to 70',
    'Medical & ethical oversight',
  ],
  image: {
    src: aboutHeroScienceImg,
    alt: 'A Sri Lankan clinical researcher examining biological study glassware inside a sunlit, glass-walled longevity research laboratory overlooking tropical greenery in Colombo',
  },
} as const;

const STUDY_EDITORIAL_IMAGES = {
  clinical: {
    src: aboutClinicalResearchImg,
    alt: 'Sunlit modern clinical longevity research studio in Colombo framed by glass walls and lush tropical greenery',
  },
  ageing: {
    src: aboutHealthyAgeingImg,
    alt: 'Two healthy Sri Lankan older adults sharing warm conversation over morning tea on a sunlit architectural verandah',
  },
} as const;

const APPROACH_PILLARS: ApproachPillar[] = [
  {
    index: '01',
    title: 'Personalized Nutrition',
    description:
      'Tailored dietary plans crafted by nutritional specialists around each participant’s needs, supporting everyday energy and long-term biological healthspan.',
    focusLine: 'Individualized dietary plans · Specialist nutrition guidance',
    image: {
      src: approachNutritionImg,
      alt: 'A Sri Lankan nutritionist reviewing a personalized dietary plan alongside fresh local fruits, leafy greens, whole grains, and herbal tea',
      objectPosition: 'object-center',
    },
  },
  {
    index: '02',
    title: 'Physical Exercise',
    description:
      'Structured physical activity regimens designed for older adults aged 65 to 70, focused on sustaining strength, mobility, and physical vitality across the year.',
    focusLine: 'Strength & mobility · Guided physical regimens',
    image: {
      src: approachExerciseImg,
      alt: 'Older Sri Lankan adults performing gentle guided strength and mobility movements together on a bright terrace overlooking tropical greenery',
      objectPosition: 'object-[50%_24%]',
    },
  },
  {
    index: '03',
    title: 'Psychological Care',
    description:
      'Dedicated lifestyle and psychological support developed to nurture memory, cognitive clarity, and emotional well-being throughout the study.',
    focusLine: 'Memory & cognitive well-being · Compassionate specialist care',
    image: {
      src: approachPsychologicalImg,
      alt: 'A Sri Lankan psychologist in a calm, sunlit consultation room having an attentive conversation with a smiling older Sri Lankan participant',
      objectPosition: 'object-[50%_22%]',
    },
  },
];

const STUDY_JOURNEY_STEPS: JourneyMilestone[] = [
  {
    step: '01',
    phase: 'Eligibility & Enrolment',
    title: 'Register Your Interest',
    description:
      'Sri Lankans aged 65 to 70 can express interest in joining Sri Lanka’s first age reversal study—conducted completely free of charge.',
  },
  {
    step: '02',
    phase: 'Specialist Planning',
    title: 'Personalized Programme Design',
    description:
      'Local and international experts—including physicians, a geriatrician, nutritionist, and psychologist—craft individualized nutrition, exercise, and psychological care plans.',
  },
  {
    step: '03',
    phase: 'Year-Long Study',
    title: 'Ongoing Clinical Oversight',
    description:
      'Participants follow their tailored lifestyle programmes over a full year with close physical, mental, and nutritional monitoring under strict clinical and ethical approvals.',
  },
  {
    step: '04',
    phase: 'Healthspan Outcomes',
    title: 'Measuring Biological Healthspan',
    description:
      'The research team scientifically evaluates strength, memory, and vitality across the year-long study, with financial rewards provided to participating volunteers.',
  },
];

const RECRUITMENT_CTA = {
  kicker: 'Now Welcoming Participants · Ages 65–70',
  heading: 'Give Time Back to Life',
  supportingText:
    'Join Sri Lanka’s first year-long clinical age reversal study—free of charge, with multidisciplinary medical oversight and financial rewards.',
  image: {
    src: aboutRecruitmentCtaImg,
    alt: 'A joyful Sri Lankan couple in their late sixties walking together along a sunlit botanical pathway beside a modern glass pavilion in Colombo',
  },
} as const;

interface EditorialPhotoProps {
  src: string;
  alt: string;
  fallbackLabel: string;
  className?: string;
  objectPosition?: string;
  loading?: 'eager' | 'lazy';
}

function EditorialPhoto({
  src,
  alt,
  fallbackLabel,
  className = '',
  objectPosition = 'object-center',
  loading = 'lazy',
}: EditorialPhotoProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex h-full w-full items-center justify-center p-8 text-center ${className}`}
        style={{
          background:
            'linear-gradient(145deg, #E2F0FB 0%, #FFFFFF 52%, #DFF6EE 100%)',
        }}
      >
        <span className="font-display text-base font-semibold text-ink-secondary">
          {fallbackLabel}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`h-full w-full object-cover ${objectPosition} ${className}`}
    />
  );
}

export function AboutPage() {
  const navigate = useNavigate();
  const prefersReducedMotion = useReducedMotion();
  const { about } = SITE_CONTENT.pages;

  return (
    <div className="relative w-full">
      {/* 1. PAGE HERO — Full-bleed immersive scientific research photograph */}
      <section
        aria-labelledby="about-hero-heading"
        className="relative flex min-h-[74svh] sm:min-h-[78svh] lg:min-h-[84svh] max-h-[56rem] w-full items-end overflow-hidden"
      >
        {/* Background Scientific Research Photograph with Smooth Entrance */}
        <motion.div
          initial={
            prefersReducedMotion
              ? { opacity: 1 }
              : { opacity: 0, scale: 1.045 }
          }
          animate={{ opacity: 1, scale: 1 }}
          transition={
            prefersReducedMotion
              ? { duration: 0.2 }
              : { duration: 0.95, ease: EASE_EDITORIAL }
          }
          className="absolute inset-0 z-0 will-change-[opacity,transform]"
        >
          <EditorialPhoto
            src={ABOUT_HERO.image.src}
            alt={ABOUT_HERO.image.alt}
            fallbackLabel={ABOUT_HERO.heading}
            objectPosition="object-[70%_28%] sm:object-[66%_30%] lg:object-[62%_32%]"
            loading="eager"
          />
        </motion.div>

        {/* Subtle Luminous Gradient Overlays for Effortless Contrast & Seamless Blending */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 hidden lg:block"
          style={{
            background:
              'linear-gradient(96deg, rgba(246,250,253,0.94) 0%, rgba(246,250,253,0.84) 36%, rgba(246,250,253,0.34) 60%, rgba(246,250,253,0.04) 82%, rgba(246,250,253,0) 100%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 lg:hidden"
          style={{
            background:
              'linear-gradient(to top, rgba(246,250,253,0.97) 0%, rgba(246,250,253,0.88) 40%, rgba(246,250,253,0.38) 70%, rgba(246,250,253,0.18) 100%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-10 h-32"
          style={{
            background:
              'linear-gradient(to bottom, rgba(246,250,253,0.72) 0%, rgba(246,250,253,0) 100%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-28"
          style={{
            background:
              'linear-gradient(to top, #F6FAFD 0%, rgba(246,250,253,0.55) 45%, rgba(246,250,253,0) 100%)',
          }}
        />

        {/* Hero Typography Content */}
        <div className="site-container relative z-20 pt-36 pb-14 sm:pt-44 sm:pb-16 lg:pt-48 lg:pb-24">
          <motion.div
            initial={
              prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }
            }
            animate={{ opacity: 1, y: 0 }}
            transition={
              prefersReducedMotion
                ? { duration: 0.2 }
                : { duration: 0.72, delay: 0.12, ease: EASE_OUT_EXPO }
            }
            className="max-w-[38rem]"
          >
            <p className="text-[14px] font-medium tracking-[-0.005em] text-ocean">
              {ABOUT_HERO.kicker}
            </p>

            <h1
              id="about-hero-heading"
              className="mt-4 font-display text-[clamp(2.35rem,calc(1.75rem+2.5vw),4.35rem)] font-bold leading-[1.06] tracking-[-0.032em] text-ink-primary [text-wrap:balance] max-w-[14ch]"
            >
              {ABOUT_HERO.heading}
            </h1>

            <p className="mt-5 max-w-[42ch] text-[clamp(1.02rem,calc(0.95rem+0.38vw),1.22rem)] leading-[1.64] text-ink-secondary">
              {ABOUT_HERO.supportingText}
            </p>

            <p className="mt-8 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-[13.5px] font-medium text-ink-muted">
              {ABOUT_HERO.metadata.map((item, idx) => (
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

      {/* 2. ABOUT THE STUDY — Asymmetrical two-column editorial layout */}
      <section
        aria-labelledby="about-the-study-heading"
        className="relative w-full section-padding"
      >
        <div className="site-container">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14 xl:gap-16">
            {/* Editorial Narrative Left (5 cols) */}
            <motion.div
              initial={
                prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }
              }
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
              className="lg:col-span-5 lg:pt-4"
            >
              <p className="text-[14px] font-medium tracking-[-0.005em] text-ocean">
                About the Study
              </p>

              <h2
                id="about-the-study-heading"
                className="mt-4 font-display text-[clamp(1.9rem,3.2vw,2.9rem)] font-bold leading-[1.1] tracking-[-0.028em] text-ink-primary [text-wrap:balance]"
              >
                {about.title}
              </h2>

              <div className="mt-7 space-y-5 max-w-[46ch] text-[16px] sm:text-[17px] leading-[1.72] text-ink-secondary">
                {about.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              {/* Clean Hairline Study Overview Facts (No Card Clutter) */}
              <dl className="mt-10 grid grid-cols-1 gap-x-8 gap-y-5 border-t border-ink-primary/10 pt-8 sm:grid-cols-2">
                {about.studyFacts.map((fact) => (
                  <div key={fact.label}>
                    <dt className="text-[13px] font-medium text-ink-muted">
                      {fact.label}
                    </dt>
                    <dd className="mt-1 text-[15px] font-medium leading-snug text-ink-primary">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </motion.div>

            {/* Asymmetrical Dual-Photograph Composition Right (7 cols) */}
            <div className="lg:col-span-7 flex flex-col gap-6 sm:gap-0">
              {/* Large Clinical Research Photograph */}
              <motion.div
                initial={
                  prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 24 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.78, ease: EASE_EDITORIAL }}
                className="w-full sm:w-[90%]"
              >
                <div className="overflow-hidden rounded-[1.75rem] sm:rounded-[2.25rem] shadow-[0_28px_64px_-26px_rgba(13,35,55,0.16)] bg-sky-mist/50">
                  <div className="aspect-[16/11] w-full">
                    <EditorialPhoto
                      src={STUDY_EDITORIAL_IMAGES.clinical.src}
                      alt={STUDY_EDITORIAL_IMAGES.clinical.alt}
                      fallbackLabel="Clinical Longevity Research"
                    />
                  </div>
                </div>
              </motion.div>

              {/* Offset Secondary Healthy Ageing Photograph */}
              <motion.div
                initial={
                  prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 28 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.82,
                  delay: 0.1,
                  ease: EASE_EDITORIAL,
                }}
                className="relative z-10 w-full sm:ml-auto sm:w-[72%] sm:-mt-14 lg:-mt-20"
              >
                <LiquidGlassSurface
                  variant="frame"
                  className="p-2.5 sm:p-3 rounded-[1.85rem] sm:rounded-[2.25rem]"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden rounded-[1.35rem] sm:rounded-[1.65rem] bg-mint-mist/50">
                    <EditorialPhoto
                      src={STUDY_EDITORIAL_IMAGES.ageing.src}
                      alt={STUDY_EDITORIAL_IMAGES.ageing.alt}
                      fallbackLabel="Healthy Ageing in Sri Lanka"
                      objectPosition="object-[50%_22%]"
                    />
                  </div>
                </LiquidGlassSurface>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. OUR APPROACH — Three alternating image-led sections */}
      <section
        aria-labelledby="our-approach-heading"
        className="relative w-full section-padding"
      >
        <div className="site-container">
          <motion.div
            initial={
              prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }
            }
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
            className="max-w-[38rem]"
          >
            <p className="text-[14px] font-medium tracking-[-0.005em] text-ocean">
              Our Approach
            </p>
            <h2
              id="our-approach-heading"
              className="mt-4 font-display text-[clamp(1.9rem,3.4vw,3rem)] font-bold leading-[1.1] tracking-[-0.028em] text-ink-primary [text-wrap:balance]"
            >
              Three Pillars of Personalized Care
            </h2>
            <p className="mt-4 max-w-[48ch] text-[16px] sm:text-[17px] leading-[1.68] text-ink-secondary">
              Each participant receives coordinated guidance across nutrition,
              physical exercise, and psychological care.
            </p>
          </motion.div>

          <div className="mt-14 sm:mt-16 lg:mt-20 space-y-20 sm:space-y-24 lg:space-y-32">
            {APPROACH_PILLARS.map((pillar, index) => {
              const imageFirstOnDesktop = index % 2 === 0;

              return (
                <article
                  key={pillar.index}
                  className="grid grid-cols-1 items-center gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-14 xl:gap-16"
                >
                  {/* Photography Column */}
                  <motion.div
                    initial={
                      prefersReducedMotion
                        ? { opacity: 1 }
                        : { opacity: 0, y: 22 }
                    }
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.76, ease: EASE_EDITORIAL }}
                    className={`lg:col-span-7 ${
                      imageFirstOnDesktop ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <div className="group overflow-hidden rounded-[1.75rem] sm:rounded-[2.25rem] shadow-[0_26px_60px_-24px_rgba(13,35,55,0.14)] bg-sky-mist/45">
                      <div className="aspect-[4/3] w-full overflow-hidden">
                        <EditorialPhoto
                          src={pillar.image.src}
                          alt={pillar.image.alt}
                          fallbackLabel={pillar.title}
                          objectPosition={pillar.image.objectPosition}
                          className="transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]"
                        />
                      </div>
                    </div>
                  </motion.div>

                  {/* Minimal Editorial Copy Column */}
                  <motion.div
                    initial={
                      prefersReducedMotion
                        ? { opacity: 1 }
                        : { opacity: 0, y: 20 }
                    }
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{
                      duration: 0.72,
                      delay: 0.08,
                      ease: EASE_OUT_EXPO,
                    }}
                    className={`lg:col-span-5 ${
                      imageFirstOnDesktop
                        ? 'lg:order-2 lg:pl-4'
                        : 'lg:order-1 lg:pr-4'
                    }`}
                  >
                    <p className="font-display text-[13.5px] font-semibold tracking-[0.02em] text-ocean tabular-nums">
                      {pillar.index}.
                    </p>

                    <h3 className="mt-3 font-display text-[clamp(1.6rem,2.4vw,2.25rem)] font-bold leading-[1.14] tracking-[-0.025em] text-ink-primary [text-wrap:balance]">
                      {pillar.title}
                    </h3>

                    <p className="mt-4 max-w-[40ch] text-[16px] sm:text-[17px] leading-[1.7] text-ink-secondary">
                      {pillar.description}
                    </p>

                    <p className="mt-6 border-t border-ink-primary/10 pt-4 text-[13.5px] font-medium text-ink-muted">
                      {pillar.focusLine}
                    </p>
                  </motion.div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. THE STUDY JOURNEY — Visual timeline with animated connecting spine */}
      <section
        aria-labelledby="study-journey-heading"
        className="relative w-full section-padding"
      >
        <div className="site-container">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Sticky Editorial Heading Left on Desktop */}
            <motion.div
              initial={
                prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }
              }
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
              className="lg:col-span-4 lg:sticky lg:top-32 lg:self-start"
            >
              <p className="text-[14px] font-medium tracking-[-0.005em] text-ocean">
                The Study Journey
              </p>
              <h2
                id="study-journey-heading"
                className="mt-4 font-display text-[clamp(1.9rem,3.2vw,2.85rem)] font-bold leading-[1.1] tracking-[-0.028em] text-ink-primary [text-wrap:balance]"
              >
                A Year-Long Guided Programme
              </h2>
              <p className="mt-4 max-w-[36ch] text-[16px] leading-[1.68] text-ink-secondary">
                Every stage of participation is overseen by experienced medical
                professionals under strict clinical and ethical approvals.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2">
                <Link
                  to="/benefits"
                  className="min-h-[44px] inline-flex items-center gap-1.5 text-[15px] font-medium text-ink-primary hover:text-ocean whitespace-nowrap shrink-0 transition-colors duration-200 border-b border-ink-primary/25 hover:border-ocean focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ocean/60 focus-visible:rounded-sm"
                >
                  <span>View Participant Benefits</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
                <Link
                  to="/team"
                  className="min-h-[44px] inline-flex items-center gap-1.5 text-[15px] font-medium text-ink-secondary hover:text-ocean whitespace-nowrap shrink-0 transition-colors duration-200 border-b border-transparent hover:border-ocean focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ocean/60 focus-visible:rounded-sm"
                >
                  <span>Meet the Research Team</span>
                </Link>
              </div>
            </motion.div>

            {/* Animated Visual Timeline Right */}
            <div className="lg:col-span-8">
              <div className="relative pl-12 sm:pl-16">
                {/* Base Hairline Track */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-5 bottom-5 left-[1.1875rem] sm:left-[1.4375rem] w-px bg-ink-primary/10"
                />

                {/* Animated Connecting Line */}
                <motion.div
                  aria-hidden="true"
                  initial={
                    prefersReducedMotion ? { scaleY: 1 } : { scaleY: 0 }
                  }
                  whileInView={{ scaleY: 1 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={
                    prefersReducedMotion
                      ? { duration: 0 }
                      : { duration: 1.15, ease: EASE_EDITORIAL }
                  }
                  style={{ transformOrigin: 'top' }}
                  className="pointer-events-none absolute top-5 bottom-5 left-[1.1875rem] sm:left-[1.4375rem] w-[2px] -translate-x-[0.5px] rounded-full bg-gradient-to-b from-ocean via-teal-accent to-mint-soft will-change-transform"
                />

                <ol className="space-y-8 sm:space-y-10">
                  {STUDY_JOURNEY_STEPS.map((milestone, idx) => (
                    <motion.li
                      key={milestone.step}
                      initial={
                        prefersReducedMotion
                          ? { opacity: 1 }
                          : { opacity: 0, y: 20 }
                      }
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.25 }}
                      transition={
                        prefersReducedMotion
                          ? { duration: 0.15 }
                          : {
                              duration: 0.68,
                              delay: idx * 0.08,
                              ease: EASE_OUT_EXPO,
                            }
                      }
                      className="relative"
                    >
                      {/* Numbered Editorial Node on the Spine */}
                      <span
                        aria-hidden="true"
                        className="absolute -left-12 sm:-left-16 top-5 sm:top-6 flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-full liquid-glass-capsule font-display text-[13px] sm:text-[14px] font-semibold text-ocean tabular-nums"
                      >
                        {milestone.step}
                      </span>

                      <LiquidGlassSurface
                        variant="panel"
                        className="rounded-[1.65rem] sm:rounded-[2rem] p-5 sm:p-8"
                      >
                        <p className="text-[13px] font-medium text-teal-accent">
                          {milestone.phase}
                        </p>
                        <h3 className="mt-1.5 font-display text-[19px] sm:text-[22px] font-semibold tracking-[-0.02em] text-ink-primary">
                          {milestone.title}
                        </h3>
                        <p className="mt-3 max-w-[54ch] text-[15.5px] sm:text-[16px] leading-[1.68] text-ink-secondary">
                          {milestone.description}
                        </p>
                      </LiquidGlassSurface>
                    </motion.li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. RECRUITMENT CTA — Large lifestyle photograph, minimal headline & primary CTA */}
      <section
        aria-labelledby="about-recruitment-heading"
        className="relative w-full pt-8 pb-20 sm:pt-10 sm:pb-24 lg:pt-12 lg:pb-28"
      >
        <div className="site-container">
          <motion.div
            initial={
              prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 24 }
            }
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.78, ease: EASE_EDITORIAL }}
            className="relative min-h-[26rem] sm:min-h-[30rem] lg:min-h-[34rem] w-full overflow-hidden rounded-[2rem] sm:rounded-[2.5rem] shadow-[0_32px_72px_-24px_rgba(13,35,55,0.18)] border border-white/85 flex items-end lg:items-center"
          >
            {/* Large Lifestyle Photograph */}
            <motion.div
              initial={prefersReducedMotion ? { scale: 1 } : { scale: 1.035 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { duration: 1.0, ease: EASE_EDITORIAL }
              }
              className="absolute inset-0 z-0 will-change-transform"
            >
              <EditorialPhoto
                src={RECRUITMENT_CTA.image.src}
                alt={RECRUITMENT_CTA.image.alt}
                fallbackLabel={RECRUITMENT_CTA.heading}
                objectPosition="object-[72%_32%] sm:object-[68%_36%] lg:object-[62%_40%]"
              />
            </motion.div>

            {/* Luminous Directional Scrim for High Contrast Without Obscuring the Couple */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-10 hidden lg:block"
              style={{
                background:
                  'linear-gradient(96deg, rgba(246,250,253,0.96) 0%, rgba(246,250,253,0.9) 38%, rgba(246,250,253,0.44) 60%, rgba(246,250,253,0.05) 82%, rgba(246,250,253,0) 100%)',
              }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-10 lg:hidden"
              style={{
                background:
                  'linear-gradient(to top, rgba(246,250,253,0.97) 0%, rgba(246,250,253,0.9) 46%, rgba(246,250,253,0.38) 76%, rgba(246,250,253,0.1) 100%)',
              }}
            />

            {/* Minimal Recruitment Headline & Join the Study CTA */}
            <div className="relative z-20 w-full p-7 sm:p-12 lg:p-16 xl:p-20">
              <div className="max-w-[30rem]">
                <p className="text-[14px] font-medium tracking-[-0.005em] text-ocean">
                  {RECRUITMENT_CTA.kicker}
                </p>

                <h2
                  id="about-recruitment-heading"
                  className="mt-4 font-display text-[clamp(2rem,3.6vw,3.25rem)] font-bold leading-[1.08] tracking-[-0.03em] text-ink-primary [text-wrap:balance]"
                >
                  {RECRUITMENT_CTA.heading}
                </h2>

                <p className="mt-4 max-w-[40ch] text-[16px] sm:text-[17px] leading-[1.65] text-ink-secondary">
                  {RECRUITMENT_CTA.supportingText}
                </p>

                <div className="mt-8">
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
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
