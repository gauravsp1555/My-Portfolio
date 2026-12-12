import {
  Award,
  BarChart3,
  BrainCircuit,
  Code2,
  Globe,
  GraduationCap,
  ScanEye,
  Wrench,
} from 'lucide-react';
import { SKILL_CATEGORIES } from '@/data/skills.data';
import { RESUME_COMMON_INFO } from '@/data/resumes.data';
import { PORTFOLIO_CONFIG } from '@/config/portfolio.config';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/motion/card';
import { BouncyAccordion } from '@/components/motion/bouncy-accordion';

const ICON_MAP = {
  Code2,
  Globe,
  BrainCircuit,
  ScanEye,
  BarChart3,
  Wrench,
};

export default function About() {
  const { bio } = PORTFOLIO_CONFIG.profile;

  const credentialItems = [
    ...RESUME_COMMON_INFO.education.map((edu, index) => ({
      id: `edu-${index}`,
      title: `${edu.degree}`,
      icon: <GraduationCap className="h-4 w-4 text-muted-foreground" />,
      description: `${edu.institution} (${edu.location}) · ${edu.period}`,
    })),
    {
      id: 'certs-summary',
      title: `Verified Certifications (${RESUME_COMMON_INFO.certifications.length})`,
      icon: <Award className="h-4 w-4 text-muted-foreground" />,
      description: (
        <ul className="space-y-1.5 pt-1">
          {RESUME_COMMON_INFO.certifications.map((cert, idx) => (
            <li key={idx} className="flex items-start gap-2 text-xs leading-relaxed">
              <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-current" />
              <span>{cert}</span>
            </li>
          ))}
        </ul>
      ),
    },
  ];

  return (
    <section
      id="about"
      aria-label="About and Technical Stack"
      className="scroll-mt-24"
    >
      <div className="border-b border-border pb-8">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
          03 / Capabilities
        </p>
        <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.03em] text-foreground sm:text-4xl">
          About &amp; Technical Stack
        </h2>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-[0.9fr_1.35fr] lg:items-start">
        {/* Left: Bio + Education & Certifications Accordion (@beui/bouncy-accordion) */}
        <div className="space-y-6">
          <Card variant="outlined" className="bg-card/65">
            <CardHeader>
              <CardTitle as="h3" className="text-lg">
                Engineering Background
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                {bio}
              </p>
            </CardContent>
          </Card>

          <div>
            <p className="mb-3 font-mono text-xs uppercase tracking-wider text-muted-foreground">
              Education &amp; Credentials
            </p>
            <BouncyAccordion items={credentialItems} defaultValue="edu-0" />
          </div>
        </div>

        {/* Right: Categorized Technical Stack Matrix */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {SKILL_CATEGORIES.map((category) => {
            const IconComponent = ICON_MAP[category.iconName] || Code2;

            return (
              <Card
                key={category.id}
                variant="outlined"
                size="compact"
                className="bg-card/65 transition-colors hover:border-border-strong"
              >
                <CardHeader className="pb-1">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-background text-foreground">
                      <IconComponent className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <CardTitle as="h3" className="text-sm font-semibold">
                      {category.title}
                    </CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-1.5">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md border border-border bg-background px-2.5 py-1 font-mono text-[11px] text-muted-foreground"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
