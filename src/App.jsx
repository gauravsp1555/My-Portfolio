import { useEffect } from "react";
import NavBar from "./components/NavBar";
import Home from "./components/Home";
import About from "./components/About";
import Experience from "./components/Experience";
import Education from "./components/Education";
import Projects from "./components/Projects";
import Resume from "./components/Resume";
import Contact from "./components/Contact";
import Marquee from "./components/magicui/Marquee";
import { ScrollTrigger } from "./lib/gsap";

const CORE_STACK_RAIL = [
  "Python",
  "FastAPI",
  "Django",
  "React",
  "TypeScript",
  "SQL",
  "REST APIs",
  "TensorFlow",
  "PyTorch",
  "Hugging Face",
  "LangChain",
  "OpenCV",
  "Pandas",
  "MySQL",
  "Git",
  "Vite",
];

function App() {
  const currentYear = new Date().getFullYear();

  useEffect(() => {
    let active = true;
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (active) ScrollTrigger.refresh();
      });
    }
    return () => {
      active = false;
    };
  }, []);

  return (
    <>
      <NavBar />
      <main id="main" className="site-main">
        <Home />
        <Marquee items={CORE_STACK_RAIL} label="Core engineering stack" />
        <About />
        <Experience />
        <Education />
        <Projects />
        <Resume />
        <Contact />
        <footer className="site-footer">
          <span>{currentYear} Gaurav Prakash Sapkar · Pune, India</span>
          <div className="footer-links">
            <a href="https://github.com/gauravsp1555" target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            <a href="https://www.linkedin.com/in/gaurav-sapkarofficial" target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
            <a href="/Gaurav_Sapkar_Resume.pdf" download="Gaurav_Sapkar_Resume.pdf">
              Resume
            </a>
          </div>
        </footer>
      </main>
    </>
  );
}

export default App;
