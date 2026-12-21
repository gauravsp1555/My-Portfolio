import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "../../lib/gsap";

function NumberTicker({ value, suffix = "", decimals = 0, className = "" }) {
  const spanRef = useRef(null);

  useGSAP(
    () => {
      const el = spanRef.current;
      if (!el) return;

      if (prefersReducedMotion()) {
        el.textContent = `${value.toFixed(decimals)}${suffix}`;
        return;
      }

      const counter = { val: 0 };
      gsap.to(counter, {
        val: value,
        duration: 1.15,
        ease: "power2.out",
        scrollTrigger: {
          trigger: el,
          start: "top 88%",
          once: true,
        },
        onUpdate: () => {
          el.textContent = `${counter.val.toFixed(decimals)}${suffix}`;
        },
      });
    },
    { scope: spanRef, dependencies: [value, suffix, decimals] }
  );

  return (
    <span ref={spanRef} className={className} style={{ fontVariantNumeric: "tabular-nums" }}>
      {value.toFixed(decimals)}
      {suffix}
    </span>
  );
}

export default NumberTicker;
