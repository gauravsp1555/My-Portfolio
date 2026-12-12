import { ArrowUpRight, MapPin, FileText } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from '@/components/icons/BrandIcons';
import gauravImg from '@/assets/gaurav.webp';
import { TextReveal } from '@/components/motion/text-reveal';
import { AnimatedBadge } from '@/components/motion/animated-badge';
import { ExpandingArrowButton } from '@/components/motion/expanding-arrow-button';
import { ButtonLink } from '@/components/motion/button';
import { CopyButton } from '@/components/motion/copy-button';
import { TiltCard } from '@/components/motion/tilt-card';
import { useSmoothScroll } from '@/components/motion/smooth-scroll';
import { useToast } from '@/hooks/useToast';
import { PORTFOLIO_CONFIG } from '@/config/portfolio.config';
import { PROJECTS } from '@/data/projects.data';
import { EXPERIENCES } from '@/data/experience.data';

export default function Home() {
  const { scrollTo } = useSmoothScroll();
  const { showToast } = useToast();
  const { name, shortName, role, title, location, email, availabilityText } =
    PORTFOLIO_CONFIG.profile;

  return (
    <section
      id="home"
      aria-label="Hero Introduction"
      className="relative pt-28 pb-16 sm:pt-36 sm:pb-24"
    >
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16">
        {/* Left: Editorial Engineering Introduction */}
        <div className="flex flex-col items-start">
          <div className="mb-6 flex flex-wrap items-center gap-3">
            <AnimatedBadge status="success" size="md">
              {availabilityText}
            </AnimatedBadge>
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              {location}
            </span>
          </div>

          <p className="mb-3 font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
            {name} — {role}
          </p>

          <TextReveal
            as="h1"
            text={['Building resilient web ', 'systems & applied AI.']}
            stagger={0.07}
            blur={8}
            yOffset="28%"
            className="font-display text-4xl font-bold leading-[1.04] tracking-[-0.035em] text-foreground sm:text-5xl lg:text-[3.5rem]"
          />

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {title}
          </p>

          {/* Primary Actions */}
          <div className="mt-8 flex flex-wrap items-center gap-2.5">
            <ExpandingArrowButton
              onClick={() => scrollTo('#projects', { offset: -84 })}
              className="h-12 w-full min-w-0 sm:w-auto sm:min-w-[205px]"
              accentClassName="rounded-full"
              labelClassName="ml-[64px] mr-4 text-sm font-medium"
            >
              View Selected Work
            </ExpandingArrowButton>

            <ButtonLink
              href="#resume"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('#resume', { offset: -84 });
              }}
              variant="secondary"
              size="md"
              className="h-12 flex-1 sm:flex-none border border-border bg-card px-4 text-foreground hover:border-border-strong"
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              Targeted Resumes
            </ButtonLink>

            <CopyButton
              value={email}
              showLabel
              labels={{ copy: 'Copy email', copied: 'Copied' }}
              onCopy={(val) =>
                showToast({
                  status: 'success',
                  title: 'Email copied to clipboard',
                  description: val,
                })
              }
              className="h-12 px-4 text-sm"
            />
          </div>

          {/* Engineering Proof Strip */}
          <dl className="mt-12 grid w-full grid-cols-1 gap-6 border-t border-border pt-7 sm:grid-cols-3">
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                Industry Experience
              </dt>
              <dd className="mt-1.5 font-display text-2xl font-semibold tracking-tight text-foreground tabular-nums">
                {EXPERIENCES.length} Roles
              </dd>
              <p className="mt-0.5 text-xs text-muted-foreground">
                Tech Tech · QSpiders · SURE Trust · NIK
              </p>
            </div>
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                Shipped Repositories
              </dt>
              <dd className="mt-1.5 font-display text-2xl font-semibold tracking-tight text-foreground tabular-nums">
                {PROJECTS.length} Projects
              </dd>
              <p className="mt-0.5 text-xs text-muted-foreground">
                Flagship:{' '}
                <a
                  href={PROJECTS[0]?.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-0.5 font-medium text-foreground underline-offset-4 hover:underline"
                >
                  <span>{PROJECTS[0]?.title}</span>
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
              </p>
            </div>
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                Education
              </dt>
              <dd className="mt-1.5 font-display text-2xl font-semibold tracking-tight text-foreground tabular-nums">
                B.Tech CS ’26
              </dd>
              <p className="mt-0.5 text-xs text-muted-foreground">
                J.T. Mahajan COET · 7.77 CGPA
              </p>
            </div>
          </dl>
        </div>

        {/* Right: Restrained Editorial Portrait Card */}
        <div className="mx-auto w-full max-w-[360px] lg:mx-0 lg:ml-auto">
          <TiltCard
            max={6}
            glare
            className="border border-border bg-card p-3 shadow-sm"
          >
            <div className="overflow-hidden rounded-xl border border-border bg-muted">
              <img
                src={gauravImg}
                alt={`${shortName} — Software Engineer`}
                loading="eager"
                decoding="async"
                width="360"
                height="400"
                className="aspect-[4/4.4] w-full object-cover object-top"
              />
            </div>

            <div className="mt-3 flex items-center justify-between gap-3 px-1 pb-1">
              <div className="min-w-0">
                <p className="truncate font-display text-sm font-semibold text-foreground">
                  {shortName}
                </p>
                <p className="truncate font-mono text-[11px] text-muted-foreground">
                  Python · TypeScript · React · AI
                </p>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <a
                  href={PORTFOLIO_CONFIG.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border bg-background text-muted-foreground transition-colors hover:border-border-strong hover:text-foreground"
                >
                  <GitHubIcon className="h-4 w-4" />
                </a>
                <a
                  href={PORTFOLIO_CONFIG.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border bg-background text-muted-foreground transition-colors hover:border-border-strong hover:text-foreground"
                >
                  <LinkedInIcon className="h-4 w-4" />
                </a>
              </div>
            </div>
          </TiltCard>
        </div>
      </div>
    </section>
  );
}
