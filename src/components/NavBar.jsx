import { useState, useEffect, useRef } from "react";
import { Sun, Moon, Menu, X, Download } from "lucide-react";
import { gsap, useGSAP } from "../lib/gsap";
import "./NavBar.css";
import "./magicui/magicui.css";

const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "resume", label: "Resume" },
  { id: "contact", label: "Contact" },
];

const NavBar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState("home");
  const [isDarkMode, setIsDarkMode] = useState(() => {
    if (typeof window === "undefined") return false;
    return document.documentElement.classList.contains("dark");
  });

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 16);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDarkMode);
    const meta = document.getElementById("theme-color-meta");
    if (meta) {
      meta.setAttribute("content", isDarkMode ? "#0F1316" : "#F6F7F5");
    }
  }, [isDarkMode]);

  useEffect(() => {
    const sections = NAV_ITEMS.map(({ id }) => document.getElementById(id)).filter(Boolean);
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0.1, 0.35, 0.6] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const toggleTheme = () => {
    const nextDark = !isDarkMode;
    localStorage.setItem("theme", nextDark ? "dark" : "light");
    setIsDarkMode(nextDark);
  };

  const handleDownloadCV = () => {
    setMenuOpen(false);
    fetch("https://formspree.io/f/xyzkqypq", {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: "gauravsapkar75@gmail.com",
        message: "A visitor has downloaded your resume from your portfolio website.",
        timestamp: new Date().toLocaleString(),
        browser: navigator.userAgent,
      }),
    }).catch(() => {
      // Non-blocking notification failure should not interrupt the download.
    });
  };

  const headerRef = useRef(null);
  const progressRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.to(progressRef.current, {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: document.documentElement,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.15,
          },
        });
      });
    },
    { scope: headerRef }
  );

  return (
    <header ref={headerRef} className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <nav className="nav-inner" aria-label="Primary navigation">
        <a
          href="#home"
          className="nav-logo"
          translate="no"
          onClick={() => setMenuOpen(false)}
        >
          <span className="nav-logo-mark" aria-hidden="true">G</span>
          <span>
            Gaurav<span className="nav-logo-dot">.ai</span>
          </span>
        </a>

        <ul className={`nav-links ${menuOpen ? "open" : ""}`} id="primary-nav-links">
          {NAV_ITEMS.map(({ id, label }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className={`nav-link ${activeId === id ? "active" : ""}`}
                onClick={() => setMenuOpen(false)}
                aria-current={activeId === id ? "true" : undefined}
              >
                {label}
              </a>
            </li>
          ))}
          <li className="nav-resume-mobile-item">
            <a
              href="/Gaurav_Sapkar_Resume.pdf"
              download="Gaurav_Sapkar_Resume.pdf"
              className="nav-resume-btn nav-resume-mobile"
              onClick={handleDownloadCV}
            >
              <Download size={15} strokeWidth={1.75} aria-hidden="true" />
              <span>Download resume</span>
            </a>
          </li>
        </ul>

        <div className="nav-right">
          <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={isDarkMode ? "Switch to light theme" : "Switch to dark theme"}
            title={isDarkMode ? "Switch to light theme" : "Switch to dark theme"}
          >
            {isDarkMode ? (
              <Sun size={16} strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <Moon size={16} strokeWidth={1.75} aria-hidden="true" />
            )}
          </button>

          <a
            href="/Gaurav_Sapkar_Resume.pdf"
            download="Gaurav_Sapkar_Resume.pdf"
            className="nav-resume-btn nav-resume-desktop"
            onClick={handleDownloadCV}
          >
            <Download size={15} strokeWidth={1.75} aria-hidden="true" />
            <span>Download PDF</span>
          </a>

          <button
            type="button"
            className="menu-toggle"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="primary-nav-links"
          >
            {menuOpen ? (
              <X size={18} strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <Menu size={18} strokeWidth={1.75} aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>
      <div ref={progressRef} className="nav-scroll-progress" aria-hidden="true" />
    </header>
  );
};

export default NavBar;
