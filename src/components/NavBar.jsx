import { useState } from 'react';
import { Menu, Search, FileText, ArrowUpRight, X } from 'lucide-react';
import { ThemeToggle } from '@/components/motion/theme-toggle';
import { AnimatedBadge } from '@/components/motion/animated-badge';
import { Drawer } from '@/components/motion/drawer';
import { Button } from '@/components/motion/button';
import { useSmoothScroll } from '@/components/motion/smooth-scroll';
import { useScroll } from '@/hooks/useScroll';
import { PORTFOLIO_CONFIG } from '@/config/portfolio.config';

export default function NavBar({ onOpenCommand }) {
  const { isScrolled } = useScroll(24);
  const { scrollTo } = useSmoothScroll();
  const [menuOpen, setMenuOpen] = useState(false);

  const navigateTo = (id) => {
    const wasDrawerOpen = menuOpen;
    setMenuOpen(false);
    const offset = -84;
    if (wasDrawerOpen) {
      // Wait for Drawer scroll-lock cleanup before Lenis scrolls
      window.setTimeout(() => scrollTo(`#${id}`, { offset }), 130);
    } else {
      scrollTo(`#${id}`, { offset });
    }
  };

  const scrollTop = () => {
    const wasDrawerOpen = menuOpen;
    setMenuOpen(false);
    if (wasDrawerOpen) {
      window.setTimeout(() => scrollTo(0), 130);
    } else {
      scrollTo(0);
    }
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'border-b border-border bg-background/85 backdrop-blur-xl py-3'
          : 'bg-transparent py-4'
      }`}
    >
      <nav
        aria-label="Main Navigation"
        className="mx-auto flex w-full max-w-[1440px] items-center justify-between gap-4 px-6"
      >
        {/* Left: Monogram + Identity + Live Availability */}
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={scrollTop}
            aria-label="Scroll to top"
            className="group inline-flex items-center gap-2.5 rounded-lg text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border-strong bg-card font-mono text-xs font-semibold tracking-tight text-foreground transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
              {PORTFOLIO_CONFIG.profile.monogram}
            </span>
            <span className="truncate font-display text-sm font-semibold tracking-tight text-foreground sm:text-base">
              {PORTFOLIO_CONFIG.profile.brand}
            </span>
          </button>

          <AnimatedBadge
            status="success"
            size="sm"
            className="hidden lg:inline-flex"
          >
            Open to roles
          </AnimatedBadge>
        </div>

        {/* Center: Desktop Navigation Links */}
        <ul className="hidden md:flex items-center gap-0.5 lg:gap-1 rounded-full border border-border bg-card/75 px-1.5 py-1 backdrop-blur-md">
          {PORTFOLIO_CONFIG.navLinks.map((link) => (
            <li key={link.id}>
              <button
                type="button"
                onClick={() => navigateTo(link.id)}
                className="rounded-full px-2.5 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-background hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring lg:px-3.5"
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>

        {/* Right: Command Palette Trigger, Theme Toggle & Mobile Menu */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenCommand}
            aria-label="Open command palette"
            className="hidden sm:inline-flex h-9 items-center gap-2 rounded-full border border-border bg-card px-2.5 lg:px-3 text-xs font-medium text-muted-foreground transition-colors hover:border-border-strong hover:text-foreground press focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            <Search className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden lg:inline">Quick jump</span>
            <kbd className="rounded border border-border bg-background px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
              ⌘K
            </kbd>
          </button>

          <ThemeToggle
            variant="circle"
            start="top-right"
            className="h-9 w-9 rounded-full border border-border bg-card text-foreground transition-colors hover:border-border-strong press focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            iconClassName="h-4 w-4"
          />

          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={menuOpen}
            className="inline-flex md:hidden h-9 w-9 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:border-border-strong press"
          >
            <Menu className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Drawer (@beui/drawer) */}
      <Drawer
        open={menuOpen}
        onOpenChange={setMenuOpen}
        side="right"
        ariaLabel="Mobile Navigation"
        className="w-[min(86vw,340px)] border-l border-border bg-background p-6 flex flex-col justify-between"
      >
        <div className="space-y-6">
          <div className="flex items-center justify-between border-b border-border pb-4">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-border-strong bg-card font-mono text-xs font-semibold text-foreground">
                {PORTFOLIO_CONFIG.profile.monogram}
              </span>
              <div>
                <p className="font-display text-sm font-semibold text-foreground">
                  {PORTFOLIO_CONFIG.profile.shortName}
                </p>
                <p className="font-mono text-[11px] text-muted-foreground">
                  {PORTFOLIO_CONFIG.profile.location}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close navigation menu"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border text-muted-foreground hover:text-foreground"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="flex flex-col gap-1">
            {PORTFOLIO_CONFIG.navLinks.map((link, idx) => (
              <button
                key={link.id}
                type="button"
                onClick={() => navigateTo(link.id)}
                className="flex items-center justify-between rounded-xl px-3 py-3 text-left text-sm font-medium text-foreground transition-colors hover:bg-card"
              >
                <span className="flex items-center gap-3">
                  <span className="font-mono text-xs text-muted-foreground">
                    0{idx + 1}
                  </span>
                  <span>{link.label}</span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-muted-foreground" />
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3 border-t border-border pt-4">
          <Button
            variant="secondary"
            size="md"
            className="w-full justify-between"
            onClick={() => {
              setMenuOpen(false);
              onOpenCommand?.();
            }}
          >
            <span className="inline-flex items-center gap-2">
              <Search className="h-4 w-4" />
              Command Palette
            </span>
            <kbd className="font-mono text-xs text-muted-foreground">⌘K</kbd>
          </Button>
          <Button
            variant="primary"
            size="md"
            className="w-full"
            onClick={() => navigateTo('resume')}
          >
            <FileText className="h-4 w-4" />
            Targeted Resumes
          </Button>
        </div>
      </Drawer>
    </header>
  );
}
