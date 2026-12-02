import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PageContainer } from '../components/layout/PageContainer';
import { Button } from '../components/ui/Button';
import { LiquidGlassSurface } from '../components/ui/LiquidGlassSurface';
import { SITE_CONTENT } from '../content/siteContent';

export function TeamPage() {
  const navigate = useNavigate();
  const { team } = SITE_CONTENT.pages;

  return (
    <PageContainer kicker={team.kicker} title={team.title} lead={team.lead}>
      <LiquidGlassSurface variant="panel" className="p-5 sm:p-10 lg:p-12">
        <ul className="divide-y divide-ink-primary/10">
          {team.members.map((member, index) => (
            <li
              key={member.name}
              className="flex flex-col gap-1.5 py-6 first:pt-0 last:pb-0 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8"
            >
              <div className="flex items-baseline gap-4">
                <span className="font-display text-[13.5px] font-semibold text-ocean tabular-nums shrink-0">
                  {String(index + 1).padStart(2, '0')}.
                </span>
                <h2 className="font-display text-[20px] sm:text-[22px] font-semibold tracking-[-0.02em] text-ink-primary">
                  {member.name}
                </h2>
              </div>
              <p className="pl-9 sm:pl-0 text-[15px] sm:text-[16px] text-ink-secondary sm:text-right">
                {member.role}
              </p>
            </li>
          ))}
        </ul>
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
          to="/contact"
          className="min-h-[44px] inline-flex items-center px-1 text-[15px] font-medium text-ink-primary hover:text-ocean whitespace-nowrap shrink-0 transition-colors duration-200 border-b border-ink-primary/25 hover:border-ocean focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ocean/60 focus-visible:rounded-sm"
        >
          Contact Our Office
        </Link>
      </div>
    </PageContainer>
  );
}
