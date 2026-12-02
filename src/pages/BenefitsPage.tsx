import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { LiquidGlassSurface } from '../components/ui/LiquidGlassSurface';
import { SITE_CONTENT } from '../content/siteContent';
import benefitsHeroActiveImg from '../assets/images/benefits_hero_active_1796196178410.jpg';
import benefitsPhysicalStrengthImg from '../assets/images/benefits_physical_strength_1796196179616.jpg';
import benefitsMemoryCognitionImg from '../assets/images/benefits_memory_cognition_1796196182007.jpg';
import benefitsNutritionBentoImg from '../assets/images/benefits_nutrition_bento_1796196183318.jpg';
import benefitsMobilityBentoImg from '../assets/images/benefits_mobility_bento_1796196184037.jpg';
import benefitsPsychologicalBentoImg from '../assets/images/benefits_psychological_bento_1796196184074.jpg';
import benefitsHealthyLivingImg from '../assets/images/benefits_healthy_living_1796183464740.jpg';

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];
const EASE_EDITORIAL: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface BenefitTile {
  id: string;
  index: string;
  title: string;
  summary: string;
  expandedDetail: string;
  oversightNote: string;
  layoutClass: string;
  captionWidthClass?: string;
  image: {
    src: string;
    alt: string;
    objectPosition: string;
  };
}

interface AccordionItem {
  id: string;
  question: string;
  answer: string;
}

const BENEFITS_HERO = {
  kicker: 'Benefits · Sri Lanka’s First Age Reversal Study',
  heading: 'Participant Benefits',
  supportingText:
    'A year-long, medically guided programme supporting physical, cognitive, and nutritional well-being—completely free of charge for eligible Sri Lankans aged 65 to 70.',
  highlights: [
    'Free participation',
    'Multidisciplinary oversight',
    'Financial rewards included',
  ],
  image: {
    src: benefitsHeroActiveImg,
    alt: 'Vibrant Sri Lankan older adults smiling and walking together along a sunlit coastal promenade in Colombo',
  },
} as const;

const BENEFIT_TILES: BenefitTile[] = [
  {
    id: 'physical-strength',
    index: '01',
    title: 'Physical Strength',
    summary:
      'Guided support aimed at sustaining everyday strength and physical vitality throughout the year-long study.',
    expandedDetail:
      'Participants receive structured physical guidance tailored to adults aged 65 to 70, overseen by medical professionals to support safe, steady engagement across the 12-month programme.',
    oversightNote: 'Medically monitored · Tailored for ages 65–70',
    layoutClass: 'lg:col-span-7',
    image: {
      src: benefitsPhysicalStrengthImg,
      alt: 'An older Sri Lankan adult performing gentle guided resistance exercises with a specialist inside a bright glass wellness studio',
      objectPosition: 'object-[50%_26%]',
    },
  },
  {
    id: 'memory-cognitive-health',
    index: '02',
    title: 'Memory and Cognitive Health',
    summary:
      'Focused attention on memory and mental vitality as core pillars of healthy biological ageing.',
    expandedDetail:
      'Alongside physical and nutritional care, the study prioritizes cognitive well-being and mental sharpness, closely monitored throughout the year by our multidisciplinary clinical team.',
    oversightNote: 'Strength, memory & vitality focus · Year-long monitoring',
    layoutClass: 'lg:col-span-5',
    image: {
      src: benefitsMemoryCognitionImg,
      alt: 'A smiling older Sri Lankan woman engaged in a calm cognitive activity with wooden chess pieces and a notebook on a sunlit veranda',
      objectPosition: 'object-[52%_24%]',
    },
  },
  {
    id: 'personalized-nutrition',
    index: '03',
    title: 'Personalized Nutrition',
    summary:
      'Individualized dietary plans crafted by nutritional specialists around each participant’s needs.',
    expandedDetail:
      'Our nutritionist works closely with participants to guide practical, personalized eating plans designed to nourish healthy ageing and complement the wider clinical lifestyle programme.',
    oversightNote: 'Guided by a dedicated nutritionist · Individualized plans',
    layoutClass: 'lg:col-span-5',
    image: {
      src: benefitsNutritionBentoImg,
      alt: 'An older Sri Lankan couple preparing fresh local fruits, leafy greens, wholesome red rice, and herbal tea in a sunlit kitchen',
      objectPosition: 'object-[50%_26%]',
    },
  },
  {
    id: 'exercise-mobility',
    index: '04',
    title: 'Exercise and Mobility',
    summary:
      'Customized physical exercise regimens designed to encourage active movement, balance, and endurance.',
    expandedDetail:
      'Every exercise plan is adapted to the individual participant, helping older adults stay comfortably active across the year under ongoing clinical guidance and ethical oversight.',
    oversightNote: 'Adapted to each participant · Ongoing clinical guidance',
    layoutClass: 'lg:col-span-7',
    image: {
      src: benefitsMobilityBentoImg,
      alt: 'Two healthy Sri Lankan older adults practicing gentle outdoor balance and mobility stretches beside calm waters and palm trees',
      objectPosition: 'object-[50%_26%]',
    },
  },
  {
    id: 'psychological-care',
    index: '05',
    title: 'Psychological Care',
    summary:
      'Compassionate psychological and lifestyle support dedicated to emotional steadiness and overall well-being.',
    expandedDetail:
      'Led by a dedicated psychologist as part of our local and international specialist team, participants receive continuous mental and emotional care alongside their physical and nutritional programmes.',
    oversightNote: 'Dedicated psychologist · Holistic lifestyle support',
    layoutClass: 'lg:col-span-12',
    captionWidthClass: 'lg:max-w-[35rem]',
    image: {
      src: benefitsPsychologicalBentoImg,
      alt: 'A compassionate Sri Lankan specialist in a sunlit consultation room sharing a calm wellbeing conversation with a smiling older adult',
      objectPosition: 'object-[50%_28%]',
    },
  },
];

const PROGRAMME_ACCORDION: AccordionItem[] = [
  {
    id: 'cost-and-rewards',
    question: 'Is participation completely free of charge?',
    answer:
      'Yes. All personalized nutrition, physical exercise, psychological care programmes, and clinical monitoring throughout the year-long study are provided completely free of charge to eligible participants, accompanied by financial rewards.',
  },
  {
    id: 'clinical-oversight',
    question: 'Who oversees participant care during the study?',
    answer:
      'Participant health and study execution are overseen by a dedicated local and international multidisciplinary team—including a lead scientist, principal investigator, geriatrician, psychologist, and nutritionist—operating under strict clinical and ethical approvals.',
  },
  {
    id: 'study-duration',
    question: 'How long does the study programme last?',
    answer:
      'Ceylon Healthspan conducts a structured year-long clinical study designed to scientifically measure and enhance biological healthspan through personalized lifestyle guidance and continuous medical monitoring.',
  },
  {
    id: 'who-can-join',
    question: 'Who is eligible to apply for the study?',
    answer:
      'The study is designed for Sri Lankans aged 65 to 70 who are interested in participating in Sri Lanka’s first clinical age reversal study focused on strength, memory, and vitality.',
  },
];

const RECRUITMENT_BANNER = {
  kicker: 'Now Enrolling · Sri Lankans Aged 65–70',
  heading: 'Experience Guided Care at No Cost',
  supportingText:
    'Join Sri Lanka’s first year-long clinical age reversal study with multidisciplinary oversight and financial rewards.',
  image: {
    src: benefitsHealthyLivingImg,
    alt: 'Two healthy Sri Lankan older adults sharing fresh fruit and herbal tea on a sunlit verandah surrounded by greenery',
  },
} as const;

interface ResilientPhotoProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  objectPosition?: string;
  className?: string;
  loading?: 'eager' | 'lazy';
}

function ResilientPhoto({
  src,
  alt,
  fallbackTitle,
  objectPosition = 'object-center',
  className = '',
  loading = 'lazy',
}: ResilientPhotoProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex h-full w-full items-center justify-center p-8 text-center ${className}`}
        style={{
          background:
            'linear-gradient(145deg, #E2F0FB 0%, #FFFFFF 50%, #DFF6EE 100%)',
        }}
      >
        <span className="font-display text-base font-semibold text-ink-secondary">
          {fallbackTitle}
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

export function BenefitsPage() {
  const navigate = useNavigate();
  const prefersReducedMotion = useReducedMotion();

  const [expandedTileIds, setExpandedTileIds] = useState<
    Record<string, boolean>
  >({});
  const [openAccordionId, setOpenAccordionId] = useState<string | null>(
    PROGRAMME_ACCORDION[0].id
  );

  const toggleTile = (id: string) => {
    setExpandedTileIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const toggleAccordion = (id: string) => {
    setOpenAccordionId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="relative w-full">
      {/* 1. SPACIOUS HERO SECTION — Active older adults lifestyle photograph */}
      <section
        aria-labelledby="benefits-hero-heading"
        className="relative flex min-h-[74svh] sm:min-h-[78svh] lg:min-h-[84svh] max-h-[56rem] w-full items-end overflow-hidden"
      >
        {/* Background Active Lifestyle Photograph */}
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
          <ResilientPhoto
            src={BENEFITS_HERO.image.src}
            alt={BENEFITS_HERO.image.alt}
            fallbackTitle={BENEFITS_HERO.heading}
            objectPosition="object-[72%_28%] sm:object-[68%_30%] lg:object-[64%_32%]"
            loading="eager"
          />
        </motion.div>

        {/* Measured Luminous Gradient Overlays for Crisp Readability */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 hidden lg:block"
          style={{
            background:
              'linear-gradient(95deg, rgba(246,250,253,0.95) 0%, rgba(246,250,253,0.86) 36%, rgba(246,250,253,0.34) 58%, rgba(246,250,253,0.03) 78%, rgba(246,250,253,0) 100%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 lg:hidden"
          style={{
            background:
              'linear-gradient(to top, rgba(246,250,253,0.97) 0%, rgba(246,250,253,0.88) 42%, rgba(246,250,253,0.36) 72%, rgba(246,250,253,0.16) 100%)',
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
              'linear-gradient(to top, #F6FAFD 0%, rgba(246,250,253,0.52) 48%, rgba(246,250,253,0) 100%)',
          }}
        />

        {/* Hero Typography */}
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
              {BENEFITS_HERO.kicker}
            </p>

            <h1
              id="benefits-hero-heading"
              className="mt-4 font-display text-[clamp(2.35rem,calc(1.75rem+2.5vw),4.35rem)] font-bold leading-[1.06] tracking-[-0.032em] text-ink-primary [text-wrap:balance]"
            >
              {BENEFITS_HERO.heading}
            </h1>

            <p className="mt-5 max-w-[44ch] text-[clamp(1.02rem,calc(0.95rem+0.38vw),1.22rem)] leading-[1.64] text-ink-secondary">
              {BENEFITS_HERO.supportingText}
            </p>

            <p className="mt-8 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-[13.5px] font-medium text-ink-muted">
              {BENEFITS_HERO.highlights.map((item, idx) => (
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

      {/* 2. ASYMMETRICAL IMAGE-BASED BENTO GRID — 5 Core Focus Areas */}
      <section
        aria-labelledby="bento-focus-areas-heading"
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
            className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between"
          >
            <div className="max-w-[36rem]">
              <p className="text-[14px] font-medium tracking-[-0.005em] text-ocean">
                Five Programme Focus Areas
              </p>
              <h2
                id="bento-focus-areas-heading"
                className="mt-3 font-display text-[clamp(1.9rem,3.3vw,2.95rem)] font-bold leading-[1.1] tracking-[-0.028em] text-ink-primary [text-wrap:balance]"
              >
                Designed Around Everyday Vitality
              </h2>
            </div>

            <p className="max-w-[38ch] text-[15.5px] sm:text-[16px] leading-[1.65] text-ink-secondary">
              Select any focus area to read how our specialists support
              participants across the year-long study.
            </p>
          </motion.div>

          {/* Alternating Large & Medium Photographic Bento Blocks */}
          <div className="mt-12 sm:mt-14 grid grid-cols-1 gap-6 sm:gap-7 lg:grid-cols-12">
            {BENEFIT_TILES.map((tile, idx) => {
              const isExpanded = Boolean(expandedTileIds[tile.id]);
              const detailPanelId = `benefit-detail-${tile.id}`;

              return (
                <motion.article
                  key={tile.id}
                  initial={
                    prefersReducedMotion
                      ? { opacity: 1 }
                      : { opacity: 0, y: 26 }
                  }
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.16 }}
                  transition={
                    prefersReducedMotion
                      ? { duration: 0.15 }
                      : {
                          duration: 0.76,
                          delay: (idx % 2) * 0.08,
                          ease: EASE_EDITORIAL,
                        }
                  }
                  className={`${tile.layoutClass} group relative flex min-h-[25rem] sm:min-h-[28rem] lg:min-h-[32rem] flex-col justify-end overflow-hidden rounded-[1.85rem] sm:rounded-[2.25rem] bg-sky-mist/40 shadow-[0_28px_64px_-26px_rgba(13,35,55,0.16)] border border-white/80`}
                >
                  {/* Dominant Edge-to-Edge Photograph with Smooth Hover Zoom */}
                  <div className="absolute inset-0 z-0 overflow-hidden">
                    <ResilientPhoto
                      src={tile.image.src}
                      alt={tile.image.alt}
                      fallbackTitle={tile.title}
                      objectPosition={tile.image.objectPosition}
                      className="transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04] will-change-transform"
                    />
                  </div>

                  {/* Subtle Bottom Atmospheric Scrim */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[56%]"
                    style={{
                      background:
                        'linear-gradient(to top, rgba(13,35,55,0.44) 0%, rgba(13,35,55,0.16) 48%, rgba(13,35,55,0) 100%)',
                    }}
                  />

                  {/* Subtle Translucent Liquid-Glass Editorial Caption & Expandable Drawer */}
                  <div
                    className={`relative z-20 p-3.5 sm:p-5 lg:p-6 ${tile.captionWidthClass ?? ''}`}
                  >
                    <div className="rounded-[1.35rem] sm:rounded-[1.6rem] bg-white/82 backdrop-blur-xl border border-white/90 px-5 py-4 sm:px-6 sm:py-5 shadow-[0_14px_36px_-14px_rgba(13,35,55,0.16)]">
                      <div className="flex items-start justify-between gap-4">
                        <div className="min-w-0">
                          <div className="flex items-baseline gap-2.5">
                            <span className="font-display text-[12.5px] font-semibold text-ocean tabular-nums shrink-0">
                              {tile.index}.
                            </span>
                            <h3 className="font-display text-[19px] sm:text-[22px] font-semibold leading-tight tracking-[-0.02em] text-ink-primary">
                              {tile.title}
                            </h3>
                          </div>

                          <p className="mt-2 text-[14.5px] sm:text-[15.5px] leading-[1.6] text-ink-secondary">
                            {tile.summary}
                          </p>
                        </div>
                      </div>

                      {/* Expandable Verified Details Panel */}
                      <AnimatePresence initial={false}>
                        {isExpanded && (
                          <motion.div
                            id={detailPanelId}
                            key="expanded-content"
                            initial={
                              prefersReducedMotion
                                ? { opacity: 1 }
                                : { height: 0, opacity: 0 }
                            }
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={
                              prefersReducedMotion
                                ? { opacity: 0 }
                                : { height: 0, opacity: 0 }
                            }
                            transition={
                              prefersReducedMotion
                                ? { duration: 0.12 }
                                : { duration: 0.36, ease: EASE_OUT_EXPO }
                            }
                            className="overflow-hidden"
                          >
                            <div className="mt-3.5 border-t border-ink-primary/10 pt-3.5">
                              <p className="text-[14.5px] leading-[1.65] text-ink-secondary">
                                {tile.expandedDetail}
                              </p>
                              <p className="mt-2.5 text-[12.5px] font-medium text-teal-accent">
                                {tile.oversightNote}
                              </p>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      {/* Accessible Touch-Friendly Expand/Collapse Control */}
                      <div className="mt-2">
                        <button
                          type="button"
                          onClick={() => toggleTile(tile.id)}
                          aria-expanded={isExpanded}
                          aria-controls={detailPanelId}
                          className="inline-flex min-h-[44px] items-center gap-1.5 text-[13.5px] font-medium text-ocean hover:text-ocean-hover whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ocean/60 focus-visible:rounded-md"
                        >
                          <span>{isExpanded ? 'Show less' : 'Read more'}</span>
                          <ChevronDown
                            size={15}
                            aria-hidden="true"
                            className={`transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                              isExpanded ? 'rotate-180' : 'rotate-0'
                            }`}
                          />
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. SMOOTH ACCORDION — Verified Programme & Oversight Details */}
      <section
        aria-labelledby="programme-details-heading"
        className="relative w-full section-padding"
      >
        <div className="site-container">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14 items-start">
            <motion.div
              initial={
                prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }
              }
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
              className="lg:col-span-4"
            >
              <p className="text-[14px] font-medium tracking-[-0.005em] text-ocean">
                Programme Details
              </p>
              <h2
                id="programme-details-heading"
                className="mt-3 font-display text-[clamp(1.85rem,3vw,2.65rem)] font-bold leading-[1.12] tracking-[-0.028em] text-ink-primary [text-wrap:balance]"
              >
                Care Guided by Clinical Oversight
              </h2>
              <p className="mt-4 max-w-[36ch] text-[15.5px] leading-[1.68] text-ink-secondary">
                Everything participants need to know about programme structure,
                specialist support, and eligibility.
              </p>
            </motion.div>

            <motion.div
              initial={
                prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }
              }
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.74, delay: 0.06, ease: EASE_OUT_EXPO }}
              className="lg:col-span-8"
            >
              <LiquidGlassSurface
                variant="panel"
                className="rounded-[1.75rem] sm:rounded-[2.25rem] px-5 py-2 sm:px-8 sm:py-3 lg:px-10"
              >
                <div className="divide-y divide-ink-primary/10">
                  {PROGRAMME_ACCORDION.map((item) => {
                    const isOpen = openAccordionId === item.id;
                    const panelId = `accordion-panel-${item.id}`;
                    const triggerId = `accordion-trigger-${item.id}`;

                    return (
                      <div key={item.id} className="py-1 sm:py-2">
                        <h3>
                          <button
                            id={triggerId}
                            type="button"
                            onClick={() => toggleAccordion(item.id)}
                            aria-expanded={isOpen}
                            aria-controls={panelId}
                            className="flex min-h-[56px] w-full items-center justify-between gap-6 py-4 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ocean/60 focus-visible:rounded-lg"
                          >
                            <span className="font-display text-[17px] sm:text-[19px] font-semibold tracking-[-0.018em] text-ink-primary">
                              {item.question}
                            </span>
                            <span
                              aria-hidden="true"
                              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/75 border border-white text-ocean transition-colors duration-200"
                            >
                              <ChevronDown
                                size={17}
                                className={`transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                                  isOpen ? 'rotate-180' : 'rotate-0'
                                }`}
                              />
                            </span>
                          </button>
                        </h3>

                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              id={panelId}
                              role="region"
                              aria-labelledby={triggerId}
                              initial={
                                prefersReducedMotion
                                  ? { opacity: 1 }
                                  : { height: 0, opacity: 0 }
                              }
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={
                                prefersReducedMotion
                                  ? { opacity: 0 }
                                  : { height: 0, opacity: 0 }
                              }
                              transition={
                                prefersReducedMotion
                                  ? { duration: 0.12 }
                                  : { duration: 0.36, ease: EASE_OUT_EXPO }
                              }
                              className="overflow-hidden"
                            >
                              <p className="pb-5 pr-4 sm:pr-12 max-w-[58ch] text-[15.5px] sm:text-[16px] leading-[1.7] text-ink-secondary">
                                {item.answer}
                              </p>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </LiquidGlassSurface>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 4. FULL-WIDTH RECRUITMENT BANNER — Single Join the Study CTA */}
      <section
        aria-labelledby="benefits-recruitment-heading"
        className="relative w-full overflow-hidden border-t border-white/70"
      >
        <div className="relative flex min-h-[26rem] sm:min-h-[30rem] lg:min-h-[34rem] w-full items-end lg:items-center overflow-hidden">
          {/* Full-Width Lifestyle Photograph */}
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
            <ResilientPhoto
              src={RECRUITMENT_BANNER.image.src}
              alt={RECRUITMENT_BANNER.image.alt}
              fallbackTitle={RECRUITMENT_BANNER.heading}
              objectPosition="object-[68%_30%] lg:object-[64%_32%]"
            />
          </motion.div>

          {/* Soft Luminous Directional Overlay */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 hidden lg:block"
            style={{
              background:
                'linear-gradient(96deg, rgba(246,250,253,0.96) 0%, rgba(246,250,253,0.9) 38%, rgba(246,250,253,0.44) 60%, rgba(246,250,253,0.06) 84%, rgba(246,250,253,0) 100%)',
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 lg:hidden"
            style={{
              background:
                'linear-gradient(to top, rgba(246,250,253,0.97) 0%, rgba(246,250,253,0.9) 48%, rgba(246,250,253,0.4) 78%, rgba(246,250,253,0.12) 100%)',
            }}
          />

          <div className="site-container relative z-20 py-14 sm:py-16 lg:py-24">
            <motion.div
              initial={
                prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }
              }
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.72, ease: EASE_OUT_EXPO }}
              className="max-w-[32rem]"
            >
              <p className="text-[14px] font-medium tracking-[-0.005em] text-ocean">
                {RECRUITMENT_BANNER.kicker}
              </p>

              <h2
                id="benefits-recruitment-heading"
                className="mt-4 font-display text-[clamp(2rem,3.6vw,3.25rem)] font-bold leading-[1.08] tracking-[-0.03em] text-ink-primary [text-wrap:balance]"
              >
                {RECRUITMENT_BANNER.heading}
              </h2>

              <p className="mt-4 max-w-[42ch] text-[16px] sm:text-[17px] leading-[1.66] text-ink-secondary">
                {RECRUITMENT_BANNER.supportingText}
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
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
