import React, { useState, useMemo } from 'react';
import { ExternalLink, Code } from 'lucide-react';
import { PROJECTS } from '@/data/projects.data';

const CATEGORIES = [
  { id: 'all', label: 'All Projects' },
  { id: 'web', label: 'Web & Full Stack' },
  { id: 'ai', label: 'AI & Machine Learning' },
  { id: 'data', label: 'Data Science & SQL' },
];

function Projects() {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'all') return PROJECTS;
    return PROJECTS.filter((proj) => proj.category === activeCategory);
  }, [activeCategory]);

  return (
    <section className="projects-section" id="projects" aria-label="Featured Projects">
      <div style={{ textAlign: 'center', width: '100%', marginBottom: '20px' }}>
        <h2 className="section-header">I Make Incredible Projects</h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', margin: '0 auto 30px', maxWidth: '600px' }}>
          Explore my open-source software, full stack applications, and data science notebooks on GitHub.
        </p>

        {/* Category Filters */}
        <div
          className="projects-filter-bar"
          role="tablist"
          aria-label="Filter projects by category"
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: '10px',
            margin: '0 auto 10px',
          }}
        >
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`project-filter-btn ${isActive ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat.id)}
                style={{
                  padding: '8px 18px',
                  borderRadius: '9999px',
                  border: isActive ? '1px solid var(--accent-purple)' : '1px solid var(--card-border)',
                  background: isActive ? 'linear-gradient(135deg, var(--accent-purple), var(--accent-cyan))' : 'var(--card-bg)',
                  color: isActive ? '#ffffff' : 'var(--text-secondary)',
                  fontWeight: 600,
                  fontSize: '0.9rem',
                  cursor: 'pointer',
                  transition: 'all 0.25s ease',
                  boxShadow: isActive ? '0 4px 14px rgba(168, 85, 247, 0.3)' : 'none',
                }}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="projects-grid">
        {filteredProjects.map((project) => {
          const hasDifferentLiveUrl =
            project.liveUrl &&
            project.liveUrl !== project.githubUrl &&
            !project.liveUrl.includes('github.com');

          return (
            <div className="project-card" key={project.id}>
              <div className="project-image-container">
                <img
                  src={project.image}
                  alt={project.title}
                  className="project-image"
                  loading="lazy"
                  decoding="async"
                />
                <div className="project-overlay">
                  <a
                    href={project.liveUrl || project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link-btn"
                    aria-label={`View ${project.title}`}
                  >
                    <ExternalLink size={20} />
                    <span>{hasDifferentLiveUrl ? 'Live Preview' : 'View Project'}</span>
                  </a>
                </div>
              </div>

              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <div className="project-tags">
                  {project.tags.map((tag) => (
                    <span className="project-tag" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="project-links">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-github-link"
                    aria-label={`View source code of ${project.title} on GitHub`}
                  >
                    <Code size={18} />
                    <span>Source Code</span>
                  </a>

                  {hasDifferentLiveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-github-link"
                      style={{ color: 'var(--accent-cyan)', marginLeft: 'auto' }}
                      aria-label={`Open live demo of ${project.title}`}
                    >
                      <ExternalLink size={16} />
                      <span>Live App</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default Projects;
