import { useRef } from "react";
import { gsap, useGSAP } from "../../lib/gsap";

function ScrambleMeta({ text, className = "" }) {
  const spanRef = useRef(null);

  useGSAP(
    () => {
      const el = spanRef.current;
      if (!el) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.to(el, {
          duration: 0.48,
          ease: "none",
          scrambleText: {
            text,
            chars: "lowerCase",
            speed: 0.7,
            revealDelay: 0.02,
          },
          onComplete: () => {
            el.textContent = text;
          },
          scrollTrigger: {
            trigger: el,
            start: "top 94%",
            once: true,
          },
        });
      });
    },
    { scope: spanRef, dependencies: [text] }
  );

  return (
    <span ref={spanRef} className={className} aria-label={text}>
      {text}
    </span>
  );
}

export default ScrambleMeta;
