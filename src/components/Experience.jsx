import { useRef } from "react";
import { MapPin, ExternalLink } from "lucide-react";
import sureTrustImg from "../assets/sure.jpg";
import tekPyramidsImg from "../assets/tekpyramids.png";
import { gsap, useGSAP } from "../lib/gsap";
import SplitHeading from "./motion/SplitHeading";
import ScrambleMeta from "./motion/ScrambleMeta";

const EXPERIENCES = [
  {
    company: "Tech Tech",
    role: "Application Intern",
    date: "Jun 2025 – Dec 2026",
    location: "India · On-site",
    link: "https://www.techtech.in/",
    monogram: "TT",
    bullets: [
      "Assist in developing responsive web applications using React JS.",
      "Support mobile app development using React Native.",
      "Work closely with the development team to implement UI/UX designs.",
      "Write clean, efficient, and reusable code.",
      "Debug and troubleshoot application issues.",
      "Participate in code reviews and team meetings.",
      "Stay updated with the latest industry trends and technologies.",
    ],
    skills: ["React JS", "React Native", "UI/UX", "Responsive Design", "Debugging", "Code Review"],
  },
  {
    company: "Tek Pyramids Inc",
    companyDetail: "Full-time",
    role: "Junior Frontend Developer Trainee",
    date: "Feb 2026 – Jul 2026 · 6 mos",
    location: "Pune District, Maharashtra, India · On-site",
    logo: tekPyramidsImg,
    logoAlt: "Tek Pyramids Inc logo",
    description:
      "Full-time Junior Frontend Developer Trainee role focused on web application development in Pune.",
    skills: ["Web Application Development", "Frontend Development", "React JS", "JavaScript", "HTML", "CSS"],
  },
  {
    company: "SURE Trust",
    role: "Artificial Intelligence & Machine Learning Intern",
    date: "Nov 2025 – Apr 2026",
    location: "India · Remote",
    link: "https://www.suretrustforruralyouth.com/",
    logo: sureTrustImg,
    logoAlt: "SURE Trust logo",
    description:
      "Worked on Python programming, exploratory data analysis, machine learning workflows, and structured project tracking.",
    skills: ["Python", "Machine learning", "EDA", "NumPy", "Pandas", "Scikit-learn"],
  },
  {
    company: "NIK Enterprises Limited",
    role: "Junior Frontend Developer",
    date: "Aug 2022 – Oct 2022",
    location: "Jalgaon, Maharashtra · On-site",
    monogram: "NE",
    description:
      "Built a Result Management System using HTML, CSS, JavaScript, PHP, and MySQL.",
    skills: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
  },
];

function Experience() {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".ledger-row", {
          y: 14,
          opacity: 0,
          duration: 0.42,
          stagger: 0.055,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: ".ledger-list",
            start: "top 92%",
            once: true,
          },
        });
      });
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} className="section-block" id="experience" aria-labelledby="experience-heading">
      <div className="section-heading-row">
        <div>
          <SplitHeading id="experience-heading" className="section-title">
            Experience
          </SplitHeading>
          <p className="section-subtitle">
            Internships spanning application engineering, full-stack development, AI/ML, and frontend delivery.
          </p>
        </div>
        <ScrambleMeta text="2022 – 2026" className="section-meta" />
      </div>

      <div className="ledger-list">
        {EXPERIENCES.map((exp) => (
          <article className="ledger-row" key={`${exp.company}-${exp.date}`}>
            <div className="ledger-date-col">
              <span className="ledger-date">{exp.date}</span>
              <span className="ledger-location">
                <MapPin size={14} strokeWidth={1.75} aria-hidden="true" />
                <span>{exp.location}</span>
              </span>
              {exp.status && <span className="ledger-status">{exp.status}</span>}
            </div>

            <div className="ledger-body-col">
              <div className="ledger-header">
                <div className="ledger-title-group">
                  <div className="company-mark" aria-hidden={!exp.logo}>
                    {exp.logo ? (
                      <img src={exp.logo} alt={exp.logoAlt} width="44" height="44" loading="lazy" />
                    ) : (
                      exp.monogram
                    )}
                  </div>
                  <div>
                    <h3 className="ledger-role">{exp.role}</h3>
                    <div className="ledger-company">
                      {exp.link ? (
                        <a href={exp.link} target="_blank" rel="noopener noreferrer">
                          {exp.company}
                          <ExternalLink
                            size={12}
                            strokeWidth={1.75}
                            aria-hidden="true"
                            style={{ marginLeft: 5, verticalAlign: "-1px" }}
                          />
                        </a>
                      ) : (
                        exp.company
                      )}
                      {exp.companyDetail ? ` · ${exp.companyDetail}` : ""}
                    </div>
                  </div>
                </div>
              </div>

              {exp.description && <p className="ledger-desc">{exp.description}</p>}

              {exp.bullets && (
                <ul className="ledger-bullets">
                  {exp.bullets.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}

              <div className="ledger-tags">
                {exp.skills.map((skill) => (
                  <span className="ledger-tag" key={skill}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Experience;
