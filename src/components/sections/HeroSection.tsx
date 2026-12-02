import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type TouchEvent,
} from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Pause, Play } from 'lucide-react';
import { SITE_CONTENT } from '../../content/siteContent';
import { Button } from '../ui/Button';

export interface HeroSectionProps {
  onJoinStudy: () => void;
}

interface CarouselState {
  activeIndex: number;
  baseIndex: number;
  transitionTick: number;
}

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];
const EASE_PHOTO: [number, number, number, number] = [0.22, 1, 0.36, 1];
const AUTO_ROTATE_MS = 6000;
const PHOTO_TRANSITION_S = 0.8;
const SWIPE_THRESHOLD_PX = 45;

export function HeroSection({ onJoinStudy }: HeroSectionProps) {
  const slides = SITE_CONTENT.heroSlides;
  const prefersReducedMotion = useReducedMotion();

  const [carousel, setCarousel] = useState<CarouselState>({
    activeIndex: 0,
    baseIndex: 0,
    transitionTick: 0,
  });
  const [isPlaying, setIsPlaying] = useState<boolean>(
    () => !prefersReducedMotion
  );
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const { activeIndex, baseIndex, transitionTick } = carousel;
  const currentSlide = slides[activeIndex];
  const baseSlide = slides[baseIndex];

  // Respect OS reduced-motion preference if enabled
  useEffect(() => {
    if (prefersReducedMotion) {
      setIsPlaying(false);
    }
  }, [prefersReducedMotion]);

  // Preload and decode the next photograph (and all slides) to avoid transition delays
  useEffect(() => {
    const nextIndex = (activeIndex + 1) % slides.length;
    const orderedSources = [
      slides[nextIndex].image.src,
      ...slides.map((slide) => slide.image.src),
    ];

    orderedSources.forEach((src) => {
      const img = new Image();
      img.src = src;
      if (typeof img.decode === 'function') {
        img.decode().catch(() => {
          // Ignore decode rejections for aborted or unsupported loads
        });
      }
    });
  }, [activeIndex, slides]);

  const selectSlide = useCallback(
    (targetIndex: number, pausePlayback: boolean) => {
      const normalized =
        ((targetIndex % slides.length) + slides.length) % slides.length;

      setCarousel((prev) => {
        if (prev.activeIndex === normalized) {
          return prev;
        }
        return {
          activeIndex: normalized,
          baseIndex: prev.activeIndex,
          transitionTick: prev.transitionTick + 1,
        };
      });

      if (pausePlayback) {
        setIsPlaying(false);
      }
    },
    [slides.length]
  );

  // Automatic 6-second slide rotation with proper timer cleanup
  useEffect(() => {
    if (!isPlaying) {
      return;
    }

    const timerId = window.setInterval(() => {
      setCarousel((prev) => {
        const next = (prev.activeIndex + 1) % slides.length;
        return {
          activeIndex: next,
          baseIndex: prev.activeIndex,
          transitionTick: prev.transitionTick + 1,
        };
      });
    }, AUTO_ROTATE_MS);

    return () => {
      window.clearInterval(timerId);
    };
  }, [isPlaying, slides.length]);

  const handleTouchStart = (event: TouchEvent<HTMLElement>) => {
    const touch = event.touches[0];
    if (!touch) return;
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (event: TouchEvent<HTMLElement>) => {
    const start = touchStartRef.current;
    const touch = event.changedTouches[0];
    touchStartRef.current = null;

    if (!start || !touch) return;

    const deltaX = touch.clientX - start.x;
    const deltaY = touch.clientY - start.y;

    // Only react to intentional horizontal swipes so vertical scrolling and button taps stay unaffected
    if (
      Math.abs(deltaX) > SWIPE_THRESHOLD_PX &&
      Math.abs(deltaX) > Math.abs(deltaY) * 1.2
    ) {
      if (deltaX < 0) {
        selectSlide(activeIndex + 1, true);
      } else {
        selectSlide(activeIndex - 1, true);
      }
    }
  };

  const handleTouchCancel = () => {
    touchStartRef.current = null;
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      selectSlide(activeIndex + 1, true);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      selectSlide(activeIndex - 1, true);
    }
  };

  const togglePlayback = () => {
    setIsPlaying((prev) => !prev);
  };

  const renderPhotoImg = (
    slide: (typeof slides)[number],
    altText: string
  ) => {
    if (failedImages[slide.id]) {
      return (
        <div
          className="h-full w-full"
          style={{
            background:
              'linear-gradient(145deg, #E2F0FB 0%, #FFFFFF 52%, #DFF6EE 100%)',
          }}
        />
      );
    }

    return (
      <img
        src={slide.image.src}
        alt={altText}
        loading="eager"
        decoding="async"
        referrerPolicy="no-referrer"
        onError={() =>
          setFailedImages((prev) => ({
            ...prev,
            [slide.id]: true,
          }))
        }
        className={`h-full w-full object-cover ${slide.image.objectPosition}`}
      />
    );
  };

  const photoTransition = prefersReducedMotion
    ? { duration: 0.2 }
    : { duration: PHOTO_TRANSITION_S, ease: EASE_PHOTO };

  return (
    <section
      id="home"
      aria-roledescription="carousel"
      aria-label="Ceylon Healthspan highlights"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onTouchCancel={handleTouchCancel}
      onKeyDown={handleKeyDown}
      className="relative w-full min-h-[100svh] lg:min-h-[min(100svh,56rem)] flex flex-col justify-between overflow-x-clip touch-pan-y"
    >
      {/* Responsive Fluid Split Grid: 1-column stack (<1024px), 2-column edge-bleed (1024px+) */}
      <div className="hero-split-grid flex-1 w-full">
        {/* Left Editorial Typography & Single Primary CTA Column */}
        <div className="hero-left-col relative z-10 flex flex-col justify-center pt-24 pb-6 sm:pt-28 sm:pb-7 md:pt-32 md:pb-8 lg:py-28 xl:py-32">
          <div className="w-full max-w-[35rem]">
            {/* Stable CSS Grid stack prevents layout shifts while keeping exact 28px button spacing per slide */}
            <div
              id="hero-slide-panel"
              role="tabpanel"
              className="grid w-full"
              aria-live={isPlaying ? 'off' : 'polite'}
              aria-atomic="true"
            >
              {/* Invisible sizer holds consistent vertical footprint across all three slides */}
              {slides.map((slide) => (
                <div
                  key={`sizer-${slide.id}`}
                  aria-hidden="true"
                  className="col-start-1 row-start-1 invisible pointer-events-none select-none flex flex-col items-start justify-center"
                >
                  <div className="font-display text-[clamp(2.25rem,calc(1.85rem+2.3vw),4.35rem)] font-bold leading-[1.06] tracking-[-0.032em] [text-wrap:balance] max-w-[16ch]">
                    {slide.headline}
                  </div>
                  <p className="mt-3.5 max-w-[38ch] text-[clamp(1.02rem,calc(0.94rem+0.42vw),1.25rem)] font-medium leading-[1.45]">
                    {slide.subheadline}
                  </p>
                  <p className="mt-4 max-w-[520px] text-[15.5px] sm:text-[16px] lg:text-[17.5px] leading-[1.66]">
                    {slide.description}
                  </p>
                  <p className="mt-3.5 max-w-[520px] text-[15px] sm:text-[15.5px] lg:text-[16px] font-medium leading-[1.5]">
                    {slide.highlight}
                  </p>
                  <div className="mt-7 h-[52px] w-[180px]" />
                </div>
              ))}

              {/* Active Slide Content & Button — gentle staggered fade-up synced with photo crossfade */}
              <AnimatePresence initial={false} mode="wait">
                <motion.div
                  key={currentSlide.id}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${activeIndex + 1} of ${slides.length}: ${currentSlide.headline}`}
                  initial="hidden"
                  animate="visible"
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0, transition: { duration: 0.12 } }
                      : {
                          opacity: 0,
                          y: -6,
                          transition: { duration: 0.16, ease: EASE_OUT_EXPO },
                        }
                  }
                  variants={{
                    hidden: { opacity: 0 },
                    visible: {
                      opacity: 1,
                      transition: prefersReducedMotion
                        ? { duration: 0.16 }
                        : {
                            duration: 0.25,
                            staggerChildren: 0.06,
                          },
                    },
                  }}
                  className="col-start-1 row-start-1 flex flex-col items-start justify-center"
                >
                  <motion.h1
                    variants={{
                      hidden: prefersReducedMotion
                        ? { opacity: 0 }
                        : { opacity: 0, y: 14 },
                      visible: {
                        opacity: 1,
                        y: 0,
                        transition: prefersReducedMotion
                          ? { duration: 0.16 }
                          : { duration: 0.54, ease: EASE_OUT_EXPO },
                      },
                    }}
                    className="font-display text-[clamp(2.25rem,calc(1.85rem+2.3vw),4.35rem)] font-bold leading-[1.06] tracking-[-0.032em] text-ink-primary [text-wrap:balance] max-w-[16ch]"
                  >
                    {currentSlide.headline}
                  </motion.h1>

                  <motion.p
                    variants={{
                      hidden: prefersReducedMotion
                        ? { opacity: 0 }
                        : { opacity: 0, y: 12 },
                      visible: {
                        opacity: 1,
                        y: 0,
                        transition: prefersReducedMotion
                          ? { duration: 0.16 }
                          : { duration: 0.52, ease: EASE_OUT_EXPO },
                      },
                    }}
                    className="mt-3.5 max-w-[38ch] text-[clamp(1.02rem,calc(0.94rem+0.42vw),1.25rem)] font-medium leading-[1.45] text-ink-primary/85"
                  >
                    {currentSlide.subheadline}
                  </motion.p>

                  <motion.p
                    variants={{
                      hidden: prefersReducedMotion
                        ? { opacity: 0 }
                        : { opacity: 0, y: 12 },
                      visible: {
                        opacity: 1,
                        y: 0,
                        transition: prefersReducedMotion
                          ? { duration: 0.16 }
                          : { duration: 0.52, ease: EASE_OUT_EXPO },
                      },
                    }}
                    className="mt-4 max-w-[520px] text-[15.5px] sm:text-[16px] lg:text-[17.5px] leading-[1.66] text-ink-secondary"
                  >
                    {currentSlide.description}
                  </motion.p>

                  <motion.p
                    variants={{
                      hidden: prefersReducedMotion
                        ? { opacity: 0 }
                        : { opacity: 0, y: 10 },
                      visible: {
                        opacity: 1,
                        y: 0,
                        transition: prefersReducedMotion
                          ? { duration: 0.16 }
                          : { duration: 0.5, ease: EASE_OUT_EXPO },
                      },
                    }}
                    className="mt-3.5 max-w-[520px] text-[15px] sm:text-[15.5px] lg:text-[16px] font-medium leading-[1.5] text-teal-accent"
                  >
                    {currentSlide.highlight}
                  </motion.p>

                  {/* Single Prominent Primary CTA positioned 28px below content */}
                  <motion.div
                    variants={{
                      hidden: prefersReducedMotion
                        ? { opacity: 0 }
                        : { opacity: 0, y: 10 },
                      visible: {
                        opacity: 1,
                        y: 0,
                        transition: prefersReducedMotion
                          ? { duration: 0.16 }
                          : { duration: 0.48, ease: EASE_OUT_EXPO },
                      },
                    }}
                    className="mt-7"
                  >
                    <Button
                      size="lg"
                      variant="primary"
                      onClick={onJoinStudy}
                      className="group"
                    >
                      <span>{SITE_CONTENT.primaryCta.label}</span>
                      <ArrowRight
                        size={17}
                        aria-hidden="true"
                        className="transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5"
                      />
                    </Button>
                  </motion.div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Right / Stacked Borderless Edge-Bleed Photography Column */}
        <div className="relative z-0 w-full lg:h-full">
          {/* Desktop & Landscape Tablet (1024px+): full-height right edge-bleed with soft left mask */}
          <div
            aria-hidden="true"
            className="pointer-events-none hidden lg:block relative h-full min-h-[38rem] w-[calc(100%+2.5rem)] xl:w-[calc(100%+4rem)] -ml-10 xl:-ml-16 overflow-hidden"
            style={{
              WebkitMaskImage:
                'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.08) 7%, rgba(0,0,0,0.52) 19%, rgba(0,0,0,0.9) 31%, black 44%)',
              maskImage:
                'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.08) 7%, rgba(0,0,0,0.52) 19%, rgba(0,0,0,0.9) 31%, black 44%)',
            }}
          >
            <div className="absolute inset-0 z-0 h-full w-full">
              {renderPhotoImg(baseSlide, '')}
            </div>

            <motion.div
              key={`desktop-photo-${currentSlide.id}-${transitionTick}`}
              initial={
                transitionTick === 0
                  ? false
                  : prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, scale: 1.035 }
              }
              animate={{ opacity: 1, scale: 1 }}
              transition={photoTransition}
              className="absolute inset-0 z-10 h-full w-full will-change-[opacity,transform]"
            >
              {renderPhotoImg(currentSlide, '')}
            </motion.div>

            {/* Subtle top & bottom atmospheric blends */}
            <div
              className="absolute inset-x-0 top-0 z-20 h-24"
              style={{
                background:
                  'linear-gradient(to bottom, rgba(246, 250, 253, 0.52) 0%, rgba(246, 250, 253, 0) 100%)',
              }}
            />
            <div
              className="absolute inset-x-0 bottom-0 z-20 h-28"
              style={{
                background:
                  'linear-gradient(to top, rgba(246, 250, 253, 0.92) 0%, rgba(246, 250, 253, 0.3) 50%, rgba(246, 250, 253, 0) 100%)',
              }}
            />
          </div>

          {/* Mobile & Portrait Tablet (<1024px): large borderless full-bleed blended photo */}
          <div
            aria-hidden="true"
            className="relative lg:hidden w-full min-h-[19rem] aspect-[4/4.3] sm:aspect-[16/11] md:aspect-[16/10] max-h-[34rem] overflow-hidden"
            style={{
              WebkitMaskImage:
                'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.45) 10%, black 22%, black 86%, transparent 100%)',
              maskImage:
                'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.45) 10%, black 22%, black 86%, transparent 100%)',
            }}
          >
            <div className="absolute inset-0 z-0 h-full w-full">
              {renderPhotoImg(baseSlide, '')}
            </div>

            <motion.div
              key={`mobile-photo-${currentSlide.id}-${transitionTick}`}
              initial={
                transitionTick === 0
                  ? false
                  : prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, scale: 1.035 }
              }
              animate={{ opacity: 1, scale: 1 }}
              transition={photoTransition}
              className="absolute inset-0 z-10 h-full w-full will-change-[opacity,transform]"
            >
              {renderPhotoImg(currentSlide, '')}
            </motion.div>
          </div>
        </div>
      </div>

      {/* Screen-reader accessible description for active photograph */}
      <span className="sr-only">{currentSlide.image.alt}</span>

      {/* Centred Minimal Pagination Dots & Accessible Pause/Play Controls (44px+ touch targets) */}
      <div className="relative z-20 lg:absolute lg:inset-x-0 lg:bottom-6 xl:bottom-8 site-container pt-2 pb-6 lg:py-0 flex items-center justify-center pointer-events-none">
        <div className="pointer-events-auto inline-flex items-center gap-1 rounded-full bg-white/65 backdrop-blur-md px-2.5 py-0.5 border border-white/80 shadow-[0_6px_20px_-8px_rgba(13,35,55,0.08)]">
          <div
            role="tablist"
            aria-label="Choose a hero slide"
            className="flex items-center"
          >
            {slides.map((slide, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-controls="hero-slide-panel"
                  aria-selected={isActive}
                  aria-label={`Slide ${index + 1} of ${slides.length}: ${slide.headline}`}
                  onClick={() => selectSlide(index, true)}
                  className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center px-1.5 cursor-pointer rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ocean/60"
                >
                  <span
                    className={`block h-2 rounded-full transition-[width,background-color] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      isActive
                        ? 'w-8 bg-teal-accent'
                        : 'w-2 bg-ink-primary/22 hover:bg-ink-primary/45'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <span
            aria-hidden="true"
            className="mx-0.5 h-4 w-px bg-ink-primary/15"
          />

          <button
            type="button"
            onClick={togglePlayback}
            aria-pressed={!isPlaying}
            aria-label={
              isPlaying
                ? 'Pause automatic slide rotation'
                : 'Play automatic slide rotation'
            }
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full text-ink-muted hover:text-ink-primary hover:bg-white/75 transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ocean/60"
          >
            {isPlaying ? (
              <Pause size={15} aria-hidden="true" />
            ) : (
              <Play
                size={15}
                className="translate-x-[0.5px]"
                aria-hidden="true"
              />
            )}
          </button>
        </div>
      </div>
    </section>
  );
}
