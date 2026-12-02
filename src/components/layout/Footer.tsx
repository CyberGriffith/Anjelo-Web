import { Link } from 'react-router-dom';
import { SITE_CONTENT } from '../../content/siteContent';
import { CeylonHealthspanLogo } from '../brand/CeylonHealthspanLogo';

export interface FooterProps {
  logoSrc?: string;
}

export function Footer({ logoSrc }: FooterProps) {
  return (
    <footer className="relative w-full border-t border-ink-primary/8 bg-white/45 backdrop-blur-xl">
      <div className="site-container pt-14 pb-10 sm:pt-16 sm:pb-12 lg:pt-20 lg:pb-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <Link
              to="/"
              className="inline-flex min-h-[44px] items-center rounded-full py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ocean/60"
              aria-label={`${SITE_CONTENT.brand.name} — Home`}
            >
              <CeylonHealthspanLogo logoSrc={logoSrc} />
            </Link>
            <p className="mt-3 max-w-[38ch] text-[14.5px] leading-[1.65] text-ink-secondary">
              {SITE_CONTENT.brand.missionTagline}
            </p>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3">
            <h2 className="font-display text-[13.5px] font-semibold text-ink-primary">
              Navigation
            </h2>
            <nav aria-label="Footer" className="mt-3 flex flex-col">
              {SITE_CONTENT.navigation.map((item) => (
                <Link
                  key={item.id}
                  to={item.to}
                  className="inline-flex min-h-[44px] md:min-h-[36px] w-fit items-center text-[14.5px] text-ink-secondary hover:text-ocean transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ocean/60 rounded-sm"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                to={SITE_CONTENT.primaryCta.to}
                className="inline-flex min-h-[44px] md:min-h-[36px] w-fit items-center text-[14.5px] font-medium text-ocean hover:text-ocean-hover transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ocean/60 rounded-sm"
              >
                {SITE_CONTENT.primaryCta.label}
              </Link>
            </nav>
          </div>

          {/* Verified Contact Column */}
          <div className="md:col-span-4">
            <h2 className="font-display text-[13.5px] font-semibold text-ink-primary">
              Contact
            </h2>
            <div className="mt-3 space-y-1.5 text-[14.5px] leading-[1.6] text-ink-secondary">
              <p>
                <a
                  href={`tel:${SITE_CONTENT.contact.phone.replace(/\s+/g, '')}`}
                  className="inline-flex min-h-[44px] md:min-h-[34px] items-center hover:text-ocean transition-colors tabular-nums"
                >
                  {SITE_CONTENT.contact.phone}
                </a>
              </p>
              <p>
                <a
                  href={`mailto:${SITE_CONTENT.contact.email}`}
                  className="inline-flex min-h-[44px] md:min-h-[34px] items-center hover:text-ocean transition-colors break-all"
                >
                  {SITE_CONTENT.contact.email}
                </a>
              </p>
              <p className="pt-1 text-ink-muted">{SITE_CONTENT.contact.address}</p>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-ink-primary/8 pt-7 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between text-[13px] text-ink-muted">
          <p>{SITE_CONTENT.footer.copyright}</p>
          <p>{SITE_CONTENT.hero.locationLabel}</p>
        </div>
      </div>
    </footer>
  );
}
