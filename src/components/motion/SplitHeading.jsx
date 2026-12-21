import { useRef } from "react";
import { gsap, SplitText, useGSAP } from "../../lib/gsap";

function SplitHeading({
  as = "h2",
  id,
  className = "",
  children,
  triggerOnScroll = true,
  delay = 0,
}) {
  const headingRef = useRef(null);
  const Tag = as;

  useGSAP(
    () => {
      const el = headingRef.current;
      if (!el) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        SplitText.create(el, {
          type: "lines",
          mask: "lines",
          linesClass: "split-line",
          autoSplit: true,
          aria: "auto",
          onSplit(self) {
            return gsap.from(self.lines, {
              yPercent: 112,
              opacity: 0,
              duration: 0.62,
              stagger: 0.08,
              delay,
              ease: "power3.out",
              clearProps: "transform,opacity",
              ...(triggerOnScroll
                ? {
                    scrollTrigger: {
                      trigger: el,
                      start: "top 92%",
                      once: true,
                    },
                  }
                : {}),
            });
          },
        });
      });
    },
    { scope: headingRef, dependencies: [triggerOnScroll, delay] }
  );

  return (
    <Tag ref={headingRef} id={id} className={`split-heading ${className}`.trim()}>
      {children}
    </Tag>
  );
}

export default SplitHeading;
