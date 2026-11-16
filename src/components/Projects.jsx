import React, { useState, useMemo, useCallback } from 'react';
import { ExternalLink, Code, Sparkles, LayoutGrid, ChevronLeft, ChevronRight, ArrowDown } from 'lucide-react';
import { PROJECTS } from '@/data/projects.data';
import { Timeline } from '@/components/motion/timeline';
import { PORTFOLIO_PROJECT_EVENTS } from '@/data/timelineEvents';

function Projects() {
  const [viewMode, setViewMode] = useState('carousel'); // 'carousel' | 'grid'
  const [activeProjectId, setActiveProjectId] = useState('product-admin-dashboard');

  const handleTimelineChange = useCallback((id) => {
    setActiveProjectId(id);
  }, []);

  // Navigate prev / next in carousel
  const activeIndex = useMemo(() => {
    const idx = PROJECTS.findIndex((p) => p.id === activeProjectId);
    return idx === -1 ? 0 : idx;
  }, [activeProjectId]);

  const handlePrev = useCallback(() => {
    if (activeIndex > 0) {
      handleTimelineChange(PROJECTS[activeIndex - 1].id);
    }
  }, [activeIndex, handleTimelineChange]);

  const handleNext = useCallback(() => {
    if (activeIndex < PROJECTS.length - 1) {
      handleTimelineChange(PROJECTS[activeIndex + 1].id);
    }
  }, [activeIndex, handleTimelineChange]);

  // Active item info for highlight showcase below the carousel
  const activeProject = useMemo(() => {
    return PROJECTS.find((p) => p.id === activeProjectId) || PROJECTS[0];
  }, [activeProjectId]);

  return (
    <section className="projects-section" id="projects" aria-label="Featured Projects">
      {/* Section Header */}
      <div style={{ textAlign: 'center', width: '100%', marginBottom: '28px' }}>
        <h2 className="section-header">I Make Incredible Projects</h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', margin: '0 auto 20px', maxWidth: '640px', lineHeight: 1.6 }}>
          Explore my open-source software, full stack applications, AI pipelines, and data science systems.
        </p>

        {/* View Mode Switcher: 3D Motion Carousel vs Grid Showcase */}
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            padding: '4px',
            borderRadius: '9999px',
            background: 'var(--card-bg)',
            border: '1px solid var(--card-border)',
            gap: '6px',
            boxShadow: '0 4px 16px rgba(0, 0, 0, 0.05)',
            marginBottom: '8px',
          }}
        >
          <button
            type="button"
            className={`timeline-pill-btn ${viewMode === 'carousel' ? 'active' : ''}`}
            onClick={() => setViewMode('carousel')}
            aria-pressed={viewMode === 'carousel'}
          >
            <Sparkles size={16} />
            <span>3D Interactive Carousel</span>
          </button>
          <button
            type="button"
            className={`timeline-pill-btn ${viewMode === 'grid' ? 'active' : ''}`}
            onClick={() => setViewMode('grid')}
            aria-pressed={viewMode === 'grid'}
          >
            <LayoutGrid size={16} />
            <span>Grid Showcase ({PROJECTS.length})</span>
          </button>
        </div>
      </div>

      {/* VIEW 1: 3D MOTION CAROUSEL / TIMELINE */}
      {viewMode === 'carousel' && (
        <div className="timeline-section-container">
          <div className="timeline-main-wrapper">
            {/* Top Bar: Progress Indicator & Hint */}
            <div className="timeline-top-bar">
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--text-primary)' }}>
                  Project Showcase:
                </span>
                <span style={{
                  fontSize: '0.82rem',
                  fontWeight: 600,
                  padding: '3px 12px',
                  borderRadius: '9999px',
                  background: 'rgba(168, 85, 247, 0.12)',
                  color: 'var(--accent-purple)',
                  border: '1px solid rgba(168, 85, 247, 0.25)',
                }}>
                  {activeIndex + 1} of {PROJECTS.length}
                </span>
              </div>

              <div className="timeline-hint-badge">
                <span>💡 Click cards &bull; Drag to glide &bull; Use Arrow keys (← →)</span>
              </div>
            </div>

            {/* Motion Timeline Component: All Projects One by One Inside Each Card */}
            <div style={{ width: '100%', position: 'relative' }}>
              <Timeline
                events={PORTFOLIO_PROJECT_EVENTS}
                value={activeProjectId}
                onValueChange={handleTimelineChange}
                defaultValue="product-admin-dashboard"
                height={780}
                itemWidth={420}
                aria-label="Projects Timeline"
              />
            </div>

            {/* Bottom Controls: Previous & Next Project Navigation */}
            <div className="timeline-bottom-controls">
              <button
                type="button"
                className="timeline-arrow-btn"
                onClick={handlePrev}
                disabled={activeIndex === 0}
                aria-label="Previous project"
              >
                <ChevronLeft size={16} />
                <span>Previous Project</span>
              </button>

              <span className="timeline-counter-badge">
                {activeIndex + 1} / {PROJECTS.length} &bull; {activeProject?.title}
              </span>

              <button
                type="button"
                className="timeline-arrow-btn"
                onClick={handleNext}
                disabled={activeIndex === PROJECTS.length - 1}
                aria-label="Next project"
              >
                <span>Next Project</span>
                <ChevronRight size={16} />
              </button>
            </div>
          </div>

          {/* Active Project Highlight Banner */}
          {activeProject && (
            <div className="timeline-active-showcase">
              <div className="timeline-active-header">
                <div>
                  <h3 className="timeline-active-title">{activeProject.title}</h3>
                  <span style={{ fontSize: '0.85rem', color: 'var(--accent-purple)', fontWeight: 600 }}>
                    {activeProject.categoryLabel}
                  </span>
                </div>
                <span className="timeline-active-date">
                  {activeProject.date}
                </span>
              </div>

              <p className="timeline-active-desc">
                {activeProject.description}
              </p>

              {/* Highlights in banner */}
              {activeProject.highlights && activeProject.highlights.length > 0 && (
                <div style={{
                  padding: '10px 14px',
                  borderRadius: '12px',
                  background: 'rgba(100, 116, 139, 0.08)',
                  border: '1px solid var(--card-border)',
                  marginBottom: '16px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '4px'
                }}>
                  <span style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-muted)' }}>
                    Core Highlights:
                  </span>
                  {activeProject.highlights.map((h, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <span style={{ color: 'var(--accent-cyan)', fontWeight: 700 }}>•</span>
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              )}

              <div className="timeline-active-footer">
                <div className="timeline-active-tags">
                  {activeProject.tags && activeProject.tags.map((tag) => (
                    <span className="timeline-active-tag" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="timeline-active-actions">
                  {activeProject.githubUrl && (
                    <a
                      href={activeProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="timeline-action-btn timeline-action-secondary"
                    >
                      <Code size={16} />
                      <span>Source Code</span>
                    </a>
                  )}

                  {activeProject.liveUrl && (
                    <a
                      href={activeProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="timeline-action-btn timeline-action-primary"
                    >
                      <ExternalLink size={16} />
                      <span>{activeProject.liveUrl !== activeProject.githubUrl ? 'Live Demo' : 'View Project'}</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Quick link to switch to Grid */}
          <div style={{ marginTop: '24px', textAlign: 'center' }}>
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '9px 20px',
                borderRadius: '9999px',
                background: 'var(--card-bg)',
                border: '1px solid var(--card-border)',
                color: 'var(--text-secondary)',
                fontSize: '0.88rem',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = 'var(--text-primary)';
                e.currentTarget.style.borderColor = 'var(--accent-purple)';
                e.currentTarget.style.transform = 'translateY(-1px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = 'var(--text-secondary)';
                e.currentTarget.style.borderColor = 'var(--card-border)';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              <LayoutGrid size={15} />
              <span>Explore all {PROJECTS.length} projects in Grid Showcase</span>
              <ArrowDown size={14} />
            </button>
          </div>
        </div>
      )}

      {/* VIEW 2: FULL GRID SHOWCASE */}
      {viewMode === 'grid' && (
        <div>
          <div className="projects-grid">
            {PROJECTS.map((project) => {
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
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
                      <span style={{
                        fontSize: '0.72rem',
                        fontWeight: 600,
                        padding: '2px 8px',
                        borderRadius: '9999px',
                        background: 'rgba(168, 85, 247, 0.12)',
                        color: 'var(--accent-purple)',
                        border: '1px solid rgba(168, 85, 247, 0.25)',
                      }}>
                        {project.categoryLabel}
                      </span>
                      <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: 500 }}>
                        {project.date}
                      </span>
                    </div>

                    <h3 className="project-title">{project.title}</h3>
                    <p className="project-description">{project.description}</p>

                    {/* Key Highlights */}
                    {project.highlights && (
                      <div style={{
                        padding: '8px 10px',
                        borderRadius: '8px',
                        background: 'rgba(100, 116, 139, 0.06)',
                        border: '1px solid var(--card-border)',
                        margin: '10px 0 14px',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '3px'
                      }}>
                        {project.highlights.map((h, i) => (
                          <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '6px', fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                            <span style={{ color: 'var(--accent-cyan)', fontWeight: 700 }}>•</span>
                            <span>{h}</span>
                          </div>
                        ))}
                      </div>
                    )}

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

          {/* Quick link back to Carousel */}
          <div style={{ marginTop: '36px', textAlign: 'center' }}>
            <button
              type="button"
              onClick={() => setViewMode('carousel')}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '10px 24px',
                borderRadius: '9999px',
                background: 'linear-gradient(135deg, var(--accent-purple), var(--accent-cyan))',
                color: '#ffffff',
                border: 'none',
                fontSize: '0.9rem',
                fontWeight: 600,
                cursor: 'pointer',
                boxShadow: '0 4px 14px rgba(168, 85, 247, 0.3)',
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-1px)';
                e.currentTarget.style.boxShadow = '0 6px 18px rgba(168, 85, 247, 0.45)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 4px 14px rgba(168, 85, 247, 0.3)';
              }}
            >
              <Sparkles size={16} />
              <span>Back to 3D Interactive Carousel</span>
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

export default Projects;
