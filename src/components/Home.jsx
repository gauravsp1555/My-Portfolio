import React from 'react';
import gauravImg from '@/assets/gaurav.webp';
import { PORTFOLIO_CONFIG } from '@/config/portfolio.config';

function Home() {
  const { headline, badgeText, title, shortName } = PORTFOLIO_CONFIG.profile;

  return (
    <section className="hero-section" id="home" aria-label="Hero Introduction">
      <div className="bg-glow-orb" aria-hidden="true" />

      <div className="hero-grid">
        <div className="hero-content">
          <div className="hero-badge">{badgeText}</div>
          <h1 className="hero-heading">{headline}</h1>
          <p className="hero-desc">{title}</p>
          <div className="hero-cta">
            <a href="#projects" className="btn-primary">
              View My Work
            </a>
            <a href="#resume" className="btn-secondary" style={{ borderColor: 'var(--accent-purple)' }}>
              Tailored Resumes
            </a>
            <a href="#contact" className="btn-secondary">
              Let's Connect
            </a>
          </div>
        </div>

        <div className="hero-image-wrapper">
          <div className="hero-image-glow" aria-hidden="true" />
          <div className="hero-image-frame">
            <img
              src={gauravImg}
              alt={`${shortName} - Profile`}
              className="hero-avatar"
              loading="eager"
              decoding="async"
              width="320"
              height="320"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Home;
