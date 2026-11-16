import React, { useState } from 'react';
import {
  FileDown,
  Eye,
  EyeOff,
  Globe,
  BrainCircuit,
  BarChart3,
  FileText,
  Sparkles,
  ExternalLink,
  CheckCircle2,
  X,
  Printer,
  Download,
  Lock,
  Unlock,
  KeyRound,
  ShieldCheck,
  AlertCircle,
} from 'lucide-react';
import { RESUME_TRACKS, RESUME_COMMON_INFO } from '@/data/resumes.data';
import { trackCvDownload } from '@/services/analyticsService';
import './ResumeHub.css';

const ICON_MAP = {
  Globe,
  BrainCircuit,
  BarChart3,
  FileText,
};

// Irreversible SHA-256 cryptographic hash of the access password.
// The plain-text password is NOT stored in the code or the browser bundle.
const RESUME_ACCESS_HASH = '781ee60e3f85b55ac0e5b389f8273dd8bce6ff0f6019570459a7f9a3feaccefa';
const STORAGE_KEY = 'targeted_resumes_auth_unlocked';

async function computeHash(text) {
  const encoder = new TextEncoder();
  const data = encoder.encode(text);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map((b) => b.toString(16).padStart(2, '0')).join('');
}

export default function ResumeHub() {
  const [isUnlocked, setIsUnlocked] = useState(() => {
    if (typeof window === 'undefined') return false;
    try {
      return sessionStorage.getItem(STORAGE_KEY) === 'true';
    } catch {
      return false;
    }
  });

  const [passwordInput, setPasswordInput] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [isShaking, setIsShaking] = useState(false);

  const [activeTrackId, setActiveTrackId] = useState('web');
  const [previewTrack, setPreviewTrack] = useState(null);

  const activeTrack =
    RESUME_TRACKS.find((t) => t.id === activeTrackId) || RESUME_TRACKS[0];

  const handleUnlock = async (e) => {
    if (e) e.preventDefault();
    if (!passwordInput.trim()) {
      setErrorMsg('Please enter the password.');
      setIsShaking(true);
      setTimeout(() => setIsShaking(false), 600);
      return;
    }

    try {
      const inputHash = await computeHash(passwordInput.trim());
      if (inputHash === RESUME_ACCESS_HASH) {
        setIsUnlocked(true);
        setErrorMsg('');
        try {
          sessionStorage.setItem(STORAGE_KEY, 'true');
        } catch {
          // ignore storage errors
        }
      } else {
        setErrorMsg('Incorrect password. Please enter the valid access key.');
        setIsShaking(true);
        setTimeout(() => setIsShaking(false), 600);
      }
    } catch {
      setErrorMsg('Verification error. Please try again.');
    }
  };

  const handleLock = () => {
    setIsUnlocked(false);
    setPasswordInput('');
    setErrorMsg('');
    try {
      sessionStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore storage errors
    }
  };

  const handleDownload = () => {
    trackCvDownload();
  };

  const handleOpenPreview = (track) => {
    setPreviewTrack(track);
  };

  const handleClosePreview = () => {
    setPreviewTrack(null);
  };

  const handlePrintOrOpenRaw = () => {
    if (previewTrack) {
      window.open(previewTrack.downloadPath, '_blank');
    }
  };

  // If locked, render the secure password gate
  if (!isUnlocked) {
    return (
      <section className="resume-section" id="resume" aria-label="Protected Targeted Resumes">
        <div className="resume-header-container">
          <div className="resume-locked-badge">
            <Lock size={13} />
            <span>Password Protected</span>
          </div>
          <h2 className="section-header">Targeted Resumes</h2>
          <p className="resume-subtitle">
            Tailored ATS-optimized resumes designed for specific engineering domains. Access to this section requires authorization.
          </p>
        </div>

        {/* Lock Screen Gate Card */}
        <div className="resume-lock-card">
          <div className="resume-lock-glow" aria-hidden="true" />

          <div className="resume-lock-icon-wrap">
            <div className="resume-lock-icon-circle">
              <Lock size={32} className="resume-lock-icon" />
            </div>
          </div>

          <h3 className="resume-lock-title">Enter Access Password</h3>
          <p className="resume-lock-desc">
            To view role-specific engineering CVs, technical skill matrices, and download verified ATS resumes, enter your access password below.
          </p>

          <form
            onSubmit={handleUnlock}
            className={`resume-lock-form ${isShaking ? 'shake-animation' : ''}`}
          >
            <div className="resume-password-input-group">
              <KeyRound size={18} className="resume-input-icon" />
              <input
                type={showPassword ? 'text' : 'password'}
                value={passwordInput}
                onChange={(e) => {
                  setPasswordInput(e.target.value);
                  if (errorMsg) setErrorMsg('');
                }}
                placeholder="Enter access password..."
                className="resume-password-input"
                autoComplete="current-password"
                autoFocus
              />
              <button
                type="button"
                className="resume-password-toggle-btn"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                title={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            {errorMsg && (
              <div className="resume-lock-error">
                <AlertCircle size={15} />
                <span>{errorMsg}</span>
              </div>
            )}

            <button type="submit" className="resume-unlock-btn">
              <Unlock size={17} />
              <span>Unlock Targeted Resumes</span>
            </button>
          </form>

          <div className="resume-lock-hint">
            <ShieldCheck size={14} style={{ color: 'var(--accent-cyan)' }} />
            <span>Verified recruiter & engineering interviewer access</span>
          </div>
        </div>
      </section>
    );
  }

  // If unlocked, render the full resumes showcase
  return (
    <section className="resume-section" id="resume" aria-label="Role-Specific Resumes">
      {/* Header with Unlocked status and Re-lock toggle */}
      <div className="resume-header-container">
        <div className="resume-unlocked-status-row">
          <span className="resume-unlocked-badge">
            <ShieldCheck size={14} style={{ color: '#10b981' }} />
            <span>Confidential Access Granted</span>
          </span>
          <button
            type="button"
            className="resume-relock-btn"
            onClick={handleLock}
            title="Lock Targeted Resumes section"
          >
            <Lock size={12} />
            <span>Lock Section</span>
          </button>
        </div>

        <h2 className="section-header">Targeted Resumes</h2>
        <p className="resume-subtitle">
          Tailored ATS-optimized resumes designed for specific engineering domains. Select the
          role that fits your job opening to view curated projects and technical skill sets.
        </p>
      </div>

      {/* Role Track Tabs */}
      <div className="resume-tabs" role="tablist" aria-label="Resume Tracks">
        {RESUME_TRACKS.map((track) => {
          const IconComp = ICON_MAP[track.iconName] || FileText;
          const isActive = track.id === activeTrackId;
          return (
            <button
              key={track.id}
              role="tab"
              aria-selected={isActive}
              className={`resume-tab-btn ${isActive ? 'active' : ''}`}
              onClick={() => setActiveTrackId(track.id)}
            >
              <IconComp size={18} className="tab-icon" />
              <span>{track.shortRole}</span>
            </button>
          );
        })}
      </div>

      {/* Main Active Track Showcase Card */}
      <div className="resume-showcase-card">
        <div
          className="resume-card-glow"
          style={{ background: activeTrack.accentColor }}
          aria-hidden="true"
        />

        <div className="resume-card-inner">
          {/* Card Header & Primary Actions */}
          <div className="resume-card-header">
            <div>
              <div className="resume-role-badge-row">
                <span className="resume-track-badge">{activeTrack.badge}</span>
                <span
                  style={{
                    fontSize: '0.8rem',
                    color: 'var(--text-muted)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                  }}
                >
                  <Sparkles size={13} style={{ color: activeTrack.accentColor }} />
                  ATS Verified
                </span>
              </div>
              <h3 className="resume-card-title">{activeTrack.roleTitle}</h3>
            </div>

            <div className="resume-actions-group">
              <a
                href={activeTrack.downloadPath}
                download={activeTrack.fileName}
                className="btn-resume-download"
                onClick={() => handleDownload(activeTrack)}
                title={`Download ${activeTrack.fileName}`}
              >
                <FileDown size={18} />
                <span>Download PDF</span>
              </a>

              <button
                type="button"
                className="btn-resume-preview"
                onClick={() => handleOpenPreview(activeTrack)}
                title="Preview resume text and layout"
              >
                <Eye size={17} />
                <span>Quick Preview</span>
              </button>

              <a
                href={activeTrack.downloadPath}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-resume-preview"
                title="Open PDF directly in new tab"
              >
                <ExternalLink size={16} />
                <span>Open PDF</span>
              </a>
            </div>
          </div>

          {/* Professional Summary Callout */}
          <div
            className="resume-summary-box"
            style={{ borderLeftColor: activeTrack.accentColor }}
          >
            <div
              className="resume-summary-title"
              style={{ color: activeTrack.accentColor }}
            >
              Role Summary & Objective
            </div>
            <p className="resume-summary-text">{activeTrack.summary}</p>
          </div>

          {/* Two-column Detail Grid: Projects & Skills */}
          <div className="resume-detail-grid">
            {/* Column 1: Curated Featured Projects */}
            <div className="resume-projects-column">
              <div className="resume-block-title">
                <Sparkles size={18} style={{ color: activeTrack.accentColor }} />
                <span>Highlighted Technical Projects</span>
              </div>
              <div className="resume-projects-list">
                {activeTrack.projects.slice(0, 3).map((proj, idx) => (
                  <div key={idx} className="resume-project-item">
                    <div className="resume-proj-header">
                      <span className="resume-proj-title">{proj.title}</span>
                      <span className="resume-proj-date">{proj.date}</span>
                    </div>
                    <ul className="resume-proj-bullets">
                      {proj.bullets.map((b, bIdx) => (
                        <li key={bIdx}>{b}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Column 2: Prioritized Skills & Domain Focus */}
            <div className="resume-skills-column">
              <div className="resume-block-title">
                <CheckCircle2 size={18} style={{ color: activeTrack.accentColor }} />
                <span>Core Skill Highlights</span>
              </div>
              <div className="resume-highlight-tags">
                {activeTrack.highlightSkills.map((skill) => (
                  <span
                    key={skill}
                    className="resume-skill-chip"
                    style={{ borderColor: `${activeTrack.accentColor}40` }}
                  >
                    {skill}
                  </span>
                ))}
              </div>

              <div className="resume-category-table">
                {activeTrack.technicalSkills.map((item, idx) => (
                  <div key={idx} className="resume-category-row">
                    <span
                      className="resume-cat-name"
                      style={{ color: activeTrack.accentColor }}
                    >
                      {item.cat}
                    </span>
                    <span className="resume-cat-val">{item.val}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick All-in-One Download Cards */}
      <div className="resumes-deck-grid">
        {RESUME_TRACKS.map((track) => {
          const IconComp = ICON_MAP[track.iconName] || FileText;
          const isSelected = track.id === activeTrackId;
          return (
            <div
              key={track.id}
              className={`deck-mini-card ${isSelected ? 'active-deck' : ''}`}
              onClick={() => setActiveTrackId(track.id)}
              style={{ cursor: 'pointer' }}
            >
              <div className="deck-mini-header">
                <IconComp size={22} style={{ color: track.accentColor }} />
                <span className="resume-track-badge" style={{ fontSize: '0.7rem' }}>
                  {track.badge.split('/')[0]}
                </span>
              </div>
              <h4 className="deck-mini-role">{track.roleTitle}</h4>
              <p className="deck-mini-desc">
                {track.summary.length > 100
                  ? track.summary.slice(0, 95) + '...'
                  : track.summary}
              </p>
              <div
                className="deck-mini-actions"
                onClick={(e) => e.stopPropagation()}
              >
                <a
                  href={track.downloadPath}
                  download={track.fileName}
                  className="deck-mini-dl-btn"
                  onClick={() => handleDownload(track)}
                  title={`Download ${track.fileName}`}
                >
                  <Download size={14} />
                  <span>Download</span>
                </a>
                <button
                  type="button"
                  className="deck-mini-dl-btn"
                  onClick={() => handleOpenPreview(track)}
                >
                  <Eye size={14} />
                  <span>Preview</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Interactive Modal ATS Resume Preview */}
      {previewTrack && (
        <div
          className="resume-modal-overlay"
          onClick={handleClosePreview}
          role="dialog"
          aria-modal="true"
          aria-labelledby="preview-modal-title"
        >
          <div
            className="resume-modal-container"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Toolbar */}
            <div className="resume-modal-topbar">
              <h4 id="preview-modal-title" className="resume-modal-title">
                <FileText size={18} style={{ color: previewTrack.accentColor }} />
                <span>{previewTrack.roleTitle}</span>
              </h4>
              <div className="resume-modal-top-actions">
                <button
                  type="button"
                  className="btn-resume-preview"
                  style={{ padding: '6px 12px', fontSize: '0.85rem' }}
                  onClick={handlePrintOrOpenRaw}
                  title="Open PDF in new tab"
                >
                  <Printer size={15} />
                  <span>Open PDF</span>
                </button>
                <a
                  href={previewTrack.downloadPath}
                  download={previewTrack.fileName}
                  className="btn-resume-download"
                  style={{ padding: '6px 14px', fontSize: '0.85rem' }}
                  onClick={() => handleDownload(previewTrack)}
                >
                  <Download size={15} />
                  <span>Download</span>
                </a>
                <button
                  type="button"
                  className="btn-modal-close"
                  onClick={handleClosePreview}
                  aria-label="Close Preview"
                >
                  <X size={20} />
                </button>
              </div>
            </div>

            {/* Resume Document Replica */}
            <div className="resume-modal-body">
              {/* Header */}
              <div className="doc-header">
                <h1 className="doc-name">{RESUME_COMMON_INFO.name}</h1>
                <div className="doc-contact">
                  {RESUME_COMMON_INFO.contact.phone} | {RESUME_COMMON_INFO.contact.email} |{' '}
                  {RESUME_COMMON_INFO.contact.linkedin} | {RESUME_COMMON_INFO.contact.github} |{' '}
                  {RESUME_COMMON_INFO.contact.location}
                </div>
              </div>

              {/* Summary */}
              <div className="doc-section">
                <h2 className="doc-section-heading">Professional Summary</h2>
                <p className="doc-text">{previewTrack.summary}</p>
              </div>

              {/* Education */}
              <div className="doc-section">
                <h2 className="doc-section-heading">Education</h2>
                {RESUME_COMMON_INFO.education.map((edu, idx) => (
                  <div key={idx} style={{ marginBottom: '8px' }}>
                    <div className="doc-row">
                      <span className="doc-row-title">{edu.institution}</span>
                      <span className="doc-row-meta">{edu.location}</span>
                    </div>
                    <div className="doc-row">
                      <span className="doc-row-subtitle">{edu.degree}</span>
                      <span className="doc-row-meta">{edu.period}</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Experience */}
              <div className="doc-section">
                <h2 className="doc-section-heading">Experience</h2>
                {RESUME_COMMON_INFO.experience.map((exp, idx) => (
                  <div key={idx} style={{ marginBottom: '12px' }}>
                    <div className="doc-row">
                      <span className="doc-row-title">{exp.title}</span>
                      <span className="doc-row-meta">
                        {exp.location} | {exp.period}
                      </span>
                    </div>
                    <ul className="doc-bullets">
                      {exp.bullets.map((b, bIdx) => (
                        <li key={bIdx}>{b}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {/* Technical Projects */}
              <div className="doc-section">
                <h2 className="doc-section-heading">Technical Projects</h2>
                {previewTrack.projects.map((proj, idx) => (
                  <div key={idx} style={{ marginBottom: '12px' }}>
                    <div className="doc-row">
                      <span className="doc-row-title">{proj.title}</span>
                      <span className="doc-row-meta">{proj.date}</span>
                    </div>
                    <ul className="doc-bullets">
                      {proj.bullets.map((b, bIdx) => (
                        <li key={bIdx}>{b}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {/* Technical Skills */}
              <div className="doc-section">
                <h2 className="doc-section-heading">Technical Skills</h2>
                {previewTrack.technicalSkills.map((skill, idx) => (
                  <div key={idx} className="doc-skill-row">
                    <span className="doc-skill-cat">{skill.cat}: </span>
                    <span>{skill.val}</span>
                  </div>
                ))}
              </div>

              {/* Certifications & Achievements */}
              <div className="doc-section">
                <h2 className="doc-section-heading">Certifications & Achievements</h2>
                <ul className="doc-bullets">
                  {RESUME_COMMON_INFO.certifications.map((cert, idx) => (
                    <li key={idx}>{cert}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
