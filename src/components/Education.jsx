import { useState, useRef } from "react";
import {
  GraduationCap,
  ShieldCheck,
  Award,
  ExternalLink,
  Copy,
  Check,
  Trophy,
  BookOpen,
} from "lucide-react";
import qspiderImg from "../assets/qspider.jpg";
import MagicCard from "./magicui/MagicCard";
import NumberTicker from "./magicui/NumberTicker";
import SplitHeading from "./motion/SplitHeading";
import ScrambleMeta from "./motion/ScrambleMeta";
import { gsap, useGSAP, prefersReducedMotion } from "../lib/gsap";
import "./Education.css";

const EDUCATION_ITEMS = [
  {
    type: "Degree",
    degree: "B.Tech in Computer Engineering",
    score: "Class of 2026",
    school: "J.T. Mahajan College of Engineering & Technology, Jalgaon",
    date: "2023 – 2026",
    highlight: true,
    note: "Core coursework in software engineering, data structures, databases, web technologies, and AI/ML.",
  },
  {
    type: "Training",
    degree: "Full Stack Developer with Data Analytics",
    score: "Completed",
    school: "QSpiders — Software Testing Training Institute, Pune Magarpatta IT Park",
    date: "Feb 2026 – Jun 2026",
    logo: qspiderImg,
    logoAlt: "QSpiders logo",
    link: "https://www.qspiders.com/",
    note: "Intensive training across React, Python, SQL, REST APIs, data analytics, and software testing.",
  },
  {
    type: "Diploma",
    degree: "Diploma in Computer Engineering",
    score: "73.66%",
    school: "Government Polytechnic, Jalgaon",
    date: "2021 – 2023",
    note: "Foundation in computer fundamentals, programming, networking, and relational databases.",
  },
  {
    type: "Secondary",
    degree: "SSC (10th Standard)",
    score: "84.20%",
    school: "Kusumtai Madhukarrav Chaudhary School, Faizpur",
    date: "2017 – 2018",
  },
];

const CREDENTIALS = [
  {
    id: "claude-cowork",
    category: "ai",
    title: "Introduction to Claude Cowork",
    issuer: "Anthropic Education",
    date: "Sep 30, 2026",
    status: "Verified",
    credentialId: "vngidtazxsig",
    url: "https://verify.skilljar.com/c/vngidtazxsig",
    cta: "Verify credential",
    highlight: true,
  },
  {
    id: "claude-code-action",
    category: "ai",
    title: "Claude Code in Action",
    issuer: "Anthropic Education",
    date: "Sep 29, 2026",
    status: "Verified",
    credentialId: "y2m7rpppch3b",
    url: "https://verify.skilljar.com/c/y2m7rpppch3b",
    cta: "Verify credential",
    highlight: true,
  },
  {
    id: "claude-platform-101",
    category: "ai",
    title: "Claude Platform 101",
    issuer: "Anthropic Education",
    date: "Sep 21, 2026",
    status: "Verified",
    credentialId: "ykvvj8m9enuj",
    url: "https://verify.skilljar.com/c/ykvvj8m9enuj",
    cta: "Verify credential",
  },
  {
    id: "claude-code-101",
    category: "ai",
    title: "Claude Code 101",
    issuer: "Anthropic Education",
    date: "Sep 4, 2026",
    status: "Verified",
    credentialId: "7grbxbwuo572",
    url: "https://verify.skilljar.com/c/7grbxbwuo572",
    cta: "Verify credential",
  },
  {
    id: "guvi-python",
    category: "dev",
    title: "Python Programming",
    issuer: "HCL GUVI & Google for Education",
    date: "Verified",
    status: "Verified",
    credentialId: "87003kwN17L0O5607C",
    url: "https://www.guvi.in/share-certificate/87003kwN17L0O5607C",
    cta: "Verify credential",
    highlight: true,
  },
  {
    id: "claude-101",
    category: "ai",
    title: "Claude 101",
    issuer: "Claude Academy · Anthropic",
    date: "13 lessons · 2.5 hr",
    status: "Course",
    url: "https://academy.claude.com/courses/claude-101?utm_source=academy&utm_medium=share",
    cta: "View course",
    detail: "Effective prompting, projects, artifacts, skills, and connected tools.",
  },
  {
    id: "skill-india-web",
    category: "dev",
    title: "Web Developer Certification",
    issuer: "Skill India · Maha-Jyoti, Govt. of Maharashtra",
    date: "Certified",
    status: "Certified",
  },
  {
    id: "kaggle-badges",
    category: "achievement",
    title: "Python Coder & Code Forker Badges",
    issuer: "Kaggle",
    date: "Milestone",
    status: "Badge",
  },
  {
    id: "ghr-hackathon",
    category: "achievement",
    title: "National Hackathon Participant — GHR Hack 1.0",
    issuer: "Institution's Innovation Council (IIC)",
    date: "National level",
    status: "Hackathon",
  },
];

const FILTERS = [
  { id: "all", label: "All", count: CREDENTIALS.length },
  { id: "ai", label: "Anthropic / AI", count: CREDENTIALS.filter((c) => c.category === "ai").length },
  { id: "dev", label: "Python & Web", count: CREDENTIALS.filter((c) => c.category === "dev").length },
  { id: "achievement", label: "Achievements", count: CREDENTIALS.filter((c) => c.category === "achievement").length },
];

function StatusIcon({ status }) {
  if (status === "Verified") return <ShieldCheck size={13} strokeWidth={2} aria-hidden="true" />;
  if (status === "Course") return <BookOpen size={13} strokeWidth={1.9} aria-hidden="true" />;
  if (status === "Hackathon" || status === "Badge") return <Trophy size={13} strokeWidth={1.9} aria-hidden="true" />;
  return <Award size={13} strokeWidth={1.9} aria-hidden="true" />;
}

function Education() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [copiedId, setCopiedId] = useState("");
  const sectionRef = useRef(null);
  const gridRef = useRef(null);

  const visibleCredentials =
    activeFilter === "all"
      ? CREDENTIALS
      : CREDENTIALS.filter((item) => item.category === activeFilter);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".edu-card", {
          y: 16,
          opacity: 0,
          duration: 0.45,
          stagger: 0.06,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: ".edu-cards-grid",
            start: "top 90%",
            once: true,
          },
        });
      });
    },
    { scope: sectionRef }
  );

  useGSAP(
    () => {
      if (prefersReducedMotion() || !gridRef.current) return;
      gsap.fromTo(
        gridRef.current.children,
        { opacity: 0.35, y: 10 },
        {
          opacity: 1,
          y: 0,
          duration: 0.32,
          stagger: 0.035,
          ease: "power2.out",
          clearProps: "transform,opacity",
        }
      );
    },
    { scope: gridRef, dependencies: [activeFilter] }
  );

  const handleCopyId = async (credId) => {
    try {
      await navigator.clipboard.writeText(credId);
      setCopiedId(credId);
      window.setTimeout(() => setCopiedId((cur) => (cur === credId ? "" : cur)), 1800);
    } catch {
      // Ignore if clipboard access is unavailable.
    }
  };

  return (
    <section ref={sectionRef} className="section-block" id="education" aria-labelledby="education-heading">
      <div className="section-heading-row">
        <div>
          <SplitHeading id="education-heading" className="section-title">
            Education &amp; certifications
          </SplitHeading>
          <p className="section-subtitle">
            Academic foundation paired with verifiable Anthropic Education, HCL GUVI, Skill India, Kaggle, and hackathon credentials.
          </p>
        </div>
        <ScrambleMeta text="5 verified links" className="section-meta" />
      </div>

      {/* Summary KPI Strip */}
      <div className="edu-kpi-bar">
        <div className="edu-kpi-item">
          <span className="edu-kpi-num">
            <NumberTicker value={4} />
          </span>
          <span className="edu-kpi-label">Degrees &amp; training programs</span>
        </div>
        <div className="edu-kpi-item">
          <span className="edu-kpi-num">
            <NumberTicker value={5} />
          </span>
          <span className="edu-kpi-label">Directly verifiable certificates</span>
        </div>
        <div className="edu-kpi-item">
          <span className="edu-kpi-num">
            <NumberTicker value={4} />
          </span>
          <span className="edu-kpi-label">Anthropic Education completions</span>
        </div>
        <div className="edu-kpi-item">
          <span className="edu-kpi-num">
            <NumberTicker value={CREDENTIALS.length} />
          </span>
          <span className="edu-kpi-label">Total credentials &amp; milestones</span>
        </div>
      </div>

      {/* Academic & Training Cards */}
      <div className="edu-subhead">
        <GraduationCap size={17} strokeWidth={1.75} aria-hidden="true" />
        <h3>Academic background</h3>
      </div>

      <div className="edu-cards-grid">
        {EDUCATION_ITEMS.map((edu) => (
          <MagicCard
            key={edu.school}
            className={`edu-card ${edu.highlight ? "edu-card-primary" : ""}`}
          >
            <div className="edu-card-top">
              <div className="edu-card-badges">
                <span className="edu-type-pill">{edu.type}</span>
                <span className="edu-score-pill">{edu.score}</span>
              </div>
              <span className="edu-card-date">{edu.date}</span>
            </div>

            <div className="edu-card-body">
              {edu.logo && (
                <span className="edu-card-logo">
                  <img src={edu.logo} alt={edu.logoAlt} width="40" height="40" loading="lazy" />
                </span>
              )}
              <div>
                <h4 className="edu-card-degree">{edu.degree}</h4>
                <p className="edu-card-school">
                  {edu.link ? (
                    <a href={edu.link} target="_blank" rel="noopener noreferrer">
                      {edu.school}
                      <ExternalLink
                        size={11}
                        strokeWidth={1.75}
                        aria-hidden="true"
                        style={{ marginLeft: 5, verticalAlign: "-1px" }}
                      />
                    </a>
                  ) : (
                    edu.school
                  )}
                </p>
              </div>
            </div>

            {edu.note && <p className="edu-card-note">{edu.note}</p>}
          </MagicCard>
        ))}
      </div>

      {/* Verified Certifications & Achievements */}
      <div className="certs-header-row">
        <div className="edu-subhead" style={{ margin: 0 }}>
          <ShieldCheck size={17} strokeWidth={1.75} aria-hidden="true" />
          <h3>Certifications &amp; achievements</h3>
        </div>

        <div className="cert-filter-tabs" role="tablist" aria-label="Filter certifications">
          {FILTERS.map((f) => {
            const isActive = activeFilter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`cert-filter-tab ${isActive ? "active" : ""}`}
                onClick={() => setActiveFilter(f.id)}
              >
                <span>{f.label}</span>
                <span className="cert-filter-count">{f.count}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div ref={gridRef} className="certs-cards-grid" role="tabpanel">
        {visibleCredentials.map((cred) => {
          const isCopied = cred.credentialId && copiedId === cred.credentialId;
          return (
            <MagicCard
              key={cred.id}
              className={`cert-card ${cred.highlight ? "cert-card-featured" : ""}`}
            >
              <div className="cert-card-top">
                <span
                  className={`cert-status-pill status-${cred.status.toLowerCase()}`}
                >
                  <StatusIcon status={cred.status} />
                  <span>{cred.status}</span>
                </span>
                <span className="cert-card-date">{cred.date}</span>
              </div>

              <div className="cert-card-body">
                <h4 className="cert-card-title">{cred.title}</h4>
                <p className="cert-card-issuer">{cred.issuer}</p>
                {cred.detail && <p className="cert-card-detail">{cred.detail}</p>}
              </div>

              {(cred.credentialId || cred.url) && (
                <div className="cert-card-footer">
                  {cred.credentialId ? (
                    <button
                      type="button"
                      className="cert-id-btn"
                      onClick={() => handleCopyId(cred.credentialId)}
                      title="Copy credential ID"
                      aria-label={`Copy credential ID ${cred.credentialId}`}
                    >
                      <span>ID: {cred.credentialId.slice(0, 12)}{cred.credentialId.length > 12 ? "…" : ""}</span>
                      {isCopied ? (
                        <Check size={12} strokeWidth={2.2} aria-hidden="true" />
                      ) : (
                        <Copy size={12} strokeWidth={1.75} aria-hidden="true" />
                      )}
                    </button>
                  ) : (
                    <span className="cert-footer-spacer" />
                  )}

                  {cred.url && (
                    <a
                      href={cred.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cert-verify-link"
                    >
                      <span>{cred.cta}</span>
                      <ExternalLink size={13} strokeWidth={1.75} aria-hidden="true" />
                    </a>
                  )}
                </div>
              )}
            </MagicCard>
          );
        })}
      </div>

      <span
        aria-live="polite"
        style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0,0,0,0)" }}
      >
        {copiedId ? `Copied credential ID ${copiedId}` : ""}
      </span>
    </section>
  );
}

export default Education;
