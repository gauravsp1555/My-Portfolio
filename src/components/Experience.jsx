import React from 'react';
import { Briefcase, Clock, MapPin, ExternalLink } from 'lucide-react';
import RevealCard from '@/components/common/RevealCard';
import { EXPERIENCES } from '@/data/experience.data';

/**
 * Renders the appropriate logo icon for an experience record.
 */
const renderCompanyLogo = (exp) => {
  if (exp.logoType === 'image' && exp.logoImage) {
    return (
      <img
        src={exp.logoImage}
        alt={`${exp.company} Logo`}
        className="company-logo-svg"
        loading="lazy"
        decoding="async"
        style={{ objectFit: 'contain', width: '100%', height: '100%', borderRadius: '50%' }}
      />
    );
  }

  if (exp.logoType === 'techtech-svg') {
    return (
      <svg className="company-logo-svg" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="5" y="5" width="90" height="90" rx="20" fill="#3b82f6" fillOpacity="0.1" stroke="#3b82f6" strokeWidth="4" />
        <path d="M30 35H70M50 35V75" stroke="#3b82f6" strokeWidth="8" strokeLinecap="round" />
        <path d="M40 45H60M50 45V65" stroke="#60a5fa" strokeWidth="4" strokeLinecap="round" />
      </svg>
    );
  }

  return <span>{exp.company.substring(0, 2)}</span>;
};

function Experience() {
  return (
    <section className="experience-section" id="experience" aria-label="Work Experience and Internships">
      <div className="experience-header-wrapper">
        <h2 className="experience-section-header">Work Experience</h2>
        <p className="experience-section-subtitle">
          My professional journey and internships in software development, AI/ML, and tech support
        </p>
      </div>

      <div className="experience-timeline-container">
        <div className="timeline-line" aria-hidden="true" />

        {EXPERIENCES.map((exp) => (
          <div className="timeline-item" key={exp.id}>
            {/* Timeline node marker */}
            <div className="timeline-node" aria-hidden="true">
              <div className="node-glow" />
              <Briefcase className="exp-icon" size={24} />
            </div>

            {/* Timeline content card wrapped in RevealCard */}
            <RevealCard>
              <div className="experience-card">
                <div className="card-top-accent" aria-hidden="true" />

                {/* Company Logo and Header Info */}
                <div className="exp-card-header">
                  <div className="exp-header-left">
                    <div className={`exp-company-logo-wrapper ${!exp.logoImage && exp.logoType !== 'techtech-svg' ? 'no-logo' : ''}`}>
                      {renderCompanyLogo(exp)}
                    </div>

                    <div className="exp-title-group">
                      <h3 className="exp-role">
                        <span className="meta-emoji" role="img" aria-label="developer">👨‍💻</span> {exp.role}
                      </h3>
                      <h4 className="exp-company">
                        {exp.companyFull}
                        <span className="exp-type-badge">{exp.type}</span>
                      </h4>
                    </div>
                  </div>

                  <div className="exp-meta-group">
                    <div className="exp-meta-item">
                      <Clock size={15} style={{ marginRight: '4px', verticalAlign: 'middle' }} />
                      <span>{exp.duration} <span className="duration-pill">{exp.durationDetail}</span></span>
                    </div>
                    <div className="exp-meta-item">
                      <MapPin size={15} style={{ marginRight: '4px', verticalAlign: 'middle' }} />
                      <span>{exp.location}</span>
                    </div>
                  </div>
                </div>

                {/* Card Body */}
                <div className="exp-card-body">
                  {exp.description && <p className="exp-desc">{exp.description}</p>}

                  {exp.descriptionList && (
                    <ul className="exp-desc-list">
                      {exp.descriptionList.map((bullet, bIdx) => (
                        <li key={bIdx}>{bullet}</li>
                      ))}
                    </ul>
                  )}

                  {/* Skills Tags */}
                  {exp.skills && (
                    <div className="exp-skills-tags">
                      {exp.skills.map((skill) => (
                        <span className="exp-skill-tag" key={skill}>{skill}</span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Clickable Company Website Link */}
                {exp.link && (
                  <div className="exp-card-footer">
                    <a
                      href={exp.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="exp-company-link"
                      aria-label={`Visit ${exp.company} website`}
                    >
                      <span>Visit Company Website</span>
                      <ExternalLink size={14} className="link-arrow-svg" />
                    </a>
                  </div>
                )}
              </div>
            </RevealCard>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Experience;
