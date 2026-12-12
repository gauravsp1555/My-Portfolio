import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Briefcase, MapPin, Calendar } from 'lucide-react';
import { EASE_OUT } from '@/lib/ease';
import { EXPERIENCES } from '@/data/experience.data';
import { Card, CardContent } from '@/components/motion/card';
import { AnimatedBadge } from '@/components/motion/animated-badge';

function CompanyMark({ exp }) {
  if (exp.logoType === 'image' && exp.logoImage) {
    return (
      <img
        src={exp.logoImage}
        alt={`${exp.company} logo`}
        loading="lazy"
        decoding="async"
        className="h-10 w-10 rounded-lg border border-border object-cover"
      />
    );
  }

  if (exp.logoType === 'techtech-svg') {
    return (
      <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-background font-mono text-xs font-semibold text-foreground">
        TT
      </div>
    );
  }

  return (
    <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-background font-mono text-xs font-semibold uppercase text-foreground">
      {exp.company.slice(0, 2)}
    </div>
  );
}

export default function Experience() {
  const reduce = useReducedMotion();

  return (
    <section
      id="experience"
      aria-label="Work Experience and Internships"
      className="scroll-mt-24"
    >
      <div className="border-b border-border pb-8">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
          02 / Experience
        </p>
        <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.03em] text-foreground sm:text-4xl">
          Work &amp; Internships
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          Hands-on industry internships across application QA &amp; coordination, full-stack engineering, and applied machine learning.
        </p>
      </div>

      <div className="mt-8 space-y-5">
        {EXPERIENCES.map((exp, index) => {
          const isCurrent = exp.type.toLowerCase().includes('present');

          return (
            <motion.div
              key={exp.id}
              initial={reduce ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.38, delay: Math.min(index * 0.06, 0.18), ease: EASE_OUT }}
            >
            <Card
              variant="outlined"
              className="bg-card/65 transition-colors hover:border-border-strong"
            >
              <CardContent className="grid grid-cols-1 gap-6 lg:grid-cols-[260px_1fr] lg:gap-10">
                {/* Left Metadata Column */}
                <div className="flex flex-col gap-3">
                  <div className="flex items-center gap-3">
                    <CompanyMark exp={exp} />
                    <div className="min-w-0">
                      <p className="truncate font-display text-base font-semibold text-foreground">
                        {exp.company}
                      </p>
                      <p className="truncate text-xs text-muted-foreground">
                        {exp.companyFull}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <AnimatedBadge
                      status={isCurrent ? 'success' : 'neutral'}
                      size="sm"
                      pulse={isCurrent}
                    >
                      {exp.type}
                    </AnimatedBadge>
                  </div>

                  <div className="space-y-1.5 font-mono text-xs text-muted-foreground">
                    <p className="flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>
                        {exp.duration} ({exp.durationDetail})
                      </span>
                    </p>
                    <p className="flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{exp.location}</span>
                    </p>
                  </div>
                </div>

                {/* Right Details Column */}
                <div className="flex flex-col justify-between gap-4 border-t border-border pt-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
                  <div>
                    <h3 className="flex items-center gap-2 font-display text-xl font-semibold tracking-tight text-foreground">
                      <Briefcase
                        className="h-4 w-4 text-muted-foreground"
                        aria-hidden="true"
                      />
                      <span>{exp.role}</span>
                    </h3>

                    {exp.description && (
                      <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                        {exp.description}
                      </p>
                    )}

                    {exp.descriptionList && (
                      <ul className="mt-3 space-y-2">
                        {exp.descriptionList.map((bullet, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2.5 text-sm leading-relaxed text-foreground/90"
                          >
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-foreground/45" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                    <div className="flex flex-wrap gap-1.5">
                      {exp.skills?.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-md border border-border bg-background px-2.5 py-0.5 font-mono text-[11px] text-muted-foreground"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>

                    {exp.link && (
                      <a
                        href={exp.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-foreground transition-opacity hover:opacity-75"
                      >
                        <span>Company Website</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
