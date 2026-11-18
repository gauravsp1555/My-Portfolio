import React, { useState } from 'react';
import { Sun, Moon, Menu, X, FileDown } from 'lucide-react';
import { useTheme } from '@/hooks/useTheme';
import { useScroll } from '@/hooks/useScroll';
import { PORTFOLIO_CONFIG } from '@/config/portfolio.config';
import { trackCvDownload } from '@/services/analyticsService';
import './NavBar.css';

const NavBar = () => {
  const { isDark, toggleTheme } = useTheme();
  const { isScrolled, scrollToSection, scrollToTop } = useScroll(50);
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen((prev) => !prev);
  const closeMenu = () => setMenuOpen(false);

  const handleNavClick = (sectionId) => {
    scrollToSection(sectionId, closeMenu);
  };

  const handleLogoClick = () => {
    scrollToTop(closeMenu);
  };

  const handleDownloadCV = () => {
    trackCvDownload();
    closeMenu();
  };

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`} aria-label="Main Navigation">
      <div className="nav-content">
        <div className="nav-left">
          <button
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
          >
            {isDark ? <Sun size={20} className="theme-icon sun" /> : <Moon size={20} className="theme-icon moon" />}
          </button>

          <button
            className="nav-logo"
            onClick={handleLogoClick}
            aria-label="Scroll to top"
            style={{ background: 'none', border: 'none', padding: 0 }}
          >
            <span className="logo-text">{PORTFOLIO_CONFIG.profile.brand}</span>
          </button>
        </div>

        <div className="nav-actions">
          <button
            className={`hamburger ${menuOpen ? 'active' : ''}`}
            onClick={toggleMenu}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        <ul className={`nav-links ${menuOpen ? 'active' : ''}`}>
          {PORTFOLIO_CONFIG.navLinks.map((link) => (
            <li key={link.id}>
              <button
                type="button"
                className="nav-link-btn"
                onClick={() => handleNavClick(link.id)}
              >
                {link.label}
              </button>
            </li>
          ))}

          <li className="cv-btn-container">
            <button
              type="button"
              className="nav-cv-btn"
              onClick={() => handleNavClick('resume')}
              aria-label="View and Download Resumes"
            >
              <FileDown size={16} style={{ marginRight: '6px' }} />
              Resumes / CV
            </button>
          </li>
        </ul>

        {menuOpen && (
          <div
            className="nav-backdrop"
            onClick={closeMenu}
            aria-hidden="true"
          />
        )}
      </div>
    </nav>
  );
};

export default NavBar;
