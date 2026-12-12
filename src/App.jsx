import { useMemo, useState } from 'react';
import { MotionConfig } from 'motion/react';
import {
  Briefcase,
  Code2,
  Copy,
  FileText,
  FolderGit2,
  Home as HomeIcon,
  Mail,
  Moon,
  Phone,
  Sun,
} from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from '@/components/icons/BrandIcons';
import { ThemeProvider } from '@/context/ThemeContext';
import { ToastProvider } from '@/context/ToastContext';
import { useTheme } from '@/hooks/useTheme';
import { useToast } from '@/hooks/useToast';
import { SmoothScroll, useSmoothScroll } from '@/components/motion/smooth-scroll';
import { ScrollProgress } from '@/components/motion/scroll-progress';
import { BackToTop } from '@/components/motion/back-to-top';
import { CommandPalette } from '@/components/motion/command-palette';
import NavBar from '@/components/NavBar';
import Home from '@/components/Home';
import Projects from '@/components/Projects';
import Experience from '@/components/Experience';
import About from '@/components/About';
import ResumeHub from '@/components/ResumeHub';
import Contact from '@/components/Contact';
import { PORTFOLIO_CONFIG } from '@/config/portfolio.config';
import { PROJECTS } from '@/data/projects.data';

function PortfolioShell() {
  const [commandOpen, setCommandOpen] = useState(false);
  const { isDark, toggleTheme } = useTheme();
  const { scrollTo } = useSmoothScroll();
  const { showToast } = useToast();

  const commandItems = useMemo(() => {
    const jump = (id) => () => scrollTo(`#${id}`, { offset: -84 });

    const copyText = (label, value) => async () => {
      try {
        await navigator.clipboard.writeText(value);
        showToast({
          status: 'success',
          title: `${label} copied`,
          description: value,
        });
      } catch {
        showToast({
          status: 'error',
          title: 'Clipboard access blocked',
          description: value,
        });
      }
    };

    const openExternal = (url) => () => {
      window.open(url, '_blank', 'noopener,noreferrer');
    };

    return [
      {
        id: 'nav-home',
        label: 'Top / Introduction',
        group: 'Navigate',
        icon: HomeIcon,
        hint: '01',
        keywords: ['hero', 'top', 'intro'],
        onSelect: () => scrollTo(0),
      },
      {
        id: 'nav-projects',
        label: 'Selected Engineering Work',
        group: 'Navigate',
        icon: FolderGit2,
        hint: '02',
        keywords: ['projects', 'work', 'repos'],
        onSelect: jump('projects'),
      },
      {
        id: 'nav-experience',
        label: 'Work Experience & Internships',
        group: 'Navigate',
        icon: Briefcase,
        hint: '03',
        keywords: ['internships', 'career', 'tech tech', 'qspiders', 'sure trust'],
        onSelect: jump('experience'),
      },
      {
        id: 'nav-about',
        label: 'About & Technical Stack',
        group: 'Navigate',
        icon: Code2,
        hint: '04',
        keywords: ['skills', 'stack', 'education', 'certifications'],
        onSelect: jump('about'),
      },
      {
        id: 'nav-resume',
        label: 'Targeted Resumes Hub',
        group: 'Navigate',
        icon: FileText,
        hint: '05',
        keywords: ['cv', 'pdf', 'resume'],
        onSelect: jump('resume'),
      },
      {
        id: 'nav-contact',
        label: 'Contact & Send Message',
        group: 'Navigate',
        icon: Mail,
        hint: '06',
        keywords: ['email', 'message', 'hire'],
        onSelect: jump('contact'),
      },
      {
        id: 'act-copy-email',
        label: `Copy Email (${PORTFOLIO_CONFIG.profile.email})`,
        group: 'Quick Actions',
        icon: Copy,
        keywords: ['mail', 'clipboard', 'email'],
        onSelect: copyText('Email', PORTFOLIO_CONFIG.profile.email),
      },
      {
        id: 'act-copy-phone',
        label: `Copy Phone (${PORTFOLIO_CONFIG.profile.phone})`,
        group: 'Quick Actions',
        icon: Phone,
        keywords: ['phone', 'mobile', 'call'],
        onSelect: copyText('Phone number', PORTFOLIO_CONFIG.profile.phone),
      },
      {
        id: 'act-theme',
        label: isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode',
        group: 'Quick Actions',
        icon: isDark ? Sun : Moon,
        keywords: ['theme', 'dark', 'light', 'appearance'],
        onSelect: toggleTheme,
      },
      {
        id: 'ext-github',
        label: 'Open GitHub Profile',
        group: 'Profiles',
        icon: GitHubIcon,
        keywords: ['code', 'repos', 'git'],
        onSelect: openExternal(PORTFOLIO_CONFIG.socials.github),
      },
      {
        id: 'ext-linkedin',
        label: 'Open LinkedIn Profile',
        group: 'Profiles',
        icon: LinkedInIcon,
        keywords: ['network', 'social'],
        onSelect: openExternal(PORTFOLIO_CONFIG.socials.linkedin),
      },
      ...PROJECTS.slice(0, 6).map((proj) => ({
        id: `proj-${proj.id}`,
        label: proj.title,
        group: 'Featured Repositories',
        icon: FolderGit2,
        badge: (
          <span className="rounded-md border border-border px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
            {proj.categoryLabel}
          </span>
        ),
        keywords: proj.tags,
        onSelect: openExternal(proj.liveUrl || proj.githubUrl),
      })),
    ];
  }, [isDark, toggleTheme, scrollTo, showToast]);

  return (
    <div className="relative min-h-screen bg-background text-foreground">
      {/* Top Reading Progress Bar (@beui/scroll-progress) */}
      <ScrollProgress position="top" height={2} />

      {/* Restrained Architectural Dot Grid Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-architectural-grid opacity-45 mask-radial-fade dark:opacity-30"
      />

      <NavBar onOpenCommand={() => setCommandOpen(true)} />

      <CommandPalette
        open={commandOpen}
        onOpenChange={setCommandOpen}
        shortcut="k"
        recent
        placeholder="Jump to a section, project, or quick action…"
        items={commandItems}
      />

      <main
        id="main-content"
        className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col gap-24 px-6 pb-20 sm:gap-32"
      >
        <Home />
        <Projects />
        <Experience />
        <About />
        <ResumeHub />
        <Contact />
      </main>

      <footer className="relative z-10 border-t border-border bg-card/40">
        <div className="mx-auto flex w-full max-w-[1440px] flex-col items-start justify-between gap-4 px-6 py-8 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="font-medium text-foreground">
              {PORTFOLIO_CONFIG.profile.name}
            </span>
            <span aria-hidden="true">·</span>
            <span>{PORTFOLIO_CONFIG.profile.location}</span>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => setCommandOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-md border border-border bg-background px-2 py-1 font-mono text-[11px] text-foreground transition-colors hover:border-border-strong"
            >
              <span>⌘K</span>
              <span className="text-muted-foreground">Command Menu</span>
            </button>
            <a
              href={PORTFOLIO_CONFIG.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-foreground"
            >
              GitHub
            </a>
            <a
              href={PORTFOLIO_CONFIG.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-foreground"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </footer>

      <BackToTop className="fixed right-5 bottom-5 z-40 sm:right-7 sm:bottom-7" />
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <SmoothScroll root lerp={0.14} duration={0.9}>
          <ToastProvider>
            <PortfolioShell />
          </ToastProvider>
        </SmoothScroll>
      </ThemeProvider>
    </MotionConfig>
  );
}
