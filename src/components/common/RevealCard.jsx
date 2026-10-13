import React from 'react';
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver';

/**
 * RevealCard component for smooth scroll-reveal animations.
 * @param {Object} props
 * @param {React.ReactNode} props.children
 * @param {string} [props.className]
 */
export const RevealCard = ({ children, className = '' }) => {
  const [cardRef, isIntersecting] = useIntersectionObserver({
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px',
  });

  return (
    <div
      ref={cardRef}
      className={`reveal-card ${isIntersecting ? 'reveal-visible' : 'reveal-hidden'} ${className}`.trim()}
    >
      {children}
    </div>
  );
};

export default RevealCard;
