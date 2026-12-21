import { useRef } from "react";
import { ArrowDownRight } from "lucide-react";
import gauravPortrait from "../assets/gaurav-portrait.webp";
import DotGrid from "./reactbits/DotGrid";
import ProfileCard from "./reactbits/ProfileCard";
import SplitHeading from "./motion/SplitHeading";
import ScrambleMeta from "./motion/ScrambleMeta";
import { gsap, useGSAP } from "../lib/gsap";
import { useThemeMode } from "../lib/useTheme";

function Home() {
  const sectionRef = useRef(null);
  const portraitRef = useRef(null);
  const themeMode = useThemeMode();
  const isDark = themeMode === "dark";

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
        tl.from("[data-hero-stagger]", {
          y: 14,
          opacity: 0,
          duration: 0.45,
          stagger: 0.045,
          clearProps: "transform,opacity",
        }).from(
          portraitRef.current,
          {
            y: 16,
            scale: 0.98,
            opacity: 0,
            duration: 0.52,
            clearProps: "transform,opacity",
          },
          0.08
        );
      });
    },
    { scope: sectionRef }
  );

  const handleCardContact = () => {
    const target = document.getElementById("contact");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      window.setTimeout(() => {
        document.getElementById("name")?.focus({ preventScroll: true });
      }, 500);
    }
  };

  return (
    <section
      ref={sectionRef}
      className="hero-section"
      id="home"
      aria-labelledby="hero-heading"
    >
      <div className="hero-bg-layer" aria-hidden="true">
        <DotGrid
          dotSize={2.6}
          gap={24}
          baseColor={isDark ? "#2E3A44" : "#C2C9CF"}
          activeColor={isDark ? "#60A5FA" : "#1D4ED8"}
          proximity={150}
          strength={0.65}
          bounce={0.55}
          tension={0.35}
          returnDuration={0.85}
          shockRadius={260}
          shockStrength={3.5}
          swell={0.75}
          stretch={0.35}
          glow={isDark ? 0.3 : 0.2}
          shape="circle"
          fade={0.35}
          opacity={isDark ? 0.58 : 0.44}
        />
      </div>

      <div className="hero-grid">
        <div className="hero-copy">
          <div className="status-line" data-hero-stagger>
            <span className="status-dot" aria-hidden="true" />
            <span>Open to 2026 full-stack roles</span>
          </div>

          <SplitHeading
            as="h1"
            id="hero-heading"
            className="hero-title"
            triggerOnScroll={false}
            delay={0.06}
          >
            Gaurav Sapkar builds web apps and ML pipelines
          </SplitHeading>

          <p className="hero-summary" data-hero-stagger>
            Python full-stack developer and Computer Engineering student in Pune.
            I turn backend APIs, React interfaces, and applied machine learning into
            dependable software.
          </p>

          <div className="hero-actions" data-hero-stagger>
            <a href="#projects" className="btn btn-primary">
              View projects
              <ArrowDownRight size={16} strokeWidth={1.75} aria-hidden="true" />
            </a>
            <a href="#contact" className="btn btn-secondary">
              Get in touch
            </a>
          </div>

          <div className="hero-meta-row" data-hero-stagger>
            <div className="hero-meta-item">
              <span className="hero-meta-label">Primary stack</span>
              <ScrambleMeta text="Python, FastAPI, React" className="hero-meta-value" />
            </div>
            <div className="hero-meta-item">
              <span className="hero-meta-label">Education</span>
              <ScrambleMeta text="B.Tech CE, 2026" className="hero-meta-value" />
            </div>
            <div className="hero-meta-item">
              <span className="hero-meta-label">Based in</span>
              <ScrambleMeta text="Pune, India" className="hero-meta-value" />
            </div>
          </div>
        </div>

        <div className="hero-portrait-col">
          <div ref={portraitRef} className="hero-profile-card-wrap">
            <ProfileCard
              avatarUrl={gauravPortrait}
              miniAvatarUrl={gauravPortrait}
              name="Gaurav P. Sapkar"
              title="Full Stack · AI/ML"
              handle="gauravsp1555"
              status="Open to 2026 roles"
              statusColor={isDark ? "#4ADE80" : "#15803D"}
              contactText="Contact"
              onContactClick={handleCardContact}
              theme={themeMode}
              backdropColor="#273240"
              radius={14}
              holo={0.32}
              glare={0.38}
              enableTilt={true}
              tiltStrength={10}
              parallax={7}
              intro={true}
              loading="eager"
              fetchPriority="high"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Home;
