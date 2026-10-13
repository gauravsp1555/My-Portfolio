import React from 'react';
import { ThemeProvider } from '@/context/ThemeContext';
import NavBar from '@/components/NavBar';
import Home from '@/components/Home';
import About from '@/components/About';
import Experience from '@/components/Experience';
import Projects from '@/components/Projects';
import ResumeHub from '@/components/ResumeHub';
import Contact from '@/components/Contact';
import MouseTrail from '@/components/MouseTrail';
import WebGLBackground from '@/components/WebGLBackground';

function App() {
  return (
    <ThemeProvider>
      <WebGLBackground />
      <div className="portfolio-container">
        <NavBar />
        <MouseTrail />
        <Home />
        <About />
        <Experience />
        <Projects />
        <ResumeHub />
        <Contact />
      </div>
    </ThemeProvider>
  );
}

export default App;
