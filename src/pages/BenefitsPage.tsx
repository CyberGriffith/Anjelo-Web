import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PageContainer } from '../components/layout/PageContainer';
import { Button } from '../components/ui/Button';
import { LiquidGlassSurface } from '../components/ui/LiquidGlassSurface';
import { SITE_CONTENT } from '../content/siteContent';

export function BenefitsPage() {
  const navigate = useNavigate();
  const { benefits } = SITE_CONTENT.pages;

  return (
    <PageContainer
      kicker={benefits.kicker}
      title={benefits.title}
      lead={benefits.lead}
    >
      <LiquidGlassSurface variant="panel" className="p-5 sm:p-10 lg:p-12">
        <ol className="divide-y divide-ink-primary/10">
          {benefits.items.map((item) => (
            <li
              key={item.index}
              className="grid grid-cols-1 gap-3 py-7 first:pt-0 last:pb-0 md:grid-cols-12 md:gap-8 md:items-baseline"
            >
              <div className="md:col-span-5 flex items-baseline gap-4">
                <span className="font-display text-[14px] font-semibold text-ocean tabular-nums shrink-0">
                  {item.index}.
                </span>
                <h2 className="font-display text-[19px] sm:text-[21px] font-semibold tracking-[-0.02em] text-ink-primary">
                  {item.title}
                </h2>
              </div>
              <p className="md:col-span-7 text-[15.5px] sm:text-[16.5px] leading-[1.68] text-ink-secondary">
                {item.description}
              </p>
            </li>
          ))}
        </ol>
      </LiquidGlassSurface>

      <div className="mt-10 flex flex-wrap items-center gap-6">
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
          to="/team"
          className="min-h-[44px] inline-flex items-center px-1 text-[15px] font-medium text-ink-primary hover:text-ocean whitespace-nowrap shrink-0 transition-colors duration-200 border-b border-ink-primary/25 hover:border-ocean focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ocean/60 focus-visible:rounded-sm"
        >
          Meet the Research Team
        </Link>
      </div>
    </PageContainer>
  );
}
