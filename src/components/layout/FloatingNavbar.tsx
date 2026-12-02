import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { SITE_CONTENT } from '../../content/siteContent';
import { CeylonHealthspanLogo } from '../brand/CeylonHealthspanLogo';
import { Button } from '../ui/Button';

export interface FloatingNavbarProps {
  logoSrc?: string;
}

export function FloatingNavbar({ logoSrc }: FloatingNavbarProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const currentPath = location.pathname;

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [currentPath]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const isRouteActive = (to: string) => {
    if (to === '/') {
      return currentPath === '/';
    }
    return currentPath === to || currentPath.startsWith(`${to}/`);
  };

  return (
    <>
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-0 z-30 bg-ink-primary/12 backdrop-blur-[2px] lg:hidden"
          />
        )}
      </AnimatePresence>

      <header className="fixed inset-x-0 top-0 z-40 pt-3.5 sm:pt-4 lg:pt-5 pointer-events-none">
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="site-container pointer-events-auto"
        >
          <div className="flex min-h-[56px] lg:min-h-[64px] items-center justify-between gap-3 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:items-center lg:gap-6 xl:gap-8">
            {/* Zone 1: Independent Logo on the Left */}
            <div className="flex items-center justify-start min-w-0 shrink-0">
              <Link
                to="/"
                className="inline-flex min-h-[44px] items-center whitespace-nowrap shrink-0 rounded-full py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ocean/60"
                aria-label={`${SITE_CONTENT.brand.name} — Home`}
              >
                <CeylonHealthspanLogo logoSrc={logoSrc} />
              </Link>
            </div>

            {/* Zone 2: Centred Floating Liquid-Glass Capsule (1024px+ Desktop & Landscape Tablet) */}
            <nav
              aria-label="Primary"
              className={`hidden lg:flex items-center justify-center gap-0.5 xl:gap-1 rounded-full p-1.5 transition-[background,box-shadow,border-color] duration-200 ${
                scrolled
                  ? 'liquid-glass-capsule-scrolled'
                  : 'liquid-glass-capsule'
              }`}
            >
              {SITE_CONTENT.navigation.map((item) => {
                const isActive = isRouteActive(item.to);
                return (
                  <Link
                    key={item.id}
                    to={item.to}
                    aria-current={isActive ? 'page' : undefined}
                    className={`relative isolate inline-flex min-h-[40px] items-center rounded-full px-3.5 xl:px-4.5 py-2 text-[14px] xl:text-[14.5px] font-medium whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ocean/60 ${
                      isActive
                        ? 'text-ink-primary'
                        : 'text-ink-secondary hover:text-ink-primary'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="active-nav-glass"
                        transition={{
                          duration: 0.28,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        aria-hidden="true"
                        className="absolute inset-0 z-0 rounded-full bg-white/75 border border-white/90 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_2px_10px_-3px_rgba(13,35,55,0.08)]"
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                  </Link>
                );
              })}
            </nav>

            {/* Zone 3: Independent Join the Study Button (768px+) & Compact Hamburger Menu (<1024px) */}
            <div className="flex items-center justify-end gap-2.5 sm:gap-3 shrink-0">
              <div className="hidden md:block">
                <Button
                  size="sm"
                  variant="primary"
                  aria-current={
                    isRouteActive(SITE_CONTENT.primaryCta.to)
                      ? 'page'
                      : undefined
                  }
                  onClick={() => navigate(SITE_CONTENT.primaryCta.to)}
                >
                  {SITE_CONTENT.primaryCta.label}
                </Button>
              </div>

              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-nav-panel"
                aria-label={
                  mobileMenuOpen
                    ? 'Close navigation menu'
                    : 'Open navigation menu'
                }
                className={`lg:hidden inline-flex h-11 w-11 min-h-[44px] min-w-[44px] items-center justify-center rounded-full text-ink-primary transition-[background,box-shadow,transform] duration-200 active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ocean/60 cursor-pointer ${
                  scrolled
                    ? 'liquid-glass-capsule-scrolled'
                    : 'liquid-glass-capsule'
                }`}
              >
                {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>

          {/* Mobile & Portrait Tablet Floating Liquid-Glass Navigation Panel */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                id="mobile-nav-panel"
                initial={{ opacity: 0, y: -8, scale: 0.985 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.985 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="mt-3 lg:hidden liquid-glass-panel rounded-[1.75rem] p-4 sm:p-5 max-h-[calc(100dvh-5.5rem)] overflow-y-auto"
              >
                <div className="mb-3 border-b border-ink-primary/8 px-2 pb-3.5">
                  <Link
                    to="/"
                    onClick={() => setMobileMenuOpen(false)}
                    className="inline-flex min-h-[44px] items-center rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ocean/60"
                    aria-label={`${SITE_CONTENT.brand.name} — Home`}
                  >
                    <CeylonHealthspanLogo
                      logoSrc={logoSrc}
                      imgClassName="!w-[136px] sm:!w-[148px]"
                    />
                  </Link>
                </div>

                <nav aria-label="Mobile" className="flex flex-col gap-1">
                  {SITE_CONTENT.navigation.map((item) => {
                    const isActive = isRouteActive(item.to);
                    return (
                      <Link
                        key={item.id}
                        to={item.to}
                        onClick={() => setMobileMenuOpen(false)}
                        aria-current={isActive ? 'page' : undefined}
                        className={`flex min-h-[44px] items-center rounded-full px-4 text-[15px] font-medium whitespace-nowrap transition-colors duration-150 ${
                          isActive
                            ? 'bg-white/75 text-ink-primary border border-white/90 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_2px_10px_-3px_rgba(13,35,55,0.08)]'
                            : 'text-ink-secondary hover:bg-white/50 hover:text-ink-primary'
                        }`}
                      >
                        {item.label}
                      </Link>
                    );
                  })}
                </nav>
                <div className="mt-4 border-t border-ink-primary/8 pt-4 md:hidden">
                  <Button
                    size="md"
                    variant="primary"
                    className="w-full"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      navigate(SITE_CONTENT.primaryCta.to);
                    }}
                  >
                    {SITE_CONTENT.primaryCta.label}
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </header>
    </>
  );
}
