import { useState, useEffect, useRef } from 'react';

/**
 * Custom hook to detect when an element enters the viewport.
 * @param {Object} options - IntersectionObserver options
 * @param {boolean} triggerOnce - If true, unobserves after first intersection
 * @returns {[React.RefObject, boolean]}
 */
export const useIntersectionObserver = (
  options = { threshold: 0.1, rootMargin: '0px 0px -50px 0px' },
  triggerOnce = true
) => {
  const elementRef = useRef(null);
  const [isIntersecting, setIsIntersecting] = useState(false);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsIntersecting(true);
        if (triggerOnce) {
          observer.unobserve(entry.target);
        }
      } else if (!triggerOnce) {
        setIsIntersecting(false);
      }
    }, options);

    observer.observe(element);

    return () => {
      if (element) {
        observer.unobserve(element);
      }
      observer.disconnect();
    };
  }, [options, triggerOnce]);

  return [elementRef, isIntersecting];
};
