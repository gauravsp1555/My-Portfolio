import { useMemo, useState, useCallback } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Code2,
  FolderGit2,
  LayoutGrid,
  SlidersHorizontal,
} from 'lucide-react';
import { EASE_OUT } from '@/lib/ease';
import { PROJECTS } from '@/data/projects.data';
import { PORTFOLIO_PROJECT_EVENTS } from '@/data/timelineEvents';
import { PunePgConnectPreview } from '@/components/projects/PunePgConnectPreview';
import { Timeline } from '@/components/motion/timeline';
import { Tabs, TabsList, TabsTrigger } from '@/components/motion/tabs';
import { AnimatedBadge } from '@/components/motion/animated-badge';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/motion/card';
import {
  CenterMorphModal,
  CenterMorphModalContent,
} from '@/components/motion/center-morph-modal';
import { CopyButton } from '@/components/motion/copy-button';
import { Button } from '@/components/motion/button';
import { useToast } from '@/hooks/useToast';

const CATEGORIES = [
  { id: 'all', label: 'All Work' },
  { id: 'web', label: 'Web & Full Stack' },
  { id: 'ai', label: 'AI & ML' },
  { id: 'data', label: 'Data & SQL' },
];

export default function Projects() {
  const reduce = useReducedMotion();
  const { showToast } = useToast();
  const [category, setCategory] = useState('all');
  const [viewMode, setViewMode] = useState('grid');
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeTimelineId, setActiveTimelineId] = useState(
    PROJECTS[0]?.id || 'pune-pg-connect',
  );

  const filteredProjects = useMemo(() => {
    if (category === 'all') return PROJECTS;
    return PROJECTS.filter((p) => p.category === category);
  }, [category]);

  const featuredProject = useMemo(
    () => filteredProjects.find((p) => p.featured) || null,
    [filteredProjects],
  );

  const gridProjects = useMemo(
    () =>
      featuredProject
        ? filteredProjects.filter((p) => p.id !== featuredProject.id)
        : filteredProjects,
    [filteredProjects, featuredProject],
  );

  const filteredEvents = useMemo(() => {
    if (category === 'all') return PORTFOLIO_PROJECT_EVENTS;
    return PORTFOLIO_PROJECT_EVENTS.filter((e) => e.category === category);
  }, [category]);

  const activeTimelineIndex = useMemo(() => {
    const idx = filteredEvents.findIndex((e) => e.id === activeTimelineId);
    return idx === -1 ? 0 : idx;
  }, [filteredEvents, activeTimelineId]);

  const handleCategoryChange = useCallback((nextCategory) => {
    setCategory(nextCategory);
    const nextList =
      nextCategory === 'all'
        ? PROJECTS
        : PROJECTS.filter((p) => p.category === nextCategory);
    if (nextList.length > 0) {
      setActiveTimelineId(nextList[0].id);
    }
  }, []);

  const handlePrev = useCallback(() => {
    if (activeTimelineIndex > 0) {
      setActiveTimelineId(filteredEvents[activeTimelineIndex - 1].id);
    }
  }, [activeTimelineIndex, filteredEvents]);

  const handleNext = useCallback(() => {
    if (activeTimelineIndex < filteredEvents.length - 1) {
      setActiveTimelineId(filteredEvents[activeTimelineIndex + 1].id);
    }
  }, [activeTimelineIndex, filteredEvents]);

  const activeTimelineProject =
    filteredProjects[activeTimelineIndex] || filteredProjects[0];

  return (
    <section
      id="projects"
      aria-label="Selected Engineering Work"
      className="scroll-mt-24"
    >
      {/* Section Header */}
      <div className="flex flex-col gap-6 border-b border-border pb-8 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
            01 / Selected Work
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.03em] text-foreground sm:text-4xl">
            Projects &amp; Systems
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
            Production web applications, FastAPI &amp; Gemini AI microservices, and analytical SQL/Python workflows.
          </p>
        </div>

        {/* View Switcher (@beui/tabs segment) */}
        <Tabs
          value={viewMode}
          onValueChange={setViewMode}
          variant="segment"
          className="self-start md:self-auto"
        >
          <TabsList className="border border-border bg-card">
            <TabsTrigger
              value="grid"
              icon={<LayoutGrid className="h-3.5 w-3.5" />}
            >
              Grid
            </TabsTrigger>
            <TabsTrigger
              value="timeline"
              icon={<SlidersHorizontal className="h-3.5 w-3.5" />}
            >
              Timeline
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      {/* Category Filter Tabs (@beui/tabs pill) */}
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Tabs
          value={category}
          onValueChange={handleCategoryChange}
          variant="pill"
          className="w-full max-w-full min-w-0 sm:w-auto"
        >
          <TabsList className="border border-border bg-card">
            {CATEGORIES.map((cat) => {
              const count =
                cat.id === 'all'
                  ? PROJECTS.length
                  : PROJECTS.filter((p) => p.category === cat.id).length;
              return (
                <TabsTrigger key={cat.id} value={cat.id}>
                  <span>{cat.label}</span>
                  <span className="ml-1.5 font-mono text-[11px] opacity-65 tabular-nums">
                    {count}
                  </span>
                </TabsTrigger>
              );
            })}
          </TabsList>
        </Tabs>

        <span className="shrink-0 font-mono text-xs text-muted-foreground">
          Showing {filteredProjects.length} of {PROJECTS.length} repositories
        </span>
      </div>

      {/* VIEW 1: Flagship Spotlight + Engineering Grid (@beui/card) */}
      {viewMode === 'grid' && (
        <div className="mt-8 space-y-6">
          {featuredProject && (
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.4, ease: EASE_OUT }}
            >
              <Card
                variant="outlined"
                className="overflow-hidden border-border-strong bg-card/80 p-0"
              >
                <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_1fr]">
                  {/* Left Visual Frame — Always show Live Embedded Landing Page for Flagship */}
                  <div className="min-h-[380px] border-b border-border lg:min-h-[480px] lg:border-r lg:border-b-0">
                    {featuredProject.featured ? (
                      <PunePgConnectPreview liveUrl={featuredProject.liveUrl} />
                    ) : (
                      <img
                        src={featuredProject.image}
                        alt={featuredProject.title}
                        className="h-full w-full object-cover"
                      />
                    )}
                  </div>

                  {/* Right Flagship Details (Landing Page Info, Future Scope & Direct Link) */}
                  <div className="flex flex-col justify-between p-6 sm:p-8">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <AnimatedBadge status="success" size="sm">
                          Flagship Project
                        </AnimatedBadge>
                        <span className="font-mono text-xs text-muted-foreground tabular-nums">
                          {featuredProject.date}
                        </span>
                      </div>

                      <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                        {featuredProject.title}
                      </h3>

                      <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground sm:text-base">
                        {featuredProject.description}
                      </p>

                      {featuredProject.highlights?.length > 0 && (
                        <div className="mt-4">
                          <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                            About the Landing Page
                          </p>
                          <ul className="mt-2 space-y-1.5">
                            {featuredProject.highlights.map((h, idx) => (
                              <li
                                key={idx}
                                className="flex items-start gap-2.5 text-xs leading-relaxed text-foreground/90 sm:text-sm"
                              >
                                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-foreground/55" />
                                <span>{h}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {featuredProject.futureScope?.length > 0 && (
                        <div className="mt-4 rounded-xl border border-border bg-background/70 p-3.5">
                          <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                            Future Direction &amp; Planned Enhancements
                          </p>
                          <ul className="mt-2 space-y-1">
                            {featuredProject.futureScope.map((item, idx) => (
                              <li
                                key={idx}
                                className="flex items-start gap-2 text-xs leading-relaxed text-muted-foreground"
                              >
                                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-foreground/45" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {featuredProject.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md border border-border bg-background px-2.5 py-1 font-mono text-[11px] text-muted-foreground"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Direct Clickable URL + Copy + Overview (No Launch Button) */}
                    <div className="mt-6 flex flex-col gap-3 border-t border-border pt-5">
                      {featuredProject.liveUrl && (
                        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border bg-background px-3.5 py-2.5">
                          <div className="min-w-0 flex-1">
                            <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                              Direct Landing Page Link
                            </p>
                            <a
                              href={featuredProject.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="mt-0.5 inline-flex max-w-full items-center gap-1 truncate font-mono text-xs text-foreground underline decoration-border-strong underline-offset-4 hover:decoration-foreground"
                            >
                              <span className="truncate">{featuredProject.liveUrl}</span>
                              <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            </a>
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            <CopyButton
                              value={featuredProject.liveUrl}
                              showLabel
                              onCopy={(val) =>
                                showToast({
                                  status: 'success',
                                  title: 'Project URL copied',
                                  description: val,
                                })
                              }
                            />
                            <button
                              type="button"
                              onClick={() => setSelectedProject(featuredProject)}
                              className="inline-flex h-8 items-center gap-1 rounded-full border border-border bg-card px-3 text-xs font-medium text-foreground transition-colors hover:border-border-strong press"
                            >
                              <span>Info</span>
                              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          )}

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {gridProjects.map((project, idx) => {
              const hasLiveDemo =
                project.liveUrl &&
                project.liveUrl !== project.githubUrl &&
                !project.liveUrl.includes('github.com');

              return (
                <motion.div
                  key={project.id}
                  layout={!reduce}
                  initial={reduce ? false : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.08 }}
                  transition={{
                    duration: 0.35,
                    delay: Math.min(idx * 0.04, 0.16),
                    ease: EASE_OUT,
                  }}
                  className="flex"
                >
                  <Card
                    variant="outlined"
                    className="group flex w-full flex-col justify-between overflow-hidden bg-card/65 pt-0 transition-colors hover:border-border-strong"
                  >
                    <div>
                      {/* 16:9 Media Frame */}
                      <div className="relative aspect-[16/9.5] w-full overflow-hidden border-b border-border bg-muted">
                        {project.image ? (
                          <img
                            src={project.image}
                            alt={project.title}
                            loading="lazy"
                            decoding="async"
                            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                          />
                        ) : (
                          <PunePgConnectPreview compact />
                        )}
                        <div className="absolute top-3 left-3">
                          <span className="inline-flex items-center rounded-full border border-border-strong bg-background/85 px-2.5 py-0.5 font-mono text-[11px] font-medium text-foreground backdrop-blur-md">
                            {project.categoryLabel}
                          </span>
                        </div>
                      </div>

                      <CardHeader className="pt-5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-[11px] text-muted-foreground tabular-nums">
                            {project.date}
                          </span>
                          {hasLiveDemo && (
                            <span className="inline-flex items-center gap-1 font-mono text-[11px] text-emerald-600 dark:text-emerald-400">
                              <span className="h-1.5 w-1.5 rounded-full bg-current" />
                              Live
                            </span>
                          )}
                        </div>
                        <CardTitle
                          as="h3"
                          className="mt-1 text-lg font-semibold tracking-tight"
                        >
                          {project.title}
                        </CardTitle>
                        <CardDescription className="line-clamp-3 text-sm leading-relaxed">
                          {project.description}
                        </CardDescription>
                      </CardHeader>

                      <CardContent className="pt-3">
                        <div className="flex flex-wrap gap-1.5">
                          {project.tags.slice(0, 4).map((tag) => (
                            <span
                              key={tag}
                              className="rounded-md border border-border bg-background px-2 py-0.5 font-mono text-[11px] text-muted-foreground"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </CardContent>
                    </div>

                    <CardFooter className="mt-4 justify-between border-t border-border pt-4">
                      <div className="flex items-center gap-3">
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
                          >
                            <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Source</span>
                          </a>
                        )}
                        {hasLiveDemo && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-medium text-foreground transition-opacity hover:opacity-75"
                          >
                            <span>Demo</span>
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center gap-1 rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-foreground transition-colors hover:border-border-strong hover:bg-muted press"
                      >
                        <span>Architecture</span>
                        <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      </button>
                    </CardFooter>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      )}

      {/* VIEW 2: Interactive Motion Timeline (@beui/timeline) */}
      {viewMode === 'timeline' && (
        <div className="mt-8 overflow-hidden rounded-2xl border border-border bg-card/50 p-4 sm:p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="font-mono text-xs text-muted-foreground">
                {activeTimelineIndex + 1} / {filteredEvents.length}
              </span>
              <span className="text-sm font-medium text-foreground">
                {activeTimelineProject?.title}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <Button
                variant="secondary"
                size="sm"
                onClick={handlePrev}
                disabled={activeTimelineIndex === 0}
                aria-label="Previous project"
                className="border border-border"
              >
                <ChevronLeft className="h-4 w-4" />
                <span>Prev</span>
              </Button>
              <Button
                variant="secondary"
                size="sm"
                onClick={handleNext}
                disabled={activeTimelineIndex === filteredEvents.length - 1}
                aria-label="Next project"
                className="border border-border"
              >
                <span>Next</span>
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <Timeline
            events={filteredEvents}
            value={activeTimelineProject?.id}
            onValueChange={setActiveTimelineId}
            height={660}
            itemWidth={390}
            aria-label="Projects Timeline"
          />

          <p className="mt-3 text-center font-mono text-[11px] text-muted-foreground">
            Drag horizontally, click an adjacent card, or press Arrow Left / Right to navigate.
          </p>
        </div>
      )}

      {/* Architecture Case-Study Modal (@beui/center-morph-modal) */}
      <CenterMorphModal
        open={Boolean(selectedProject)}
        onOpenChange={(open) => {
          if (!open) setSelectedProject(null);
        }}
      >
        {selectedProject && (
          <CenterMorphModalContent
            ariaLabel={`${selectedProject.title} Architecture Details`}
            className="max-w-2xl"
          >
            <div className="flex max-h-[min(82dvh,calc(100dvh-6.5rem))] flex-col overflow-hidden">
              {/* Pinned Header (keeps Close button clear of preview/scroll) */}
              <div className="shrink-0 border-b border-border bg-card/70 px-5 py-4 pr-14 sm:px-6">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="rounded-full border border-border bg-muted px-2.5 py-0.5 font-mono text-[11px] font-medium text-foreground">
                    {selectedProject.categoryLabel}
                  </span>
                  <span className="font-mono text-xs text-muted-foreground">
                    {selectedProject.date}
                  </span>
                </div>

                <h3 className="mt-1.5 font-display text-lg font-bold tracking-tight text-foreground sm:text-xl">
                  {selectedProject.title}
                </h3>
              </div>

              {/* Scrollable Body */}
              <div
                data-lenis-prevent
                className="min-h-0 flex-1 space-y-5 overflow-y-auto overscroll-contain p-5 sm:p-6"
              >
                {selectedProject.featured ? (
                  <div className="overflow-hidden rounded-xl border border-border bg-muted">
                    <PunePgConnectPreview liveUrl={selectedProject.liveUrl} inModal />
                  </div>
                ) : selectedProject.image ? (
                  <div className="aspect-video w-full overflow-hidden rounded-xl border border-border bg-muted">
                    <img
                      src={selectedProject.image}
                      alt={selectedProject.title}
                      className="h-full w-full object-cover"
                    />
                  </div>
                ) : (
                  <div className="overflow-hidden rounded-xl border border-border bg-muted">
                    <PunePgConnectPreview liveUrl={selectedProject.liveUrl} inModal />
                  </div>
                )}

                <p className="text-sm leading-relaxed text-muted-foreground">
                  {selectedProject.description}
                </p>

                {selectedProject.highlights?.length > 0 && (
                  <div className="rounded-xl border border-border bg-card p-4">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                      Key Engineering Highlights
                    </p>
                    <ul className="mt-2.5 space-y-2">
                      {selectedProject.highlights.map((item, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-sm text-foreground"
                        >
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-foreground/60" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {selectedProject.futureScope?.length > 0 && (
                  <div className="rounded-xl border border-border bg-card p-4">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                      Future Direction &amp; Roadmap
                    </p>
                    <ul className="mt-2.5 space-y-2">
                      {selectedProject.futureScope.map((item, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-sm text-muted-foreground"
                        >
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-foreground/45" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="flex flex-wrap gap-1.5">
                  {selectedProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-border bg-muted/60 px-2.5 py-1 font-mono text-xs text-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Pinned Bottom Link / Action Bar */}
              {(selectedProject.githubUrl ||
                (selectedProject.liveUrl &&
                  selectedProject.liveUrl !== selectedProject.githubUrl &&
                  !selectedProject.liveUrl.includes('github.com'))) && (
                <div className="flex shrink-0 flex-wrap items-center gap-3 border-t border-border bg-card/60 px-5 py-3.5 sm:px-6">
                  {selectedProject.githubUrl && (
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-10 items-center gap-2 rounded-full border border-border bg-background px-4 text-sm font-medium text-foreground transition-colors hover:border-border-strong press"
                    >
                      <FolderGit2 className="h-4 w-4" aria-hidden="true" />
                      <span>View Source on GitHub</span>
                    </a>
                  )}
                  {selectedProject.liveUrl &&
                    selectedProject.liveUrl !== selectedProject.githubUrl &&
                    !selectedProject.liveUrl.includes('github.com') && (
                      <div className="flex min-w-0 flex-1 flex-wrap items-center justify-between gap-2 rounded-xl border border-border bg-background px-3.5 py-2">
                        <a
                          href={selectedProject.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-w-0 max-w-full flex-1 items-center gap-1.5 font-mono text-xs text-foreground underline underline-offset-4"
                        >
                          <span className="truncate">{selectedProject.liveUrl}</span>
                          <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        </a>
                        <CopyButton
                          value={selectedProject.liveUrl}
                          showLabel
                          onCopy={(val) =>
                            showToast({
                              status: 'success',
                              title: 'Project URL copied',
                              description: val,
                            })
                          }
                        />
                      </div>
                    )}
                </div>
              )}
            </div>
          </CenterMorphModalContent>
        )}
      </CenterMorphModal>
    </section>
  );
}
