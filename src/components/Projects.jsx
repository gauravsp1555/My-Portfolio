import { useState, useRef } from "react";
import { ArrowUpRight, Check, Code2 } from "lucide-react";
import MagicCard from "./magicui/MagicCard";
import NumberTicker from "./magicui/NumberTicker";
import PunePGShowcase from "./PunePGShowcase";
import SplitHeading from "./motion/SplitHeading";
import { gsap, useGSAP } from "../lib/gsap";

const SKILL_MATCH_DATA = [
  { skill: "Python", score: 96, tone: "strong" },
  { skill: "FastAPI", score: 90, tone: "strong" },
  { skill: "SQL", score: 84, tone: "neutral" },
  { skill: "React", score: 78, tone: "neutral" },
  { skill: "Docker", score: 42, tone: "gap" },
];

const INITIAL_TASKS = [
  { id: 1, label: "Wire FastAPI healthcheck endpoint", priority: "High", done: true },
  { id: 2, label: "Add keyboard shortcuts for task creation", priority: "Med", done: false },
  { id: 3, label: "Export task list as JSON backup", priority: "Low", done: false },
];

const NEWS_SAMPLES = {
  Tech: {
    duration: "01:42",
    headline: "Local inference APIs expand browser capabilities",
    summary:
      "Lightweight on-device language models reduce round-trip latency for drafting, tagging, and offline summarization workflows.",
    bars: [22, 48, 66, 40, 82, 90, 58, 72, 44, 62, 85, 50, 34, 60, 42, 26],
    litCount: 9,
  },
  AI: {
    duration: "02:15",
    headline: "Structured JSON parsing streamlines document pipelines",
    summary:
      "Schema-constrained model outputs help backend services validate extracted skills and career recommendations reliably.",
    bars: [30, 55, 42, 76, 88, 62, 46, 70, 92, 54, 40, 68, 52, 36, 48, 24],
    litCount: 7,
  },
  Dev: {
    duration: "01:18",
    headline: "React & Vite builds prioritize smaller client bundles",
    summary:
      "Replacing heavy decorative scripts with semantic CSS cuts initial load times and improves Core Web Vitals on mobile.",
    bars: [18, 38, 70, 84, 52, 64, 78, 46, 36, 72, 88, 62, 44, 54, 30, 20],
    litCount: 11,
  },
};

function ResumeAnalyzerPreview() {
  const barsRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".analyzer-bar-fill", {
          scaleX: 0,
          transformOrigin: "left center",
          duration: 0.65,
          stagger: 0.05,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: barsRef.current,
            start: "top 92%",
            once: true,
          },
        });
      });
    },
    { scope: barsRef }
  );

  return (
    <div className="preview-window" role="img" aria-label="Sample output of the AI Resume Analyzer showing an 85% role match and skill gap chart">
      <div className="preview-topbar">
        <div className="preview-dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <span>resume-analyzer / report.json</span>
      </div>
      <div className="preview-content">
        <div className="analyzer-header">
          <div>
            <div className="analyzer-role">Python Full Stack Developer</div>
            <div className="analyzer-file">Gaurav_Sapkar_Resume.pdf</div>
          </div>
          <div className="analyzer-score-box">
            <NumberTicker value={85} suffix="%" className="analyzer-score" />
            <span className="analyzer-score-label">Role match</span>
          </div>
        </div>

        <div ref={barsRef} className="analyzer-bars">
          {SKILL_MATCH_DATA.map(({ skill, score, tone }) => (
            <div className="analyzer-bar-row" key={skill}>
              <span className="analyzer-bar-name">{skill}</span>
              <div className="analyzer-bar-track">
                <div
                  className={`analyzer-bar-fill ${tone}`}
                  style={{ width: `${score}%` }}
                />
              </div>
              <span className="analyzer-bar-pct">{score}%</span>
            </div>
          ))}
        </div>

        <div className="analyzer-tip">
          <span>Top gap: Containerization with Docker</span>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", color: "var(--accent)" }}>
            Roadmap ready
          </span>
        </div>
      </div>
    </div>
  );
}

function TaskMasterPreview() {
  const [tasks, setTasks] = useState(INITIAL_TASKS);

  const toggleTask = (id) => {
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, done: !task.done } : task))
    );
  };

  const completedCount = tasks.filter((t) => t.done).length;

  return (
    <div className="preview-window">
      <div className="preview-topbar">
        <div className="preview-dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <span>taskmaster — interactive preview</span>
      </div>
      <div className="preview-content">
        <div className="todo-preview-header">
          <span>Active sprint</span>
          <span>
            {completedCount}/{tasks.length} completed
          </span>
        </div>
        <div className="todo-list">
          {tasks.map((task) => (
            <button
              type="button"
              key={task.id}
              className={`todo-row ${task.done ? "done" : ""}`}
              onClick={() => toggleTask(task.id)}
              aria-pressed={task.done}
            >
              <span className="todo-check" aria-hidden="true">
                {task.done && <Check size={11} strokeWidth={2.5} />}
              </span>
              <span className="todo-label">{task.label}</span>
              <span className="todo-prio">{task.priority}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function NewsAnchorPreview() {
  const categories = Object.keys(NEWS_SAMPLES);
  const [category, setCategory] = useState("Tech");
  const sample = NEWS_SAMPLES[category];

  return (
    <div className="preview-window">
      <div className="preview-topbar">
        <div className="preview-dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <span>ai-news-anchor / script</span>
      </div>
      <div className="preview-content">
        <div className="news-tabs" role="tablist" aria-label="News briefing categories">
          {categories.map((item) => (
            <button
              type="button"
              key={item}
              role="tab"
              aria-selected={category === item}
              className={`news-tab ${category === item ? "active" : ""}`}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="news-script-box" aria-live="polite">
          <span className="news-script-meta">{sample.headline}</span>
          {sample.summary}
        </div>

        <div className="news-wave-row" aria-hidden="true">
          <div className="news-wave-bars">
            {sample.bars.map((height, idx) => (
              <span
                key={idx}
                className={idx < sample.litCount ? "lit" : ""}
                style={{ height: `${height}%` }}
              />
            ))}
          </div>
          <span className="news-duration">{sample.duration}</span>
        </div>
      </div>
    </div>
  );
}

function Projects() {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".project-card", {
          y: 16,
          opacity: 0,
          duration: 0.45,
          stagger: 0.07,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: ".projects-layout",
            start: "top 92%",
            once: true,
          },
        });
      });
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} className="section-block" id="projects" aria-labelledby="projects-heading">
      <div className="section-heading-row">
        <div>
          <SplitHeading id="projects-heading" className="section-title">
            Selected projects
          </SplitHeading>
          <p className="section-subtitle">
            Full-stack and AI engineering projects built with Python, FastAPI, React, and modern LLM APIs. Previews are interactive and rendered in code.
          </p>
        </div>
        <a
          href="https://github.com/gauravsp1555"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-quiet"
        >
          More on GitHub
          <ArrowUpRight size={15} strokeWidth={1.75} aria-hidden="true" />
        </a>
      </div>

      <PunePGShowcase />

      <div className="projects-layout">
        {/* Featured web/AI project — wide asymmetric showcase */}
        <MagicCard className="project-card featured">
          <div className="project-preview-slot">
            <ResumeAnalyzerPreview />
          </div>
          <div className="project-body">
            <div className="project-meta-top">
              <span className="project-featured-tag">Featured</span>
              <span>2026</span>
            </div>
            <h3 className="project-title">AI Resume Analyzer</h3>
            <p className="project-desc">
              Backend service that parses PDF resumes into structured JSON, evaluates
              role alignment with fuzzy skill matching and Gemini fallback, and returns
              skill-gap charts and learning suggestions for frontend clients.
            </p>
            <ul className="project-highlights">
              <li>Structured JSON parsing powered by Gemini Flash and PyMuPDF</li>
              <li>Role-based skill gap scoring with Matplotlib chart generation</li>
              <li>Actionable roadmap feedback highlighting missing keywords</li>
            </ul>
            <div className="project-stack">
              <span className="project-stack-item">Python</span>
              <span className="project-stack-item">FastAPI</span>
              <span className="project-stack-item">Gemini 2.5</span>
              <span className="project-stack-item">PyMuPDF</span>
              <span className="project-stack-item">Matplotlib</span>
            </div>
            <div className="project-footer">
              <a
                href="https://github.com/gauravsp1555/AI_RESUME_ANALYZER-"
                target="_blank"
                rel="noopener noreferrer"
                className="project-link"
              >
                <Code2 size={16} strokeWidth={1.75} aria-hidden="true" />
                <span>Source code</span>
                <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />
              </a>
            </div>
          </div>
        </MagicCard>

        {/* Secondary project 1 */}
        <MagicCard className="project-card">
          <div className="project-preview-slot">
            <TaskMasterPreview />
          </div>
          <div className="project-body">
            <div className="project-meta-top">
              <span>Web app</span>
              <span>2026</span>
            </div>
            <h3 className="project-title">TaskMaster — To-Do App</h3>
            <p className="project-desc">
              Task planning web app built with React and Hooks featuring priority
              tracking, theme support, and clean state management. Try checking off a
              task above.
            </p>
            <div className="project-stack">
              <span className="project-stack-item">React</span>
              <span className="project-stack-item">Hooks</span>
              <span className="project-stack-item">Vite</span>
              <span className="project-stack-item">CSS</span>
            </div>
            <div className="project-footer">
              <a
                href="https://github.com/gauravsp1555/React-Todo-App"
                target="_blank"
                rel="noopener noreferrer"
                className="project-link"
              >
                <Code2 size={16} strokeWidth={1.75} aria-hidden="true" />
                <span>Source code</span>
                <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />
              </a>
            </div>
          </div>
        </MagicCard>

        {/* Secondary project 2 */}
        <MagicCard className="project-card">
          <div className="project-preview-slot">
            <NewsAnchorPreview />
          </div>
          <div className="project-body">
            <div className="project-meta-top">
              <span>AI pipeline</span>
              <span>2025</span>
            </div>
            <h3 className="project-title">AI News Anchor</h3>
            <p className="project-desc">
              Personalized news briefing pipeline combining transformer-based
              classification and LLM summarization with text-to-speech playback across
              categories. Switch topics in the preview above.
            </p>
            <div className="project-stack">
              <span className="project-stack-item">Python</span>
              <span className="project-stack-item">Hugging Face</span>
              <span className="project-stack-item">TensorFlow</span>
              <span className="project-stack-item">FastAPI</span>
            </div>
            <div className="project-footer">
              <a
                href="https://github.com/gauravsp1555/AI_New_Anchor"
                target="_blank"
                rel="noopener noreferrer"
                className="project-link"
              >
                <Code2 size={16} strokeWidth={1.75} aria-hidden="true" />
                <span>Source code</span>
                <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />
              </a>
            </div>
          </div>
        </MagicCard>
      </div>
    </section>
  );
}

export default Projects;
