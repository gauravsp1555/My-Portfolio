import React from 'react';
import {
  Code2,
  Globe,
  BrainCircuit,
  ScanEye,
  BarChart3,
  Wrench,
} from 'lucide-react';
import { SKILL_CATEGORIES } from '@/data/skills.data';
import { PORTFOLIO_CONFIG } from '@/config/portfolio.config';

const ICON_MAP = {
  Code2,
  Globe,
  BrainCircuit,
  ScanEye,
  BarChart3,
  Wrench,
};

function About() {
  const { bio } = PORTFOLIO_CONFIG.profile;

  return (
    <section className="about-section" id="about" aria-label="About and Skills">
      <h2 className="section-header">About Me</h2>
      <div className="about-card">
        <p className="about-text">{bio}</p>

        <div className="skills-wrapper">
          <h3 className="skills-title">Technical Expertise</h3>
          <div className="skills-grid">
            {SKILL_CATEGORIES.map((category) => {
              const IconComponent = ICON_MAP[category.iconName] || Code2;

              return (
                <div key={category.id} className="skill-category-card">
                  <div className="skill-category-header">
                    <div className="skill-icon-wrapper" aria-hidden="true">
                      <IconComponent className="skill-icon" size={20} />
                    </div>
                    <h4 className="skill-category-title">{category.title}</h4>
                  </div>
                  <div className="skills-list">
                    {category.skills.map((skill) => (
                      <span key={skill} className="skill-tag">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
