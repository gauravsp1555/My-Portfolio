import { useRef } from "react";
import {
  Code2,
  Globe,
  BrainCircuit,
  ScanEye,
  BarChart3,
  Wrench,
} from "lucide-react";
import badgeFront from "../assets/lanyard-badge-front.webp";
import badgeBack from "../assets/lanyard-badge-back.webp";
import badgeStrap from "../assets/lanyard-strap.png";
import Lanyard from "./reactbits/Lanyard";
import { gsap, useGSAP } from "../lib/gsap";
import SplitHeading from "./motion/SplitHeading";
import ScrambleMeta from "./motion/ScrambleMeta";
import { useThemeMode } from "../lib/useTheme";

const SKILL_CATEGORIES = [
  {
    title: "Languages",
    icon: Code2,
    skills: ["Python", "SQL", "JavaScript", "TypeScript"],
  },
  {
    title: "Web & full stack",
    icon: Globe,
    skills: ["Django", "FastAPI", "Flask", "REST APIs", "React", "HTML", "CSS", "Vite", "MUI"],
  },
  {
    title: "ML, DL & AI",
    icon: BrainCircuit,
    skills: ["Scikit-learn", "TensorFlow", "PyTorch", "NLP", "Hugging Face", "LangChain", "RAG", "Gemini & OpenAI APIs"],
  },
  {
    title: "Computer vision",
    icon: ScanEye,
    skills: ["OpenCV", "YOLOv8", "Object detection", "OCR"],
  },
  {
    title: "Data & analytics",
    icon: BarChart3,
    skills: ["Pandas", "NumPy", "Matplotlib", "Seaborn", "EDA", "Feature engineering"],
  },
  {
    title: "Tools & platforms",
    icon: Wrench,
    skills: ["Git", "GitHub", "MySQL", "Jupyter", "VS Code", "Linux", "Agile"],
  },
];

function About() {
  const sectionRef = useRef(null);
  const themeMode = useThemeMode();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".about-bio", {
          y: 14,
          opacity: 0,
          duration: 0.45,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: ".about-grid",
            start: "top 92%",
            once: true,
          },
        });

        gsap.from(".skill-row", {
          y: 12,
          opacity: 0,
          duration: 0.38,
          stagger: 0.04,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: ".skills-table",
            start: "top 92%",
            once: true,
          },
        });
      });
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} className="section-block" id="about" aria-labelledby="about-heading">
      <div className="section-heading-row">
        <div>
          <SplitHeading id="about-heading" className="section-title">
            About &amp; technical stack
          </SplitHeading>
          <p className="section-subtitle">
            End-to-end engineering across Python backends, React frontends, and practical machine learning workflows.
          </p>
        </div>
        <ScrambleMeta text="6 skill domains" className="section-meta" />
      </div>

      <div className="about-grid about-top-grid">
        <div className="about-bio">
          <p>
            I am a final-year B.Tech Computer Engineering student focused on building
            clear, reliable web applications and applied AI tools. Most of my work
            sits between Python API development (Django, FastAPI, Flask) and modern
            React interfaces.
          </p>
          <p>
            Through internships in application support, full-stack development, and
            AI/ML pipelines, I have worked on testing, debugging, data preprocessing,
            and shipping features with structured reporting and clean Git workflows.
          </p>

          <ul className="about-facts">
            <li className="about-fact-row">
              <span className="about-fact-label">Degree</span>
              <span className="about-fact-value">B.Tech Computer Eng. (2026)</span>
            </li>
            <li className="about-fact-row">
              <span className="about-fact-label">Internships</span>
              <span className="about-fact-value">4 roles (2022–2026)</span>
            </li>
            <li className="about-fact-row">
              <span className="about-fact-label">Location</span>
              <span className="about-fact-value">Pune, Maharashtra</span>
            </li>
          </ul>
        </div>

        <div className="about-lanyard-col">
          <div
            className="lanyard-stage"
            role="img"
            aria-label="Interactive 3D developer pass for Gaurav Prakash Sapkar. Drag to swing or click to flip for contact details."
          >
            <div className="lanyard-rail" aria-hidden="true">
              <span className="lanyard-rail-pin" />
            </div>
            <Lanyard
              frontImage={badgeFront}
              backImage={badgeBack}
              strapImage={badgeStrap}
              cardColor="#0F1316"
              orientation="portrait"
              finish="glossy"
              cornerRadius={0.26}
              size={0.62}
              anchor="center"
              strapLength={0.42}
              strapWidth={0.82}
              metal={themeMode === "dark" ? "silver" : "graphite"}
              gravity={1}
              damping={0.5}
              elasticity={0.5}
              breeze={0.35}
              interactive={true}
              intro={true}
            />
          </div>
          <p className="lanyard-hint">Drag to swing · Click badge to flip for details</p>
        </div>
      </div>

      <div className="skills-table skills-table-grid" role="list" aria-label="Technical skills by category">
        {SKILL_CATEGORIES.map(({ title, icon: Icon, skills }) => (
          <div className="skill-row" role="listitem" key={title}>
            <div className="skill-row-label">
              <Icon size={16} strokeWidth={1.75} className="skill-row-icon" aria-hidden="true" />
              <span>{title}</span>
            </div>
            <div className="skill-row-items">
              {skills.map((skill) => (
                <span key={skill} className="skill-chip">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default About;
