import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  ChevronDown,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { LiquidGlassSurface } from '../components/ui/LiquidGlassSurface';
import { SITE_CONTENT } from '../content/siteContent';
import joinHeroSeniorsImg from '../assets/images/join_hero_seniors_1796201431634.jpg';
import joinStudyOverviewImg from '../assets/images/join_study_overview_1796201432704.jpg';
import joinParticipationCareImg from '../assets/images/join_participation_care_1796201483788.jpg';
import joinCoordinatorSupportImg from '../assets/images/join_coordinator_support_1796201484840.jpg';

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];
const EASE_EDITORIAL: [number, number, number, number] = [0.22, 1, 0.36, 1];

/** Official participant screening form verified on https://ceylonhealthspan.lk/ */
const OFFICIAL_SCREENING_FORM_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSfNZZZHQGK1yz1cpa9MSG1CCz0CFNlcZI7xyCTlxarDcy3Mxw/viewform';

/** Official WhatsApp contact link verified on https://ceylonhealthspan.lk/ */
const OFFICIAL_WHATSAPP_URL = 'https://wa.link/mjeljf';

const JOIN_HERO = {
  kicker: 'Participant Recruitment · Colombo, Sri Lanka',
  heading: 'Be Part of the Study',
  supportingText:
    'Join Sri Lanka’s first year-long clinical age reversal study—designed for Sri Lankans aged 65 to 70, completely free of charge, with personalized care and medical oversight.',
  keyFacts: [
    'Ages 65 to 70',
    'Free of charge',
    'Financial rewards included',
  ],
  image: {
    src: joinHeroSeniorsImg,
    alt: 'A joyful Sri Lankan couple in their late sixties smiling together in crisp white and soft coastal blue linen beside bright modern architecture',
  },
} as const;

const STUDY_OVERVIEW = {
  kicker: 'Study Overview & Eligibility',
  heading: 'A Year-Long Study Built Around Healthy Ageing',
  paragraphs: [
    'On a mission to give time back to life, Ceylon Healthspan is conducting Sri Lanka’s first clinical age reversal study to scientifically measure and enhance biological healthspan.',
    'Participation is completely free of charge and accompanied by financial rewards, with every stage overseen by local and international medical professionals under strict clinical and ethical approvals.',
  ],
  eligibilityFacts: [
    { label: 'Eligible Age Group', value: 'Sri Lankans aged 65 to 70 years' },
    { label: 'Study Duration', value: 'Year-long monitored clinical study' },
    { label: 'Participation Cost', value: 'Completely free of charge' },
    { label: 'Participant Support', value: 'Financial rewards included' },
  ],
  image: {
    src: joinStudyOverviewImg,
    alt: 'An older Sri Lankan couple enjoying a relaxed, smiling conversation with a friendly Sri Lankan doctor over tea in a sunlit glass pavilion',
  },
} as const;

const PARTICIPATION_REQUIREMENTS = {
  kicker: 'Participation Requirements',
  heading: 'What Taking Part Involves',
  intro:
    'Participants follow a personalized lifestyle programme shaped by specialists around everyday comfort, strength, memory, and vitality.',
  points: [
    {
      index: '01',
      title: 'Personalized Nutrition, Exercise & Psychological Care',
      detail:
        'Engage with tailored dietary plans, physical exercise regimens, and psychological care crafted specifically for each participant.',
    },
    {
      index: '02',
      title: 'Year-Long Participation',
      detail:
        'Take part across the full year-long study period designed to evaluate and support healthy biological ageing.',
    },
    {
      index: '03',
      title: 'Guided Clinical Monitoring',
      detail:
        'Receive regular physical, mental, and nutritional monitoring from our geriatrician, physicians, psychologist, and nutritionist under ethical approvals.',
    },
  ],
  image: {
    src: joinParticipationCareImg,
    alt: 'A smiling older Sri Lankan couple walking comfortably hand-in-hand along a sunlit tropical garden path',
  },
} as const;

const APPLICATION_STEPS = [
  {
    step: '01',
    label: 'Step One',
    title: 'Complete the Official Screening Form',
    description:
      'Open Ceylon Healthspan’s official participant screening form using the button below. A family member is welcome to assist you.',
  },
  {
    step: '02',
    label: 'Step Two',
    title: 'Coordinator Review & Personal Contact',
    description:
      'Our Colombo research team reviews your inquiry and contacts you directly to answer questions and guide your next steps.',
  },
  {
    step: '03',
    label: 'Step Three',
    title: 'Begin Your Personalized Programme',
    description:
      'Eligible participants begin their year-long nutrition, exercise, and psychological care programme completely free of charge under medical oversight.',
  },
] as const;

const CONTACT_ASSISTANCE = {
  kicker: 'Personal Assistance',
  heading: 'Prefer to Speak with Someone Directly?',
  description:
    'If you or a family member have questions—or would like friendly help completing the screening form—our Colombo research coordinators are happy to assist by phone, WhatsApp, or email.',
  image: {
    src: joinCoordinatorSupportImg,
    alt: 'A kind Sri Lankan research coordinator walking through printed study information with a smiling older Sri Lankan woman in a bright reception lounge',
  },
} as const;

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'eligibility',
    question: 'Who is eligible to apply for the study?',
    answer:
      'Sri Lanka’s first clinical age reversal study is designed for Sri Lankans aged 65 to 70 years old. Interested individuals—or family members applying on their behalf—can begin through the official participant screening form.',
  },
  {
    id: 'cost-rewards',
    question: 'Does it cost anything to participate?',
    answer:
      'No. Participation in the year-long study—including personalized nutrition, physical exercise, psychological care programmes, and clinical monitoring—is completely free of charge, accompanied by financial rewards.',
  },
  {
    id: 'programme-scope',
    question: 'What support do participants receive during the year?',
    answer:
      'Participants receive individualized nutrition plans, customized physical exercise regimens, and psychological care developed by local and international specialists, focused on strength, memory, and overall vitality.',
  },
  {
    id: 'medical-safety',
    question: 'Who oversees participant health and study ethics?',
    answer:
      'All aspects of the study are guided by experienced medical professionals—including our lead scientist, principal investigator, geriatrician, psychologist, and nutritionist—operating under strict clinical and ethical approvals.',
  },
  {
    id: 'family-help',
    question: 'Can a family member help me apply or call on my behalf?',
    answer:
      'Yes. A family member or caregiver can assist you with the official screening form or reach our Colombo coordinators directly on +94 76 977 0017 or Info@ceylonhealthspan.lk.',
  },
];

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
            'linear-gradient(145deg, #E2F0FB 0%, #FFFFFF 52%, #DFF6EE 100%)',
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

interface ScreeningCtaLinkProps {
  label?: string;
  fullWidthOnMobile?: boolean;
}

function ScreeningCtaLink({
  label = 'Open Participant Screening Form',
  fullWidthOnMobile = true,
}: ScreeningCtaLinkProps) {
  return (
    <a
      href={OFFICIAL_SCREENING_FORM_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`group inline-flex min-h-[54px] items-center justify-center gap-2.5 rounded-full bg-[#008579] px-7 sm:px-8 text-[16px] font-medium tracking-[-0.01em] text-[#FFFFFF] shadow-[0_10px_24px_-6px_rgba(0,133,121,0.15)] transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-[#006F65] hover:shadow-[0_12px_28px_-6px_rgba(0,133,121,0.15)] hover:-translate-y-[1px] active:bg-[#005C54] active:scale-[0.985] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[rgba(0,133,121,0.30)] focus-visible:ring-offset-2 focus-visible:ring-offset-canvas ${
        fullWidthOnMobile ? 'w-full sm:w-auto' : ''
      }`}
    >
      <span>{label}</span>
      <ExternalLink
        size={17}
        aria-hidden="true"
        className="shrink-0 transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      />
    </a>
  );
}

export function JoinStudyPage() {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  const phoneHref = `tel:${SITE_CONTENT.contact.phone.replace(/\s+/g, '')}`;

  return (
    <div className="relative w-full">
      {/* 1. SPACIOUS HERO — Warm portrait of older Sri Lankan adults */}
      <section
        aria-labelledby="join-hero-heading"
        className="relative flex min-h-[76svh] sm:min-h-[80svh] lg:min-h-[85svh] max-h-[56rem] w-full items-end overflow-hidden"
      >
        <motion.div
          initial={
            prefersReducedMotion
              ? { opacity: 1 }
              : { opacity: 0, scale: 1.04 }
          }
          animate={{ opacity: 1, scale: 1 }}
          transition={
            prefersReducedMotion
              ? { duration: 0.2 }
              : { duration: 0.92, ease: EASE_EDITORIAL }
          }
          className="absolute inset-0 z-0 will-change-[opacity,transform]"
        >
          <ResilientPhoto
            src={JOIN_HERO.image.src}
            alt={JOIN_HERO.image.alt}
            fallbackTitle={JOIN_HERO.heading}
            objectPosition="object-[72%_20%] sm:object-[68%_22%] lg:object-[64%_24%]"
            loading="eager"
          />
        </motion.div>

        {/* Soft Luminous Gradient Overlays for High Contrast & Effortless Reading */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 hidden lg:block"
          style={{
            background:
              'linear-gradient(96deg, rgba(246,250,253,0.96) 0%, rgba(246,250,253,0.88) 38%, rgba(246,250,253,0.38) 58%, rgba(246,250,253,0.03) 76%, rgba(246,250,253,0) 100%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 lg:hidden"
          style={{
            background:
              'linear-gradient(to top, rgba(246,250,253,0.98) 0%, rgba(246,250,253,0.92) 44%, rgba(246,250,253,0.42) 74%, rgba(246,250,253,0.16) 100%)',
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

        {/* Hero Typography & Accessible Actions */}
        <div className="site-container relative z-20 pt-36 pb-14 sm:pt-44 sm:pb-16 lg:pt-48 lg:pb-24">
          <motion.div
            initial={
              prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }
            }
            animate={{ opacity: 1, y: 0 }}
            transition={
              prefersReducedMotion
                ? { duration: 0.2 }
                : { duration: 0.72, delay: 0.1, ease: EASE_OUT_EXPO }
            }
            className="max-w-[39rem]"
          >
            <p className="text-[14.5px] font-medium tracking-[-0.005em] text-ocean">
              {JOIN_HERO.kicker}
            </p>

            <h1
              id="join-hero-heading"
              className="mt-4 font-display text-[clamp(2.45rem,calc(1.85rem+2.5vw),4.4rem)] font-bold leading-[1.06] tracking-[-0.032em] text-ink-primary [text-wrap:balance]"
            >
              {JOIN_HERO.heading}
            </h1>

            <p className="mt-5 max-w-[44ch] text-[clamp(1.06rem,calc(0.98rem+0.38vw),1.25rem)] leading-[1.68] text-ink-secondary">
              {JOIN_HERO.supportingText}
            </p>

            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-5">
              <ScreeningCtaLink />

              <a
                href={phoneHref}
                className="inline-flex min-h-[54px] items-center justify-center gap-2 rounded-full liquid-glass-capsule px-6 text-[15.5px] font-medium text-ink-primary hover:text-ocean transition-colors duration-200 tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ocean focus-visible:ring-offset-2"
              >
                <Phone size={17} aria-hidden="true" className="text-ocean shrink-0" />
                <span>Call {SITE_CONTENT.contact.phone}</span>
              </a>
            </div>

            <p className="mt-7 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-[14px] font-medium text-ink-muted">
              {JOIN_HERO.keyFacts.map((fact, idx) => (
                <span key={fact} className="inline-flex items-center gap-2.5">
                  {idx > 0 && (
                    <span aria-hidden="true" className="text-ink-muted/50">
                      ·
                    </span>
                  )}
                  <span>{fact}</span>
                </span>
              ))}
            </p>
          </motion.div>
        </div>
      </section>

      {/* 2. STUDY OVERVIEW & CONFIRMED ELIGIBILITY */}
      <section
        aria-labelledby="study-overview-heading"
        className="relative w-full section-padding"
      >
        <div className="site-container">
          <div className="grid grid-cols-1 items-center gap-10 md:gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Large Welcoming Photograph Left */}
            <motion.div
              initial={
                prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 22 }
              }
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.76, ease: EASE_EDITORIAL }}
              className="lg:col-span-6"
            >
              <LiquidGlassSurface
                variant="frame"
                className="rounded-[2rem] sm:rounded-[2.35rem] p-2.5 sm:p-3"
              >
                <div className="aspect-[4/3] w-full overflow-hidden rounded-[1.5rem] sm:rounded-[1.75rem] bg-sky-mist/50">
                  <ResilientPhoto
                    src={STUDY_OVERVIEW.image.src}
                    alt={STUDY_OVERVIEW.image.alt}
                    fallbackTitle={STUDY_OVERVIEW.heading}
                    objectPosition="object-[50%_26%]"
                  />
                </div>
              </LiquidGlassSurface>
            </motion.div>

            {/* Clear Overview & Confirmed Eligibility Right */}
            <motion.div
              initial={
                prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }
              }
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.72, delay: 0.08, ease: EASE_OUT_EXPO }}
              className="lg:col-span-6"
            >
              <p className="text-[14.5px] font-medium text-ocean">
                {STUDY_OVERVIEW.kicker}
              </p>

              <h2
                id="study-overview-heading"
                className="mt-3 font-display text-[clamp(1.95rem,3.2vw,2.9rem)] font-bold leading-[1.1] tracking-[-0.028em] text-ink-primary [text-wrap:balance]"
              >
                {STUDY_OVERVIEW.heading}
              </h2>

              <div className="mt-5 space-y-4 max-w-[48ch] text-[17px] leading-[1.72] text-ink-secondary">
                {STUDY_OVERVIEW.paragraphs.map((text) => (
                  <p key={text}>{text}</p>
                ))}
              </div>

              <dl className="mt-8 grid grid-cols-1 gap-x-8 gap-y-5 border-t border-ink-primary/12 pt-7 sm:grid-cols-2">
                {STUDY_OVERVIEW.eligibilityFacts.map((item) => (
                  <div key={item.label}>
                    <dt className="text-[13.5px] font-medium text-ink-muted">
                      {item.label}
                    </dt>
                    <dd className="mt-1 text-[16.5px] font-semibold leading-snug text-ink-primary">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. PARTICIPATION REQUIREMENTS */}
      <section
        aria-labelledby="participation-requirements-heading"
        className="relative w-full section-padding"
      >
        <div className="site-container">
          <div className="grid grid-cols-1 items-center gap-10 md:gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Concise Requirements Left (Desktop) */}
            <motion.div
              initial={
                prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }
              }
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.72, ease: EASE_OUT_EXPO }}
              className="lg:col-span-6 order-2 lg:order-1"
            >
              <p className="text-[14.5px] font-medium text-ocean">
                {PARTICIPATION_REQUIREMENTS.kicker}
              </p>

              <h2
                id="participation-requirements-heading"
                className="mt-3 font-display text-[clamp(1.95rem,3.2vw,2.9rem)] font-bold leading-[1.1] tracking-[-0.028em] text-ink-primary [text-wrap:balance]"
              >
                {PARTICIPATION_REQUIREMENTS.heading}
              </h2>

              <p className="mt-4 max-w-[46ch] text-[17px] leading-[1.7] text-ink-secondary">
                {PARTICIPATION_REQUIREMENTS.intro}
              </p>

              <ol className="mt-8 divide-y divide-ink-primary/10 border-t border-b border-ink-primary/10">
                {PARTICIPATION_REQUIREMENTS.points.map((point) => (
                  <li key={point.index} className="py-5 sm:py-6">
                    <div className="flex items-baseline gap-3.5">
                      <span className="font-display text-[14px] font-semibold text-ocean tabular-nums shrink-0">
                        {point.index}.
                      </span>
                      <div>
                        <h3 className="font-display text-[18px] sm:text-[19.5px] font-semibold tracking-[-0.018em] text-ink-primary">
                          {point.title}
                        </h3>
                        <p className="mt-1.5 max-w-[46ch] text-[16px] leading-[1.68] text-ink-secondary">
                          {point.detail}
                        </p>
                      </div>
                    </div>
                  </li>
                ))}
              </ol>
            </motion.div>

            {/* Active Lifestyle Photograph Right (Desktop) */}
            <motion.div
              initial={
                prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 22 }
              }
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.76, delay: 0.08, ease: EASE_EDITORIAL }}
              className="lg:col-span-6 order-1 lg:order-2"
            >
              <LiquidGlassSurface
                variant="frame"
                className="rounded-[2rem] sm:rounded-[2.35rem] p-2.5 sm:p-3"
              >
                <div className="aspect-[4/3] w-full overflow-hidden rounded-[1.5rem] sm:rounded-[1.75rem] bg-mint-mist/50">
                  <ResilientPhoto
                    src={PARTICIPATION_REQUIREMENTS.image.src}
                    alt={PARTICIPATION_REQUIREMENTS.image.alt}
                    fallbackTitle={PARTICIPATION_REQUIREMENTS.heading}
                    objectPosition="object-[50%_24%]"
                  />
                </div>
              </LiquidGlassSurface>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 4. APPLICATION PROCESS — Visual 3-Step Participation Journey */}
      <section
        aria-labelledby="application-process-heading"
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
            className="max-w-[40rem]"
          >
            <p className="text-[14.5px] font-medium text-ocean">
              Application Process
            </p>
            <h2
              id="application-process-heading"
              className="mt-3 font-display text-[clamp(1.95rem,3.3vw,3rem)] font-bold leading-[1.1] tracking-[-0.028em] text-ink-primary [text-wrap:balance]"
            >
              Three Simple Steps to Apply
            </h2>
            <p className="mt-4 max-w-[48ch] text-[17px] leading-[1.7] text-ink-secondary">
              No complicated online accounts or medical uploads here—simply open
              the official screening form or call our team for support.
            </p>
          </motion.div>

          {/* Animated Progress Track & 3 Clear Visual Steps */}
          <div className="relative mt-12 sm:mt-14">
            {/* Horizontal Progress Connector (Desktop) */}
            <div
              aria-hidden="true"
              className="pointer-events-none hidden lg:block absolute top-7 left-[10%] right-[10%] h-[2px] bg-ink-primary/10 rounded-full overflow-hidden"
            >
              <motion.div
                initial={
                  prefersReducedMotion ? { scaleX: 1 } : { scaleX: 0 }
                }
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : { duration: 1.05, ease: EASE_EDITORIAL }
                }
                style={{ transformOrigin: 'left' }}
                className="h-full w-full bg-gradient-to-r from-ocean via-teal-accent to-mint-soft will-change-transform"
              />
            </div>

            <ol className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-8">
              {APPLICATION_STEPS.map((item, idx) => (
                <motion.li
                  key={item.step}
                  initial={
                    prefersReducedMotion
                      ? { opacity: 1 }
                      : { opacity: 0, y: 22 }
                  }
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={
                    prefersReducedMotion
                      ? { duration: 0.15 }
                      : {
                          duration: 0.72,
                          delay: idx * 0.1,
                          ease: EASE_OUT_EXPO,
                        }
                  }
                  className="relative flex flex-col"
                >
                  {/* Step Marker */}
                  <div className="relative z-10 mb-5 flex items-center gap-3.5">
                    <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full liquid-glass-capsule font-display text-[16px] font-bold text-ocean tabular-nums">
                      {item.step}
                    </span>
                    <span className="text-[14px] font-medium text-teal-accent">
                      {item.label}
                    </span>
                  </div>

                  <LiquidGlassSurface
                    variant="panel"
                    className="flex-1 rounded-[1.85rem] p-6 sm:p-8"
                  >
                    <h3 className="font-display text-[20px] sm:text-[22px] font-semibold leading-snug tracking-[-0.02em] text-ink-primary">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-[16px] sm:text-[16.5px] leading-[1.7] text-ink-secondary">
                      {item.description}
                    </p>
                  </LiquidGlassSurface>
                </motion.li>
              ))}
            </ol>

            {/* Primary Screening Form Action Bar */}
            <motion.div
              initial={
                prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }
              }
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.68, ease: EASE_OUT_EXPO }}
              className="mt-10 sm:mt-12"
            >
              <LiquidGlassSurface
                variant="panel"
                className="flex flex-col gap-6 rounded-[2rem] p-6 sm:p-9 lg:flex-row lg:items-center lg:justify-between lg:px-12 lg:py-10"
              >
                <div className="max-w-[38rem]">
                  <h3 className="font-display text-[21px] sm:text-[24px] font-bold tracking-[-0.024em] text-ink-primary">
                    Ready to Begin Your Application?
                  </h3>
                  <p className="mt-2 text-[16px] leading-[1.68] text-ink-secondary">
                    Opens Ceylon Healthspan’s official participant screening
                    form in a new tab. No sensitive health details are collected
                    on this website.
                  </p>
                </div>

                <div className="shrink-0">
                  <ScreeningCtaLink />
                </div>
              </LiquidGlassSurface>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 5. CONTACT ASSISTANCE — Warm Human Support for Older Adults */}
      <section
        aria-labelledby="contact-assistance-heading"
        className="relative w-full section-padding"
      >
        <div className="site-container">
          <div className="grid grid-cols-1 items-center gap-10 md:gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Coordinator Support Photograph Left */}
            <motion.div
              initial={
                prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 22 }
              }
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.76, ease: EASE_EDITORIAL }}
              className="lg:col-span-6"
            >
              <LiquidGlassSurface
                variant="frame"
                className="rounded-[2rem] sm:rounded-[2.35rem] p-2.5 sm:p-3"
              >
                <div className="aspect-[4/3] w-full overflow-hidden rounded-[1.5rem] sm:rounded-[1.75rem] bg-sky-mist/50">
                  <ResilientPhoto
                    src={CONTACT_ASSISTANCE.image.src}
                    alt={CONTACT_ASSISTANCE.image.alt}
                    fallbackTitle={CONTACT_ASSISTANCE.heading}
                    objectPosition="object-[50%_24%]"
                  />
                </div>
              </LiquidGlassSurface>
            </motion.div>

            {/* Clear Large-Tap Contact Assistance Right */}
            <motion.div
              initial={
                prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }
              }
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.72, delay: 0.08, ease: EASE_OUT_EXPO }}
              className="lg:col-span-6"
            >
              <p className="text-[14.5px] font-medium text-ocean">
                {CONTACT_ASSISTANCE.kicker}
              </p>

              <h2
                id="contact-assistance-heading"
                className="mt-3 font-display text-[clamp(1.9rem,3.1vw,2.8rem)] font-bold leading-[1.12] tracking-[-0.028em] text-ink-primary [text-wrap:balance]"
              >
                {CONTACT_ASSISTANCE.heading}
              </h2>

              <p className="mt-4 max-w-[46ch] text-[17px] leading-[1.7] text-ink-secondary">
                {CONTACT_ASSISTANCE.description}
              </p>

              <div className="mt-8 divide-y divide-ink-primary/10 border-t border-b border-ink-primary/10">
                <a
                  href={phoneHref}
                  className="group flex min-h-[64px] items-center justify-between gap-4 py-3.5 transition-colors hover:text-ocean focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ocean/60 focus-visible:rounded-md"
                >
                  <span className="flex items-center gap-3.5">
                    <Phone
                      size={19}
                      aria-hidden="true"
                      className="text-ocean shrink-0"
                    />
                    <span>
                      <span className="block text-[13px] font-medium text-ink-muted">
                        Phone
                      </span>
                      <span className="block text-[17.5px] font-semibold text-ink-primary group-hover:text-ocean tabular-nums">
                        {SITE_CONTENT.contact.phone}
                      </span>
                    </span>
                  </span>
                  <ArrowRight
                    size={17}
                    aria-hidden="true"
                    className="text-ink-muted group-hover:text-ocean transition-transform duration-200 group-hover:translate-x-0.5"
                  />
                </a>

                <a
                  href={OFFICIAL_WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-h-[64px] items-center justify-between gap-4 py-3.5 transition-colors hover:text-ocean focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ocean/60 focus-visible:rounded-md"
                >
                  <span className="flex items-center gap-3.5">
                    <MessageCircle
                      size={19}
                      aria-hidden="true"
                      className="text-teal-accent shrink-0"
                    />
                    <span>
                      <span className="block text-[13px] font-medium text-ink-muted">
                        WhatsApp
                      </span>
                      <span className="block text-[17px] font-semibold text-ink-primary group-hover:text-ocean">
                        Message our Colombo coordinators
                      </span>
                    </span>
                  </span>
                  <ExternalLink
                    size={16}
                    aria-hidden="true"
                    className="text-ink-muted group-hover:text-ocean shrink-0"
                  />
                </a>

                <a
                  href={`mailto:${SITE_CONTENT.contact.email}`}
                  className="group flex min-h-[64px] items-center justify-between gap-4 py-3.5 transition-colors hover:text-ocean focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ocean/60 focus-visible:rounded-md"
                >
                  <span className="flex items-center gap-3.5 min-w-0">
                    <Mail
                      size={19}
                      aria-hidden="true"
                      className="text-ocean shrink-0"
                    />
                    <span className="min-w-0">
                      <span className="block text-[13px] font-medium text-ink-muted">
                        Email
                      </span>
                      <span className="block text-[17px] font-semibold text-ink-primary group-hover:text-ocean break-all">
                        {SITE_CONTENT.contact.email}
                      </span>
                    </span>
                  </span>
                  <ArrowRight
                    size={17}
                    aria-hidden="true"
                    className="text-ink-muted group-hover:text-ocean shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
                  />
                </a>

                <div className="flex items-start gap-3.5 py-4">
                  <MapPin
                    size={19}
                    aria-hidden="true"
                    className="mt-1 text-ocean shrink-0"
                  />
                  <div>
                    <span className="block text-[13px] font-medium text-ink-muted">
                      Research Office
                    </span>
                    <span className="block text-[16px] leading-[1.6] text-ink-primary">
                      {SITE_CONTENT.contact.address}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 6. EXPANDABLE FREQUENTLY ASKED QUESTIONS */}
      <section
        aria-labelledby="join-faq-heading"
        className="relative w-full pt-8 pb-24 sm:pt-12 sm:pb-28 lg:pt-14 lg:pb-32"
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
              <p className="text-[14.5px] font-medium text-ocean">
                Frequently Asked Questions
              </p>
              <h2
                id="join-faq-heading"
                className="mt-3 font-display text-[clamp(1.9rem,3vw,2.7rem)] font-bold leading-[1.12] tracking-[-0.028em] text-ink-primary [text-wrap:balance]"
              >
                Clear Answers Before You Apply
              </h2>
              <p className="mt-4 max-w-[36ch] text-[16.5px] leading-[1.68] text-ink-secondary">
                Select any question below to read verified details about the
                programme.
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
                className="rounded-[1.85rem] sm:rounded-[2.25rem] px-5 py-2 sm:px-8 sm:py-3 lg:px-10"
              >
                <div className="divide-y divide-ink-primary/10">
                  {FAQ_ITEMS.map((item) => {
                    const isOpen = openFaqId === item.id;
                    const panelId = `join-faq-panel-${item.id}`;
                    const triggerId = `join-faq-trigger-${item.id}`;

                    return (
                      <div key={item.id} className="py-1 sm:py-2">
                        <h3>
                          <button
                            id={triggerId}
                            type="button"
                            onClick={() => toggleFaq(item.id)}
                            aria-expanded={isOpen}
                            aria-controls={panelId}
                            className="flex min-h-[60px] w-full items-center justify-between gap-6 py-4 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ocean/60 focus-visible:rounded-lg"
                          >
                            <span className="font-display text-[18px] sm:text-[20px] font-semibold tracking-[-0.018em] text-ink-primary">
                              {item.question}
                            </span>
                            <span
                              aria-hidden="true"
                              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/80 border border-white text-ocean"
                            >
                              <ChevronDown
                                size={18}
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
                              <p className="pb-5 pr-4 sm:pr-12 max-w-[56ch] text-[16.5px] leading-[1.72] text-ink-secondary">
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
    </div>
  );
}
