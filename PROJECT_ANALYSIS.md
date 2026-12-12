# Project Analysis — Gaurav Sapkar Portfolio

## Project Overview
Personal engineering portfolio SPA for **Gaurav Prakash Sapkar** (Full Stack & Applied AI Engineer), showcasing selected software/AI/data repositories, industry internships, technical capabilities, password-gated role-specific ATS resumes (`Web`, `AI/ML`, `Data`, `Master`), and direct contact channels.

## Tech Stack
- **Core**: React 19, Vite 8, TypeScript + JavaScript (`.jsx`/`.tsx`/`.ts`)
- **Styling & UI**: Tailwind CSS v4 (`@tailwindcss/vite`), `@beui` motion & UI primitives (`motion`, `lenis`, `@floating-ui/dom`, `@tanstack/react-virtual`, `next-themes`, `lucide-react`, `clsx`, `tailwind-merge`)
- **Resume Generation**: `generate_pdf.js` (`pdfkit`) reading `src/data/resumes.data.js` -> outputs PDFs to `public/`

## Architecture Layer Map
- `src/App.jsx` — Root application shell (`ThemeProvider`, `SmoothScroll`, `ToastProvider`, `ScrollProgress`, `CommandPalette`, `NavBar`, sections, footer, `BackToTop`)
- `src/config/portfolio.config.js` — Personal metadata, social URLs, FormSubmit/Formspree endpoints, nav links
- `src/data/` — Single source of truth domain data (`skills.data.js`, `experience.data.js`, `projects.data.js` with flagship `pune-pg-connect` + 10 projects, `timelineEvents.jsx`, `resumes.data.js`, `contact.data.js`)
- `src/services/` — `contactService.js` (FormSubmit AJAX POST + validation) & `analyticsService.js` (Formspree CV download telemetry)
- `src/context/` & `src/hooks/` — `ThemeContext.jsx` (`next-themes` bridge), `ToastContext.jsx` + `toast-context.js`, `useTheme.js`, `useToast.js`, `useScroll.js`
- `src/components/` — `NavBar.jsx`, `Home.jsx`, `Projects.jsx`, `Experience.jsx`, `About.jsx`, `ResumeHub.jsx`, `Contact.jsx`, `icons/BrandIcons.jsx`
- `src/components/motion/` & `src/lib/` — Installed `@beui` primitives (`animated-badge`, `animated-toast-stack`, `back-to-top`, `bouncy-accordion`, `button/*`, `card`, `center-morph-modal`, `command-palette`, `copy-button`, `download-button`, `drawer`, `expanding-arrow-button`, `input`, `lock-toggle`, `password-reveal`, `scroll-progress`, `send-button`, `smooth-scroll`, `tabs`, `text-reveal`, `theme-toggle`, `tilt-card`, `timeline`)

## Active Features Matrix
| Feature | Location | Status | Notes |
| --- | --- | --- | --- |
| View-Transition Theme Toggle | `ThemeContext.jsx`, `NavBar.jsx` | Active | `@beui/theme-toggle` + `next-themes` class toggle |
| `⌘K` Command Palette | `App.jsx`, `NavBar.jsx` | Active | Jump sections, copy email/phone, open profiles/repos, toggle theme |
| Projects Grid & Timeline | `Projects.jsx`, `timeline.tsx` | Active | Category tabs (`@beui/tabs`), grid cards (`@beui/card`), `CenterMorphModal` case studies, and interactive `Timeline` |
| Experience & Stack | `Experience.jsx`, `About.jsx` | Active | Structured role cards + `BouncyAccordion` education/certifications |
| Password-Gated Resumes | `ResumeHub.jsx`, `resumes.data.js` | Active | SHA-256 client gate (`PasswordReveal`, `LockToggle`), `DownloadButton` progress, ATS modal preview |
| Contact & Telemetry | `Contact.jsx`, `contactService.js` | Active | `@beui/input` validation + `SendButton` + `AnimatedToastStack` |

## Invariants & Security Rules
- **Zero Mock Data**: Removed unused `TimelinePreview.tsx` sample data and synthetic `likes` fields from `projects.data.js` / `timelineEvents.jsx`.
- **Resume Gate Security**: Plain-text password is never stored in source/bundle; verified via SHA-256 `crypto.subtle.digest` in `ResumeHub.jsx`.
- **Accessibility & Reduced Motion**: All `@beui` components respect `useReducedMotion()` and `useHoverCapable()`.

## Recent Changes
- **2026-12-12**: Completed senior-engineer portfolio overhaul using Tailwind CSS v4 and 21 public `@beui` primitives; replaced WebGL starfield & neon cursor trail with restrained editorial typography and clean component architecture.
