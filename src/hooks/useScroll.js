import { useState, useEffect, useCallback } from 'react';

/**
 * Custom hook to monitor scroll threshold and provide section scrolling.
 * @param {number} threshold - Scroll Y offset threshold in px.
 */
export const useScroll = (threshold = 50) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setIsScrolled(window.scrollY > threshold);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial check

    return () => window.removeEventListener('scroll', handleScroll);
  }, [threshold]);

  const scrollToSection = useCallback((id, callback) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    if (typeof callback === 'function') {
      callback();
    }
  }, []);

  const scrollToTop = useCallback((callback) => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (typeof callback === 'function') {
      callback();
    }
  }, []);

  return { isScrolled, scrollToSection, scrollToTop };
};
